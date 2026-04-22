import type { PachinkoTopic } from '../data/content';

type JackpotOverlayProps = {
  open: boolean;
  topic: PachinkoTopic | null;
  reducedMotion: boolean;
  onClose: () => void;
  onNavigate: (targetId: string) => void;
};

export function JackpotOverlay({ open, topic, reducedMotion, onClose, onNavigate }: JackpotOverlayProps) {
  if (!open || !topic) {
    return null;
  }

  return (
    <aside className={`jackpot-overlay ${reducedMotion ? 'is-static' : ''}`} role="dialog" aria-live="polite">
      <h3>{topic.jackpotTitle}</h3>
      <p>{topic.description}</p>
      <div className="jackpot-actions">
        <button type="button" onClick={() => onNavigate(topic.targetSectionId)}>
          セクションへ移動
        </button>
        <button type="button" onClick={onClose} className="ghost">
          とじる
        </button>
      </div>
    </aside>
  );
}
