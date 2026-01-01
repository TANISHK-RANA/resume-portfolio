import { useRef, useEffect, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { RigidBody, useRapier } from '@react-three/rapier'
import * as THREE from 'three'
import { useGameStore } from '../../store/gameStore'

// Custom hook for keyboard controls using refs (more reliable for real-time input)
function useKeyboard() {
  const keysRef = useRef({
    forward: false,
    backward: false,
    left: false,
    right: false,
    brake: false,
    jump: false,
  })
  
  // Force re-render on key change
  const [, forceUpdate] = useState(0)
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.code
      let changed = false
      
      if ((key === 'KeyW' || key === 'ArrowUp') && !keysRef.current.forward) {
        keysRef.current.forward = true
        changed = true
      }
      if ((key === 'KeyS' || key === 'ArrowDown') && !keysRef.current.backward) {
        keysRef.current.backward = true
        changed = true
      }
      if ((key === 'KeyA' || key === 'ArrowLeft') && !keysRef.current.left) {
        keysRef.current.left = true
        changed = true
      }
      if ((key === 'KeyD' || key === 'ArrowRight') && !keysRef.current.right) {
        keysRef.current.right = true
        changed = true
      }
      if (key === 'Space' && !keysRef.current.brake) {
        keysRef.current.brake = true
        changed = true
      }
      if ((key === 'ShiftLeft' || key === 'ShiftRight') && !keysRef.current.jump) {
        keysRef.current.jump = true
        changed = true
      }
      
      if (changed) forceUpdate(n => n + 1)
    }
    
    const handleKeyUp = (e) => {
      const key = e.code
      let changed = false
      
      if ((key === 'KeyW' || key === 'ArrowUp') && keysRef.current.forward) {
        keysRef.current.forward = false
        changed = true
      }
      if ((key === 'KeyS' || key === 'ArrowDown') && keysRef.current.backward) {
        keysRef.current.backward = false
        changed = true
      }
      if ((key === 'KeyA' || key === 'ArrowLeft') && keysRef.current.left) {
        keysRef.current.left = false
        changed = true
      }
      if ((key === 'KeyD' || key === 'ArrowRight') && keysRef.current.right) {
        keysRef.current.right = false
        changed = true
      }
      if (key === 'Space' && keysRef.current.brake) {
        keysRef.current.brake = false
        changed = true
      }
      if ((key === 'ShiftLeft' || key === 'ShiftRight') && keysRef.current.jump) {
        keysRef.current.jump = false
        changed = true
      }
      
      if (changed) forceUpdate(n => n + 1)
    }
    
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [])
  
  return keysRef.current
}

// Voxel-style car component
function CarModel({ isBraking, speed }) {
  const bodyRef = useRef()
  
  // Animate wheels based on speed
  useFrame((state, delta) => {
    if (bodyRef.current) {
      // Slight bounce animation when moving
      bodyRef.current.position.y = Math.sin(state.clock.elapsedTime * 10) * 0.02 * Math.min(Math.abs(speed), 1)
    }
  })
  
  return (
    <group ref={bodyRef}>
      {/* Main body - voxel style */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.6, 0.5, 3]} />
        <meshStandardMaterial color="#ff6600" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Cabin */}
      <mesh position={[0, 0.8, -0.2]} castShadow>
        <boxGeometry args={[1.4, 0.5, 1.6]} />
        <meshStandardMaterial color="#ff6600" metalness={0.3} roughness={0.7} />
      </mesh>
      
      {/* Windshield */}
      <mesh position={[0, 0.8, 0.7]} castShadow>
        <boxGeometry args={[1.2, 0.4, 0.1]} />
        <meshStandardMaterial color="#00ffff" transparent opacity={0.6} metalness={0.8} />
      </mesh>
      
      {/* Rear window */}
      <mesh position={[0, 0.8, -1.1]} castShadow>
        <boxGeometry args={[1.2, 0.4, 0.1]} />
        <meshStandardMaterial color="#00ffff" transparent opacity={0.6} metalness={0.8} />
      </mesh>
      
      {/* Headlights */}
      <mesh position={[0.5, 0.4, 1.5]}>
        <boxGeometry args={[0.3, 0.2, 0.1]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={2} />
      </mesh>
      <mesh position={[-0.5, 0.4, 1.5]}>
        <boxGeometry args={[0.3, 0.2, 0.1]} />
        <meshStandardMaterial color="#ffff00" emissive="#ffff00" emissiveIntensity={2} />
      </mesh>
      
      {/* Brake lights */}
      <mesh position={[0.5, 0.4, -1.5]}>
        <boxGeometry args={[0.3, 0.2, 0.1]} />
        <meshStandardMaterial 
          color={isBraking ? "#ff0000" : "#660000"} 
          emissive={isBraking ? "#ff0000" : "#330000"} 
          emissiveIntensity={isBraking ? 3 : 0.5} 
        />
      </mesh>
      <mesh position={[-0.5, 0.4, -1.5]}>
        <boxGeometry args={[0.3, 0.2, 0.1]} />
        <meshStandardMaterial 
          color={isBraking ? "#ff0000" : "#660000"} 
          emissive={isBraking ? "#ff0000" : "#330000"} 
          emissiveIntensity={isBraking ? 3 : 0.5} 
        />
      </mesh>
      
      {/* Wheels - voxel style */}
      <Wheel position={[0.8, 0.1, 1]} />
      <Wheel position={[-0.8, 0.1, 1]} />
      <Wheel position={[0.8, 0.1, -1]} />
      <Wheel position={[-0.8, 0.1, -1]} />
      
      {/* Exhaust particles when moving */}
      {Math.abs(speed) > 0.1 && (
        <pointLight position={[0, 0.2, -1.7]} color="#ff6600" intensity={0.5} distance={2} />
      )}
    </group>
  )
}

function Wheel({ position }) {
  const wheelRef = useRef()
  
  useFrame((state) => {
    if (wheelRef.current) {
      wheelRef.current.rotation.x = state.clock.elapsedTime * 5
    }
  })
  
  return (
    <group position={position}>
      <mesh ref={wheelRef} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.2, 8]} />
        <meshStandardMaterial color="#222222" metalness={0.5} roughness={0.8} />
      </mesh>
      {/* Wheel rim */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.15, 0.15, 0.25, 6]} />
        <meshStandardMaterial color="#888888" metalness={0.8} />
      </mesh>
    </group>
  )
}

export default function Car() {
  const carRef = useRef()
  const { rapier, world } = useRapier()
  
  // Get keyboard controls using custom hook
  const keys = useKeyboard()
  
  // Get store actions and touch controls - subscribe to specific state
  const touchControls = useGameStore((state) => state.touchControls)
  const setCarPosition = useGameStore((state) => state.setCarPosition)
  const setCarRotation = useGameStore((state) => state.setCarRotation)
  const setCarSpeed = useGameStore((state) => state.setCarSpeed)
  const setIsBraking = useGameStore((state) => state.setIsBraking)
  const isPlaying = useGameStore((state) => state.isPlaying)
  const showWelcome = useGameStore((state) => state.showWelcome)
  
  // Car physics parameters
  const maxSpeed = 35
  const acceleration = 300  // Very strong acceleration
  const brakeForce = 50
  const turnSpeed = 5  // Base turn speed (radians/sec)
  const jumpForce = 18
  const friction = 0.99
  
  // Local state refs
  const velocity = useRef(new THREE.Vector3())
  const currentSpeed = useRef(0)
  const canJump = useRef(true)
  
  useFrame((state, delta) => {
    if (!carRef.current) return
    
    if (!isPlaying || showWelcome) return
    
    // Combine keyboard and touch controls
    const forward = keys.forward || touchControls.forward
    const backward = keys.backward || touchControls.backward
    const left = keys.left || touchControls.left
    const right = keys.right || touchControls.right
    const brake = keys.brake || touchControls.brake
    const jump = keys.jump || touchControls.jump
    
    // Get current car state
    const position = carRef.current.translation()
    const rotation = carRef.current.rotation()
    const linvel = carRef.current.linvel()
    
    // Calculate current speed
    const speed = Math.sqrt(linvel.x * linvel.x + linvel.z * linvel.z)
    currentSpeed.current = speed
    
    // Update store with current speed
    setCarSpeed(speed)
    setIsBraking(brake)
    
    // Get forward direction from rotation (car model faces +Z direction)
    const euler = new THREE.Euler().setFromQuaternion(
      new THREE.Quaternion(rotation.x, rotation.y, rotation.z, rotation.w)
    )
    const forwardDir = new THREE.Vector3(0, 0, 1).applyEuler(euler)
    
    // Apply acceleration force
    if (forward && !brake) {
      const force = acceleration * delta
      carRef.current.applyImpulse({
        x: forwardDir.x * force,
        y: 0,
        z: forwardDir.z * force
      }, true)
    }
    
    // Apply reverse force
    if (backward && !brake) {
      const force = acceleration * 0.5 * delta
      carRef.current.applyImpulse({
        x: -forwardDir.x * force,
        y: 0,
        z: -forwardDir.z * force
      }, true)
    }
    
    // Braking - directly reduce velocity
    if (brake && speed > 0.1) {
      const currentVel = carRef.current.linvel()
      const brakeFactor = Math.max(0, 1 - brakeForce * delta)
      carRef.current.setLinvel({
        x: currentVel.x * brakeFactor,
        y: currentVel.y,
        z: currentVel.z * brakeFactor
      }, true)
    }
    
    // Clamp to max speed
    if (speed > maxSpeed) {
      const currentVel = carRef.current.linvel()
      const scale = maxSpeed / speed
      carRef.current.setLinvel({
        x: currentVel.x * scale,
        y: currentVel.y,
        z: currentVel.z * scale
      }, true)
    }
    
    // Steering - works at any speed but more responsive at higher speeds
    const minTurnSpeed = 2  // Minimum turn rate
    const maxTurnSpeed = 6  // Maximum turn rate at high speed
    const speedFactor = Math.min(speed / 10, 1)  // 0 to 1 based on speed
    const currentTurnSpeed = minTurnSpeed + (maxTurnSpeed - minTurnSpeed) * speedFactor
    
    if (left) {
      carRef.current.setAngvel({ x: 0, y: currentTurnSpeed, z: 0 }, true)
    } else if (right) {
      carRef.current.setAngvel({ x: 0, y: -currentTurnSpeed, z: 0 }, true)
    } else {
      // Quickly dampen rotation when not steering
      const angularVel = carRef.current.angvel()
      carRef.current.setAngvel({ x: 0, y: angularVel.y * 0.8, z: 0 }, true)
    }
    
    // Jump
    if (jump && canJump.current && position.y < 1.5) {
      carRef.current.applyImpulse({ x: 0, y: jumpForce, z: 0 }, true)
      canJump.current = false
      setTimeout(() => { canJump.current = true }, 500)
    }
    
    // Update store with position for camera and minimap
    setCarPosition([position.x, position.y, position.z])
    setCarRotation(euler.y)
    
    // Note: Car stays upright automatically via enabledRotations={[false, true, false]} on RigidBody
    
    // Reset if fallen off world
    if (position.y < -10) {
      carRef.current.setTranslation({ x: 0, y: 2, z: 0 }, true)
      carRef.current.setLinvel({ x: 0, y: 0, z: 0 }, true)
      carRef.current.setAngvel({ x: 0, y: 0, z: 0 }, true)
    }
  })
  
  return (
    <RigidBody
      ref={carRef}
      position={[0, 2, 0]}
      colliders="cuboid"
      mass={1}
      linearDamping={0.1}
      angularDamping={0.1}
      friction={0.5}
      restitution={0.3}
      type="dynamic"
      enabledRotations={[false, true, false]}
      ccd={true}
    >
      <CarModel isBraking={useGameStore.getState().isBraking} speed={currentSpeed.current} />
    </RigidBody>
  )
}

