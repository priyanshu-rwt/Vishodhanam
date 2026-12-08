import { getSupabaseAdmin, readJsonBody, sendJson, verifyAdminRequest } from './_lib/supabaseAdmin.js';

export default async function handler(req, res) {
  const supabase = getSupabaseAdmin();
  const urlObj = new URL(req.url, 'http://localhost');

  // Public or Admin video listing
  if (req.method === 'GET') {
    const scopeAll = urlObj.searchParams.get('scope') === 'all';

    if (scopeAll) {
      const auth = await verifyAdminRequest(req);
      if (!auth.ok) return sendJson(res, 401, { ok: false, error: 'Unauthorized' });
    }

    if (!supabase) {
      return sendJson(res, 200, { ok: true, configured: false, videos: [] });
    }

    let query = supabase
      .from('recorded_videos')
      .select('*')
      .order('created_at', { ascending: false });

    if (!scopeAll) {
      query = query.eq('is_public', true);
    }

    const { data, error } = await query;
    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 200, { ok: true, configured: true, videos: data || [] });
  }

  // Admin UI upload/link OR Raspberry Pi Hardware Camera Clip Webhook
  const rpiSecret = process.env.RPI_WEBHOOK_SECRET;
  const headerSecret = req.headers?.['x-rpi-secret'];
  const isRpiWebhook = Boolean(rpiSecret && headerSecret && headerSecret === rpiSecret);

  if (!isRpiWebhook) {
    const auth = await verifyAdminRequest(req);
    if (!auth.ok) return sendJson(res, 401, { ok: false, error: 'Unauthorized' });
  }

  if (req.method === 'POST') {
    const body = await readJsonBody(req);
    const title = String(body.title || '').trim();
    const videoUrl = String(body.video_url || '').trim();

    if (!title || !videoUrl) {
      return sendJson(res, 400, { ok: false, error: 'Video title and video_url are required.' });
    }

    const row = {
      bin_name: String(body.bin_name || 'SmartBin 1').trim(),
      title,
      description: String(body.description || '').trim(),
      category: String(body.category || 'AI Sorting Clip').trim(),
      video_url: videoUrl,
      thumbnail_url: String(body.thumbnail_url || '').trim() || null,
      duration: String(body.duration || '').trim() || null,
      source_type: isRpiWebhook ? 'camera_clip' : String(body.source_type || 'url'),
      is_public: body.is_public !== false,
    };

    if (!supabase) {
      return sendJson(res, 200, {
        ok: true,
        persisted: 'local',
        video: { id: `vid_${Date.now()}`, ...row, created_at: new Date().toISOString() },
      });
    }

    const { data, error } = await supabase.from('recorded_videos').insert(row).select().single();
    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 201, { ok: true, persisted: 'supabase', video: data });
  }

  if (req.method === 'PATCH') {
    if (!supabase) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
    const body = await readJsonBody(req);
    const { id, is_public } = body;
    if (!id || typeof is_public !== 'boolean') {
      return sendJson(res, 400, { ok: false, error: 'Invalid video id or visibility flag' });
    }

    const { data, error } = await supabase
      .from('recorded_videos')
      .update({ is_public })
      .eq('id', id)
      .select()
      .single();

    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 200, { ok: true, video: data });
  }

  if (req.method === 'DELETE') {
    if (!supabase) return sendJson(res, 503, { ok: false, error: 'Supabase not configured' });
    const id = urlObj.searchParams.get('id');
    if (!id) return sendJson(res, 400, { ok: false, error: 'Missing video id' });

    const { error } = await supabase.from('recorded_videos').delete().eq('id', id);
    if (error) return sendJson(res, 500, { ok: false, error: error.message });
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 405, { ok: false, error: 'Method not allowed' });
}
