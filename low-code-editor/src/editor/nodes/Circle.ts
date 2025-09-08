import { GraphNode } from './GraphNode';

interface CircleAttributes {
  x: number;
  y: number;
  radius: number;
  backgroundColor?: string;
  borderWidth?: number;
  borderColor?: string;
}

export class Circle extends GraphNode<CircleAttributes> {
  constructor(ctx: CanvasRenderingContext2D, attributes: CircleAttributes) {
    super(ctx, attributes);
    this.attributes.x = attributes.x;
    this.attributes.y = attributes.y;
    this.attributes.radius = attributes.radius;
    this.attributes.backgroundColor = attributes.backgroundColor;
    this.attributes.borderWidth = attributes.borderWidth;
    this.attributes.borderColor = attributes.borderColor;
    this.type = 'circle';
  }
  public draw() {
    if (this.ctx) {
      this.ctx.beginPath();
      this.ctx.arc(
        this.attributes.x,
        this.attributes.y,
        this.attributes.radius,
        0,
        2 * Math.PI
      );
      this.ctx.fillStyle = this.attributes.backgroundColor || '#fff';
      this.ctx.fill();
      this.ctx.closePath();
      this.ctx.strokeStyle = this.attributes.borderColor || '#000';
      this.ctx.stroke();
    }
  }
  /**
   *
   * @param x,y都是相对于画布的坐标
   * @returns
   */
  public isPointInNode({ x, y }: { x: number; y: number }): boolean {
    const distanceSquared =
      Math.pow(x - this.attributes.x, 2) + Math.pow(y - this.attributes.y, 2);
    const radiusSquared = Math.pow(this.attributes.radius, 2);
    return distanceSquared <= radiusSquared;
  }
}
