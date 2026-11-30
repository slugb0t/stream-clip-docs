<script setup lang="ts">
import { computed, onMounted, ref, useId, watch } from 'vue'
import { useData } from 'vitepress'

const props = defineProps<{ source: string }>()
const { isDark } = useData()
const code = computed(() => decodeURIComponent(props.source))
const diagramId = `diagram-${useId().replace(/[^a-zA-Z0-9-]/g, '')}`
const svg = ref('')
const error = ref(false)
let revision = 0

async function render() {
  const current = ++revision
  error.value = false
  try {
    const { default: mermaid } = await import('mermaid')
    if (current !== revision) return
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      theme: isDark.value ? 'dark' : 'default',
      fontFamily: 'inherit'
    })
    const result = await mermaid.render(`${diagramId}-${current}`, code.value)
    if (current === revision) svg.value = result.svg
  } catch {
    if (current === revision) {
      svg.value = ''
      error.value = true
    }
  }
}

onMounted(() => {
  render()
  watch([code, isDark], render)
})
</script>

<template>
  <figure class="pipeline-diagram" aria-label="Stream clips pipeline">
    <div v-if="svg" class="diagram-image" role="img" aria-label="Stream clips pipeline" v-html="svg" />
    <details :open="!svg">
      <summary>{{ error ? 'Diagram unavailable. View its text.' : 'View diagram text' }}</summary>
      <pre><code>{{ code }}</code></pre>
    </details>
  </figure>
</template>

<style scoped>
.pipeline-diagram {
  margin: 1.5rem 0;
}

.diagram-image {
  overflow-x: auto;
}

.diagram-image :deep(svg) {
  min-width: 40rem;
  max-width: 100%;
  height: auto;
}

summary {
  cursor: pointer;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
}

pre {
  overflow-x: auto;
  padding: 1rem;
  background: var(--vp-code-block-bg);
  border-radius: 0.5rem;
  font-size: 0.875rem;
}
</style>
