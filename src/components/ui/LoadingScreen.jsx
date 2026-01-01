import { useEffect, useState } from 'react'

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState('Initializing...')
  
  useEffect(() => {
    const loadingSteps = [
      { progress: 10, status: 'Loading assets...' },
      { progress: 25, status: 'Building world...' },
      { progress: 40, status: 'Spawning car...' },
      { progress: 55, status: 'Setting up physics...' },
      { progress: 70, status: 'Generating terrain...' },
      { progress: 85, status: 'Preparing resume data...' },
      { progress: 95, status: 'Almost ready...' },
      { progress: 100, status: 'Ready!' },
    ]
    
    let currentStep = 0
    
    const interval = setInterval(() => {
      if (currentStep < loadingSteps.length) {
        setProgress(loadingSteps[currentStep].progress)
        setStatus(loadingSteps[currentStep].status)
        currentStep++
      } else {
        clearInterval(interval)
        setTimeout(() => {
          onComplete?.()
        }, 500)
      }
    }, 300)
    
    return () => clearInterval(interval)
  }, [onComplete])
  
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-retro-darker">
      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.3)_2px,rgba(0,0,0,0.3)_4px)]" />
      </div>
      
      {/* Retro grid background */}
      <div className="absolute inset-0 retro-grid opacity-20" />
      
      {/* Main content */}
      <div className="relative z-10 text-center px-4">
        {/* ASCII art car */}
        <pre className="text-retro-green font-mono text-xs md:text-sm mb-8 text-glow leading-tight">
{`
    ______
   /|_||_\\  __
  (   _    _ _\\
  =\`-(_)--(_)-'
`}
        </pre>
        
        {/* Title */}
        <h1 className="font-pixel text-2xl md:text-4xl text-retro-green text-glow mb-2">
          RESUME GAME
        </h1>
        <p className="font-pixel text-sm md:text-base text-retro-cyan mb-12">
          PORTFOLIO EDITION
        </p>
        
        {/* Loading bar */}
        <div className="w-64 md:w-80 mx-auto mb-4">
          <div className="h-6 bg-retro-dark border-2 border-retro-green relative overflow-hidden">
            <div 
              className="h-full bg-retro-green transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
            {/* Pixel pattern overlay */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent,transparent_4px,rgba(0,0,0,0.2)_4px,rgba(0,0,0,0.2)_8px)]" />
          </div>
          
          {/* Progress text */}
          <div className="flex justify-between mt-2">
            <span className="font-pixel text-xs text-retro-green">{progress}%</span>
            <span className="font-retro text-sm text-gray-400">{status}</span>
          </div>
        </div>
        
        {/* Loading dots */}
        <div className="flex justify-center gap-2 mt-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-3 h-3 bg-retro-cyan rounded-sm"
              style={{
                animation: 'pulse 1s ease-in-out infinite',
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>
      
      {/* Footer credits */}
      <div className="absolute bottom-4 text-center">
        <p className="font-retro text-xs text-gray-600">
          Built with React Three Fiber & Rapier Physics
        </p>
      </div>
      
      {/* Corner decorations */}
      <div className="absolute top-4 left-4 w-16 h-16 border-t-2 border-l-2 border-retro-green opacity-50" />
      <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-retro-green opacity-50" />
      <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-retro-green opacity-50" />
      <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-retro-green opacity-50" />
    </div>
  )
}

