import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '../../store/gameStore'

export default function FollowCamera() {
  const { camera } = useThree()
  const { carPosition, carRotation, carSpeed, isPlaying, showWelcome } = useGameStore()
  
  // Smooth camera position
  const smoothedPosition = useRef(new THREE.Vector3(0, 15, 20))
  const smoothedLookAt = useRef(new THREE.Vector3(0, 0, 0))
  
  // Camera configuration
  const config = {
    minDistance: 12,
    maxDistance: 25,
    minHeight: 8,
    maxHeight: 18,
    lookAheadDistance: 5,
    smoothSpeed: 3,
    rotationInfluence: 0.6,
  }
  
  useFrame((state, delta) => {
    if (!isPlaying || showWelcome) {
      // Idle camera rotation when not playing
      const time = state.clock.elapsedTime
      const radius = 30
      const height = 20
      
      camera.position.x = Math.sin(time * 0.1) * radius
      camera.position.z = Math.cos(time * 0.1) * radius
      camera.position.y = height
      camera.lookAt(0, 0, 0)
      return
    }
    
    // Calculate dynamic camera distance based on speed
    const speedFactor = Math.min(carSpeed / 20, 1) // Normalize speed
    const distance = THREE.MathUtils.lerp(config.minDistance, config.maxDistance, speedFactor)
    const height = THREE.MathUtils.lerp(config.minHeight, config.maxHeight, speedFactor)
    
    // Calculate camera position behind the car
    const carPos = new THREE.Vector3(carPosition[0], carPosition[1], carPosition[2])
    
    // Offset behind car based on rotation
    const offsetAngle = carRotation + Math.PI // Behind the car
    const offsetX = Math.sin(offsetAngle) * distance * config.rotationInfluence
    const offsetZ = Math.cos(offsetAngle) * distance * config.rotationInfluence
    
    // Base offset (always behind)
    const baseOffsetZ = distance * (1 - config.rotationInfluence)
    
    const targetPosition = new THREE.Vector3(
      carPos.x + offsetX,
      carPos.y + height,
      carPos.z + offsetZ + baseOffsetZ
    )
    
    // Look ahead of car when moving
    const lookAhead = new THREE.Vector3(
      Math.sin(carRotation) * config.lookAheadDistance * speedFactor,
      0,
      Math.cos(carRotation) * config.lookAheadDistance * speedFactor
    )
    
    const targetLookAt = new THREE.Vector3(
      carPos.x - lookAhead.x,
      carPos.y + 1,
      carPos.z - lookAhead.z
    )
    
    // Smooth interpolation
    const smoothFactor = 1 - Math.exp(-config.smoothSpeed * delta)
    
    smoothedPosition.current.lerp(targetPosition, smoothFactor)
    smoothedLookAt.current.lerp(targetLookAt, smoothFactor)
    
    // Apply to camera
    camera.position.copy(smoothedPosition.current)
    camera.lookAt(smoothedLookAt.current)
    
    // Slight camera shake when at high speed
    if (carSpeed > 15) {
      const shakeIntensity = (carSpeed - 15) / 20 * 0.05
      camera.position.x += (Math.random() - 0.5) * shakeIntensity
      camera.position.y += (Math.random() - 0.5) * shakeIntensity
    }
  })
  
  return null
}

