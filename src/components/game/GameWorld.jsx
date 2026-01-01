import { useMemo } from 'react'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import * as THREE from 'three'
import { resumeData, worldConfig } from '../../data/resumeData'
import Building from './Building'
import Decorations from './Decorations'

// Ground component with retro grid pattern
function Ground() {
  const groundTexture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 512
    const ctx = canvas.getContext('2d')
    
    // Dark background
    ctx.fillStyle = '#1a1a2e'
    ctx.fillRect(0, 0, 512, 512)
    
    // Grid lines
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.15)'
    ctx.lineWidth = 1
    
    for (let i = 0; i <= 512; i += 32) {
      ctx.beginPath()
      ctx.moveTo(i, 0)
      ctx.lineTo(i, 512)
      ctx.stroke()
      
      ctx.beginPath()
      ctx.moveTo(0, i)
      ctx.lineTo(512, i)
      ctx.stroke()
    }
    
    const texture = new THREE.CanvasTexture(canvas)
    texture.wrapS = texture.wrapT = THREE.RepeatWrapping
    texture.repeat.set(20, 20)
    return texture
  }, [])

  return (
    <RigidBody type="fixed" friction={1} restitution={0}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow position={[0, 0, 0]}>
        <planeGeometry args={[worldConfig.groundSize, worldConfig.groundSize]} />
        <meshStandardMaterial 
          map={groundTexture}
          color="#1a1a2e"
          metalness={0.1}
          roughness={0.9}
        />
      </mesh>
    </RigidBody>
  )
}

// Road segment
function Road({ from, to }) {
  const [x1, z1] = from
  const [x2, z2] = to
  
  const length = Math.sqrt((x2 - x1) ** 2 + (z2 - z1) ** 2)
  const angle = Math.atan2(z2 - z1, x2 - x1)
  const centerX = (x1 + x2) / 2
  const centerZ = (z1 + z2) / 2
  
  return (
    <group position={[centerX, 0.05, centerZ]} rotation={[0, -angle + Math.PI / 2, 0]}>
      {/* Main road surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[worldConfig.roadWidth, length]} />
        <meshStandardMaterial 
          color="#2a2a3e"
          metalness={0.2}
          roughness={0.8}
        />
      </mesh>
      
      {/* Road markings - center dashed line */}
      {Array.from({ length: Math.floor(length / 4) }).map((_, i) => (
        <mesh 
          key={i} 
          position={[0, 0.03, -length/2 + i * 4 + 2]} 
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.3, 2]} />
          <meshStandardMaterial 
            color="#ffff00"
            emissive="#ffff00"
            emissiveIntensity={0.3}
          />
        </mesh>
      ))}
      
      {/* Road edges - glowing lines */}
      <mesh position={[worldConfig.roadWidth / 2 - 0.2, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.2, length]} />
        <meshStandardMaterial 
          color="#39ff14"
          emissive="#39ff14"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh position={[-worldConfig.roadWidth / 2 + 0.2, 0.04, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.2, length]} />
        <meshStandardMaterial 
          color="#39ff14"
          emissive="#39ff14"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  )
}

// Spawn platform with starting area decoration
function SpawnPlatform() {
  return (
    <group position={[0, 0, 0]}>
      {/* Center platform */}
      <mesh position={[0, 0.08, 0]} receiveShadow>
        <cylinderGeometry args={[8, 8, 0.15, 32]} />
        <meshStandardMaterial 
          color="#2a2a4e"
          metalness={0.3}
          roughness={0.7}
        />
      </mesh>
      
      {/* Glowing ring */}
      <mesh position={[0, 0.16, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[7.5, 8, 32]} />
        <meshStandardMaterial 
          color="#39ff14"
          emissive="#39ff14"
          emissiveIntensity={1}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Inner rings */}
      <mesh position={[0, 0.17, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[5, 5.2, 32]} />
        <meshStandardMaterial 
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
      
      {/* Direction arrows */}
      {[0, Math.PI / 2, Math.PI, -Math.PI / 2].map((rotation, i) => (
        <mesh 
          key={i} 
          position={[Math.sin(rotation) * 6, 0.11, Math.cos(rotation) * 6]}
          rotation={[-Math.PI / 2, 0, rotation]}
        >
          <coneGeometry args={[0.5, 1.5, 3]} />
          <meshStandardMaterial 
            color="#ff6600"
            emissive="#ff6600"
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  )
}

// World boundary walls (invisible)
function WorldBoundaries() {
  const size = worldConfig.groundSize / 2
  const height = 10
  
  return (
    <>
      {/* North wall */}
      <RigidBody type="fixed" position={[0, height / 2, -size]}>
        <CuboidCollider args={[size, height, 1]} />
      </RigidBody>
      {/* South wall */}
      <RigidBody type="fixed" position={[0, height / 2, size]}>
        <CuboidCollider args={[size, height, 1]} />
      </RigidBody>
      {/* East wall */}
      <RigidBody type="fixed" position={[size, height / 2, 0]}>
        <CuboidCollider args={[1, height, size]} />
      </RigidBody>
      {/* West wall */}
      <RigidBody type="fixed" position={[-size, height / 2, 0]}>
        <CuboidCollider args={[1, height, size]} />
      </RigidBody>
    </>
  )
}

export default function GameWorld() {
  return (
    <group>
      {/* Ground plane */}
      <Ground />
      
      {/* Spawn platform */}
      <SpawnPlatform />
      
      {/* Roads connecting buildings */}
      {worldConfig.roads.map((road, i) => (
        <Road key={i} from={road.from} to={road.to} />
      ))}
      
      {/* Resume section buildings */}
      {resumeData.sections.map((section) => (
        <Building key={section.id} section={section} />
      ))}
      
      {/* Decorations (lamps, trees, etc.) */}
      <Decorations />
      
      {/* World boundaries */}
      <WorldBoundaries />
      
      {/* Ambient particles / stars */}
      <Stars />
    </group>
  )
}

// Background stars for atmosphere
function Stars() {
  const starPositions = useMemo(() => {
    const positions = []
    for (let i = 0; i < 200; i++) {
      positions.push([
        (Math.random() - 0.5) * 200,
        Math.random() * 50 + 20,
        (Math.random() - 0.5) * 200
      ])
    }
    return positions
  }, [])

  return (
    <group>
      {starPositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.1 + Math.random() * 0.1, 4, 4]} />
          <meshBasicMaterial 
            color={i % 3 === 0 ? "#39ff14" : i % 3 === 1 ? "#00ffff" : "#ffffff"} 
          />
        </mesh>
      ))}
    </group>
  )
}

