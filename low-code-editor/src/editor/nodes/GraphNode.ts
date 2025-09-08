import { v4 as uuidv4 } from 'uuid';
export abstract class GraphNode<T = any> {
  id: string;
  type: string = '';
  attributes: T;
  ctx: CanvasRenderingContext2D | null = null;
  graphView: any = null; // 引用 GraphView 实例
  constructor(ctx: CanvasRenderingContext2D, attributes: T) {
    this.id = uuidv4();
    this.attributes = attributes;
    this.ctx = ctx;
  }
  public setContext(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }
  public getContext() {
    return this.ctx;
  }
  public draw() {}
  public setAttributes(attributes: T) {
    this.attributes = attributes;
    // 如果有 GraphView 引用，使用它的重绘方法，否则只绘制自己
    if (this.graphView && this.graphView.redraw) {
      this.graphView.redraw();
    } else {
      this.draw();
    }
  }

  public setGraphView(graphView: any) {
    this.graphView = graphView;
  }
  public getAttributes() {
    return this.attributes;
  }
  public setAttribute(key: keyof T, value: any) {
    this.attributes[key] = value;
    // 触发重绘
    if (this.graphView && this.graphView.redraw) {
      this.graphView.redraw();
    } else {
      this.draw();
    }
  }
  public getAttribute(key: keyof T) {
    return this.attributes[key];
  }
  public setType(type: string) {
    this.type = type;
  }
  public getId() {
    return this.id;
  }
  public abstract isPointInNode({ x, y }: { x: number; y: number }): boolean;
}
