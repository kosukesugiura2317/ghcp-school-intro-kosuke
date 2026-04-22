type LEDFrameProps = {
  reducedMotion: boolean;
};

function BulbStrip({ count }: { count: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className="led-bulb" />
      ))}
    </>
  );
}

export function LEDFrame({ reducedMotion }: LEDFrameProps) {
  return (
    <div className={`led-frame ${reducedMotion ? 'is-static' : ''}`} aria-hidden="true">
      <div className="led-strip led-top">
        <BulbStrip count={18} />
      </div>
      <div className="led-strip led-right">
        <BulbStrip count={11} />
      </div>
      <div className="led-strip led-bottom">
        <BulbStrip count={18} />
      </div>
      <div className="led-strip led-left">
        <BulbStrip count={11} />
      </div>
    </div>
  );
}
