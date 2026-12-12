import { useMemo } from 'react';

const ROWS = [14, 14, 13, 12, 9];
const KEY_W = 0.155;
const KEY_H = 0.155;

export function KeyGrid() {
  const keys = useMemo(() => {
    const result: Array<{ x: number; z: number; w: number }> = [];
    ROWS.forEach((count, row) => {
      const totalW = count * (KEY_W + 0.02);
      const startX = -totalW / 2 + KEY_W / 2 + 0.01;
      for (let i = 0; i < count; i++) {
        const isSpace = row === 4 && i >= 4 && i <= 6;
        result.push({
          x: startX + i * (KEY_W + 0.02),
          z: 0.28 + row * 0.17,
          w: isSpace ? KEY_W * 3.4 : KEY_W,
        });
      }
    });
    return result;
  }, []);

  return (
    <group>
      {keys.map((k, i) => (
        <mesh key={i} position={[k.x, 0.148, k.z]} scale={[k.w / KEY_W, 1, 1]}>
          <boxGeometry args={[KEY_W, 0.012, KEY_H]} />
          <meshStandardMaterial color="#1b1e25" roughness={0.7} metalness={0.4} />
        </mesh>
      ))}
    </group>
  );
}