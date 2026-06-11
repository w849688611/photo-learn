<script setup lang="ts">
import type { LibraryItem } from '../lib/types'

defineProps<{
  item: LibraryItem
  compact?: boolean
}>()
</script>

<template>
  <section :class="['summary-grid', { 'summary-grid--compact': compact }]">
    <div v-if="item.summary.focalLength">
      <span>焦段</span>
      <strong>{{ item.summary.focalLength }}</strong>
    </div>
    <div v-if="item.summary.cameraHeight">
      <span>机位</span>
      <strong>{{ item.summary.cameraHeight }}</strong>
    </div>
    <div v-if="item.summary.distance">
      <span>距离</span>
      <strong>{{ item.summary.distance }}</strong>
    </div>
    <div v-if="item.summary.composition">
      <span>构图</span>
      <strong>{{ item.summary.composition }}</strong>
    </div>
    <div v-if="item.summary.action">
      <span>动作</span>
      <strong>{{ item.summary.action }}</strong>
    </div>
    <div v-if="item.summary.prompt" class="summary-grid__wide">
      <span>口令</span>
      <strong>{{ item.summary.prompt }}</strong>
    </div>
    <div v-if="item.summary.lut">
      <span>LUT</span>
      <strong>{{ item.summary.lut }}</strong>
    </div>
  </section>
</template>
