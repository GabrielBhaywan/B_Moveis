import React, { Suspense, useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, ContactShadows, Environment, Lightformer, Float, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { WebGLErrorBoundary } from './WebGLErrorBoundary';
import { useReducedMotion, useIsMobile } from '../../hooks/useMediaQuery';

function SofaModel({ pointerRef }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetRotY = -0.35 + (pointerRef.current.x * 0.22);
    const targetRotX = 0.05 + (pointerRef.current.y * 0.08);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY + Math.sin(t * 0.45) * 0.04, delta * 3);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 3);
  });

  const fabricColor = '#EFECE6';
  const woodColor = '#4A3123';
  const redAccent = '#B81D29';

  return (
    <Float speed={1.4} rotationIntensity={0.08} floatIntensity={0.22}>
      <group ref={groupRef} position={[0, -0.25, 0]} scale={1.08}>
        {/* Walnut wood base frame */}
        <RoundedBox args={[3.15, 0.14, 1.12]} radius={0.04} smoothness={4} position={[0, 0.25, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={woodColor} roughness={0.42} metalness={0.08} />
        </RoundedBox>

        {/* 4 Tapered wood legs */}
        {[
          [-1.42, 0.09, 0.44],
          [1.42, 0.09, 0.44],
          [-1.42, 0.09, -0.44],
          [1.42, 0.09, -0.44],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos} castShadow>
            <cylinderGeometry args={[0.04, 0.025, 0.28, 16]} />
            <meshStandardMaterial color={woodColor} roughness={0.38} />
          </mesh>
        ))}

        {/* Main upholstered deck */}
        <RoundedBox args={[3.06, 0.24, 1.06]} radius={0.08} smoothness={4} position={[0, 0.41, 0]} castShadow receiveShadow>
          <meshStandardMaterial color={fabricColor} roughness={0.86} metalness={0.02} />
        </RoundedBox>

        {/* 3 Seat cushions */}
        {[-0.95, 0, 0.95].map((x, idx) => (
          <RoundedBox
            key={idx}
            args={[0.92, 0.22, 0.96]}
            radius={0.08}
            smoothness={4}
            position={[x, 0.57, 0.06]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#F5F3EE" roughness={0.88} metalness={0.02} />
          </RoundedBox>
        ))}

        {/* Backrest frame */}
        <RoundedBox args={[3.08, 0.72, 0.22]} radius={0.08} smoothness={4} position={[0, 0.78, -0.43]} castShadow receiveShadow>
          <meshStandardMaterial color={fabricColor} roughness={0.86} />
        </RoundedBox>

        {/* 3 Backrest cushions */}
        {[-0.94, 0, 0.94].map((x, idx) => (
          <RoundedBox
            key={idx}
            args={[0.9, 0.56, 0.22]}
            radius={0.09}
            smoothness={4}
            position={[x, 0.88, -0.26]}
            rotation={[-0.12, 0, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color="#F7F5F0" roughness={0.9} />
          </RoundedBox>
        ))}

        {/* Left & Right Armrests */}
        {[-1.47, 1.47].map((x, idx) => (
          <RoundedBox
            key={idx}
            args={[0.22, 0.62, 1.06]}
            radius={0.08}
            smoothness={4}
            position={[x, 0.62, 0]}
            castShadow
            receiveShadow
          >
            <meshStandardMaterial color={fabricColor} roughness={0.86} />
          </RoundedBox>
        ))}

        {/* Signature B Móveis Crimson Accent Pillow */}
        <RoundedBox
          args={[0.48, 0.34, 0.14]}
          radius={0.06}
          smoothness={4}
          position={[0.95, 0.82, -0.05]}
          rotation={[-0.22, -0.28, 0.08]}
          castShadow
        >
          <meshStandardMaterial color={redAccent} roughness={0.72} metalness={0.05} />
        </RoundedBox>

        {/* Decorative floating crimson sphere accent */}
        <mesh position={[-1.95, 1.15, -0.35]} castShadow>
          <sphereGeometry args={[0.14, 32, 32]} />
          <meshStandardMaterial color="#C81E2B" roughness={0.18} metalness={0.65} />
        </mesh>
      </group>
    </Float>
  );
}

function HeroFallback() {
  return (
    <div className="hero-3d-fallback">
      <img
        src="/images/products/sofa-boucle.jpg"
        alt="Sofá Bouclé Premium B Móveis"
        className="hero-3d-fallback__img"
      />
    </div>
  );
}

export function HeroSofaScene() {
  const containerRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });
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

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  if (!webglSupported || reducedMotion) {
    return <HeroFallback />;
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      style={{ width: '100%', height: '100%', minHeight: isMobile ? '300px' : '440px', touchAction: 'pan-y' }}
      aria-label="Visualização 3D interativa de sofá B Móveis. Arraste para girar."
    >
      <WebGLErrorBoundary fallback={<HeroFallback />}>
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.5] : [1, 2]}
          camera={{ position: [0.4, 1.4, 4.3], fov: 38 }}
          frameloop={inView ? 'always' : 'demand'}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.65} />
            <directionalLight
              position={[4, 6, 4]}
              intensity={1.55}
              castShadow={!isMobile}
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <spotLight position={[-4, 3, -2]} intensity={1.1} color="#C81E2B" angle={0.5} penumbra={1} />

            <SofaModel pointerRef={pointerRef} />

            <ContactShadows
              position={[0, -0.25, 0]}
              opacity={0.48}
              scale={7}
              blur={2.4}
              far={2.5}
              color="#050507"
            />

            <Environment resolution={128}>
              <Lightformer form="rect" intensity={2} position={[0, 5, 2]} scale={[8, 4, 1]} color="#FFFFFF" />
              <Lightformer form="circle" intensity={1.4} position={[-5, 2, -2]} scale={3} color="#C81E2B" />
              <Lightformer form="rect" intensity={1.1} position={[5, 2, 0]} scale={[4, 4, 1]} color="#F6EFE6" />
            </Environment>

            <OrbitControls
              enableZoom={false}
              enablePan={false}
              minPolarAngle={Math.PI / 3}
              maxPolarAngle={Math.PI / 2.05}
              autoRotate={false}
              dampingFactor={0.07}
              enableDamping
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
