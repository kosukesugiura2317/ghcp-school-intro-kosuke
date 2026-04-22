import { useEffect, useMemo, useState } from 'react';

import { Text } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody } from '@react-three/rapier';

type PachinkoMachineProps = {
  reducedMotion: boolean;
  onPocketHit: (topicId: string) => void;
};

type BallState = {
  id: number;
  x: number;
};

type PocketDef = {
  id: string;
  x: number;
  color: string;
};

const pockets: PocketDef[] = [
  { id: 'about', x: -1.62, color: '#4fc7ff' },
  { id: 'curriculum', x: -0.56, color: '#6dffb6' },
  { id: 'campus', x: 0.56, color: '#ffd96b' },
  { id: 'contact', x: 1.62, color: '#ff85c8' },
];

export function PachinkoMachine({ reducedMotion, onPocketHit }: PachinkoMachineProps) {
  const [balls, setBalls] = useState<BallState[]>([]);

  const pinLayout = useMemo(() => {
    const pins: Array<[number, number]> = [];

    for (let row = 0; row < 9; row += 1) {
      const count = row % 2 === 0 ? 9 : 8;
      const y = 2.2 - row * 0.48;
      const start = count % 2 === 0 ? -1.96 : -2.24;

      for (let column = 0; column < count; column += 1) {
        pins.push([start + column * 0.56, y]);
      }
    }

    return pins;
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setBalls([]);
      return;
    }

    const timer = window.setInterval(() => {
      setBalls((previous) => {
        const next = [
          ...previous,
          {
            id: Math.floor(Math.random() * 1_000_000_000),
            x: -1.2 + Math.random() * 2.4,
          },
        ];

        return next.slice(-26);
      });
    }, 650);

    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <group position={[0, 0.15, 0]}>
      <mesh position={[0, 0.2, -0.52]}>
        <boxGeometry args={[6, 7.2, 0.2]} />
        <meshStandardMaterial color="#1f1329" metalness={0.3} roughness={0.55} />
      </mesh>

      <Physics gravity={[0, -13.5, 0]}>
        <RigidBody type="fixed" colliders={false}>
          <CuboidCollider args={[2.72, 0.1, 0.35]} position={[0, -2.52, 0]} />
          <CuboidCollider args={[0.1, 3.24, 0.35]} position={[-2.72, 0.36, 0]} />
          <CuboidCollider args={[0.1, 3.24, 0.35]} position={[2.72, 0.36, 0]} />
          <CuboidCollider args={[0.95, 0.08, 0.35]} position={[-1.65, -2.2, 0]} rotation={[0, 0, 0.26]} />
          <CuboidCollider args={[0.95, 0.08, 0.35]} position={[1.65, -2.2, 0]} rotation={[0, 0, -0.26]} />
        </RigidBody>

        {pinLayout.map(([x, y], index) => (
          <RigidBody key={`pin-${index}`} type="fixed" colliders={false} position={[x, y, 0]}>
            <BallCollider args={[0.07]} restitution={0.84} friction={0.35} />
            <mesh>
              <sphereGeometry args={[0.07, 8, 8]} />
              <meshStandardMaterial color="#ffe37e" metalness={0.8} roughness={0.22} emissive="#6f4b00" emissiveIntensity={0.4} />
            </mesh>
          </RigidBody>
        ))}

        {pockets.map((pocket) => (
          <RigidBody key={pocket.id} type="fixed" colliders={false} position={[pocket.x, -2.34, 0]}>
            <CuboidCollider
              args={[0.36, 0.09, 0.35]}
              sensor
              onIntersectionEnter={() => {
                onPocketHit(pocket.id);
              }}
            />
            <mesh>
              <boxGeometry args={[0.72, 0.16, 0.18]} />
              <meshStandardMaterial color={pocket.color} emissive={pocket.color} emissiveIntensity={1.4} />
            </mesh>
          </RigidBody>
        ))}

        {balls.map((ball) => (
          <RigidBody
            key={ball.id}
            colliders={false}
            position={[ball.x, 2.92, 0]}
            restitution={0.66}
            friction={0.14}
            linearDamping={0.2}
            angularDamping={0.2}
          >
            <BallCollider args={[0.1]} />
            <mesh castShadow>
              <sphereGeometry args={[0.1, 20, 20]} />
              <meshStandardMaterial color="#ffe8b6" metalness={0.45} roughness={0.24} />
            </mesh>
            <Text
              position={[0, 0, 0.105]}
              fontSize={0.08}
              color="#7f3900"
              anchorX="center"
              anchorY="middle"
            >
              神
            </Text>
          </RigidBody>
        ))}
      </Physics>
    </group>
  );
}
