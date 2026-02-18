export interface Bird {
  id: string;
  body: Matter.Body;
  isLaunched: boolean;
  launchTime: number | null;
}

export interface Obstacle {
  id: string;
  body: Matter.Body;
  health: number;
}

export interface GameState {
  isDragging: boolean;
  isFlying: boolean;
  score: number;
  currentBird: Bird | null;
  obstacles: Obstacle[];
  gameOver: boolean;
}

export interface DragState {
  isDragging: boolean;
  startX: number;
  startY: number;
  currentX: number;
  currentY: number;
}

export interface LaunchParams {
  velocity: number;
  angle: number;
  startX: number;
  startY: number;
}

export interface TrajectoryPoint {
  x: number;
  y: number;
  time: number;
}