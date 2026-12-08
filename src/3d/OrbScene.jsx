import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';

function FurnitureForms(){
  const wood='#9b6a50', fabric='#b51e2a', dark='#2b292a';
  return <group>
    <group position={[-1.28,-.88,.05]} scale={.52}>
      <mesh position={[0,0,0]}><boxGeometry args={[1.25,.2,.62]}/><meshStandardMaterial color={fabric} roughness={.68}/></mesh>
      <mesh position={[0,.34,-.22]}><boxGeometry args={[1.25,.55,.16]}/><meshStandardMaterial color={fabric} roughness={.72}/></mesh>
      <mesh position={[-.55,.22,0]}><boxGeometry args={[.16,.48,.62]}/><meshStandardMaterial color={fabric} roughness={.7}/></mesh>
      <mesh position={[.55,.22,0]}><boxGeometry args={[.16,.48,.62]}/><meshStandardMaterial color={fabric} roughness={.7}/></mesh>
      {[-.47,.47].map(x=><mesh key={x} position={[x,-.16,.18]}><cylinderGeometry args={[.025,.025,.28,12]}/><meshStandardMaterial color={wood} metalness={.2} roughness={.5}/></mesh>)}
    </group>
    <group position={[1.22,-.88,-.05]} scale={.5}>
      <mesh position={[0,.15,0]}><boxGeometry args={[.78,.09,.52]}/><meshStandardMaterial color={wood} roughness={.45}/></mesh>
      {[-.31,.31].flatMap(x=>[-.19,.19].map(z=><mesh key={`${x}-${z}`} position={[x,-.1,z]}><cylinderGeometry args={[.022,.022,.42,10]}/><meshStandardMaterial color={dark} metalness={.45} roughness={.32}/></mesh>))}
      <mesh position={[0,.42,-.12]}><cylinderGeometry args={[.035,.035,.48,12]}/><meshStandardMaterial color={dark} metalness={.5} roughness={.32}/></mesh>
      <mesh position={[0,.68,-.12]}><sphereGeometry args={[.15,24,24]}/><meshStandardMaterial color="#f0d9aa" emissive="#c88942" emissiveIntensity={.75}/></mesh>
    </group>
  </group>
}
function Sculpture(){
  const group=useRef(); const red=useRef(); const pearl=useRef();
  useFrame((state,delta)=>{
    if(!group.current)return;
    const x=(state.pointer.x||0), y=(state.pointer.y||0);
    group.current.rotation.y=THREE.MathUtils.damp(group.current.rotation.y,x*.34,3,delta);
    group.current.rotation.x=THREE.MathUtils.damp(group.current.rotation.x,-y*.18,3,delta);
    group.current.rotation.z+=delta*.05;
    if(red.current) red.current.position.y=.64+Math.sin(state.clock.elapsedTime*1.2)*.12;
    if(pearl.current) pearl.current.position.y=-.68+Math.sin(state.clock.elapsedTime*1.1+1)*.10;
  });
  return <group ref={group}>
    <FurnitureForms/>
    <mesh><torusGeometry args={[1.14,.018,12,120]}/><meshStandardMaterial color="#b81925" metalness={.85} roughness={.2} emissive="#5d0710" emissiveIntensity={.25}/></mesh>
    <mesh rotation={[Math.PI/2,.2,0]}><torusGeometry args={[.82,.012,10,100]}/><meshStandardMaterial color="#ded8d3" metalness={.9} roughness={.18}/></mesh>
    <mesh><sphereGeometry args={[.64,64,64]}/><meshPhysicalMaterial color="#242326" metalness={.78} roughness={.18} clearcoat={1} clearcoatRoughness={.08}/></mesh>
    <mesh ref={red} position={[.8,.64,.05]}><sphereGeometry args={[.27,48,48]}/><meshPhysicalMaterial color="#bd1d2a" metalness={.6} roughness={.16} clearcoat={1}/></mesh>
    <mesh ref={pearl} position={[-.72,-.68,.1]}><sphereGeometry args={[.20,48,48]}/><meshPhysicalMaterial color="#f3eee8" metalness={.62} roughness={.15} clearcoat={1}/></mesh>
    <mesh position={[-.2,.25,.8]}><sphereGeometry args={[.09,32,32]}/><meshStandardMaterial color="#f4c9a1" emissive="#bd4c29" emissiveIntensity={1.4}/></mesh>
  </group>;
}
export default function OrbScene(){return <div className="orb-canvas" aria-label="Escultura abstrata 3D interativa"><Canvas dpr={[1,1.5]} camera={{position:[0,0,4.3],fov:38}} gl={{alpha:true,antialias:true}}><color attach="background" args={['#f6f3f0']}/><ambientLight intensity={1.1}/><directionalLight position={[3,4,5]} intensity={3.4} color="#fff1e8"/><pointLight position={[-3,1,2]} intensity={16} color="#c21e2b"/><Suspense fallback={null}><Float speed={1.25} rotationIntensity={.12} floatIntensity={.18}><Sculpture/></Float><Environment preset="studio"/><ContactShadows position={[0,-1.35,0]} opacity={.16} scale={4} blur={2.6}/></Suspense></Canvas></div>}
