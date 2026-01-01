import { useEffect, useCallback } from 'react'
import { useGameStore } from '../../store/gameStore'

// Touch button component
function TouchButton({ 
  onPressStart, 
  onPressEnd, 
  children, 
  className = '', 
  size = 'normal',
  color = 'green'
}) {
  const handleTouchStart = useCallback((e) => {
    e.preventDefault()
    onPressStart?.()
  }, [onPressStart])
  
  const handleTouchEnd = useCallback((e) => {
    e.preventDefault()
    onPressEnd?.()
  }, [onPressEnd])
  
  const sizeClasses = {
    small: 'w-12 h-12 text-lg',
    normal: 'w-14 h-14 text-xl',
    large: 'w-16 h-16 text-2xl',
  }
  
  const colorClasses = {
    green: 'border-retro-green text-retro-green active:bg-retro-green active:text-black',
    cyan: 'border-retro-cyan text-retro-cyan active:bg-retro-cyan active:text-black',
    orange: 'border-retro-orange text-retro-orange active:bg-retro-orange active:text-black',
    yellow: 'border-retro-yellow text-retro-yellow active:bg-retro-yellow active:text-black',
  }
  
  return (
    <button
      className={`
        ${sizeClasses[size]}
        ${colorClasses[color]}
        flex items-center justify-center
        bg-retro-dark/80 border-2
        rounded-lg font-pixel
        select-none touch-none
        transition-colors duration-75
        ${className}
      `}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleTouchStart}
      onMouseUp={handleTouchEnd}
      onMouseLeave={onPressEnd}
    >
      {children}
    </button>
  )
}

// D-Pad component
function DPad() {
  const { setTouchControl } = useGameStore()
  
  return (
    <div className="relative w-40 h-40">
      {/* Up */}
      <TouchButton
        className="absolute top-0 left-1/2 -translate-x-1/2"
        onPressStart={() => setTouchControl('forward', true)}
        onPressEnd={() => setTouchControl('forward', false)}
        color="green"
      >
        ▲
      </TouchButton>
      
      {/* Down */}
      <TouchButton
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        onPressStart={() => setTouchControl('backward', true)}
        onPressEnd={() => setTouchControl('backward', false)}
        color="green"
      >
        ▼
      </TouchButton>
      
      {/* Left */}
      <TouchButton
        className="absolute left-0 top-1/2 -translate-y-1/2"
        onPressStart={() => setTouchControl('left', true)}
        onPressEnd={() => setTouchControl('left', false)}
        color="green"
      >
        ◀
      </TouchButton>
      
      {/* Right */}
      <TouchButton
        className="absolute right-0 top-1/2 -translate-y-1/2"
        onPressStart={() => setTouchControl('right', true)}
        onPressEnd={() => setTouchControl('right', false)}
        color="green"
      >
        ▶
      </TouchButton>
      
      {/* Center decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-retro-dark border border-gray-700 rounded" />
    </div>
  )
}

// Action buttons (Brake, Jump, Interact)
function ActionButtons() {
  const { setTouchControl, nearbySection, setActiveSection } = useGameStore()
  
  return (
    <div className="flex flex-col items-center gap-3">
      {/* Jump button */}
      <TouchButton
        size="large"
        color="cyan"
        onPressStart={() => setTouchControl('jump', true)}
        onPressEnd={() => setTouchControl('jump', false)}
      >
        ⬆
      </TouchButton>
      
      <div className="flex gap-3">
        {/* Brake button */}
        <TouchButton
          size="large"
          color="orange"
          onPressStart={() => setTouchControl('brake', true)}
          onPressEnd={() => setTouchControl('brake', false)}
        >
          ■
        </TouchButton>
        
        {/* Interact button - only shows when near a section */}
        {nearbySection && (
          <TouchButton
            size="large"
            color="yellow"
            onPressStart={() => setActiveSection(nearbySection)}
          >
            !
          </TouchButton>
        )}
      </div>
      
      {/* Button labels */}
      <div className="flex gap-6 font-retro text-xs text-gray-500">
        <span>BRAKE</span>
        <span>JUMP</span>
      </div>
    </div>
  )
}

export default function TouchControls() {
  const { resetTouchControls } = useGameStore()
  
  // Check if touch device
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0
  
  // Reset controls when component unmounts or window loses focus
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.hidden) {
        resetTouchControls()
      }
    }
    
    const handleBlur = () => {
      resetTouchControls()
    }
    
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('blur', handleBlur)
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('blur', handleBlur)
      resetTouchControls()
    }
  }, [resetTouchControls])
  
  // Only show on touch devices or small screens
  // We use CSS to handle visibility for responsiveness
  if (!isTouchDevice && window.innerWidth > 1024) {
    return null
  }
  
  return (
    <div className="fixed bottom-4 inset-x-0 z-40 flex justify-between items-end px-4 pointer-events-none lg:hidden">
      {/* D-Pad on left */}
      <div className="pointer-events-auto">
        <DPad />
      </div>
      
      {/* Action buttons on right */}
      <div className="pointer-events-auto">
        <ActionButtons />
      </div>
    </div>
  )
}

