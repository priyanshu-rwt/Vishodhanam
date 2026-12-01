import React, { useEffect, useState } from 'react';

/**
 * Serenic-style full-screen preloader with triple rotating ring and smooth fade-out.
 */
export default function Preloader() {
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let fadeTimer;
    let hideTimer;

    const startFadeOut = () => {
      fadeTimer = setTimeout(() => {
        setFading(true);
        hideTimer = setTimeout(() => {
          setVisible(false);
        }, 500);
      }, 350);
    };

    if (document.readyState === 'complete') {
      startFadeOut();
    } else {
      window.addEventListener('load', startFadeOut, { once: true });
      // Fallback so preloader never hangs on slow third-party assets (e.g., map iframe)
      const fallbackTimer = setTimeout(startFadeOut, 1200);
      return () => {
        window.removeEventListener('load', startFadeOut);
        clearTimeout(fallbackTimer);
        clearTimeout(fadeTimer);
        clearTimeout(hideTimer);
      };
    }

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`preloader ${fading ? 'preloader-fade-out' : ''}`}
      aria-hidden="true"
    >
      <div className="loader"></div>
    </div>
  );
}
