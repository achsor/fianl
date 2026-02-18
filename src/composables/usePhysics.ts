import Matter from 'matter-js';

export interface PhysicsWorld {
  engine: Matter.Engine;
  render: Matter.Render | null;
  runner: Matter.Runner | null;
}

export function usePhysics(canvasElement: HTMLCanvasElement) {
  const { Engine, Render, Runner, Bodies, Composite, World, Mouse, MouseConstraint } = Matter;

  // 创建物理引擎
  const engine = Engine.create();
  engine.gravity.y = 1; // 设置重力

  // 创建渲染器
  const render = Render.create({
    canvas: canvasElement,
    engine: engine,
    options: {
      width: 800,
      height: 600,
      wireframes: false, // 显示实体
      background: '#87CEEB' // 天空蓝
    }
  });

  // 创建运行器
  const runner = Runner.create();

  // 启动渲染和运行
  Render.run(render);
  Runner.run(runner, engine);

  // 创建世界边界
  const boundaries = [
    // 地面
    Bodies.rectangle(400, 610, 810, 20, { isStatic: true, render: { fillStyle: '#8B4513' } }),
    // 左墙
    Bodies.rectangle(-10, 300, 20, 600, { isStatic: true, render: { fillStyle: '#8B4513' } }),
    // 右墙
    Bodies.rectangle(810, 300, 20, 600, { isStatic: true, render: { fillStyle: '#8B4513' } }),
    // 天花板（可选）
    Bodies.rectangle(400, -10, 810, 20, { isStatic: true, render: { fillStyle: '#8B4513' } })
  ];

  World.add(engine.world, boundaries);

  // 创建鼠标控制
  const mouse = Mouse.create(canvasElement);
  const mouseConstraint = MouseConstraint.create(engine, {
    mouse: mouse,
    constraint: {
      stiffness: 0.2,
      render: {
        visible: false
      }
    }
  });

  World.add(engine.world, mouseConstraint);

  // 工具函数
  const createBird = (x: number, y: number, radius: number = 20) => {
    return Bodies.circle(x, y, radius, {
      restitution: 0.5,
      density: 0.004,
      render: {
        fillStyle: '#FFD700',
        strokeStyle: '#FF8C00',
        lineWidth: 2
      },
      label: 'bird'
    });
  };

  const createObstacle = (x: number, y: number, width: number, height: number) => {
    return Bodies.rectangle(x, y, width, height, {
      isStatic: true,
      restitution: 0.2,
      render: {
        fillStyle: '#8B4513',
        strokeStyle: '#654321',
        lineWidth: 2
      },
      label: 'obstacle'
    });
  };

  const destroyBody = (body: Matter.Body) => {
    World.remove(engine.world, body);
  };

  const update = () => {
    Engine.update(engine, 1000 / 60); // 60fps
  };

  const cleanup = () => {
    Render.stop(render);
    Runner.stop(runner);
    Engine.clear(engine);
  };

  return {
    engine,
    render,
    runner,
    createBird,
    createObstacle,
    destroyBody,
    update,
    cleanup,
    mouseConstraint
  };
}