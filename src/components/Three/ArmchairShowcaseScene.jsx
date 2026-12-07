import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, ContactShadows, Environment, Lightformer, Float, OrbitControls } from '@react-three/drei';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import { useReducedMotion, useIsMobile } from '../../hooks/useMediaQuery';

function ArmchairModel({ color }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.35) * 0.18 - 0.3;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.12} floatIntensity={0.28}>
      <group ref={ref} position={[0, -0.35, 0]} scale={1.18}>
        {/* Metal base ring */}
        <mesh position={[0, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.52, 0.025, 16, 48]} />
          <meshStandardMaterial color="#1A1A20" roughness={0.3} metalness={0.8} />
        </mesh>

        {/* 4 Sleek black metal legs */}
        {[
          [-0.36, 0.17, 0.36],
          [0.36, 0.17, 0.36],
          [-0.36, 0.17, -0.36],
          [0.36, 0.17, -0.36],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos} castShadow>
            <cylinderGeometry args={[0.026, 0.016, 0.36, 14]} />
            <meshStandardMaterial color="#15151A" roughness={0.32} metalness={0.85} />
          </mesh>
        ))}

        {/* Deep plush seat */}
        <RoundedBox args={[1.08, 0.28, 1.02]} radius={0.12} smoothness={5} position={[0, 0.5, 0.06]} castShadow receiveShadow>
          <meshStandardMaterial color={color} roughness={0.78} metalness={0.04} />
        </RoundedBox>

        {/* Curved backrest */}
        <mesh position={[0, 0.85, -0.02]} rotation={[0, Math.PI, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.58, 0.56, 0.72, 36, 1, true, -Math.PI * 0.58, Math.PI * 1.16]} />
          <meshStandardMaterial color={color} roughness={0.78} metalness={0.04} side={2} />
        </mesh>

        {/* Thick top rim on backrest */}
        <mesh position={[0, 1.18, -0.04]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <torusGeometry args={[0.57, 0.09, 18, 42, Math.PI * 1.12]} />
          <meshStandardMaterial color={color} roughness={0.78} metalness={0.04} />
        </mesh>
      </group>
    </Float>
  );
}

function ArmchairFallback() {
  return (
    <img
      src="/images/products/poltrona-veludo.jpg"
      alt="Poltrona Curva Carmim B Móveis"
      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '20px' }}
    />
  );
}

export function ArmchairShowcaseScene({ fabricColor = '#9B1D2C' }) {
  const containerRef = useRef(null);
  const [inView, setInView] = useState(true);
  const [webglSupported, setWebglSupported] = useState(true);
  const reducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!webglSupported || reducedMotion) {
    return <ArmchairFallback />;
  }

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', minHeight: isMobile ? '320px' : '420px', touchAction: 'pan-y' }}
      aria-label="Poltrona 3D interativa B Móveis"
    >
      <WebGLErrorBoundary fallback={<ArmchairFallback />}>
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0.6, 1.25, 3.1], fov: 38 }}
          frameloop={inView ? 'always' : 'demand'}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.7} />
            <directionalLight position={[3, 5, 4]} intensity={1.5} castShadow={!isMobile} />
            <pointLight position={[-3, 2, -2]} intensity={1.2} color="#E12534" />

            <ArmchairModel color={fabricColor} />

            <ContactShadows
              position={[0, -0.35, 0]}
              opacity={0.45}
              scale={5}
              blur={2.5}
              far={2}
              color="#0B0B0E"
            />

            <Environment resolution={128}>
              <Lightformer form="rect" intensity={2} position={[0, 5, 2]} scale={[6, 3, 1]} color="#FFFFFF" />
              <Lightformer form="circle" intensity={1.5} position={[-4, 2, -1]} scale={3} color="#C81E2B" />
            </Environment>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 3.2}
              maxPolarAngle={Math.PI / 2}
              enableDamping
              dampingFactor={0.08}
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
