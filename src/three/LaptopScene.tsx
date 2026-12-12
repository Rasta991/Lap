import { Suspense, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Laptop } from './Laptop';
import { DeskEnvironment } from './DeskEnvironment';

const CLOSED_POS = new THREE.Vector3(0, 1.6, 4.2);
const OPEN_POS = new THREE.Vector3(0, 2.4, 2.6);

function CameraRig({ openAmount, focus }: { openAmount: number; focus: boolean }) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3());
  useFrame((_, delta) => {
    const base = focus ? OPEN_POS : CLOSED_POS;
    target.current.copy(base);
    if (openAmount > 0 && openAmount < 1 && focus) {
      target.current.lerpVectors(CLOSED_POS, OPEN_POS, openAmount);
    }
    camera.position.lerp(target.current, Math.min(1, delta * 2.2));
    camera.lookAt(0, focus ? 0.9 : 0.1, 0);
  });
  return null;
}

export function LaptopScene({
  openAmount,
  focus,
  onTap,
}: {
  openAmount: number;
  focus: boolean;
  onTap: () => void;
}) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [0, 1.6, 4.2], fov: 42 }}
      gl={{ antialias: true, alpha: false }}
      onPointerDown={(e) => {
        e.stopPropagation();
        onTap();
      }}
      style={{ touchAction: "manipulation" }}
    >
      <color attach="background" args={["#05070a"]} />
      <fog attach="fog" args={["#05070a", 6, 14]} />
      <ambientLight intensity={0.25} />
      <spotLight position={[3, 6, 3]} angle={0.5} penumbra={0.8} intensity={40} color="#e8e4d8" castShadow />
      <pointLight position={[-3, 2, 2]} intensity={8} color="#3b82f6" />
      <pointLight position={[3, 1, -2]} intensity={5} color="#f59e0b" />
      <Suspense fallback={null}>
        <DeskEnvironment />
        <Laptop openAmount={openAmount} />
      </Suspense>
      <CameraRig openAmount={openAmount} focus={focus} />
    </Canvas>
  );
}