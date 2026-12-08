import { getSupabaseAdmin, sendJson } from './_lib/supabaseAdmin.js';

/**
 * Server-side Blynk IoT Cloud REST API Proxy (keeps Auth Token shielded from browser).
 * Queries v0 (Paper), v1 (Plastic), v2 (Metal), v3 (Other), v4 (Last Log),
 * v5 (RPi RAM %), v6 (Alert >=80%), and isHardwareConnected.
 */
export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  const baseUrl = (process.env.BLYNK_BASE_URL || 'https://blynk.cloud/external/api').replace(/\/$/, '');
  let token = process.env.BLYNK_AUTH_TOKEN || '';
  const urlObj = new URL(req.url, 'http://localhost');
  const binId = urlObj.searchParams.get('binId');
  const binName = urlObj.searchParams.get('binName') || 'SmartBin 1';
  const shouldLog = urlObj.searchParams.get('log') === '1';

  const supabase = getSupabaseAdmin();

  // If a specific fleet binId is selected and stored in Supabase, resolve its token server-side
  if (binId && supabase) {
    try {
      const { data: binRow } = await supabase
        .from('smart_bins')
        .select('blynk_token')
        .eq('id', binId)
        .maybeSingle();
      if (binRow?.blynk_token) {
        token = binRow.blynk_token;
      }
    } catch {
      // Fallback to default env token
    }
  }

  if (!token || token.includes('your-blynk')) {
    return sendJson(res, 200, {
      ok: true,
      configured: false,
      message: 'BLYNK_AUTH_TOKEN is not configured in environment variables.',
    });
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 4500);

  try {
    const bulkUrl = `${baseUrl}/get?token=${encodeURIComponent(token)}&v0&v1&v2&v3&v4&v5&v6`;
    const onlineUrl = `${baseUrl}/isHardwareConnected?token=${encodeURIComponent(token)}`;

    const [bulkResp, onlineResp] = await Promise.all([
      fetch(bulkUrl, { signal: controller.signal }),
      fetch(onlineUrl, { signal: controller.signal }),
    ]);

    clearTimeout(timeoutId);

    if (!bulkResp.ok) {
      return sendJson(res, 502, {
        ok: false,
        configured: true,
        error: `Blynk API returned HTTP ${bulkResp.status}`,
      });
    }

    const bulkData = await bulkResp.json();
    const onlineText = onlineResp.ok ? await onlineResp.text() : 'false';

    const telemetry = {
      paper: Number(bulkData.v0 ?? 0),
      plastic: Number(bulkData.v1 ?? 0),
      metal: Number(bulkData.v2 ?? 0),
      other: Number(bulkData.v3 ?? 0),
      lastDetected: String(bulkData.v4 ?? 'No classifications yet'),
      ramPct: Number(bulkData.v5 ?? 0),
      isAlert: Number(bulkData.v6) === 1,
      online: onlineText.trim().toLowerCase() === 'true',
      fetchedAt: new Date().toISOString(),
    };

    if (shouldLog && supabase) {
      await supabase.from('bin_logs').insert({
        bin_name: binName,
        paper_pct: telemetry.paper,
        plastic_pct: telemetry.plastic,
        metal_pct: telemetry.metal,
        other_pct: telemetry.other,
        ram_pct: telemetry.ramPct,
        last_detected: telemetry.lastDetected,
        is_alert: telemetry.isAlert,
        is_online: telemetry.online,
      });
    }

    return sendJson(res, 200, {
      ok: true,
      configured: true,
      telemetry,
    });
  } catch (err) {
    clearTimeout(timeoutId);
    return sendJson(res, 502, {
      ok: false,
      configured: true,
      error: err.name === 'AbortError' ? 'Blynk API request timed out (4.5s)' : err.message,
    });
  }
}
