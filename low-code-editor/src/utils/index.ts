import { Rect } from '../editor/nodes/Rect';
import { Circle } from '../editor/nodes/Circle';
export function createNode(
  ctx: CanvasRenderingContext2D,
  {
    id,
    type,
    attributes,
  }: {
    id: string;
    type: string;
    attributes: any;
  }
) {
  switch (type) {
    case 'rect':
      return new Rect(ctx, attributes);
    case 'circle':
      return new Circle(ctx, attributes);
    default:
      return null;
  }
}
