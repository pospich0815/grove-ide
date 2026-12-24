<script setup lang="ts">
import TopBar from '../layout/TopBar.vue'
import LeftSideBar from '../layout/LeftSideBar.vue';
import RightSideBar from '../layout/RightSideBar.vue';
import TabArea from '../layout/TabArea.vue';
import StatusBar from '../layout/StatusBar.vue';
import BottomPanel from '../layout/BottomPanel.vue';
import ResizeHandle from '../components/ResizeHandle.vue';

import { ref, computed } from 'vue'

const leftSidebarVisible = ref(true)
const leftSidebarWidth = ref(240)

const rightSidebarVisible = ref(true)
const rightSideBarWidth = ref(280)

const bottomPanelVisible = ref(true)
const bottomPanelHeight = ref(200)

const gridColumns = computed(() => {
  const left = leftSidebarVisible.value
    ? `${leftSidebarWidth.value}px`
    : '0px'

  const right = rightSidebarVisible.value
    ? `${rightSideBarWidth.value}px`
    : '0px'

  return `${left} minmax(0, 1fr) ${right}`
})

const gridRows = computed(() => {
  const bottom = bottomPanelVisible.value
    ? `${bottomPanelHeight.value}px`
    : '0px'

  return `40px minmax(0, 1fr) ${bottom} 24px`
})

function toggleLeftSidebar() {
  leftSidebarVisible.value = !leftSidebarVisible.value
}

function resizeLeftSidebar(delta: number) {
  leftSidebarWidth.value = Math.max(
    150,
    Math.min(500, leftSidebarWidth.value + delta)
  )
}

function toggleRightSidebar() {
  rightSidebarVisible.value = !rightSidebarVisible.value
}

function resizeRightSidebar(delta: number) {
  rightSideBarWidth.value = Math.max(
    150,
    Math.min(550, rightSideBarWidth.value - delta))
}

function toggleBottomPanel() {
  bottomPanelVisible.value = !bottomPanelVisible.value
}

function resizeBottomPanel(delta: number) {
  bottomPanelHeight.value = Math.max(
    100,
    Math.min(500, bottomPanelHeight.value - delta)
  )
}
</script>

<template>
  <div class="app-shell" :style="{
    gridTemplateColumns: gridColumns,
    gridTemplateRows: gridRows
  }">
    <TopBar class="top" :left-sidebar-visible="leftSidebarVisible" :right-sidebar-visible="rightSidebarVisible"
      :bottom-panel-visible="bottomPanelVisible" @toggle-left-sidebar="toggleLeftSidebar"
      @toggle-right-sidebar="toggleRightSidebar" @toggle-bottom-panel="toggleBottomPanel"></TopBar>

    <div v-if="leftSidebarVisible" class="left panel-container">
      <LeftSideBar />

      <ResizeHandle class="left-resize-handle" @resize="resizeLeftSidebar" />
    </div>

    <TabArea class="center"></TabArea>

    <div v-if="rightSidebarVisible" class="right panel-container">
      <RightSideBar />

      <ResizeHandle class="right-resize-handle" @resize="resizeRightSidebar" />
    </div>

    <div v-if="bottomPanelVisible" class="bottom panel-container">
      <BottomPanel />

      <ResizeHandle axis="y" class="bottom-resize-handle" @resize="resizeBottomPanel" />
    </div>

    <StatusBar class="status"></StatusBar>
  </div>
</template>

<style scoped>
.app-shell {
  display: grid;
  height: 100%;
  width: 100%;

  grid-template-rows: 40px minmax(0, 1fr) 200px 24px;

  grid-template-areas:
    "top     top     top"
    "left    center  right"
    "left    bottom  right"
    "status  status  status";
}

.top {
  grid-area: top;
}

.left {
  grid-area: left;
}

.center {
  grid-area: center;
}

.right {
  grid-area: right;
}

.bottom {
  grid-area: bottom;
}

.status {
  grid-area: status;
}

.left,
.right,
.bottom {
  background: #22252a;
  border: 1px solid #333;
}

.panel-container {
  position: relative;
  min-width: 0;
  min-height: 0;
}

.panel-container> :first-child {
  height: 100%;
}

.left-resize-handle,
.right-resize-handle,
.bottom-resize-handle {
  position: absolute;
  top: 0;
  z-index: 10;
}

.left-resize-handle {
  right: 0;
}

.right-resize-handle,
.bottom-resize-handle {
  left: 0;
}
</style>