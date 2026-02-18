/**
 * 计算抛物线轨迹
 * @param startX 起始X坐标
 * @param startY 起始Y坐标
 * @param velocity 初始速度
 * @param angle 发射角度（弧度）
 * @param gravity 重力加速度（默认9.8）
 * @param timeStep 时间步长（默认0.1秒）
 * @param maxPoints 最大轨迹点数量（默认50）
 */
export function calculateTrajectory(
  startX: number,
  startY: number,
  velocity: number,
  angle: number,
  gravity: number = 9.8,
  timeStep: number = 0.1,
  maxPoints: number = 50
): Array<{ x: number; y: number; time: number }> {
  const points = [];
  const vx = velocity * Math.cos(angle);
  const vy = velocity * Math.sin(angle);

  for (let i = 0; i < maxPoints; i++) {
    const t = i * timeStep;
    const x = startX + vx * t;
    const y = startY + vy * t + 0.5 * gravity * t * t;

    // 如果点超出地面（y > 600），停止计算
    if (y > 600) {
      break;
    }

    points.push({ x, y, time: t });
  }

  return points;
}

/**
 * 计算拖拽距离对应的发射速度
 * @param dragDistance 拖拽距离（像素）
 * @param maxDistance 最大拖拽距离（默认150像素）
 * @param maxVelocity 最大发射速度（默认20）
 */
export function calculateVelocity(
  dragDistance: number,
  maxDistance: number = 150,
  maxVelocity: number = 20
): number {
  const ratio = Math.min(dragDistance / maxDistance, 1);
  return ratio * maxVelocity;
}

/**
 * 计算两点之间的角度（弧度）
 * @param x1 起点X
 * @param y1 起点Y
 * @param x2 终点X
 * @param y2 终点Y
 */
export function calculateAngle(x1: number, y1: number, x2: number, y2: number): number {
  return Math.atan2(y2 - y1, x2 - x1);
}

/**
 * 计算两点之间的距离
 */
export function calculateDistance(x1: number, y1: number, x2: number, y2: number): number {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

/**
 * 检查两个矩形是否碰撞（AABB检测）
 */
export function checkRectCollision(
  rect1: { x: number; y: number; width: number; height: number },
  rect2: { x: number; y: number; width: number; height: number }
): boolean {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
}

/**
 * 检查圆和矩形是否碰撞
 */
export function checkCircleRectCollision(
  circle: { x: number; y: number; radius: number },
  rect: { x: number; y: number; width: number; height: number }
): boolean {
  // 找到矩形上距离圆心最近的点
  const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width));
  const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height));

  // 计算圆心到该点的距离
  const distanceX = circle.x - closestX;
  const distanceY = circle.y - closestY;

  return (distanceX * distanceX + distanceY * distanceY) < (circle.radius * circle.radius);
}