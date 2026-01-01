import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, CuboidCollider } from '@react-three/rapier'
import { Text, Float } from '@react-three/drei'
import * as THREE from 'three'
import { useGameStore } from '../../store/gameStore'

// Building type configurations
const buildingConfigs = {
  tower: { width: 5, height: 15, depth: 5 },
  cube: { width: 8, height: 8, depth: 8 },
  skyscraper: { width: 6, height: 20, depth: 6 },
  dome: { width: 10, height: 8, depth: 10 },
  pyramid: { width: 10, height: 12, depth: 10 },
  monument: { width: 4, height: 10, depth: 4 },
  trophy: { width: 5, height: 10, depth: 5 },
  mailbox: { width: 6, height: 8, depth: 6 },
}

// Voxel-style building renderer
function VoxelBuilding({ type, color, isNearby }) {
  const config = buildingConfigs[type] || buildingConfigs.cube
  const glowIntensity = isNearby ? 0.8 : 0.3
  
  // Parse color to THREE.Color for manipulation
  const baseColor = new THREE.Color(color)
  const darkColor = baseColor.clone().multiplyScalar(0.6)
  
  switch (type) {
    case 'tower':
      return (
        <group>
          {/* Main tower body */}
          <mesh position={[0, config.height / 2, 0]} castShadow>
            <boxGeometry args={[config.width, config.height, config.depth]} />
            <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
          </mesh>
          {/* Tower top */}
          <mesh position={[0, config.height + 1.5, 0]} castShadow>
            <coneGeometry args={[config.width / 2, 3, 4]} />
            <meshStandardMaterial color={color} metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Glowing antenna */}
          <mesh position={[0, config.height + 4, 0]}>
            <sphereGeometry args={[0.5, 8, 8]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glowIntensity * 2} />
          </mesh>
          {/* Windows */}
          {Array.from({ length: 4 }).map((_, floor) => (
            <group key={floor} position={[0, floor * 3.5 + 2, 0]}>
              {[-1, 1].map((side) => (
                <mesh key={side} position={[side * 1.5, 0, config.depth / 2 + 0.01]}>
                  <planeGeometry args={[1.5, 2]} />
                  <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.5} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      )
      
    case 'skyscraper':
      return (
        <group>
          {/* Base */}
          <mesh position={[0, 1.5, 0]} castShadow>
            <boxGeometry args={[config.width + 2, 3, config.depth + 2]} />
            <meshStandardMaterial color={darkColor} metalness={0.4} roughness={0.6} />
          </mesh>
          {/* Main body */}
          <mesh position={[0, config.height / 2 + 3, 0]} castShadow>
            <boxGeometry args={[config.width, config.height, config.depth]} />
            <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
          </mesh>
          {/* Top section */}
          <mesh position={[0, config.height + 5, 0]} castShadow>
            <boxGeometry args={[config.width - 2, 4, config.depth - 2]} />
            <meshStandardMaterial color={color} metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Rooftop beacon */}
          <pointLight position={[0, config.height + 8, 0]} color={color} intensity={2} distance={15} />
          {/* Window strips */}
          {Array.from({ length: 8 }).map((_, i) => (
            <mesh key={i} position={[config.width / 2 + 0.01, i * 2.5 + 5, 0]} castShadow>
              <planeGeometry args={[0.1, 2, config.depth - 1]} />
              <meshStandardMaterial color="#00ffff" emissive="#00ffff" emissiveIntensity={0.3} />
            </mesh>
          ))}
        </group>
      )
      
    case 'dome':
      return (
        <group>
          {/* Base */}
          <mesh position={[0, 1, 0]} castShadow>
            <cylinderGeometry args={[config.width / 2 + 1, config.width / 2 + 1, 2, 16]} />
            <meshStandardMaterial color={darkColor} metalness={0.4} roughness={0.6} />
          </mesh>
          {/* Dome */}
          <mesh position={[0, 2, 0]} castShadow>
            <sphereGeometry args={[config.width / 2, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
          </mesh>
          {/* Columns */}
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = (i / 8) * Math.PI * 2
            const x = Math.cos(angle) * (config.width / 2)
            const z = Math.sin(angle) * (config.width / 2)
            return (
              <mesh key={i} position={[x, 2.5, z]} castShadow>
                <cylinderGeometry args={[0.4, 0.4, 5, 8]} />
                <meshStandardMaterial color={color} metalness={0.5} />
              </mesh>
            )
          })}
          {/* Top ornament */}
          <mesh position={[0, config.height, 0]}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glowIntensity} />
          </mesh>
        </group>
      )
      
    case 'pyramid':
      return (
        <group>
          {/* Base platform */}
          <mesh position={[0, 0.5, 0]} castShadow>
            <boxGeometry args={[config.width + 4, 1, config.depth + 4]} />
            <meshStandardMaterial color={darkColor} metalness={0.4} roughness={0.6} />
          </mesh>
          {/* Stepped pyramid */}
          {Array.from({ length: 5 }).map((_, i) => (
            <mesh key={i} position={[0, i * 2 + 2, 0]} castShadow>
              <boxGeometry args={[config.width - i * 1.5, 2, config.depth - i * 1.5]} />
              <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
            </mesh>
          ))}
          {/* Top crystal */}
          <mesh position={[0, config.height, 0]} rotation={[0, Math.PI / 4, 0]}>
            <octahedronGeometry args={[1.5]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glowIntensity * 2} transparent opacity={0.9} />
          </mesh>
          <pointLight position={[0, config.height, 0]} color={color} intensity={3} distance={20} />
        </group>
      )
      
    case 'monument':
      return (
        <group>
          {/* Base */}
          <mesh position={[0, 1, 0]} castShadow>
            <boxGeometry args={[config.width + 2, 2, config.depth + 2]} />
            <meshStandardMaterial color={darkColor} metalness={0.4} roughness={0.6} />
          </mesh>
          {/* Obelisk */}
          <mesh position={[0, config.height / 2 + 2, 0]} castShadow>
            <boxGeometry args={[config.width, config.height, config.depth]} />
            <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
          </mesh>
          {/* Pyramidion top */}
          <mesh position={[0, config.height + 3, 0]} castShadow>
            <coneGeometry args={[config.width / 2, 2, 4]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glowIntensity} metalness={0.7} />
          </mesh>
          {/* Glowing inscriptions */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * (config.width / 2 + 0.01), config.height / 2 + 2, 0]}>
              <planeGeometry args={[0.1, config.height - 2]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
            </mesh>
          ))}
        </group>
      )
      
    case 'trophy':
      return (
        <group>
          {/* Pedestal base */}
          <mesh position={[0, 1, 0]} castShadow>
            <boxGeometry args={[config.width + 2, 2, config.depth + 2]} />
            <meshStandardMaterial color={darkColor} metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Pedestal column */}
          <mesh position={[0, 4, 0]} castShadow>
            <cylinderGeometry args={[1.5, 2, 4, 8]} />
            <meshStandardMaterial color={darkColor} metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Trophy cup */}
          <mesh position={[0, 7.5, 0]} castShadow>
            <cylinderGeometry args={[2.5, 1.5, 3, 16]} />
            <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
          </mesh>
          {/* Trophy handles */}
          {[-1, 1].map((side) => (
            <mesh key={side} position={[side * 3, 7.5, 0]} rotation={[0, 0, side * 0.3]} castShadow>
              <torusGeometry args={[1, 0.3, 8, 16, Math.PI]} />
              <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
            </mesh>
          ))}
          {/* Star on top */}
          <mesh position={[0, 10, 0]}>
            <octahedronGeometry args={[1]} />
            <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glowIntensity * 2} />
          </mesh>
          <pointLight position={[0, 10, 0]} color={color} intensity={2} distance={10} />
        </group>
      )
      
    case 'mailbox':
      return (
        <group>
          {/* Platform */}
          <mesh position={[0, 0.5, 0]} castShadow>
            <boxGeometry args={[config.width + 2, 1, config.depth + 2]} />
            <meshStandardMaterial color={darkColor} metalness={0.4} roughness={0.6} />
          </mesh>
          {/* Main building */}
          <mesh position={[0, config.height / 2 + 1, 0]} castShadow>
            <boxGeometry args={[config.width, config.height, config.depth]} />
            <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
          </mesh>
          {/* Curved roof */}
          <mesh position={[0, config.height + 1, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[config.depth / 2, config.depth / 2, config.width, 16, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
          </mesh>
          {/* Slot opening */}
          <mesh position={[0, config.height - 1, config.depth / 2 + 0.01]}>
            <boxGeometry args={[config.width - 2, 0.5, 0.1]} />
            <meshStandardMaterial color="#000000" />
          </mesh>
          {/* Flag */}
          <mesh position={[config.width / 2 + 0.5, config.height - 2, 0]} castShadow>
            <boxGeometry args={[0.2, 3, 0.1]} />
            <meshStandardMaterial color="#888888" metalness={0.5} />
          </mesh>
          <mesh position={[config.width / 2 + 1.5, config.height - 1, 0]} castShadow>
            <boxGeometry args={[2, 1.5, 0.1]} />
            <meshStandardMaterial color="#ff0000" emissive="#ff0000" emissiveIntensity={0.3} />
          </mesh>
        </group>
      )
      
    default: // cube
      return (
        <group>
          {/* Main cube */}
          <mesh position={[0, config.height / 2, 0]} castShadow>
            <boxGeometry args={[config.width, config.height, config.depth]} />
            <meshStandardMaterial color={color} metalness={0.3} roughness={0.7} />
          </mesh>
          {/* Corner accents */}
          {[[-1, -1], [-1, 1], [1, -1], [1, 1]].map(([x, z], i) => (
            <mesh key={i} position={[x * config.width / 2, config.height, z * config.depth / 2]} castShadow>
              <boxGeometry args={[0.5, 1, 0.5]} />
              <meshStandardMaterial color={color} emissive={color} emissiveIntensity={glowIntensity} />
            </mesh>
          ))}
          {/* Central beacon */}
          <pointLight position={[0, config.height + 2, 0]} color={color} intensity={1} distance={10} />
        </group>
      )
  }
}

// Floating label above building
function BuildingLabel({ title, icon, color, height }) {
  const labelRef = useRef()
  
  useFrame((state) => {
    if (labelRef.current) {
      labelRef.current.position.y = height + 3 + Math.sin(state.clock.elapsedTime * 2) * 0.3
    }
  })
  
  return (
    <group ref={labelRef}>
      <Float speed={2} rotationIntensity={0} floatIntensity={0.5}>
        <Text
          fontSize={1.5}
          color={color}
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.1}
          outlineColor="#000000"
        >
          {icon}
        </Text>
        <Text
          position={[0, -2, 0]}
          fontSize={0.8}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          outlineWidth={0.05}
          outlineColor="#000000"
        >
          {title}
        </Text>
      </Float>
    </group>
  )
}

export default function Building({ section }) {
  const [isNearby, setIsNearby] = useState(false)
  const { setNearbySection, setActiveSection, carPosition } = useGameStore()
  const config = buildingConfigs[section.buildingType] || buildingConfigs.cube
  
  // Check proximity to car
  useFrame(() => {
    const dx = carPosition[0] - section.position[0]
    const dz = carPosition[2] - section.position[2]
    const distance = Math.sqrt(dx * dx + dz * dz)
    
    const wasNearby = isNearby
    const nowNearby = distance < 12
    
    if (nowNearby !== wasNearby) {
      setIsNearby(nowNearby)
      if (nowNearby) {
        setNearbySection(section.id)
      } else {
        setNearbySection(null)
      }
    }
  })
  
  const handleInteraction = () => {
    if (isNearby) {
      setActiveSection(section.id)
    }
  }
  
  return (
    <group position={section.position}>
      {/* Building collider - exact size, no padding */}
      <RigidBody type="fixed" colliders={false} friction={0.3} restitution={0.5}>
        <CuboidCollider args={[config.width / 2, config.height / 2, config.depth / 2]} position={[0, config.height / 2, 0]} />
      </RigidBody>
      
      {/* Visual building */}
      <VoxelBuilding 
        type={section.buildingType} 
        color={section.color}
        isNearby={isNearby}
      />
      
      {/* Floating label */}
      <BuildingLabel 
        title={section.title}
        icon={section.icon}
        color={section.color}
        height={config.height}
      />
      
      {/* Interaction zone indicator (ground ring) */}
      <mesh position={[0, 0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[10, 12, 32]} />
        <meshStandardMaterial 
          color={section.color}
          emissive={section.color}
          emissiveIntensity={isNearby ? 0.8 : 0.2}
          transparent
          opacity={isNearby ? 0.6 : 0.3}
          side={2}
        />
      </mesh>
      
      {/* Interaction prompt */}
      {isNearby && (
        <Float speed={4} floatIntensity={0.5}>
          <Text
            position={[0, 2, 8]}
            fontSize={0.6}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.05}
            outlineColor="#000000"
          >
            Press ENTER to view
          </Text>
        </Float>
      )}
    </group>
  )
}

