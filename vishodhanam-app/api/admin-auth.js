import { getAdminSecret, getSupabaseAdmin, readJsonBody, sendJson, signAdminToken, verifyAdminRequest } from './_lib/supabaseAdmin.js';

export default async function handler(req, res) {
  const supabase = getSupabaseAdmin();
  const blynkConfigured = Boolean(process.env.BLYNK_AUTH_TOKEN && !process.env.BLYNK_AUTH_TOKEN.includes('your-blynk'));
  const passcodeConfigured = Boolean(getAdminSecret());

  if (req.method === 'GET') {
    const auth = await verifyAdminRequest(req);
    return sendJson(res, 200, {
      ok: true,
      authenticated: auth.ok,
      authMethod: auth.method || null,
      capabilities: {
        blynkConfigured,
        supabaseConfigured: Boolean(supabase),
        passcodeConfigured,
      },
    });
  }

  if (req.method === 'POST') {
    const body = await readJsonBody(req);
    const passcode = String(body.passcode || '');
    const secret = getAdminSecret();

    if (!secret) {
      return sendJson(res, 503, {
        ok: false,
        error: 'ADMIN_PANEL_PASSWORD is not configured on the server. Set it in .env.local or Vercel Environment Variables (or sign in via Supabase Auth).',
      });
    }

    if (passcode !== secret) {
      return sendJson(res, 401, { ok: false, error: 'Incorrect admin passcode.' });
    }

    const token = signAdminToken({
      role: 'admin',
      exp: Date.now() + 24 * 60 * 60 * 1000,
    });

    return sendJson(res, 200, {
      ok: true,
      token,
      expiresInHours: 24,
    });
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
}
