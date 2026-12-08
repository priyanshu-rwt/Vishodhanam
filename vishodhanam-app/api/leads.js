import { getSupabaseAdmin, readJsonBody, sendJson, verifyAdminRequest } from './_lib/supabaseAdmin.js';

export default async function handler(req, res) {
  const supabase = getSupabaseAdmin();

  // Public: Submit a Quote Modal / Pilot Demo / Contact Form inquiry
  if (req.method === 'POST') {
    const body = await readJsonBody(req);
    const name = String(body.name || '').trim();
    const phone = String(body.phone || '').trim();
    const email = String(body.email || '').trim();

    if (!name || !email || phone.replace(/[^0-9]/g, '').length < 10) {
      return sendJson(res, 400, {
        ok: false,
        error: 'Valid name, email, and at least 10-digit phone number are required.',
      });
    }

    const leadRow = {
      source: body.source === 'contact' ? 'contact' : 'quote',
      name,
      organization: String(body.organization || '').trim(),
      phone,
      email,
      sector: String(body.sector || '').trim(),
      units: String(body.units || '').trim(),
      message: String(body.message || '').trim(),
      status: 'new',
    };

    if (!supabase) {
      return sendJson(res, 200, {
        ok: true,
        persisted: 'local',
        lead: { id: `local_${Date.now()}`, ...leadRow, created_at: new Date().toISOString() },
      });
    }

    const { data, error } = await supabase.from('leads').insert(leadRow).select().single();
    if (error) {
      return sendJson(res, 500, { ok: false, error: error.message });
    }

    return sendJson(res, 201, { ok: true, persisted: 'supabase', lead: data });
  }

  // Protected: List all leads or update lead status
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return sendJson(res, 401, { ok: false, error: 'Unauthorized' });
  }

  if (req.method === 'GET') {
    if (!supabase) {
      return sendJson(res, 200, { ok: true, configured: false, leads: [] });
    }
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 200, { ok: true, configured: true, leads: data || [] });
  }

  if (req.method === 'PATCH') {
    if (!supabase) {
      return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
    }
    const body = await readJsonBody(req);
    const { id, status } = body;
    const allowed = ['new', 'contacted', 'demo_scheduled', 'closed'];
    if (!id || !allowed.includes(status)) {
      return sendJson(res, 400, { ok: false, error: 'Invalid lead id or status' });
    }

    const { data, error } = await supabase
      .from('leads')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 200, { ok: true, lead: data });
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
}
