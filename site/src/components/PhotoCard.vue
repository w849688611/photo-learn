<script setup lang="ts">
import { Camera, MapPin } from 'lucide-vue-next'
import type { LibraryItem } from '../lib/types'

defineProps<{
  item: LibraryItem
}>()
</script>

<template>
  <RouterLink class="photo-card" :to="{ name: 'detail', params: { id: item.slug } }">
    <div class="photo-card__image-wrap">
      <img :src="item.image" :alt="item.title" class="photo-card__image" loading="lazy" />
      <span class="photo-card__category">{{ item.category }}</span>
    </div>
    <div class="photo-card__body">
      <h2>{{ item.title }}</h2>
      <div class="photo-card__meta">
        <span v-if="item.summary.focalLength"><Camera :size="14" />{{ item.summary.focalLength }}</span>
        <span v-if="item.summary.cameraHeight"><MapPin :size="14" />{{ item.summary.cameraHeight }}</span>
      </div>
      <div class="tag-row">
        <span v-for="tag in item.tags.slice(0, 4)" :key="tag" class="tag-pill">{{ tag }}</span>
      </div>
    </div>
  </RouterLink>
</template>
