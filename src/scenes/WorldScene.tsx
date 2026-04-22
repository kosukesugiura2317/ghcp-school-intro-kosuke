import { Environment, Float, MeshTransmissionMaterial, Stars } from '@react-three/drei';

type WorldSceneProps = {
  reducedMotion: boolean;
};

type FloatingGemProps = {
  position: [number, number, number];
  scale: number;
  color: string;
  torus?: boolean;
  reducedMotion: boolean;
};

function FloatingGem({ position, scale, color, torus, reducedMotion }: FloatingGemProps) {
  return (
    <Float
      speed={reducedMotion ? 0 : 0.8}
      rotationIntensity={reducedMotion ? 0 : 1.2}
      floatIntensity={reducedMotion ? 0 : 1.1}
    >
      <mesh position={position} castShadow>
        {torus ? (
          <torusKnotGeometry args={[0.48 * scale, 0.14 * scale, 110, 18]} />
        ) : (
          <icosahedronGeometry args={[0.64 * scale, 1]} />
        )}
        <MeshTransmissionMaterial
          color={color}
          roughness={0.08}
          thickness={0.28}
          transmission={0.95}
          ior={1.18}
          chromaticAberration={0.04}
          backside
        />
      </mesh>
    </Float>
  );
}

export function WorldScene({ reducedMotion }: WorldSceneProps) {
  return (
    <>
      <fog attach="fog" args={['#0f2a22', 7, 24]} />

      <hemisphereLight intensity={0.35} color="#fff1cd" groundColor="#10211a" />
      <directionalLight
        castShadow
        intensity={1.3}
        color="#ffe2bf"
        position={[8, 9, 5]}
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight intensity={1.1} color="#cb6136" position={[-4, 3, 2]} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]} receiveShadow>
        <planeGeometry args={[46, 46, 60, 60]} />
        <meshStandardMaterial color="#24543f" roughness={0.95} metalness={0.08} />
      </mesh>

      <mesh position={[0, -1.35, -2.8]} receiveShadow>
        <coneGeometry args={[2.2, 3.2, 5]} />
        <meshStandardMaterial color="#2f624a" roughness={0.92} />
      </mesh>
      <mesh position={[2.3, -1.5, -3.4]} receiveShadow>
        <coneGeometry args={[1.7, 2.6, 5]} />
        <meshStandardMaterial color="#325e49" roughness={0.96} />
      </mesh>
      <mesh position={[-2.7, -1.45, -3.7]} receiveShadow>
        <coneGeometry args={[1.9, 2.9, 5]} />
        <meshStandardMaterial color="#29543f" roughness={0.93} />
      </mesh>

      <FloatingGem position={[0, 1.9, -0.2]} scale={1.35} color="#9de2ff" reducedMotion={reducedMotion} torus />
      <FloatingGem position={[3.1, 1.3, -0.9]} scale={0.88} color="#ffcfa6" reducedMotion={reducedMotion} />
      <FloatingGem position={[-3.4, 1.1, -0.5]} scale={0.95} color="#b0f2c4" reducedMotion={reducedMotion} />

      <Stars
        radius={34}
        depth={22}
        count={780}
        factor={2.1}
        saturation={0}
        fade
        speed={reducedMotion ? 0 : 0.45}
      />

      <Environment preset="sunset" />
    </>
  );
}
