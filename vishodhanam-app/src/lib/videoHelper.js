/**
 * Detects whether a video URL is a YouTube link, Google Drive link, or direct MP4/WebM stream
 * and returns playback metadata for rendering inside modal players.
 */
export function parseVideoSource(rawUrl = '') {
  const url = String(rawUrl).trim();
  if (!url) return { type: 'direct', src: '' };

  // YouTube watch / short / live / youtu.be
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i
  );
  if (ytMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://www.youtube.com/embed/${ytMatch[1]}?autoplay=1&rel=0`,
    };
  }

  // Google Drive /file/d/<ID>/view -> preview embed
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch?.[1]) {
    return {
      type: 'iframe',
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  return { type: 'video', src: url };
}
