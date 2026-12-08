import { getSupabaseAdmin, readJsonBody, sendJson, verifyAdminRequest } from './_lib/supabaseAdmin.js';

export default async function handler(req, res) {
  const supabase = getSupabaseAdmin();

  if (req.method === 'POST') {
    const body = await readJsonBody(req);
    const email = String(body.email || '').trim().toLowerCase();
    if (!email || !email.includes('@')) {
      return sendJson(res, 400, { ok: false, error: 'Valid email is required.' });
    }

    if (!supabase) {
      return sendJson(res, 200, {
        ok: true,
        persisted: 'local',
        subscriber: { id: `sub_${Date.now()}`, email, created_at: new Date().toISOString() },
      });
    }

    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .upsert({ email }, { onConflict: 'email' })
      .select()
      .single();

    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 201, { ok: true, persisted: 'supabase', subscriber: data });
  }

  if (req.method === 'GET') {
    const auth = await verifyAdminRequest(req);
    if (!auth.ok) return sendJson(res, 401, { ok: false, error: 'Unauthorized' });

    if (!supabase) {
      return sendJson(res, 200, { ok: true, configured: false, subscribers: [] });
    }

    const { data, error } = await supabase
      .from('newsletter_subscribers')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 200, { ok: true, configured: true, subscribers: data || [] });
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
}
