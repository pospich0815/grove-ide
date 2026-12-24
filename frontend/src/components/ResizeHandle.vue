<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    axis?: 'x' | 'y'
  }>(),
  {
    axis: 'x'
  }
)

const emit = defineEmits<{
  resize: [delta: number]
}>()

let lastPosition = 0

function getPosition(event: PointerEvent): number {
  return props.axis === 'x'
    ? event.clientX
    : event.clientY
}

function startResize(event: PointerEvent) {
  if (event.button !== 0) return

  event.preventDefault()

  const target = event.currentTarget as HTMLElement

  lastPosition = getPosition(event)
  target.setPointerCapture(event.pointerId)
}

function moveResize(event: PointerEvent) {
  const target = event.currentTarget as HTMLElement

  if (!target.hasPointerCapture(event.pointerId)) return

  const position = getPosition(event)
  const delta = position - lastPosition

  lastPosition = position

  emit('resize', delta)
}
</script>

<template>
  <div class="resize-handle" :class="props.axis" @pointerdown="startResize" @pointermove="moveResize" />
</template>

<style scoped>
.resize-handle {
  touch-action: none;
  user-select: none;
}

.resize-handle.x {
  width: 5px;
  height: 100%;
  cursor: col-resize;
}

.resize-handle.y {
  width: 100%;
  height: 5px;
  cursor: row-resize;
}

.resize-handle:hover,
.resize-handle:active {
  background: #527aab;
}
</style>