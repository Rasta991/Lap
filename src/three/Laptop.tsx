import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { KeyGrid } from './KeyGrid';

const ALUMINUM = "#2a2e37";
const GRAPHITE = "#101218";
const GRAPHITE_LIGHT = "#1b1e25";

function ChassisBox({ size, color, roughness = 0.35, metalness = 0.85, position }: { size: [number, number, number]; color: string; roughness?: number; metalness?: number; position: [number, number, number] }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} />
    </mesh>
  );
}

export function Laptop({ openAmount }: { openAmount: number }) {
  const lidRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    if (lidRef.current) {
      lidRef.current.rotation.x = -Math.PI * 0.5 * (1 - openAmount) - 0.03;
    }
    if (glowRef.current) {
      glowRef.current.intensity = openAmount > 0.75 ? 2.4 : 0;
    }
  });

  const lidOpen = openAmount > 0.75;

  return (
    <group>
      <group>
        <ChassisBox size={[3.2, 0.13, 2.1]} color={ALUMINUM} position={[0, 0.065, 0]} />
        <ChassisBox size={[3.1, 0.01, 2.0]} color={GRAPHITE} roughness={0.5} metalness={0.7} position={[0, 0.135, 0.01]} />
        <ChassisBox size={[2.55, 0.005, 0.95]} color="#0c0e13" roughness={0.9} metalness={0.2} position={[0, 0.141, 0.28]} />
        <KeyGrid />
        <ChassisBox size={[1.15, 0.004, 0.62]} color={GRAPHITE_LIGHT} roughness={0.25} metalness={0.8} position={[0, 0.143, -0.62]} />
        {[-1.4, 1.4].map((x) =>
          [-0.9, 0.9].map((z) => (
            <mesh key={'foot' + x + '-' + z} position={[x, -0.01, z]}>
              <cylinderGeometry args={[0.07, 0.07, 0.02, 16]} />
              <meshStandardMaterial color="#0a0a0a" roughness={1} />
            </mesh>
          )),
        )}
      </group>

      <group ref={lidRef} position={[0, 0.13, -1.02]}>
        <ChassisBox size={[3.2, 1.95, 0.09]} color={ALUMINUM} position={[0, 0.975, 0]} />
        <ChassisBox size={[3.0, 1.8, 0.01]} color="#050608" roughness={0.4} metalness={0.3} position={[0, 0.975, 0.048]} />
        <mesh position={[0, 0.975, 0.055]}>
          <planeGeometry args={[2.88, 1.7]} />
          <meshBasicMaterial color={lidOpen ? '#0d2318' : '#020304'} toneMapped={false} />
        </mesh>
        <mesh position={[0, 1.78, 0.058]}>
          <circleGeometry args={[0.015, 12]} />
          <meshBasicMaterial color="#1a1a1a" />
        </mesh>
        <mesh position={[0, 0.975, -0.048]} rotation={[0, Math.PI, 0]}>
          <circleGeometry args={[0.16, 32]} />
          <meshBasicMaterial color={lidOpen ? '#0d2b1e' : '#0a0c10'} />
        </mesh>
      </group>

      <pointLight ref={glowRef} position={[0, 1.2, -0.6]} color="#4ade80" intensity={0} distance={4} />
    </group>
  );
}