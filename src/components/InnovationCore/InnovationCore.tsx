import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Html } from '@react-three/drei';
import * as THREE from 'three';

interface InnovationCoreProps {
  interactive?: boolean;
  simplified?: boolean;
  onCoreClick?: () => void;
}

export const InnovationCore: React.FC<InnovationCoreProps> = ({
  interactive = true,
  simplified = false,
  onCoreClick,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const innerGlowRef = useRef<THREE.Mesh>(null);
  const nodesGroupRef = useRef<THREE.Group>(null);

  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);

  // Nodes definition
  const nodeCount = simplified ? 3 : 6;
  const nodes = useMemo(() => {
    const list = [
      { id: 'node-1', radius: 2.5, speed: 0.6, yOffset: 0.8, color: '#A9C9B2', size: 0.28, type: 'octahedron' },
      { id: 'node-2', radius: 3.2, speed: -0.45, yOffset: -0.6, color: '#B8ADEA', size: 0.35, type: 'dodecahedron' },
      { id: 'node-3', radius: 2.8, speed: 0.35, yOffset: 1.2, color: '#F1C8A8', size: 0.22, type: 'tetrahedron' },
      { id: 'node-4', radius: 3.6, speed: -0.55, yOffset: -1.1, color: '#DCE9DD', size: 0.26, type: 'icosahedron' },
      { id: 'node-5', radius: 2.2, speed: 0.7, yOffset: -0.3, color: '#315B4C', size: 0.2, type: 'octahedron' },
      { id: 'node-6', radius: 3.0, speed: -0.3, yOffset: 0.5, color: '#B8ADEA', size: 0.3, type: 'dodecahedron' },
    ];
    return list.slice(0, nodeCount);
  }, [nodeCount]);

  // Clickable reveal tags
  const revealWords = ['BUILD', 'EXPLORE', 'CREATE', 'CONNECT'];

  const handleClick = (e: any) => {
    e.stopPropagation();
    setClicked(!clicked);
    if (onCoreClick) onCoreClick();
  };

  // Continuous animation loop using Three.js clock & pointer lerp
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    // Subtle pointer inertia on the master group
    if (groupRef.current && interactive) {
      const targetRotX = state.pointer.y * 0.2;
      const targetRotY = state.pointer.x * 0.3 + t * 0.08;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, delta * 3);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, delta * 3);
    }

    // Breathing pulse on the central organic sphere
    if (coreRef.current) {
      const pulse = 1 + Math.sin(t * 1.5) * 0.03;
      coreRef.current.scale.set(pulse, pulse, pulse);
    }

    // Inner glowing light pulsation
    if (innerGlowRef.current) {
      const glowScale = 0.95 + Math.cos(t * 2) * 0.05;
      innerGlowRef.current.scale.set(glowScale, glowScale, glowScale);
    }
  });

  return (
    <group ref={groupRef}>
      {/* Studio Lighting Setup */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} color="#FFFFFF" />
      <directionalLight position={[-10, -5, -5]} intensity={0.5} color="#A9C9B2" />
      <pointLight position={[0, 0, 0]} intensity={hovered ? 2.5 : 1.8} color="#B8ADEA" distance={8} />

      {/* Center Translucent Glass Sphere */}
      <mesh
        ref={coreRef}
        onClick={handleClick}
        onPointerOver={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[1.4, simplified ? 24 : 48, simplified ? 24 : 48]} />
        <meshPhysicalMaterial
          color="#A9C9B2"
          transmission={0.85}
          roughness={0.12}
          thickness={1.5}
          ior={1.42}
          reflectivity={0.6}
          clearcoat={0.8}
          clearcoatRoughness={0.1}
          attenuationColor="#DCE9DD"
          attenuationDistance={1.8}
          wireframe={false}
        />
      </mesh>

      {/* Internal Core Light */}
      <mesh ref={innerGlowRef}>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#B8ADEA"
          emissiveIntensity={hovered ? 1.4 : 0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Surrounding Geometric Orbiting Nodes & Filaments */}
      <group ref={nodesGroupRef}>
        {nodes.map((node, i) => (
          <OrbitingNode
            key={node.id}
            index={i}
            node={node}
            interactive={interactive}
            hovered={hovered}
            clicked={clicked}
          />
        ))}
      </group>

      {/* Subtle Orbital Ring */}
      {!simplified && (
        <mesh rotation={[Math.PI / 3, 0, 0]}>
          <ringGeometry args={[2.8, 2.82, 64]} />
          <meshBasicMaterial color="#A9C9B2" transparent opacity={0.25} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Spatial HTML Word Badges revealed on Click */}
      {clicked &&
        revealWords.map((word, idx) => {
          const angle = (idx / revealWords.length) * Math.PI * 2;
          const dist = 2.4;
          return (
            <Html
              key={word}
              position={[Math.cos(angle) * dist, Math.sin(angle) * dist, 0.4]}
              center
              distanceFactor={8}
            >
              <div className="px-2.5 py-1 rounded-full bg-forest text-mint border border-sage/40 text-[10px] font-mono font-bold tracking-widest shadow-xl animate-bounce">
                {word}
              </div>
            </Html>
          );
        })}
    </group>
  );
};

// Orbiting Node with curved filament line back to central core
interface OrbitingNodeProps {
  node: {
    id: string;
    radius: number;
    speed: number;
    yOffset: number;
    color: string;
    size: number;
    type: string;
  };
  index: number;
  interactive: boolean;
  hovered: boolean;
  clicked: boolean;
}

const OrbitingNode: React.FC<OrbitingNodeProps> = ({ node, index, hovered, clicked }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const lineRef = useRef<THREE.Line>(null);

  // Buffer geometry for dynamic filament line
  const lineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array([0, 0, 0, 0, 0, 0]);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const angle = t * node.speed + index * ((Math.PI * 2) / 6);
    const radiusMultiplier = clicked ? 1.25 : 1;
    const currentRadius = node.radius * radiusMultiplier;

    const x = Math.cos(angle) * currentRadius;
    const z = Math.sin(angle) * currentRadius;
    const y = node.yOffset + Math.sin(t * 1.8 + index) * 0.3;

    if (meshRef.current) {
      meshRef.current.position.set(x, y, z);
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.015;
    }

    // Update connecting filament curve coordinates
    if (lineRef.current) {
      const posAttr = lineRef.current.geometry.attributes.position as THREE.BufferAttribute;
      // Start at central origin
      posAttr.setXYZ(0, 0, 0, 0);
      // End at orbiting node
      posAttr.setXYZ(1, x, y, z);
      posAttr.needsUpdate = true;
    }
  });

  return (
    <>
      {/* Node Mesh */}
      <mesh ref={meshRef}>
        {node.type === 'octahedron' && <octahedronGeometry args={[node.size, 0]} />}
        {node.type === 'dodecahedron' && <dodecahedronGeometry args={[node.size, 0]} />}
        {node.type === 'tetrahedron' && <tetrahedronGeometry args={[node.size, 0]} />}
        {node.type === 'icosahedron' && <icosahedronGeometry args={[node.size, 0]} />}
        <meshPhysicalMaterial
          color={node.color}
          roughness={0.2}
          metalness={0.1}
          transmission={0.65}
          thickness={0.8}
          emissive={hovered ? node.color : '#000000'}
          emissiveIntensity={0.25}
        />
      </mesh>

      {/* Connecting Filament line */}
      <primitive
        object={
          new THREE.Line(
            lineGeo,
            new THREE.LineBasicMaterial({
              color: node.color,
              transparent: true,
              opacity: hovered ? 0.6 : 0.25,
            })
          )
        }
        ref={lineRef}
      />
    </>
  );
};
