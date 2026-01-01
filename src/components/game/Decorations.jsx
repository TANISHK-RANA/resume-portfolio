import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { worldConfig } from '../../data/resumeData'

// Retro-style street lamp
function StreetLamp({ position }) {
  const lightRef = useRef()
  
  useFrame((state) => {
    if (lightRef.current) {
      // Subtle flicker effect
      lightRef.current.intensity = 1 + Math.sin(state.clock.elapsedTime * 10 + position[0]) * 0.1
    }
  })
  
  return (
    <group position={position}>
      {/* Pole */}
      <mesh position={[0, 3, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 6, 8]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Arm */}
      <mesh position={[0.8, 5.5, 0]} rotation={[0, 0, -0.3]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.8, 6]} />
        <meshStandardMaterial color="#333333" metalness={0.8} roughness={0.3} />
      </mesh>
      
      {/* Lamp head */}
      <mesh position={[1.5, 5.3, 0]} castShadow>
        <boxGeometry args={[0.8, 0.5, 0.5]} />
        <meshStandardMaterial color="#222222" metalness={0.5} roughness={0.5} />
      </mesh>
      
      {/* Light bulb */}
      <mesh position={[1.5, 5, 0]}>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial 
          color="#ffff00"
          emissive="#ffff00"
          emissiveIntensity={2}
        />
      </mesh>
      
      {/* Point light */}
      <pointLight 
        ref={lightRef}
        position={[1.5, 4.5, 0]}
        color="#ffdd88"
        intensity={1}
        distance={15}
        castShadow
      />
    </group>
  )
}

// Voxel-style tree
function VoxelTree({ position }) {
  const treeRef = useRef()
  
  useFrame((state) => {
    if (treeRef.current) {
      // Gentle swaying
      treeRef.current.rotation.z = Math.sin(state.clock.elapsedTime + position[0]) * 0.02
    }
  })
  
  // Random tree variations
  const variation = useMemo(() => ({
    trunkHeight: 2 + Math.random() * 2,
    foliageSize: 2 + Math.random() * 1.5,
    foliageLayers: 2 + Math.floor(Math.random() * 2),
    hue: 0.3 + Math.random() * 0.1
  }), [])
  
  const foliageColor = new THREE.Color().setHSL(variation.hue, 0.8, 0.3)
  
  return (
    <group position={position} ref={treeRef}>
      {/* Trunk */}
      <mesh position={[0, variation.trunkHeight / 2, 0]} castShadow>
        <boxGeometry args={[0.5, variation.trunkHeight, 0.5]} />
        <meshStandardMaterial color="#4a3728" roughness={0.9} />
      </mesh>
      
      {/* Foliage layers (voxel style) */}
      {Array.from({ length: variation.foliageLayers }).map((_, i) => (
        <mesh 
          key={i} 
          position={[0, variation.trunkHeight + i * 1.5 + 1, 0]}
          castShadow
        >
          <boxGeometry args={[
            variation.foliageSize - i * 0.5,
            1.5,
            variation.foliageSize - i * 0.5
          ]} />
          <meshStandardMaterial 
            color={foliageColor} 
            roughness={0.8}
          />
        </mesh>
      ))}
      
      {/* Top point */}
      <mesh position={[0, variation.trunkHeight + variation.foliageLayers * 1.5 + 1.5, 0]} castShadow>
        <coneGeometry args={[0.8, 1.5, 4]} />
        <meshStandardMaterial color={foliageColor} roughness={0.8} />
      </mesh>
    </group>
  )
}

// Glowing crystal decoration
function Crystal({ position, color = "#39ff14" }) {
  const crystalRef = useRef()
  
  useFrame((state) => {
    if (crystalRef.current) {
      crystalRef.current.rotation.y = state.clock.elapsedTime * 0.5
    }
  })
  
  return (
    <group position={position} ref={crystalRef}>
      <mesh position={[0, 1.5, 0]}>
        <octahedronGeometry args={[1]} />
        <meshStandardMaterial 
          color={color}
          emissive={color}
          emissiveIntensity={1}
          transparent
          opacity={0.8}
        />
      </mesh>
      <pointLight position={[0, 1.5, 0]} color={color} intensity={0.5} distance={8} />
    </group>
  )
}

// Barrier / fence section
function Barrier({ position, rotation = 0 }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* Posts */}
      {[-2, 2].map((x) => (
        <mesh key={x} position={[x, 0.5, 0]} castShadow>
          <boxGeometry args={[0.2, 1, 0.2]} />
          <meshStandardMaterial color="#ff6600" metalness={0.5} roughness={0.5} />
        </mesh>
      ))}
      {/* Rail */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <boxGeometry args={[4.5, 0.15, 0.15]} />
        <meshStandardMaterial color="#ffff00" metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Reflector */}
      <mesh position={[0, 0.7, 0.1]}>
        <boxGeometry args={[0.5, 0.3, 0.05]} />
        <meshStandardMaterial 
          color="#ff0000"
          emissive="#ff0000"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  )
}

// Floating arcade-style sign
function ArcadeSign({ position, text }) {
  const signRef = useRef()
  
  useFrame((state) => {
    if (signRef.current) {
      signRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 2) * 0.2
    }
  })
  
  return (
    <group ref={signRef} position={position}>
      {/* Sign backing */}
      <mesh castShadow>
        <boxGeometry args={[6, 2, 0.3]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.3} roughness={0.7} />
      </mesh>
      {/* Neon border */}
      <mesh position={[0, 0, 0.16]}>
        <boxGeometry args={[5.8, 1.8, 0.1]} />
        <meshStandardMaterial 
          color="#39ff14"
          emissive="#39ff14"
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  )
}

export default function Decorations() {
  return (
    <group>
      {/* Street lamps from config */}
      {worldConfig.decorations
        .filter(d => d.type === 'lamp')
        .map((lamp, i) => (
          <StreetLamp key={`lamp-${i}`} position={lamp.position} />
        ))
      }
      
      {/* Trees from config */}
      {worldConfig.decorations
        .filter(d => d.type === 'tree')
        .map((tree, i) => (
          <VoxelTree key={`tree-${i}`} position={tree.position} />
        ))
      }
      
      {/* Additional decorative elements */}
      
      {/* Corner crystals */}
      <Crystal position={[40, 0, 40]} color="#ff00ff" />
      <Crystal position={[-40, 0, 40]} color="#00ffff" />
      <Crystal position={[40, 0, -40]} color="#ffff00" />
      <Crystal position={[-40, 0, -40]} color="#39ff14" />
      
      {/* Entry barriers */}
      <Barrier position={[5, 0, 10]} rotation={Math.PI / 6} />
      <Barrier position={[-5, 0, 10]} rotation={-Math.PI / 6} />
      
      {/* Floating signs near spawn */}
      <ArcadeSign position={[0, 8, -8]} text="EXPLORE" />
    </group>
  )
}

