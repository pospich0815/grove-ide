<script setup lang="ts">
import CodeEditor from '../features/editor/CodeEditor.vue'
</script>

<template>
  <main class="tab-area">
    <header>Tab Area</header>
    <CodeEditor />
  </main>
</template>

<style scoped>
.tab-area {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: hidden;
}

header {
  padding: 8px 12px;
  flex-shrink: 0;
}
</style>