import { GraphNode } from './GraphNode';

interface RectAttributes {
  x: number;
  y: number;
  width: number;
  height: number;
  backgroundColor?: string;
  borderWidth?: number;
  borderColor?: string;
}

export class Rect extends GraphNode<RectAttributes> {
  constructor(ctx: CanvasRenderingContext2D, attributes: RectAttributes) {
    super(ctx, attributes);
    this.attributes.x = attributes.x;
    this.attributes.y = attributes.y;
    this.attributes.width = attributes.width;
    this.attributes.height = attributes.height;
    this.attributes.backgroundColor = attributes.backgroundColor;
    this.attributes.borderWidth = attributes.borderWidth;
    this.attributes.borderColor = attributes.borderColor;
    this.type = 'rect';
  }

  public draw() {
    // console.log('绘制', this.attributes);

    if (this.ctx) {
      this.ctx.beginPath();
      this.ctx.rect(
        this.attributes.x,
        this.attributes.y,
        this.attributes.width,
        this.attributes.height
      );
      this.ctx.fillStyle = this.attributes.backgroundColor || '#fff';
      this.ctx.fill();
      this.ctx.closePath();
      this.ctx.strokeStyle = this.attributes.borderColor || '#000';
      this.ctx.stroke();
    }
  }

  public isPointInNode({ x, y }: { x: number; y: number }): boolean {
    // 检查点是否在矩形范围内
    return (
      x >= this.attributes.x &&
      x <= this.attributes.x + this.attributes.width &&
      y >= this.attributes.y &&
      y <= this.attributes.y + this.attributes.height
    );
  }
}
