import { useMemo } from 'react';
import * as THREE from 'three';

function makeTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#14161a";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 4000; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const a = Math.random() * 0.045;
    ctx.fillStyle = "rgba(255,255,255," + a + ")";
    ctx.fillRect(x, y, 1.2, 1.2);
  }
  for (let i = 0; i < 24; i++) {
    ctx.strokeStyle = "rgba(255,255,255,0.012)";
    ctx.lineWidth = 1 + Math.random() * 2;
    ctx.beginPath();
    const y = Math.random() * size;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(size / 3, y + 12, (size * 2) / 3, y - 12, size, y);
    ctx.stroke();
  }
  return canvas;
}

export function DeskEnvironment() {
  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(makeTexture());
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(4, 4);
    return t;
  }, []);

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]} receiveShadow>
        <planeGeometry args={[24, 24]} />
        <meshStandardMaterial map={texture} roughness={0.55} metalness={0.4} color="#3a3d44" />
      </mesh>
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 8]} />
        <meshStandardMaterial
          color="#0a0c10"
          roughness={0.15}
          metalness={0.9}
          transparent
          opacity={0.65}
        />
      </mesh>
    </group>
  );
}