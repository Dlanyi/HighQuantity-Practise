<template>
  <NodeSelector />
  <div class="editor-container">
    <!-- 这里要变成块级元素，因为inline默认底部有空白间距，在height:100%的情况下会撑开父级元素,导致滚动条 -->
    <!-- 给画布设置宽高，让它撑开父元素，而不是让画布适应父元素 ，由画布类创建canvas，不再这里自己创建了-->
    <canvas
      ref="canvasRef"
      style="width: 100%; height: 100%; display: block"
    ></canvas>
  </div>
  <EditAttribute :selectedNode="selectedNodeRef[0]" />
</template>
<script setup lang="ts">
import { effect, onMounted, ref } from 'vue';
import NodeSelector from './components/NodeSelector.vue';
import EditAttribute from './components/EditAttribute.vue';
import { Circle } from './editor/nodes/Circle';
import { Rect } from './editor/nodes/Rect';
// import editor from './editor/index.ts';
import { createNode } from './utils/index';
import { GraphView } from './editor/GraphView';
import { GraphNode } from './editor/nodes/GraphNode';

const canvasRef = ref(null);
//其实就是画布实例
const graphViewRef = ref<GraphView | null>(null);
//保存选中的节点
const selectedNodeRef = ref<GraphNode[]>([]);
onMounted(() => {
  // 设置Canvas实际尺寸与显示容器匹配，否则会被拉伸
  if (canvasRef.value) {
    const canvas = canvasRef.value as HTMLCanvasElement;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;
  }

  graphViewRef.value = new GraphView({
    canvas: canvasRef.value,
    nodes: [],
    backgroundColor: '#f5f5f5',
  });

  graphViewRef.value.addEventListener(
    'dragenter',
    (event?: MouseEvent | DragEvent) => {
      if (event && 'dataTransfer' in event) {
        event.preventDefault();
      }
    }
  );

  graphViewRef.value.addEventListener(
    'dragover',
    (event?: MouseEvent | DragEvent) => {
      event?.preventDefault();
    }
  );
  //放下元素时触发
  graphViewRef.value.addEventListener(
    'drop',
    (event: MouseEvent | DragEvent) => {
      if (event && 'dataTransfer' in event) {
        event.preventDefault();
        const dragData = JSON.parse(
          event.dataTransfer?.getData('text/plain') || '{}'
        );
        //这里的event参数是由graphview传来的，所以这里的event.offsetx（相对于触发事件的元素的坐标）已经是相对于canvas的位置了
        dragData.attributes.x = event.offsetX;
        dragData.attributes.y = event.offsetY;
        const node = createNode(
          graphViewRef.value?.getContext() as CanvasRenderingContext2D,
          dragData
        );

        if (node) {
          graphViewRef.value?.addNode(node);
        }
      }
    }
  );
  let isMouseDown = false;
  graphViewRef.value.addEventListener('mousedown', (event: MouseEvent) => {
    isMouseDown = true;

    const clickedNode = graphViewRef.value?.getClickedNode(
      event.offsetX,
      event.offsetY
    );
    console.log(clickedNode);

    //如果点击的节点已经选中，就不管
    if (clickedNode && selectedNodeRef.value?.includes(clickedNode)) {
    } else if (clickedNode) {
      //单选时直接替换选中的节点数组
      selectedNodeRef.value = [clickedNode];
    }
    //shift键时，多选
    // if (event.shiftKey) {
    //   selectedNodeRef.value.unshift(clickedNode);
    // }
  });

  graphViewRef.value.addEventListener('mousemove', (event: MouseEvent) => {
    if (isMouseDown) {
      selectedNodeRef.value[0].setAttribute(
        'x',
        selectedNodeRef.value[0].attributes.x + event.movementX
      );
      selectedNodeRef.value[0].setAttribute(
        'y',
        selectedNodeRef.value[0].attributes.y + event.movementY
      );
    }
  });
  graphViewRef.value.addEventListener('mouseup', () => {
    isMouseDown = false;
  });

  // const circle = new Circle(
  //   graphViewRef.value.getContext() as CanvasRenderingContext2D,
  //   {
  //     x: 100,
  //     y: 100,
  //     radius: 30,
  //   }
  // );
  // circle.setGraphView(graphViewRef.value);
  // const rect = new Rect(
  //   graphViewRef.value.getContext() as CanvasRenderingContext2D,
  //   {
  //     x: 100,
  //     y: 200,
  //     width: 100,
  //     height: 100,
  //   }
  // );
  // rect.setGraphView(graphViewRef.value);
  // graphViewRef.value.addNode(circle);
  // graphViewRef.value.addNode(rect);
});
</script>
<style scoped>
.editor-container {
  flex: 3;
  height: 100%;
}

canvas {
  display: block; /* 移除inline默认的底部空白 */
  width: 100%;
  height: 100%;
  object-fit: contain;
}
</style>
