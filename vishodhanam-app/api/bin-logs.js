import { getSupabaseAdmin, sendJson, verifyAdminRequest } from './_lib/supabaseAdmin.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
  }

  const auth = await verifyAdminRequest(req);
  if (!auth.ok) return sendJson(res, 401, { ok: false, error: 'Unauthorized' });

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return sendJson(res, 200, { ok: true, configured: false, logs: [] });
  }

  const urlObj = new URL(req.url, 'http://localhost');
  const limit = Math.min(Number(urlObj.searchParams.get('limit') || 30), 100);

  const { data, error } = await supabase
    .from('bin_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(limit);

  if (error) return sendJson(res, 500, { ok: false, error: error.message });
  return sendJson(res, 200, { ok: true, configured: true, logs: data || [] });
}
