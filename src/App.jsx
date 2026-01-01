import { Suspense, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Physics } from '@react-three/rapier'
import { KeyboardControls } from '@react-three/drei'

import { useGameStore } from './store/gameStore'
import GameWorld from './components/game/GameWorld'
import Car from './components/game/Car'
import FollowCamera from './components/game/FollowCamera'
import LoadingScreen from './components/ui/LoadingScreen'
import WelcomeScreen from './components/ui/WelcomeScreen'
import HUD from './components/ui/HUD'
import TouchControls from './components/ui/TouchControls'
import ResumeModal from './components/ui/ResumeModal'

// Keyboard control mapping
const keyboardMap = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'backward', keys: ['ArrowDown', 'KeyS'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD'] },
  { name: 'brake', keys: ['Space'] },
  { name: 'jump', keys: ['ShiftLeft', 'ShiftRight'] },
]

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const { showWelcome, activeSection, setActiveSection, nearbySection, isPlaying } = useGameStore()

  const handleLoadComplete = () => {
    setIsLoading(false)
  }
  
  // Handle ENTER key for interactions
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Enter' && nearbySection && isPlaying && !activeSection) {
        setActiveSection(nearbySection)
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [nearbySection, isPlaying, activeSection, setActiveSection])

  // Auto-focus to capture keyboard events
  useEffect(() => {
    // Prevent arrow keys from scrolling the page
    const preventScroll = (e) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', preventScroll)
    return () => window.removeEventListener('keydown', preventScroll)
  }, [])

  return (
    <div className="w-full h-full relative crt-effect outline-none">
      {isLoading && <LoadingScreen onComplete={handleLoadComplete} />}
      
      {!isLoading && showWelcome && <WelcomeScreen />}
      
      <KeyboardControls map={keyboardMap}>
        <Canvas
          shadows
          camera={{ position: [0, 10, 15], fov: 60 }}
          gl={{ antialias: false, pixelRatio: Math.min(window.devicePixelRatio, 2) }}
          tabIndex={-1}
          style={{ outline: 'none' }}
        >
          <Suspense fallback={null}>
            <Physics gravity={[0, -30, 0]} debug={false}>
              <GameWorld />
              <Car />
            </Physics>
            <FollowCamera />
          </Suspense>
          
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[50, 50, 25]}
            intensity={1}
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-camera-far={100}
            shadow-camera-left={-50}
            shadow-camera-right={50}
            shadow-camera-top={50}
            shadow-camera-bottom={-50}
          />
          <pointLight position={[0, 20, 0]} intensity={0.5} color="#39ff14" />
          
          {/* Retro fog effect */}
          <fog attach="fog" args={['#050510', 30, 100]} />
        </Canvas>
      </KeyboardControls>
      
      {/* UI Overlays */}
      {!isLoading && !showWelcome && (
        <>
          <HUD />
          <TouchControls />
          {activeSection && (
            <ResumeModal 
              section={activeSection} 
              onClose={() => setActiveSection(null)} 
            />
          )}
        </>
      )}
    </div>
  )
}

export default App

