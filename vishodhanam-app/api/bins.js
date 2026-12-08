import { getSupabaseAdmin, readJsonBody, sendJson, verifyAdminRequest } from './_lib/supabaseAdmin.js';

export default async function handler(req, res) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) return sendJson(res, 401, { ok: false, error: 'Unauthorized' });

  const supabase = getSupabaseAdmin();
  const urlObj = new URL(req.url, 'http://localhost');

  if (req.method === 'GET') {
    if (!supabase) {
      return sendJson(res, 200, {
        ok: true,
        configured: false,
        bins: [
          {
            id: 'default-smartbin-1',
            name: 'SmartBin 1',
            template_id: 'TMPL3JmIEYXg_',
            location: 'Surendra Nagar Pilot Hub',
            city: 'Nagpur',
            is_active: true,
            hasToken: Boolean(process.env.BLYNK_AUTH_TOKEN),
          },
        ],
      });
    }

    const { data, error } = await supabase
      .from('smart_bins')
      .select('id, name, template_id, location, city, is_active, created_at, blynk_token')
      .order('created_at', { ascending: true });

    if (error) return sendJson(res, 500, { ok: false, error: error.message });

    const safeBins = (data || []).map(({ blynk_token, ...rest }) => ({
      ...rest,
      hasToken: Boolean(blynk_token || process.env.BLYNK_AUTH_TOKEN),
    }));

    return sendJson(res, 200, { ok: true, configured: true, bins: safeBins });
  }

  if (req.method === 'POST') {
    const body = await readJsonBody(req);
    const name = String(body.name || '').trim();
    const location = String(body.location || '').trim();
    if (!name || !location) {
      return sendJson(res, 400, { ok: false, error: 'Bin name and location are required.' });
    }

    const row = {
      name,
      template_id: String(body.template_id || 'TMPL3JmIEYXg_').trim(),
      location,
      city: String(body.city || 'Nagpur').trim(),
      blynk_token: String(body.blynk_token || '').trim() || null,
      is_active: true,
    };

    if (!supabase) {
      return sendJson(res, 200, {
        ok: true,
        persisted: 'local',
        bin: { id: `bin_${Date.now()}`, ...row, blynk_token: undefined, hasToken: Boolean(row.blynk_token) },
      });
    }

    const { data, error } = await supabase
      .from('smart_bins')
      .insert(row)
      .select('id, name, template_id, location, city, is_active, created_at')
      .single();

    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 201, { ok: true, persisted: 'supabase', bin: { ...data, hasToken: Boolean(row.blynk_token) } });
  }

  if (req.method === 'DELETE') {
    if (!supabase) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
    const id = urlObj.searchParams.get('id');
    if (!id) return sendJson(res, 400, { ok: false, error: 'Missing bin id' });
    const { error } = await supabase.from('smart_bins').delete().eq('id', id);
    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
}
