# Resume Game Portfolio

An interactive 3D resume/portfolio website where visitors drive a voxel-style car through a virtual world to explore career information.

![Node.js](https://img.shields.io/badge/Node.js-16+-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-0.159-000000?logo=three.js&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-4.5-646CFF?logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Demo

> **Note**: Add your deployed URL here after hosting the project.

```
https://your-deployed-url.vercel.app
```

**Screenshots**:

| Welcome Screen | Gameplay | Resume Modal |
|----------------|----------|--------------|
| ![Welcome](screenshots/welcome.png) | ![Gameplay](screenshots/gameplay.png) | ![Modal](screenshots/modal.png) |

> Create a `screenshots/` folder and add screenshots after running the project.

---

## Features

- **3D Game Experience**: Navigate a retro-styled 3D world using a physics-based car
- **8 Resume Sections**: Each building represents a section of the resume
  - About Me
  - Technical Skills
  - Work Experience
  - Education
  - Projects
  - Certifications
  - Achievements
  - Contact
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Touch Controls**: On-screen D-pad and buttons for mobile devices
- **Retro Aesthetics**: Pixel art styling with CRT scanline effects
- **Minimap Navigation**: Real-time position tracking on the HUD
- **Physics-Based Car**: Realistic acceleration, braking, and steering

---

## Controls

### Desktop

| Key | Action |
|-----|--------|
| W / ↑ | Accelerate |
| S / ↓ | Reverse |
| A / ← | Turn Left |
| D / → | Turn Right |
| SPACE | Brake |
| SHIFT | Jump |
| ENTER | Interact with buildings |
| ESC | Close modals |

### Mobile

Use the on-screen D-pad and action buttons displayed at the bottom of the screen.

---

## Tech Stack

| Category | Technology | Purpose |
|----------|------------|---------|
| **Frontend Framework** | React 18 | UI components and state management |
| **3D Graphics** | Three.js + React Three Fiber | 3D rendering and scene management |
| **Physics Engine** | Rapier (via @react-three/rapier) | Realistic car physics simulation |
| **State Management** | Zustand | Lightweight global state |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Build Tool** | Vite | Fast development and bundling |
| **3D Helpers** | @react-three/drei | Camera controls, loaders, utilities |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                           App.jsx                               │
│  ┌──────────────────────┐  ┌──────────────────────────────────┐ │
│  │     UI Components    │  │         3D Canvas (R3F)          │ │
│  │  ┌────────────────┐  │  │  ┌────────────┐ ┌─────────────┐  │ │
│  │  │ WelcomeScreen  │  │  │  │  Car.jsx   │ │ GameWorld   │  │ │
│  │  │ LoadingScreen  │  │  │  │  (Physics) │ │ (Ground,    │  │ │
│  │  │ ResumeModal    │  │  │  └────────────┘ │  Roads)     │  │ │
│  │  │ HUD (Minimap)  │  │  │  ┌────────────┐ └─────────────┘  │ │
│  │  │ TouchControls  │  │  │  │ Building[] │ ┌─────────────┐  │ │
│  │  └────────────────┘  │  │  │ (Resume    │ │FollowCamera │  │ │
│  └──────────────────────┘  │  │  Sections) │ │ Decorations │  │ │
│                            │  └────────────┘ └─────────────┘  │ │
│                            └──────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
                    ┌───────────────────────────────┐
                    │        gameStore.js           │
                    │  (Zustand State Management)   │
                    │  - carPosition, carRotation   │
                    │  - activeSection, showModal   │
                    │  - isPlaying, speed           │
                    └───────────────────────────────┘
                                    │
                                    ▼
                    ┌───────────────────────────────┐
                    │       resumeData.js           │
                    │  (Resume Content & Config)    │
                    │  - personal info              │
                    │  - sections[] with positions  │
                    │  - world decorations          │
                    └───────────────────────────────┘
```

### Component Flow

```
User Input (Keyboard/Touch)
        │
        ▼
    Car.jsx (Physics Updates)
        │
        ├──▶ Updates gameStore (position, speed)
        │
        ▼
    FollowCamera.jsx (Smooth camera follow)
        │
        ▼
    Building.jsx (Collision detection)
        │
        ├──▶ Near building? Show interaction prompt
        │
        ▼
    ResumeModal.jsx (Display section content)
```

---

## Getting Started

### Prerequisites

| Requirement | Version | Check Command |
|-------------|---------|---------------|
| Node.js | 16+ (18+ recommended) | `node --version` |
| npm | 8+ | `npm --version` |

### Installation

```bash
# Clone the repository
git clone https://github.com/TANISHK-RANA/resume-portfolio.git
cd resume-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

---

## Customizing Your Resume

All resume data is located in `src/data/resumeData.js`. Simply edit this file to update your personal information:

### Personal Information

```javascript
export const resumeData = {
  personal: {
    name: "Your Name",
    title: "Your Title",
    tagline: "Your catchy tagline",
    social: {
      github: "https://github.com/yourusername",
      linkedin: "https://linkedin.com/in/yourusername",
      email: "your.email@example.com"
    }
  },
  // ...
}
```

### Adding/Modifying Sections

Each section in the `sections` array becomes a building in the 3D world:

```javascript
{
  id: "skills",           // Unique identifier
  title: "Technical Skills", // Display title
  icon: "⚡",              // Icon shown on building
  color: "#00ffff",        // Theme color (hex)
  position: [25, 0, -10],  // 3D world position [x, y, z]
  buildingType: "cube",    // Building shape
  content: {
    // Section-specific content
  }
}
```

### Available Building Types

- `tower` - Tall cylindrical building
- `cube` - Box-shaped building
- `skyscraper` - Tall rectangular building
- `dome` - Hemisphere building
- `pyramid` - Pyramid-shaped building
- `monument` - Obelisk-style building
- `trophy` - Trophy-shaped building
- `mailbox` - Mailbox-shaped building

---

## Project Structure

```
resume-game-portfolio/
├── public/
│   └── favicon.svg           # Site favicon
├── src/
│   ├── components/
│   │   ├── game/
│   │   │   ├── Car.jsx           # Physics-based car controller
│   │   │   ├── Building.jsx      # Resume section buildings
│   │   │   ├── GameWorld.jsx     # 3D world (ground, roads)
│   │   │   ├── FollowCamera.jsx  # Dynamic camera system
│   │   │   └── Decorations.jsx   # Trees, lamps, environment
│   │   └── ui/
│   │       ├── HUD.jsx           # Speedometer, minimap
│   │       ├── TouchControls.jsx # Mobile D-pad controls
│   │       ├── ResumeModal.jsx   # Section content display
│   │       ├── LoadingScreen.jsx # Loading animation
│   │       └── WelcomeScreen.jsx # Start screen
│   ├── data/
│   │   └── resumeData.js         # Resume content (EDIT THIS!)
│   ├── store/
│   │   └── gameStore.js          # Zustand state management
│   ├── App.jsx                   # Main application component
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Global styles + Tailwind
├── index.html                    # HTML template
├── package.json                  # Dependencies and scripts
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind CSS configuration
└── postcss.config.js             # PostCSS configuration
```

---

## Browser Compatibility

| Browser | Support | Notes |
|---------|---------|-------|
| Chrome 90+ | Full | Recommended |
| Firefox 88+ | Full | |
| Safari 14+ | Full | |
| Edge 90+ | Full | |
| Mobile Chrome | Full | Touch controls enabled |
| Mobile Safari | Full | Touch controls enabled |

**Requirements**:
- WebGL 2.0 support
- JavaScript enabled
- Hardware acceleration recommended

---

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click "New Project" and import your repository
4. Vercel will auto-detect Vite settings
5. Click "Deploy"

```bash
# Or use Vercel CLI
npm i -g vercel
vercel
```

### Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in
3. Click "New site from Git"
4. Select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "predeploy": "npm run build",
# "deploy": "gh-pages -d dist"

# Deploy
npm run deploy
```

---

## Performance Tips

- The game runs best on modern browsers with WebGL 2 support
- On mobile devices, close other browser tabs for better performance
- Lower screen brightness to enhance the retro CRT effect
- For older devices, consider reducing the number of decorations in `resumeData.js`

---

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Blank screen | Check browser console for WebGL errors |
| Car not moving | Click on the canvas to focus it |
| Slow performance | Close other tabs, enable hardware acceleration |
| Touch controls not working | Ensure you're on the game screen (not modal) |

### Debug Mode

Open browser console and check for:
- Three.js warnings
- Physics collision issues
- State update logs

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines

- Follow existing code style
- Test on both desktop and mobile
- Update README for new features
- Keep commits atomic and descriptive

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) - React renderer for Three.js
- [Rapier Physics](https://rapier.rs/) - Fast physics engine
- [Zustand](https://zustand-demo.pmnd.rs/) - Lightweight state management
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS

---

Built with React Three Fiber
