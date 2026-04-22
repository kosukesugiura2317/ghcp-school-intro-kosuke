import { useEffect, useMemo, useState } from 'react';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import Lenis from 'lenis';
import { PerspectiveCamera, Vector3 } from 'three';

import { sectionIds, type SectionId } from './data/content';
import { useCameraJourney, type CameraFrame } from './hooks/useCameraJourney';
import { useDeviceProfile } from './hooks/useDeviceProfile';
import { useReducedMotion } from './hooks/useReducedMotion';
import { WorldScene } from './scenes/WorldScene';
import { AboutSection } from './sections/About';
import { CampusSection } from './sections/Campus';
import { ContactSection } from './sections/Contact';
import { CurriculumSection } from './sections/Curriculum';
import { HeroSection } from './sections/Hero';
import { PachinkoSection } from './sections/Pachinko';

type CameraRigProps = {
  frame: CameraFrame;
  reducedMotion: boolean;
};

const navLabels: Record<SectionId, string> = {
  hero: 'Hero',
  about: 'About',
  curriculum: 'Curriculum',
  campus: 'Campus',
  pachinko: 'Pachinko',
  contact: 'Links',
};

function CameraRig({ frame, reducedMotion }: CameraRigProps) {
  const { camera } = useThree();
  const targetPosition = useMemo(() => new Vector3(), []);
  const targetLookAt = useMemo(() => new Vector3(), []);

  useFrame((_, delta) => {
    targetPosition.set(...frame.position);
    targetLookAt.set(...frame.lookAt);

    const factor = reducedMotion ? 1 : Math.min(1, delta * 4.5);
    camera.position.lerp(targetPosition, factor);
    if (camera instanceof PerspectiveCamera) {
      camera.fov += (frame.fov - camera.fov) * factor;
    }
    camera.lookAt(targetLookAt);
    camera.updateProjectionMatrix();
  });

  return null;
}

function App() {
  const reducedMotion = useReducedMotion();
  const profile = useDeviceProfile();
  const [scrollProgress, setScrollProgress] = useState(0);

  const cameraFrame = useCameraJourney(scrollProgress, reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.08,
      wheelMultiplier: 0.85,
      touchMultiplier: 1,
      smoothWheel: true,
    });

    let animationFrameId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      animationFrameId = window.requestAnimationFrame(raf);
    };

    animationFrameId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }

      setScrollProgress(window.scrollY / maxScroll);
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const jumpTo = (targetId: string) => {
    const node = document.getElementById(targetId);
    if (!node) {
      return;
    }

    node.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="app-root">
      {profile.useFallback3D ? (
        <div className="fallback-bg" aria-hidden="true" />
      ) : (
        <div className="canvas-layer" aria-hidden="true">
          <Canvas dpr={[1, 1.5]} camera={{ position: cameraFrame.position, fov: cameraFrame.fov, near: 0.1, far: 80 }} shadows>
            <CameraRig frame={cameraFrame} reducedMotion={reducedMotion} />
            <WorldScene reducedMotion={reducedMotion} />
          </Canvas>
        </div>
      )}

      <header className="top-nav">
        <nav className="nav-pill" aria-label="セクションナビゲーション">
          {sectionIds.map((id) => (
            <button key={id} type="button" onClick={() => jumpTo(id)}>
              {navLabels[id]}
            </button>
          ))}
        </nav>
      </header>

      <main className="sections-layer">
        <HeroSection onScrollNext={() => jumpTo('about')} />
        <AboutSection />
        <CurriculumSection />
        <CampusSection progress={scrollProgress} />
        <PachinkoSection reducedMotion={reducedMotion} onNavigateSection={jumpTo} />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
