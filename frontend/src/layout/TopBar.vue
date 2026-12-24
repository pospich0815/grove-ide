<script setup lang="ts">
import { PanelLeft, PanelBottom, PanelRight } from '@lucide/vue';

const props = defineProps<{
  leftSidebarVisible: boolean
  rightSidebarVisible: boolean
  bottomPanelVisible: boolean
}>()

const emit = defineEmits<{
  toggleLeftSidebar: []
  toggleRightSidebar: []
  toggleBottomPanel: []
}>()
</script>

<template>
  <header class="top-bar">
    <span class="window-title">Grove IDE</span>

    <div class="toolbar">
      <button
        :class="{ active: props.leftSidebarVisible }"
        :aria-pressed="props.leftSidebarVisible"
        title="Toggle Explorer"
        aria-label="Toggle Explorer"
        @click="emit('toggleLeftSidebar')"
      >
        <PanelLeft :size="18" />
      </button>

      <button
        :class="{ active: props.bottomPanelVisible }"
        :aria-pressed="props.bottomPanelVisible"
        title="Toggle Terminal"
        aria-label="Toggle Terminal"
        @click="emit('toggleBottomPanel')"
      >
        <PanelBottom :size="18" />
      </button>

      <button
        :class="{ active: props.rightSidebarVisible }"
        :aria-pressed="props.rightSidebarVisible"
        title="Toggle Agents"
        aria-label="Toggle Agents"
        @click="emit('toggleRightSidebar')"
      >
        <PanelRight :size="18" />
      </button>
    </div>
  </header>
</template>

<style scoped>
.top-bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  border-bottom: 1px solid #333;
}

.window-title {
  font-weight: 500;
  user-select: none;
}

.toolbar {
  position: absolute;
  right: 12px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.toolbar button {
  display: flex;
  align-items: center;
  justify-content: center;

  width: 28px;
  height: 28px;
  padding: 0;

  border: none;
  border-radius: 4px;
  background: transparent;
  color: #777;
  cursor: pointer;
}

.toolbar button:hover {
  background: #35383e;
  color: #fff;
}

.toolbar button.active {
  background: #2b2e34;
  color: #d4d4d4;
}
</style>