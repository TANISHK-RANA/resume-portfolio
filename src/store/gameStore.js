import { create } from 'zustand'

export const useGameStore = create((set, get) => ({
  // Game state
  showWelcome: true,
  isPlaying: false,
  isPaused: false,
  
  // Car state
  carPosition: [0, 1, 0],
  carRotation: 0,
  carSpeed: 0,
  isJumping: false,
  isBraking: false,
  
  // Touch controls state (for mobile)
  touchControls: {
    forward: false,
    backward: false,
    left: false,
    right: false,
    brake: false,
    jump: false,
  },
  
  // Active resume section (when near a building)
  activeSection: null,
  nearbySection: null, // Section player is near (for prompts)
  visitedSections: [],
  
  // Sound settings
  soundEnabled: true,
  musicEnabled: true,
  
  // Actions
  startGame: () => set({ 
    showWelcome: false, 
    isPlaying: true 
  }),
  
  pauseGame: () => set({ isPaused: true }),
  resumeGame: () => set({ isPaused: false }),
  
  setCarPosition: (position) => set({ carPosition: position }),
  setCarRotation: (rotation) => set({ carRotation: rotation }),
  setCarSpeed: (speed) => set({ carSpeed: speed }),
  setIsJumping: (jumping) => set({ isJumping: jumping }),
  setIsBraking: (braking) => set({ isBraking: braking }),
  
  // Touch control handlers
  setTouchControl: (control, value) => set((state) => ({
    touchControls: { ...state.touchControls, [control]: value }
  })),
  
  resetTouchControls: () => set({
    touchControls: {
      forward: false,
      backward: false,
      left: false,
      right: false,
      brake: false,
      jump: false,
    }
  }),
  
  // Section interactions
  setActiveSection: (section) => {
    const { visitedSections } = get()
    if (section && !visitedSections.includes(section)) {
      set({ 
        activeSection: section,
        visitedSections: [...visitedSections, section]
      })
    } else {
      set({ activeSection: section })
    }
  },
  
  setNearbySection: (section) => set({ nearbySection: section }),
  
  // Settings
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
  toggleMusic: () => set((state) => ({ musicEnabled: !state.musicEnabled })),
  
  // Reset game
  resetGame: () => set({
    showWelcome: true,
    isPlaying: false,
    isPaused: false,
    carPosition: [0, 1, 0],
    carRotation: 0,
    carSpeed: 0,
    isJumping: false,
    isBraking: false,
    activeSection: null,
    nearbySection: null,
    visitedSections: [],
    touchControls: {
      forward: false,
      backward: false,
      left: false,
      right: false,
      brake: false,
      jump: false,
    }
  }),
  
  // Get progress percentage
  getProgress: () => {
    const { visitedSections } = get()
    return Math.round((visitedSections.length / 8) * 100)
  }
}))

