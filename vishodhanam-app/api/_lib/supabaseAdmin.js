import { createClient } from '@supabase/supabase-js';
import crypto from 'node:crypto';

/**
 * Returns a server-side Supabase client using the Service Role Key,
 * or null if Supabase environment variables have not been configured yet.
 */
export function getSupabaseAdmin() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey || url.includes('your-project-id')) {
    return null;
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getAdminSecret() {
  return process.env.ADMIN_PANEL_PASSWORD || '';
}

export function signAdminToken(payload) {
  const secret = getAdminSecret();
  if (!secret) return null;
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  return `${data}.${sig}`;
}

export function verifySignedAdminToken(token) {
  const secret = getAdminSecret();
  if (!secret || !token || !token.includes('.')) return false;
  const [data, sig] = token.split('.');
  const expectedSig = crypto.createHmac('sha256', secret).update(data).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (parsed.exp && Date.now() > parsed.exp) return false;
    return parsed.role === 'admin';
  } catch {
    return false;
  }
}

/**
 * Checks whether an incoming request carries valid Admin authentication
 * (signed passcode session token or valid Supabase Auth JWT).
 */
export async function verifyAdminRequest(req) {
  const authHeader = req.headers?.authorization || '';
  const bearer = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (bearer && verifySignedAdminToken(bearer)) {
    return { ok: true, method: 'passcode' };
  }

  const supabase = getSupabaseAdmin();
  if (bearer && supabase) {
    try {
      const { data, error } = await supabase.auth.getUser(bearer);
      if (!error && data?.user) {
        return { ok: true, method: 'supabase', user: data.user };
      }
    } catch {
      // ignore invalid JWT
    }
  }

  return { ok: false };
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  try {
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}
