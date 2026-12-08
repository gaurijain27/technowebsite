import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

interface ScrollChoreographedCoreProps {
  progressRef: React.MutableRefObject<number>;
}

export const ScrollChoreographedCore: React.FC<ScrollChoreographedCoreProps> = ({ progressRef }) => {
  const masterGroupRef = useRef<THREE.Group>(null);
  const coreMeshRef = useRef<THREE.Mesh>(null);
  const innerLightRef = useRef<THREE.Mesh>(null);
  const nodesGroupRef = useRef<THREE.Group>(null);

  // Nodes definition
  const nodes = useMemo(
    () => [
      { id: 'n1', radius: 2.5, speed: 0.6, yOffset: 0.8, color: '#A9C9B2', size: 0.28, type: 'octahedron' },
      { id: 'n2', radius: 3.2, speed: -0.45, yOffset: -0.6, color: '#B8ADEA', size: 0.35, type: 'dodecahedron' },
      { id: 'n3', radius: 2.8, speed: 0.35, yOffset: 1.2, color: '#F1C8A8', size: 0.22, type: 'tetrahedron' },
      { id: 'n4', radius: 3.6, speed: -0.55, yOffset: -1.1, color: '#DCE9DD', size: 0.26, type: 'icosahedron' },
      { id: 'n5', radius: 2.2, speed: 0.7, yOffset: -0.3, color: '#315B4C', size: 0.2, type: 'octahedron' },
      { id: 'n6', radius: 3.0, speed: -0.3, yOffset: 0.5, color: '#B8ADEA', size: 0.3, type: 'dodecahedron' },
    ],
    []
  );

  // Buffer geometries for filaments
  const filamentGeometries = useMemo(() => {
    return nodes.map(() => {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 0, 0, 0]), 3));
      return geo;
    });
  }, [nodes]);

  const filamentLines = useMemo(() => {
    return nodes.map((node, i) => {
      const mat = new THREE.LineBasicMaterial({
        color: node.color,
        transparent: true,
        opacity: 0.3,
      });
      return new THREE.Line(filamentGeometries[i], mat);
    });
  }, [nodes, filamentGeometries]);

  useFrame((state) => {
    const p = Math.max(0, Math.min(1, progressRef.current));
    const t = state.clock.getElapsedTime();

    // Natural gentle rotation + mouse tilt
    const mouseX = state.pointer.x * 0.2;
    const mouseY = state.pointer.y * 0.15;

    // --- State Transitions based on Scroll Progress p ---
    // State A: 0.0 - 0.35 (Discovery to Connection)
    // State B: 0.35 - 0.70 (Connection to Exploration)
    // State C & D: 0.70 - 1.0 (Exploration to Creation & Motif Docking)

    let camZ = 7.2;
    let camY = 0;
    let coreScale = 1.0;
    let nodeRadiusFactor = 1.0;
    let lineOpacity = 0.3;
    let groupX = 0.8; // positioned center-right per brief
    let groupY = 0;

    if (p <= 0.35) {
      // Progress segment 0 -> 1
      const seg = p / 0.35;
      camZ = THREE.MathUtils.lerp(7.2, 4.8, seg);
      nodeRadiusFactor = THREE.MathUtils.lerp(1.0, 0.65, seg);
      lineOpacity = THREE.MathUtils.lerp(0.3, 0.75, seg);
      groupX = THREE.MathUtils.lerp(0.8, 0.0, seg);
    } else if (p <= 0.7) {
      // Exploration segment: core expands, camera pushes through
      const seg = (p - 0.35) / 0.35;
      camZ = THREE.MathUtils.lerp(4.8, 1.2, seg);
      coreScale = THREE.MathUtils.lerp(1.0, 3.2, seg);
      nodeRadiusFactor = THREE.MathUtils.lerp(0.65, 2.5, seg);
      lineOpacity = THREE.MathUtils.lerp(0.75, 0.1, seg);
      groupX = 0;
    } else {
      // Creation segment: emerges into clean environment, docks into smaller motif
      const seg = (p - 0.7) / 0.3;
      camZ = THREE.MathUtils.lerp(1.2, 5.0, seg);
      coreScale = THREE.MathUtils.lerp(3.2, 0.45, seg);
      nodeRadiusFactor = THREE.MathUtils.lerp(2.5, 0.9, seg);
      lineOpacity = THREE.MathUtils.lerp(0.1, 0.4, seg);
      groupX = THREE.MathUtils.lerp(0.0, 2.2, seg); // Moves to top right corner
      groupY = THREE.MathUtils.lerp(0.0, 1.2, seg);
    }

    // Apply Camera transforms
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, camZ, 0.1);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, camY, 0.1);

    // Apply Group transforms
    if (masterGroupRef.current) {
      masterGroupRef.current.position.x = groupX;
      masterGroupRef.current.position.y = groupY;
      masterGroupRef.current.rotation.y = t * 0.12 + p * Math.PI * 1.5 + mouseX;
      masterGroupRef.current.rotation.x = mouseY + p * 0.4;
    }

    // Apply Core Scale & Pulse
    if (coreMeshRef.current) {
      const pulse = 1 + Math.sin(t * 1.8) * 0.025;
      const s = coreScale * pulse;
      coreMeshRef.current.scale.set(s, s, s);
    }

    if (innerLightRef.current) {
      const s = coreScale * 0.45;
      innerLightRef.current.scale.set(s, s, s);
    }

    // Update nodes & filaments
    if (nodesGroupRef.current) {
      nodes.forEach((node, i) => {
        const mesh = nodesGroupRef.current?.children[i] as THREE.Mesh;
        if (!mesh) return;

        const angle = t * node.speed + i * ((Math.PI * 2) / nodes.length);
        const r = node.radius * nodeRadiusFactor;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        const y = node.yOffset * nodeRadiusFactor + Math.sin(t * 1.5 + i) * 0.2;

        mesh.position.set(x, y, z);
        mesh.rotation.x += 0.01;
        mesh.rotation.y += 0.012;

        // Update filament coordinates
        const line = filamentLines[i];
        if (line) {
          (line.material as THREE.LineBasicMaterial).opacity = lineOpacity;
          const pos = line.geometry.attributes.position as THREE.BufferAttribute;
          pos.setXYZ(0, 0, 0, 0);
          pos.setXYZ(1, x, y, z);
          pos.needsUpdate = true;
        }
      });
    }
  });

  return (
    <group ref={masterGroupRef}>
      {/* Studio Lighting */}
      <ambientLight intensity={0.7} />
      <directionalLight position={[10, 10, 5]} intensity={1.3} color="#FFFFFF" />
      <directionalLight position={[-10, -5, -5]} intensity={0.5} color="#A9C9B2" />
      <pointLight position={[0, 0, 0]} intensity={2.2} color="#B8ADEA" distance={10} />

      {/* Central Translucent Glass Sphere */}
      <mesh ref={coreMeshRef}>
        <sphereGeometry args={[1.35, 48, 48]} />
        <meshPhysicalMaterial
          color="#A9C9B2"
          transmission={0.88}
          roughness={0.12}
          thickness={1.6}
          ior={1.42}
          reflectivity={0.65}
          clearcoat={0.9}
          attenuationColor="#DCE9DD"
          attenuationDistance={1.8}
        />
      </mesh>

      {/* Internal Core Light */}
      <mesh ref={innerLightRef}>
        <sphereGeometry args={[0.5, 20, 20]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#B8ADEA"
          emissiveIntensity={1.2}
          roughness={0.2}
        />
      </mesh>

      {/* Orbiting Satellite Nodes */}
      <group ref={nodesGroupRef}>
        {nodes.map((node) => (
          <mesh key={node.id}>
            {node.type === 'octahedron' && <octahedronGeometry args={[node.size, 0]} />}
            {node.type === 'dodecahedron' && <dodecahedronGeometry args={[node.size, 0]} />}
            {node.type === 'tetrahedron' && <tetrahedronGeometry args={[node.size, 0]} />}
            {node.type === 'icosahedron' && <icosahedronGeometry args={[node.size, 0]} />}
            <meshPhysicalMaterial
              color={node.color}
              roughness={0.25}
              transmission={0.7}
              thickness={0.8}
              emissive={node.color}
              emissiveIntensity={0.2}
            />
          </mesh>
        ))}
      </group>

      {/* Filaments */}
      {filamentLines.map((line, idx) => (
        <primitive key={idx} object={line} />
      ))}
    </group>
  );
};
