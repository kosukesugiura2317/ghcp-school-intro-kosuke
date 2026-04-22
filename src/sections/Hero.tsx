import { content } from '../data/content';

type HeroSectionProps = {
  onScrollNext: () => void;
};

export function HeroSection({ onScrollNext }: HeroSectionProps) {
  return (
    <section id="hero" className="section hero-section">
      <div className="section-inner hero-panel">
        <p className="eyebrow">神山まるごと高専 非公式ファンメイド</p>
        <h1>{content.hero.title}</h1>
        <p className="hero-subtitle">{content.hero.subtitle}</p>
        <p className="hero-lead">{content.hero.lead}</p>
        <button type="button" className="cta-primary" onClick={onScrollNext}>
          スクロールして体験する
        </button>
        <p className="scroll-cue" aria-hidden="true">
          SCROLL
        </p>
      </div>
    </section>
  );
}
