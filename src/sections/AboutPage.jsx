import React from 'react';
import { ABOUT, ABOUT_TITLE } from '../data/about';
import { ABOUT_HEIGHT } from '../lib/heights';

const Photo = ({ src, w, h, children, style }) => (
  <figure className="photo-print" style={style}>
    <img src={src} alt={children} width={w} height={h} loading="lazy" decoding="async" draggable={false} />
    <figcaption>{children}</figcaption>
  </figure>
);

export default function AboutPage() {
  const [lead, second, ...rest] = ABOUT;
  return (
    <div style={{ height: ABOUT_HEIGHT, padding: '100px 150px 0' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', columnGap: 130, alignItems: 'start' }}>
        <div>
          <h2 className="m-0 font-display" style={{ fontSize: 50, lineHeight: '58px', fontWeight: 800, letterSpacing: '-.02em' }}>{ABOUT_TITLE}</h2>
          <p style={{ margin: '34px 0 0', fontSize: 30, lineHeight: '46px', color: '#1d1d1d' }}>{lead}</p>
          <p style={{ margin: '28px 0 0', fontSize: 23, lineHeight: '37px', color: '#444' }}>{second}</p>
        </div>
        <Photo src="/assets/thumbs/me-gbm.webp" w="440" h="550" style={{ transform: 'rotate(2deg)', marginTop: 6 }}>Opening the IEEE General Body Meeting</Photo>
      </div>
      <div style={{ columnCount: 2, columnGap: 70, marginTop: 70, paddingTop: 44, borderTop: '1px solid rgba(20,20,20,.2)', fontSize: 22, lineHeight: '36px', color: '#444' }}>
        {rest.map((t) => <p key={t.slice(0, 24)} style={{ margin: 0, padding: '0 0 26px', breakInside: 'avoid' }}>{t}</p>)}
      </div>
    </div>
  );
}
