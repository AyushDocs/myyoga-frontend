'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, MeshDistortMaterial, Float } from '@react-three/drei';
import * as THREE from 'three';

function SkeletonModel({ poseName }: { poseName: string }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.5) * 0.2;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0, 1.5, 0]}>
          <sphereGeometry args={[0.2, 32, 32]} />
          <meshStandardMaterial color="#d4a373" />
        </mesh>
      </Float>

      {/* Simplified Torso */}
      <mesh position={[0, 0.7, 0]}>
        <capsuleGeometry args={[0.15, 0.8, 4, 8]} />
        <meshStandardMaterial color="#4a6741" />
      </mesh>

      {/* Arms for Warrior II Demonstration */}
      {poseName === 'Warrior II' && (
        <>
          <mesh position={[0.6, 1, 0]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.05, 1, 4, 8]} />
            <meshStandardMaterial color="#8da482" />
          </mesh>
          <mesh position={[-0.6, 1, 0]} rotation={[0, 0, Math.PI / 2]}>
            <capsuleGeometry args={[0.05, 1, 4, 8]} />
            <meshStandardMaterial color="#8da482" />
          </mesh>
        </>
      )}

      {/* One Leg for Tree Pose Demonstration */}
      {poseName === 'Tree Pose' && (
        <>
          <mesh position={[0.2, -0.2, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <capsuleGeometry args={[0.06, 0.6, 4, 8]} />
            <meshStandardMaterial color="#8da482" />
          </mesh>
          <mesh position={[-0.1, -0.6, 0]}>
            <capsuleGeometry args={[0.06, 1.2, 4, 8]} />
            <meshStandardMaterial color="#8da482" />
          </mesh>
        </>
      )}
    </group>
  );
}

export function ZenGuru3D({ poseName }: { poseName: string }) {
  return (
    <div className="w-full h-full glass rounded-3xl overflow-hidden shadow-inner">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <spotLight position={[-10, 10, 10]} angle={0.15} penumbra={1} />
        
        <React.Suspense fallback={null}>
          <SkeletonModel poseName={poseName} />
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]}>
            <planeGeometry args={[10, 10]} />
            <MeshDistortMaterial
              color="#f3f1ea"
              speed={2}
              distort={0.2}
              opacity={0.3}
              transparent
            />
          </mesh>
        </React.Suspense>

        <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
