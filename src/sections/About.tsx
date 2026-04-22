import { content } from '../data/content';

export function AboutSection() {
  return (
    <section id="about" className="section about-section">
      <div className="section-inner">
        <p className="eyebrow">About</p>
        <h2 className="section-title">学校について</h2>
        <p className="section-copy">{content.about.philosophy}</p>

        <div className="about-location-card" role="group" aria-label="神山町の位置情報">
          <div className="map-pin" aria-hidden="true" />
          <div>
            <p className="location-label">{content.about.locationLabel}</p>
            <p className="location-copy">{content.about.locationText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
