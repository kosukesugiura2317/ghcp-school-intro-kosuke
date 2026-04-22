import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { Canvas } from '@react-three/fiber';
import { Howl } from 'howler';

import { FeverText } from '../components/FeverText';
import { JackpotOverlay } from '../components/JackpotOverlay';
import { LEDFrame } from '../components/LEDFrame';
import { content } from '../data/content';
import { PachinkoMachine } from '../scenes/PachinkoMachine';

type PachinkoSectionProps = {
  reducedMotion: boolean;
  onNavigateSection: (targetId: string) => void;
};

const JACKPOT_DISPLAY_MS = 3200;

export function PachinkoSection({ reducedMotion, onNavigateSection }: PachinkoSectionProps) {
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [activeTopicId, setActiveTopicId] = useState<string | null>(null);
  const [flashActive, setFlashActive] = useState(false);

  const sfxRef = useRef<Howl | null>(null);
  const bgmRef = useRef<Howl | null>(null);
  const lastTriggerRef = useRef(0);

  const activeTopic = useMemo(
    () => content.pachinkoTopics.find((topic) => topic.id === activeTopicId) ?? null,
    [activeTopicId],
  );

  const ensureSounds = useCallback(() => {
    if (!sfxRef.current) {
      sfxRef.current = new Howl({
        src: ['https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg'],
        volume: 0.55,
      });
    }

    if (!bgmRef.current) {
      bgmRef.current = new Howl({
        src: ['https://actions.google.com/sounds/v1/ambiences/warehouse_background.ogg'],
        loop: true,
        volume: 0.22,
      });
    }
  }, []);

  const toggleAudio = useCallback(() => {
    if (reducedMotion) {
      return;
    }

    setAudioEnabled((previous) => {
      const next = !previous;
      ensureSounds();

      if (next) {
        bgmRef.current?.play();
      } else {
        bgmRef.current?.stop();
      }

      return next;
    });
  }, [ensureSounds, reducedMotion]);

  const triggerJackpot = useCallback(
    (topicId: string) => {
      const now = Date.now();
      if (now - lastTriggerRef.current < 700) {
        return;
      }
      lastTriggerRef.current = now;

      setActiveTopicId(topicId);
      setFlashActive(true);
      window.setTimeout(() => setFlashActive(false), 260);

      if (audioEnabled) {
        ensureSounds();
        sfxRef.current?.play();
      }
    },
    [audioEnabled, ensureSounds],
  );

  useEffect(() => {
    if (!activeTopicId) {
      return;
    }

    const timer = window.setTimeout(() => setActiveTopicId(null), JACKPOT_DISPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [activeTopicId]);

  useEffect(() => {
    if (reducedMotion) {
      setAudioEnabled(false);
      bgmRef.current?.stop();
    }
  }, [reducedMotion]);

  useEffect(() => {
    return () => {
      sfxRef.current?.unload();
      bgmRef.current?.unload();
    };
  }, []);

  return (
    <section id="pachinko" className="section pachinko-section">
      <div className="section-inner pachinko-wrapper">
        <p className="eyebrow">Pachinko Mode</p>
        <h2 className="section-title">ギラギラの学校情報ジャックポット</h2>
        <p className="section-copy">
          玉がポケットへ入ると学校情報が大当り表示。音はユーザー操作でのみ再生されます。
        </p>

        <div className="pachinko-controls">
          <button type="button" onClick={toggleAudio} disabled={reducedMotion}>
            {audioEnabled ? 'サウンドOFF' : 'サウンドON'}
          </button>
          <p>{reducedMotion ? 'reduced-motion: 演出は静止モードです' : 'LEDと演出が有効です'}</p>
        </div>

        {reducedMotion ? (
          <div className="pachinko-static-mode">
            <LEDFrame reducedMotion={true} />
            <p className="push-start">PUSH START</p>
            <div className="topic-shortcuts">
              {content.pachinkoTopics.map((topic) => (
                <button key={`static-${topic.id}`} type="button" onClick={() => onNavigateSection(topic.targetSectionId)}>
                  {topic.label}へ移動
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div className="pachinko-stage">
              <LEDFrame reducedMotion={false} />
              <Canvas className="pachinko-canvas" dpr={[1, 1.5]} camera={{ position: [0, 0.9, 7.4], fov: 38 }}>
                <color attach="background" args={['#0b041b']} />
                <ambientLight intensity={0.8} />
                <pointLight intensity={24} color="#ff5ca3" distance={18} position={[0, 3.5, 3]} />
                <pointLight intensity={18} color="#2fcbff" distance={20} position={[0, -1.5, 3]} />
                <PachinkoMachine reducedMotion={false} onPocketHit={triggerJackpot} />
              </Canvas>
              <div className={`screen-flash ${flashActive ? 'active' : ''}`} aria-hidden="true" />
            </div>

            <FeverText active={Boolean(activeTopic)} reducedMotion={false} />
            <JackpotOverlay
              open={Boolean(activeTopic)}
              topic={activeTopic}
              reducedMotion={false}
              onClose={() => setActiveTopicId(null)}
              onNavigate={(targetId) => {
                setActiveTopicId(null);
                onNavigateSection(targetId);
              }}
            />
          </>
        )}
      </div>
    </section>
  );
}
