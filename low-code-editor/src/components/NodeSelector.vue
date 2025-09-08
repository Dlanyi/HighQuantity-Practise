<template>
  <div class="selector-container">
    <div
      class="selector-item"
      v-for="item in defaultGraphData.nodes"
      :key="item.id"
    >
      <img
        v-if="typeMap[item.type]"
        :src="typeMap[item.type]"
        :alt="item.type"
        @dragstart="onDragStart($event, item)"
      />
      <div v-else class="placeholder">{{ item.type }}</div>
    </div>
  </div>
</template>
<script setup lang="ts">
import rectPng from '../assets/rect.png';
import circlePng from '../assets/circle.png';
import defaultGraphData from '../defaultNode.json';
const typeMap: Record<string, string> = {
  rect: rectPng,
  circle: circlePng,
};

const onDragStart = (event: DragEvent, item: any) => {
  event.dataTransfer?.setData('text/plain', JSON.stringify(item));
};
</script>
<style scoped>
.selector-container {
  flex: 1;
  height: 100%;
  background-color: #f5f5f5;
  padding: 10px;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.selector-item {
  width: 60px;
  height: 60px;
  border: 1px solid #ddd;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  cursor: pointer;
}

.selector-item img {
  max-width: 40px;
  max-height: 40px;
  object-fit: contain;
}

.placeholder {
  font-size: 12px;
  color: #666;
  text-align: center;
}
</style>
