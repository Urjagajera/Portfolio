import React from 'react';

// The URJA GAJERA title: the same lettering, cut in 3D from matte card. The night version only downloads in dark mode
// (a hidden lazy image is never fetched).
export default function Wordmark({ className = '', style }) {
  const p = { alt: 'URJA GAJERA', width: 1858, height: 352, draggable: false, style };
  return (
    <>
      <img {...p} className={`only-day ${className}`} src="/assets/urja_gajera_name.webp" fetchPriority="high" />
      <img {...p} className={`only-night ${className}`} src="/assets/urja_gajera_name_night.webp" loading="lazy" />
    </>
  );
}
