import { useMemo } from 'react';

export type Vec3 = [number, number, number];

export type CameraKeyframe = {
  at: number;
  position: Vec3;
  lookAt: Vec3;
  fov: number;
};

export type CameraFrame = {
  position: Vec3;
  lookAt: Vec3;
  fov: number;
};

const keyframes: CameraKeyframe[] = [
  { at: 0, position: [0, 2.1, 8.8], lookAt: [0, 1.5, 0], fov: 45 },
  { at: 0.18, position: [3.2, 2.6, 7.3], lookAt: [0, 1.2, 0], fov: 44 },
  { at: 0.36, position: [-4.2, 2.4, 6.8], lookAt: [0, 1.0, 0], fov: 42 },
  { at: 0.56, position: [2.4, 1.8, 5.7], lookAt: [0, 0.7, 0], fov: 41 },
  { at: 0.78, position: [0, 2.9, 8.2], lookAt: [0, 0.8, 0], fov: 43 },
  { at: 1, position: [0, 2.0, 7.7], lookAt: [0, 1.0, 0], fov: 44 },
];

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value));
}

function lerp(from: number, to: number, t: number) {
  return from + (to - from) * t;
}

function lerpVec3(from: Vec3, to: Vec3, t: number): Vec3 {
  return [lerp(from[0], to[0], t), lerp(from[1], to[1], t), lerp(from[2], to[2], t)];
}

export function useCameraJourney(progress: number, reducedMotion: boolean): CameraFrame {
  return useMemo(() => {
    const p = clamp01(progress);

    if (reducedMotion) {
      const nearest = keyframes.reduce((best, frame) => {
        const currentDistance = Math.abs(frame.at - p);
        const bestDistance = Math.abs(best.at - p);
        return currentDistance < bestDistance ? frame : best;
      }, keyframes[0]);

      return {
        position: nearest.position,
        lookAt: nearest.lookAt,
        fov: nearest.fov,
      };
    }

    const nextIndex = keyframes.findIndex((frame) => frame.at >= p);

    if (nextIndex <= 0) {
      return {
        position: keyframes[0].position,
        lookAt: keyframes[0].lookAt,
        fov: keyframes[0].fov,
      };
    }

    if (nextIndex === -1) {
      const last = keyframes[keyframes.length - 1];
      return {
        position: last.position,
        lookAt: last.lookAt,
        fov: last.fov,
      };
    }

    const from = keyframes[nextIndex - 1];
    const to = keyframes[nextIndex];
    const localT = (p - from.at) / (to.at - from.at);

    return {
      position: lerpVec3(from.position, to.position, localT),
      lookAt: lerpVec3(from.lookAt, to.lookAt, localT),
      fov: lerp(from.fov, to.fov, localT),
    };
  }, [progress, reducedMotion]);
}
