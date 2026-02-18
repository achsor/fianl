# Angry Birds Game with Vue 3

A physics-based Angry Birds game implementation using Vue 3, Vite, and Matter.js physics engine.

## Features

- **Basic Physics Engine**: Slingshot launching, parabolic motion, collision detection
- **Interactive Gameplay**: Drag and release to launch birds
- **Realistic Physics**: Powered by Matter.js for accurate physics simulation
- **Responsive Design**: Works on both desktop and mobile devices
- **Clean UI**: Modern, intuitive user interface

## Technology Stack

- **Vue 3** - Frontend framework
- **Vite** - Build tool and development server
- **TypeScript** - Type-safe JavaScript
- **Matter.js** - 2D physics engine
- **Canvas API** - Game rendering

## Project Structure

```
bird-game/
├── src/
│   ├── components/          # Vue components
│   │   ├── GameCanvas.vue   # Main game canvas
│   │   ├── GameUI.vue       # Game controls and UI
│   │   ├── Bird.vue         # Bird component
│   │   └── Obstacle.vue     # Obstacle component
│   ├── composables/         # Composition API functions
│   │   ├── usePhysics.ts    # Physics engine integration
│   │   ├── useGameLogic.ts  # Game state and logic
│   │   └── useInput.ts      # Input handling
│   ├── utils/               # Utility functions
│   │   └── physics.ts       # Physics calculations
│   ├── types/               # TypeScript type definitions
│   │   └── game.ts
│   ├── App.vue
│   └── main.ts
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/achsor/fianl/bird.git
   cd bird
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Open browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Game Mechanics

### Core Features

1. **Slingshot Launch**: Drag the bird on the slingshot, pull back, and release to launch
2. **Parabolic Motion**: Birds follow realistic parabolic trajectories with gravity
3. **Collision Detection**: Birds collide with obstacles using Matter.js physics
4. **Obstacle Destruction**: Obstacles have health points and break when hit

### Controls

- **Desktop**: Click and drag with mouse
- **Mobile**: Touch and drag with finger
- **Reset Button**: Restart the game with fresh obstacles

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

### Key Implementation Details

- Physics engine integration using Matter.js
- Game loop using requestAnimationFrame
- Collision detection via Matter.js events
- Reactive game state management with Vue 3 Composition API
- Responsive canvas rendering

## Future Enhancements

Potential features to add:

- Multiple bird types with special abilities
- Different obstacle materials (wood, glass, stone)
- Score system and star ratings
- Level progression
- Sound effects and background music
- Particle effects for collisions

## License

MIT License

## Credits

Built as a demonstration of Vue 3 and physics-based game development.

© 2026 Angry Birds Vue Demo