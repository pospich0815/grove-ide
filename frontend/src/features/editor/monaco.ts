import * as monaco from 'monaco-editor'

import EditorWorker from 'monaco-editor/editor/editor.worker.js?worker'
import TypeScriptWorker from 'monaco-editor/languages/features/typescript/ts.worker.js?worker'

const scope = self as typeof self & {
  MonacoEnvironment: monaco.Environment
}

scope.MonacoEnvironment = {
  getWorker(_workerId, label) {
    if (label === 'typescript' || label === 'javascript') {
      return new TypeScriptWorker()
    }

    return new EditorWorker()
  }
}

export { monaco }