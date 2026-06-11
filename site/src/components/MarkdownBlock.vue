<script setup lang="ts">
import { computed } from 'vue'
import { renderMarkdown } from '../lib/markdown'

const props = defineProps<{
  source: string
  imageSrc?: string
}>()

const normalizedSource = computed(() => {
  if (!props.imageSrc) return props.source

  return props.source.replace(/!\[([^\]]*)\]\(([^)]+\.(?:png|jpg|jpeg|webp))\)/gi, (_match, alt) => {
    return `![${alt}](${props.imageSrc})`
  })
})

const html = computed(() => renderMarkdown(normalizedSource.value))
</script>

<template>
  <article class="markdown-block" v-html="html" />
</template>
