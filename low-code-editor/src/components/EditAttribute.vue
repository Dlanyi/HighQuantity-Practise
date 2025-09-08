<template>
  <div class="edit-attribute-panel">
    <div class="panel-header">
      <h3>属性编辑区</h3>
    </div>

    <el-form
      v-if="nodeInfo && nodeInfo.attributes"
      label-width="auto"
      class="attribute-form"
      :model="nodeInfo"
    >
      <!-- <el-form-item label="id" prop="id">
        <el-input v-model="nodeId" disabled />
      </el-form-item>
      <el-form-item label="类型" prop="type">
        <el-input disabled />
      </el-form-item> -->
      <el-form-item
        v-if="['circle', 'rect'].includes(nodeInfo.type || '')"
        label="x"
        prop="x"
      >
        <el-input v-model="nodeInfo.attributes.x" />
      </el-form-item>
      <el-form-item
        v-if="['circle', 'rect'].includes(nodeInfo.type || '')"
        label="y"
        prop="y"
      >
        <el-input v-model="nodeInfo.attributes.y" />
      </el-form-item>
      <el-form-item
        v-if="['circle'].includes(nodeInfo.type || '')"
        label="半径"
        prop="radius"
      >
        <el-input v-model="nodeInfo.attributes.radius" />
      </el-form-item>
      <el-form-item
        v-if="['rect'].includes(nodeInfo.type || '')"
        label="宽度"
        prop="width"
      >
        <el-input v-model="nodeInfo.attributes.width" />
      </el-form-item>
      <el-form-item
        v-if="['rect'].includes(nodeInfo.type || '')"
        label="高度"
        prop="height"
      >
        <el-input v-model="nodeInfo.attributes.height" />
      </el-form-item>
      <el-form-item label="背景色" prop="backgroundColor">
        <el-input v-model="nodeInfo.attributes.backgroundColor" type="color" />
      </el-form-item>
      <el-form-item label="边框宽度" prop="borderWidth">
        <el-input v-model="nodeInfo.attributes.borderWidth" />
      </el-form-item>
      <el-form-item label="边框颜色" prop="borderColor">
        <el-input v-model="nodeInfo.attributes.borderColor" type="color" />
      </el-form-item>
      <el-form-item
        v-if="['poly'].includes(nodeInfo.type || '')"
        label="顶点"
        prop="points"
      >
        <el-input v-model="nodeInfo.attributes.points" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue';
import { GraphNode } from '../editor/nodes/GraphNode';
const nodeInfo = ref<GraphNode | null>(null);
const props = defineProps<{
  selectedNode?: GraphNode;
}>();

watch(
  () => props.selectedNode,
  (newVal) => {
    if (newVal) {
      // console.log('选中的节点:', newVal);
      // console.log('节点属性:', newVal.attributes);
      nodeInfo.value = newVal;
    }
  },
  { immediate: true }
);
watch(
  () => nodeInfo.value?.attributes,
  (newVal) => {
    if (newVal) {
      // 转换所有数字类型属性
      const numericFields = [
        'x',
        'y',
        'width',
        'height',
        'radius',
        'borderWidth',
      ];
      numericFields.forEach((field) => {
        if (newVal[field] !== undefined) {
          newVal[field] = Number(newVal[field]);
        }
      });
      //找到该节点，更新它的attributes
      props.selectedNode?.setAttributes(newVal);
    }
  },
  { deep: true }
);
</script>

<style scoped>
.edit-attribute-panel {
  flex: 1;
  /* width: 280px; */
  height: 100vh;
  background: #fff;
  border-left: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.panel-header {
  padding: 12px 16px;
  border-bottom: 1px solid #e4e7ed;
  background: #fafafa;
}

.panel-header h3 {
  margin: 0;
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.panel-content {
  flex: 1;
  padding: 16px;
}

.attribute-form {
  max-width: none;
}

:deep(.el-form-item) {
  margin-bottom: 12px;
}

:deep(.el-form-item__label) {
  font-size: 13px;
  color: #666;
  font-weight: normal;
  line-height: 32px;
}

:deep(.el-input),
:deep(.el-input-number) {
  font-size: 13px;
}

:deep(.el-input__wrapper) {
  border-radius: 4px;
  border: 1px solid #dcdfe6;
  background-color: #f8f9fa;
}

:deep(.el-input__wrapper:hover) {
  border-color: #c0c4cc;
}

:deep(.el-input__wrapper.is-focus) {
  border-color: #409eff;
  background-color: #fff;
}

:deep(.el-input-number .el-input__wrapper) {
  background-color: #f8f9fa;
}

:deep(.el-color-picker) {
  width: 100%;
}

:deep(.el-color-picker__trigger) {
  width: 100%;
  height: 32px;
  border-radius: 4px;
  border: 1px solid #dcdfe6;
}

:deep(.el-scrollbar__view) {
  padding-right: 8px;
}
</style>
