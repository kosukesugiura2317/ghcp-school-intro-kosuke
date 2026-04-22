import type { CSSProperties } from 'react';

import { content } from '../data/content';

type CampusSectionProps = {
  progress: number;
};

export function CampusSection({ progress }: CampusSectionProps) {
  const angleStep = 360 / content.campus.length;

  return (
    <section id="campus" className="section campus-section">
      <div className="section-inner">
        <p className="eyebrow">Campus</p>
        <h2 className="section-title">施設ギャラリー</h2>

        <div className="campus-ring-shell">
          <div className="campus-ring" style={{ transform: `rotateY(${progress * 220}deg)` }}>
            {content.campus.map((item, index) => {
              const style = {
                transform: `rotateY(${angleStep * index}deg) translateZ(20rem)`,
              } as CSSProperties;

              return (
                <article key={item.id} className="campus-card" style={style}>
                  <img src={item.src} alt={item.alt} loading="lazy" />
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                  <a href={item.sourceUrl} target="_blank" rel="noreferrer noopener">
                    出典リンク
                  </a>
                </article>
              );
            })}
          </div>
        </div>

        <div className="campus-mobile-list">
          {content.campus.map((item) => (
            <article key={`mobile-${item.id}`} className="campus-mobile-card">
              <img src={item.src} alt={item.alt} loading="lazy" />
              <div>
                <h3>{item.title}</h3>
                <p>{item.caption}</p>
                <a href={item.sourceUrl} target="_blank" rel="noreferrer noopener">
                  出典リンク
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
