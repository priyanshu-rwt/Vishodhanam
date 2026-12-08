/**
 * Lightweight local browser fallback store used ONLY when Supabase env variables
 * are not configured yet, so forms, custom video links, and fleet additions
 * remain interactive in preview mode without errors.
 */

const KEYS = {
  LEADS: 'vishodhanam_local_leads',
  SUBSCRIBERS: 'vishodhanam_local_subscribers',
  VIDEOS: 'vishodhanam_local_videos',
  BINS: 'vishodhanam_local_bins',
  ADMIN_TOKEN: 'vishodhanam_admin_token',
};

function readList(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

export function getAdminSessionToken() {
  try {
    return sessionStorage.getItem(KEYS.ADMIN_TOKEN) || localStorage.getItem(KEYS.ADMIN_TOKEN) || '';
  } catch {
    return '';
  }
}

export function setAdminSessionToken(token) {
  try {
    if (token) {
      sessionStorage.setItem(KEYS.ADMIN_TOKEN, token);
      localStorage.setItem(KEYS.ADMIN_TOKEN, token);
    } else {
      sessionStorage.removeItem(KEYS.ADMIN_TOKEN);
      localStorage.removeItem(KEYS.ADMIN_TOKEN);
    }
  } catch {
    // ignore
  }
}

export function saveLocalLead(lead) {
  const existing = readList(KEYS.LEADS);
  const item = {
    id: lead.id || `local_${Date.now()}`,
    status: 'new',
    created_at: lead.created_at || new Date().toISOString(),
    ...lead,
  };
  writeList(KEYS.LEADS, [item, ...existing]);
  return item;
}

export function getLocalLeads() {
  return readList(KEYS.LEADS);
}

export function updateLocalLeadStatus(id, status) {
  const updated = readList(KEYS.LEADS).map((l) => (l.id === id ? { ...l, status } : l));
  writeList(KEYS.LEADS, updated);
  return updated;
}

export function saveLocalSubscriber(email) {
  const existing = readList(KEYS.SUBSCRIBERS);
  if (existing.some((s) => s.email.toLowerCase() === email.toLowerCase())) return existing;
  const updated = [{ id: `sub_${Date.now()}`, email, created_at: new Date().toISOString() }, ...existing];
  writeList(KEYS.SUBSCRIBERS, updated);
  return updated;
}

export function getLocalSubscribers() {
  return readList(KEYS.SUBSCRIBERS);
}

export function saveLocalVideo(video) {
  const existing = readList(KEYS.VIDEOS);
  const item = {
    id: video.id || `vid_${Date.now()}`,
    created_at: video.created_at || new Date().toISOString(),
    is_public: video.is_public !== false,
    ...video,
  };
  const updated = [item, ...existing];
  writeList(KEYS.VIDEOS, updated);
  return item;
}

export function getLocalVideos(onlyPublic = false) {
  const list = readList(KEYS.VIDEOS);
  return onlyPublic ? list.filter((v) => v.is_public !== false) : list;
}

export function toggleLocalVideoPublic(id, isPublic) {
  const updated = readList(KEYS.VIDEOS).map((v) => (v.id === id ? { ...v, is_public: isPublic } : v));
  writeList(KEYS.VIDEOS, updated);
  return updated;
}

export function deleteLocalVideo(id) {
  const updated = readList(KEYS.VIDEOS).filter((v) => v.id !== id);
  writeList(KEYS.VIDEOS, updated);
  return updated;
}

export function getLocalBins() {
  return readList(KEYS.BINS, [
    {
      id: 'default-smartbin-1',
      name: 'SmartBin 1',
      template_id: 'TMPL3JmIEYXg_',
      location: 'Surendra Nagar Pilot Hub',
      city: 'Nagpur',
      is_active: true,
      hasToken: true,
    },
  ]);
}

export function saveLocalBin(bin) {
  const existing = getLocalBins();
  const item = {
    id: bin.id || `bin_${Date.now()}`,
    is_active: true,
    ...bin,
  };
  writeList(KEYS.BINS, [...existing, item]);
  return item;
}
