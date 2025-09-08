import { GraphNode } from './nodes/GraphNode';
export class GraphView {
  //canvas元素
  canvas: HTMLCanvasElement | null = null;
  //canvas上下文，用于绘制节点
  ctx: CanvasRenderingContext2D | null = null;
  //节点数组
  nodes: GraphNode[] = [];
  backgroundColor: string = '#fff';
  observers: object = {};
  constructor(options: any) {
    this.canvas = options.canvas;
    this.ctx = options.canvas?.getContext('2d') || null;
    this.nodes = options.nodes;
    this.backgroundColor = options.backgroundColor;
    this.listenEvent();
  }
  public getContext() {
    return this.ctx;
  }
  public setBackgroundColor(backgroundColor: string) {
    this.backgroundColor = backgroundColor;
  }
  public setContext(ctx: CanvasRenderingContext2D) {
    this.ctx = ctx;
  }
  public setcanvas(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
  }
  public setNodes(nodes: GraphNode[]) {
    this.nodes = nodes;
  }
  public addNode(node: GraphNode) {
    // 为新增节点设置 GraphView 引用，否则移动过程中无法清除之前的绘制
    node.setGraphView(this);
    this.nodes.push(node);
    this.redraw();
  }

  public redraw() {
    if (this.ctx && this.canvas) {
      // 清除画布
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      // 重绘所有节点
      this.nodes.forEach((node) => node.draw());
    }
  }
  public removeNode(node: GraphNode) {
    this.nodes = this.nodes.filter((item) => item.id !== node.id);
  }

  public addEventListener(
    type: string,
    observer: (event: MouseEvent | DragEvent) => void
  ) {
    if (!this.observers[type]) {
      this.observers[type] = [];
    }
    this.observers[type].push(observer);
  }

  private listenEvent() {
    this.canvas?.addEventListener('click', (event) => {
      this.observers['click']?.forEach((observer) => {
        observer(event);
      });
    });
    this.canvas?.addEventListener('dragover', (event) => {
      this.observers['dragover']?.forEach((observer) => {
        observer(event);
      });
    });
    this.canvas?.addEventListener('dragenter', (event) => {
      this.observers['dragenter']?.forEach((observer) => {
        observer(event);
      });
    });
    this.canvas?.addEventListener('drop', (event) => {
      this.observers['drop']?.forEach((observer) => {
        observer(event);
      });
    });
    this.canvas?.addEventListener('mousedown', (event) => {
      this.observers['mousedown']?.forEach((observer) => {
        observer(event);
      });
    });
    this.canvas?.addEventListener('mousemove', (event) => {
      this.observers['mousemove']?.forEach((observer) => {
        observer(event);
      });
    });
    this.canvas?.addEventListener('mouseup', (event) => {
      this.observers['mouseup']?.forEach((observer) => {
        observer(event);
      });
    });
  }
  public getClickedNode(x: number, y: number) {
    // 使用 find 方法找到第一个匹配的节点，注意不能用forEach（无返回值）
    const node = this.nodes.find((node) => node.isPointInNode({ x, y }));
    return node || null;
  }
  //获取鼠标点击相对于画布的坐标
  // public getCanvasTriggerPosition(x, y) {
  //   return {
  //     x: x - (this.canvas?.offsetLeft || 0),
  //     y: y - (this.canvas?.offsetTop || 0),
  //   };
  // }
}
