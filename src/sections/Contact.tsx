import { content } from '../data/content';

export function ContactSection() {
  return (
    <section id="contact" className="section contact-section">
      <div className="section-inner">
        <p className="eyebrow">Links</p>
        <h2 className="section-title">公式リンク</h2>

        <div className="link-grid">
          {content.links.map((item) => (
            <a key={item.id} className="link-card" href={item.url} target="_blank" rel="noreferrer noopener">
              <h3>{item.label}</h3>
              <p>{item.description}</p>
            </a>
          ))}
        </div>

        <p className="fanmade-note">
          このページは非公式ファンメイドです。正式な情報は必ず公式サイトをご確認ください。
        </p>
      </div>
    </section>
  );
}
