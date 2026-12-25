<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { monaco } from './monaco'

const container = ref<HTMLDivElement | null>(null)

let editor: monaco.editor.IStandaloneCodeEditor
let model: monaco.editor.ITextModel

onMounted(() => {
    if (!container.value) return

    model = monaco.editor.createModel(
        'Console.WriteLine("Hello Grove!");',
        'csharp'
    )

    editor = monaco.editor.create(container.value, {
        model,
        theme: 'vs-dark',
        automaticLayout: true,
        fontSize: 14,
        minimap: {
            enabled: false
        }
    })
})

onBeforeUnmount(() => {
    editor?.dispose()
    model?.dispose()
})
</script>

<template>
    <div ref="container" class="code-editor"></div>
</template>

<style scoped>
.code-editor {
    flex: 1;
    width: 100%;
    min-width: 0;
    min-height: 0;
    overflow: hidden;
}
</style>