import { useMemo } from 'react'
import { useGameStore } from '../../store/gameStore'
import { getSectionPositions, resumeData } from '../../data/resumeData'

// Speedometer component
function Speedometer() {
  const { carSpeed } = useGameStore()
  
  // Convert to "mph" for display (scaled for game feel)
  const displaySpeed = Math.round(carSpeed * 5)
  const maxSpeed = 125
  const speedPercent = Math.min(displaySpeed / maxSpeed * 100, 100)
  
  return (
    <div className="relative w-32 h-32">
      {/* Background circle */}
      <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
        {/* Track */}
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="#1a1a2e"
          strokeWidth="8"
        />
        {/* Progress */}
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke={speedPercent > 80 ? '#ff0000' : speedPercent > 50 ? '#ffff00' : '#39ff14'}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${speedPercent * 2.51} 251`}
          className="transition-all duration-100"
        />
      </svg>
      
      {/* Speed display */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-pixel text-2xl text-white">{displaySpeed}</span>
        <span className="font-retro text-xs text-gray-500">MPH</span>
      </div>
    </div>
  )
}

// Minimap component
function Minimap() {
  const { carPosition, carRotation, visitedSections } = useGameStore()
  const sections = useMemo(() => getSectionPositions(), [])
  
  // Scale factor for minimap (world coords to minimap pixels)
  const scale = 0.8
  const mapSize = 120
  const halfMap = mapSize / 2
  
  return (
    <div 
      className="relative bg-retro-darker/90 border border-retro-green/50 overflow-hidden"
      style={{ width: mapSize, height: mapSize }}
    >
      {/* Grid pattern */}
      <div className="absolute inset-0 retro-grid opacity-30" />
      
      {/* Section markers */}
      {sections.map((section) => {
        const x = halfMap + section.position[0] * scale
        const y = halfMap + section.position[2] * scale
        const isVisited = visitedSections.includes(section.id)
        
        // Don't render if outside bounds
        if (x < 0 || x > mapSize || y < 0 || y > mapSize) return null
        
        return (
          <div
            key={section.id}
            className="absolute w-3 h-3 rounded-full transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center text-xs"
            style={{ 
              left: x, 
              top: y,
              backgroundColor: isVisited ? section.color : '#333',
              boxShadow: isVisited ? `0 0 8px ${section.color}` : 'none'
            }}
            title={section.title}
          />
        )
      })}
      
      {/* Car marker - triangle pointing in direction of travel */}
      <div
        className="absolute transform -translate-x-1/2 -translate-y-1/2"
        style={{
          left: halfMap + carPosition[0] * scale,
          top: halfMap + carPosition[2] * scale,
        }}
      >
        <div 
          className="w-4 h-5 bg-retro-orange"
          style={{
            // Car faces +Z in 3D world, which is down on minimap, so add PI to rotation
            // Also negate because CSS rotation is clockwise, Three.js is counter-clockwise
            transform: `rotate(${-carRotation + Math.PI}rad)`,
            clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
            boxShadow: '0 0 10px #ff6600'
          }}
        />
      </div>
      
      {/* Map border glow */}
      <div className="absolute inset-0 border border-retro-green/20 pointer-events-none" />
      
      {/* Cardinal directions */}
      <span className="absolute top-1 left-1/2 -translate-x-1/2 text-retro-green font-retro text-xs">N</span>
    </div>
  )
}

// Progress indicator
function ProgressIndicator() {
  const { visitedSections } = useGameStore()
  const totalSections = resumeData.sections.length
  const progress = Math.round((visitedSections.length / totalSections) * 100)
  
  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center gap-2">
        <span className="font-pixel text-xs text-gray-400">EXPLORED</span>
        <span className="font-pixel text-sm text-retro-green">{progress}%</span>
      </div>
      <div className="w-24 h-2 bg-retro-dark border border-gray-700">
        <div 
          className="h-full bg-retro-green transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="font-retro text-xs text-gray-500">
        {visitedSections.length}/{totalSections} locations
      </span>
    </div>
  )
}

// Nearby section prompt
function NearbyPrompt() {
  const { nearbySection, setActiveSection } = useGameStore()
  
  if (!nearbySection) return null
  
  const sections = getSectionPositions()
  const section = sections.find(s => s.id === nearbySection)
  
  if (!section) return null
  
  return (
    <div 
      className="fixed bottom-32 left-1/2 -translate-x-1/2 px-6 py-3 bg-retro-darker/95 border-2 animate-pulse"
      style={{ borderColor: section.color }}
    >
      <div className="flex items-center gap-4">
        <span className="text-2xl">{section.icon}</span>
        <div>
          <p className="font-pixel text-sm text-white">{section.title}</p>
          <p className="font-retro text-xs text-gray-400">Press ENTER or tap to view</p>
        </div>
        <button
          onClick={() => setActiveSection(nearbySection)}
          className="px-3 py-1 font-pixel text-sm text-retro-green border border-retro-green hover:bg-retro-green hover:text-black transition-colors"
        >
          VIEW
        </button>
      </div>
    </div>
  )
}

// Controls hint
function ControlsHint() {
  return (
    <div className="hidden md:flex flex-col gap-1 text-gray-500 font-retro text-xs">
      <div className="flex items-center gap-2">
        <kbd className="px-2 py-0.5 bg-retro-dark border border-gray-700">W/↑</kbd>
        <span>Accelerate</span>
      </div>
      <div className="flex items-center gap-2">
        <kbd className="px-2 py-0.5 bg-retro-dark border border-gray-700">S/↓</kbd>
        <span>Reverse</span>
      </div>
      <div className="flex items-center gap-2">
        <kbd className="px-2 py-0.5 bg-retro-dark border border-gray-700">A/D</kbd>
        <span>Steer</span>
      </div>
      <div className="flex items-center gap-2">
        <kbd className="px-2 py-0.5 bg-retro-dark border border-gray-700">SPACE</kbd>
        <span>Brake</span>
      </div>
      <div className="flex items-center gap-2">
        <kbd className="px-2 py-0.5 bg-retro-dark border border-gray-700">SHIFT</kbd>
        <span>Jump</span>
      </div>
    </div>
  )
}

export default function HUD() {
  const { isPaused, pauseGame, resumeGame, resetGame } = useGameStore()
  
  return (
    <>
      {/* Top left - Name and progress */}
      <div className="fixed top-4 left-4 z-40">
        <h1 className="font-pixel text-lg md:text-xl text-retro-green text-glow mb-2">
          {resumeData.personal.name}
        </h1>
        <p className="font-retro text-sm text-retro-cyan mb-4">
          {resumeData.personal.title}
        </p>
        <ProgressIndicator />
      </div>
      
      {/* Top right - Minimap and menu */}
      <div className="fixed top-4 right-4 z-40 flex flex-col items-end gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => isPaused ? resumeGame() : pauseGame()}
            className="px-3 py-1 font-pixel text-xs text-gray-400 border border-gray-700 hover:border-retro-cyan hover:text-retro-cyan transition-colors"
          >
            {isPaused ? 'RESUME' : 'PAUSE'}
          </button>
          <button
            onClick={resetGame}
            className="px-3 py-1 font-pixel text-xs text-gray-400 border border-gray-700 hover:border-red-500 hover:text-red-500 transition-colors"
          >
            RESET
          </button>
        </div>
        <Minimap />
      </div>
      
      {/* Bottom left - Speedometer and controls hint */}
      <div className="fixed bottom-4 left-4 z-40 flex items-end gap-4">
        <Speedometer />
        <ControlsHint />
      </div>
      
      {/* Nearby section prompt */}
      <NearbyPrompt />
      
      {/* Pause overlay */}
      {isPaused && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <div className="text-center">
            <h2 className="font-pixel text-3xl text-retro-yellow text-glow mb-8">PAUSED</h2>
            <div className="space-y-4">
              <button
                onClick={resumeGame}
                className="block w-48 mx-auto px-6 py-3 font-pixel text-sm text-retro-green border-2 border-retro-green hover:bg-retro-green hover:text-black transition-colors"
              >
                CONTINUE
              </button>
              <button
                onClick={resetGame}
                className="block w-48 mx-auto px-6 py-3 font-pixel text-sm text-gray-400 border-2 border-gray-600 hover:border-red-500 hover:text-red-500 transition-colors"
              >
                RESTART
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

