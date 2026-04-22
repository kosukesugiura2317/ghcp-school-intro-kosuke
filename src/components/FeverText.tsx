type FeverTextProps = {
  active: boolean;
  reducedMotion: boolean;
};

export function FeverText({ active, reducedMotion }: FeverTextProps) {
  return (
    <p className={`fever-text ${active ? 'is-active' : ''} ${reducedMotion ? 'is-static' : ''}`}>
      FEVER!!
    </p>
  );
}
