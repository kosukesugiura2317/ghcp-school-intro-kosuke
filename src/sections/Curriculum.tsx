import type { CSSProperties } from 'react';

import { content } from '../data/content';

export function CurriculumSection() {
  return (
    <section id="curriculum" className="section curriculum-section">
      <div className="section-inner">
        <p className="eyebrow">Curriculum</p>
        <h2 className="section-title">学びの3本柱</h2>

        <div className="pillar-grid">
          {content.curriculum.map((pillar) => (
            <article key={pillar.id} className="pillar-card" style={{ '--pillar-color': pillar.color } as CSSProperties}>
              <h3>{pillar.title}</h3>
              <p>{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
