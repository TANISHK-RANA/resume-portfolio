import { useState, useEffect } from 'react'
import { useGameStore } from '../../store/gameStore'
import { resumeData } from '../../data/resumeData'

export default function WelcomeScreen() {
  const { startGame } = useGameStore()
  const [showControls, setShowControls] = useState(false)
  const [blinkVisible, setBlinkVisible] = useState(true)
  
  // Blinking cursor effect
  useEffect(() => {
    const interval = setInterval(() => {
      setBlinkVisible(v => !v)
    }, 500)
    return () => clearInterval(interval)
  }, [])
  
  // Handle keyboard start
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        startGame()
      }
    }
    
    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [startGame])
  
  const isMobile = 'ontouchstart' in window || navigator.maxTouchPoints > 0
  
  return (
    <div className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-retro-darker/95 backdrop-blur-sm">
      {/* Retro grid background */}
      <div className="absolute inset-0 retro-grid opacity-10" />
      
      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.2)_2px,rgba(0,0,0,0.2)_4px)]" />
      </div>
      
      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-2xl">
        {/* Welcome header */}
        <div className="mb-8">
          <p className="font-retro text-lg text-retro-cyan mb-2">WELCOME TO</p>
          <h1 className="font-pixel text-3xl md:text-5xl text-retro-green text-glow mb-4">
            {resumeData.personal.name.toUpperCase()}'S
          </h1>
          <h2 className="font-pixel text-xl md:text-3xl text-retro-orange">
            INTERACTIVE RESUME
          </h2>
        </div>
        
        {/* Tagline */}
        <p className="font-retro text-lg md:text-xl text-gray-400 mb-12">
          {resumeData.personal.tagline}
        </p>
        
        {/* Car ASCII art */}
        <pre className="text-retro-orange font-mono text-xs md:text-sm mb-8 leading-tight hidden md:block">
{`
       _______________
      |  ___________  |
      | |           | |
      | |   DRIVE   | |
      | |___________|_|
      |_______________/
       /             \\
      /_______________\\
     _|___|_________|___|_
    |   RESUME EXPLORER   |
    |_____________________|
`}
        </pre>
        
        {/* Instructions */}
        <div className="bg-retro-dark/80 border border-retro-green/30 p-6 mb-8">
          <h3 className="font-pixel text-sm text-retro-cyan mb-4">HOW TO PLAY</h3>
          <p className="font-retro text-gray-300 mb-4">
            Drive your car through the virtual world and explore different buildings 
            to discover resume information. Each building represents a section of my resume.
          </p>
          
          {!showControls ? (
            <button
              onClick={() => setShowControls(true)}
              className="font-pixel text-xs text-retro-green underline hover:text-white"
            >
              [SHOW CONTROLS]
            </button>
          ) : (
            <div className="mt-4 space-y-4">
              {/* Desktop controls */}
              {!isMobile && (
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-left">
                    <p className="font-pixel text-xs text-retro-cyan mb-2">MOVEMENT</p>
                    <div className="space-y-1 font-retro text-gray-400">
                      <p><kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">W</kbd> / <kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">↑</kbd> Accelerate</p>
                      <p><kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">S</kbd> / <kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">↓</kbd> Reverse</p>
                      <p><kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">A</kbd> / <kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">←</kbd> Turn Left</p>
                      <p><kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">D</kbd> / <kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">→</kbd> Turn Right</p>
                    </div>
                  </div>
                  <div className="text-left">
                    <p className="font-pixel text-xs text-retro-cyan mb-2">ACTIONS</p>
                    <div className="space-y-1 font-retro text-gray-400">
                      <p><kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">SPACE</kbd> Brake</p>
                      <p><kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">SHIFT</kbd> Jump</p>
                      <p><kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">ENTER</kbd> Interact</p>
                      <p><kbd className="px-2 py-0.5 bg-retro-darker border border-gray-700 text-white">ESC</kbd> Close Modal</p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Mobile controls info */}
              {isMobile && (
                <div className="text-sm">
                  <p className="font-pixel text-xs text-retro-cyan mb-2">TOUCH CONTROLS</p>
                  <p className="font-retro text-gray-400">
                    Use the on-screen D-Pad to move and the action buttons to brake, jump, and interact with buildings.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
        
        {/* Start button */}
        <button
          onClick={startGame}
          className="group relative px-12 py-4 font-pixel text-lg text-retro-green border-2 border-retro-green hover:bg-retro-green hover:text-black transition-colors"
        >
          <span className="relative z-10">
            START EXPLORING
            <span className={`ml-2 ${blinkVisible ? 'opacity-100' : 'opacity-0'}`}>_</span>
          </span>
          
          {/* Button glow effect */}
          <div className="absolute inset-0 bg-retro-green/20 blur-xl group-hover:bg-retro-green/40 transition-colors" />
        </button>
        
        {/* Press any key hint */}
        <p className="mt-4 font-retro text-sm text-gray-600">
          {isMobile ? 'Tap to start' : 'Press ENTER or SPACE to start'}
        </p>
      </div>
      
      {/* Section preview */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-4 overflow-x-auto max-w-full px-4 pb-2">
        {resumeData.sections.slice(0, 4).map((section) => (
          <div
            key={section.id}
            className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-retro-dark border border-gray-700 opacity-60"
          >
            <span className="text-xl">{section.icon}</span>
            <span className="font-retro text-xs text-gray-400">{section.title}</span>
          </div>
        ))}
        <div className="flex-shrink-0 flex items-center px-3 py-2 bg-retro-dark border border-gray-700 opacity-60">
          <span className="font-retro text-xs text-gray-500">+{resumeData.sections.length - 4} more</span>
        </div>
      </div>
      
      {/* Corner decorations */}
      <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-retro-cyan" />
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-retro-cyan" />
      <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-retro-cyan" />
      <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-retro-cyan" />
    </div>
  )
}

