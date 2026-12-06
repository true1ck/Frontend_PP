'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

type ThemeMode = 'dark' | 'light';

function NetworkSphere({ theme = 'dark' }: { theme?: ThemeMode }) {
  const isLight = theme === 'light';
  const sphereRef = useRef<THREE.Group>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const nodesRef = useRef<THREE.Points>(null);

  // Create network nodes on sphere surface
  const { nodePositions, connections } = useMemo(() => {
    const nodes: THREE.Vector3[] = [];
    const nodeCount = 50;

    // Golden-angle Fibonacci distribution for uniform sphere nodes
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;

      nodes.push(new THREE.Vector3(x * 4, y * 4, z * 4));
    }

    const linePositions: number[] = [];
    const maxDistance = 1.3;
    const maxConnectionsPerNode = 4;

    for (let i = 0; i < nodes.length; i++) {
      const nearbyNodes: { distance: number; index: number }[] = [];

      for (let j = i + 1; j < nodes.length; j++) {
        const distance = nodes[i].distanceTo(nodes[j]);
        if (distance < maxDistance) {
          nearbyNodes.push({ distance, index: j });
        }
      }

      nearbyNodes.sort((a, b) => a.distance - b.distance);
      const connectionsToAdd = Math.min(maxConnectionsPerNode, nearbyNodes.length);

      for (let k = 0; k < connectionsToAdd; k++) {
        const j = nearbyNodes[k].index;
        linePositions.push(
          nodes[i].x, nodes[i].y, nodes[i].z,
          nodes[j].x, nodes[j].y, nodes[j].z
        );
      }
    }

    const nodePositions = new Float32Array(nodes.flatMap(v => [v.x, v.y, v.z]));

    return {
      nodePositions,
      connections: new Float32Array(linePositions)
    };
  }, []);

  const dotTexture = useMemo(() => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
      grad.addColorStop(0, 'rgba(255,255,255,1)');
      grad.addColorStop(0.55, 'rgba(255,255,255,0.85)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);
    }
    return new THREE.CanvasTexture(canvas);
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    if (sphereRef.current) {
      sphereRef.current.rotation.y = time * 0.15;
      sphereRef.current.rotation.x = Math.sin(time * 0.1) * 0.1;
    }

    if (nodesRef.current) {
      const material = nodesRef.current.material as THREE.PointsMaterial;
      material.opacity = (isLight ? 0.62 : 0.8) + Math.sin(time * 2) * (isLight ? 0.12 : 0.2);
    }

    if (linesRef.current) {
      const material = linesRef.current.material as THREE.LineBasicMaterial;
      material.opacity = (isLight ? 0.24 : 0.3) + Math.sin(time * 1.5) * 0.08;
    }
  });

  return (
    <group ref={sphereRef}>
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[connections, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          color={isLight ? '#0891b2' : '#06b6d4'}
          transparent
          opacity={isLight ? 0.24 : 0.4}
          linewidth={1}
        />
      </lineSegments>

      <points ref={nodesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={isLight ? 0.2 : 0.19}
          map={dotTexture}
          alphaTest={0.02}
          color={isLight ? '#0284c7' : '#22d3ee'}
          transparent
          opacity={isLight ? 0.72 : 0.92}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      <mesh>
        <sphereGeometry args={[3.8, 32, 32]} />
        <meshStandardMaterial
          color={isLight ? '#bae6fd' : '#1e40af'}
          transparent
          opacity={isLight ? 0.04 : 0.15}
          emissive={isLight ? '#38bdf8' : '#3b82f6'}
          emissiveIntensity={isLight ? 0.1 : 0.3}
          wireframe={false}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[3.85, 24, 24]} />
        <meshBasicMaterial
          color={isLight ? '#0284c7' : '#3b82f6'}
          transparent
          opacity={isLight ? 0.05 : 0.1}
          wireframe
        />
      </mesh>

      <pointLight position={[5, 5, 5]} intensity={1.5} color="#06b6d4" />
      <pointLight position={[-5, -5, -5]} intensity={1} color="#3b82f6" />
      <ambientLight intensity={isLight ? 0.6 : 0.3} />
    </group>
  );
}

const TechSphere = ({ theme = 'dark' }: { theme?: ThemeMode }) => {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ background: 'transparent', width: '100%', height: '94%' }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 2]}
    >
      <NetworkSphere theme={theme} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.8}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />
    </Canvas>
  );
};

export default TechSphere;
