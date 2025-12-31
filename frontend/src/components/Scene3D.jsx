import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function RotatingText3D() {
  const meshRef = useRef();
  const particlesRef = useRef();

  // Create particles
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < 500; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = (Math.random() - 0.5) * 20;
      const z = (Math.random() - 0.5) * 20;
      temp.push(x, y, z);
    }
    return new Float32Array(temp);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.3;
      meshRef.current.rotation.x = Math.sin(time * 0.2) * 0.2;
      meshRef.current.position.y = Math.sin(time * 0.5) * 0.5;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y = time * 0.1;
    }
  });

  return (
    <>
      {/* Main 3D Number */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <torusGeometry args={[2, 0.6, 16, 100]} />
        <meshStandardMaterial
          color="#FFD700"
          metalness={0.8}
          roughness={0.2}
          emissive="#FFD700"
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attachObject={['attributes', 'position']}
            count={particles.length / 3}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#4FC3F7"
          transparent
          opacity={0.6}
          sizeAttenuation
        />
      </points>

      {/* Lights */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#FFD700" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4FC3F7" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#FFD700"
      />
    </>
  );
}

const Scene3D = () => {
  return (
    <div className="canvas-container">
      <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
        <RotatingText3D />
      </Canvas>
    </div>
  );
};

export default Scene3D;