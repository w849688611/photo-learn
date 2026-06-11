<script setup lang="ts">
import { computed, ref } from 'vue'
import { ArrowLeft, ExternalLink } from 'lucide-vue-next'
import AppShell from '../components/AppShell.vue'
import MarkdownBlock from '../components/MarkdownBlock.vue'
import SummaryGrid from '../components/SummaryGrid.vue'
import { findItem } from '../lib/library'

const props = defineProps<{
  id: string
}>()

const item = computed(() => findItem(decodeURIComponent(props.id)))
const activeTab = ref<'card' | 'analysis'>('card')
</script>

<template>
  <AppShell>
    <template #actions>
      <RouterLink class="button button--ghost" to="/"><ArrowLeft :size="16" />返回</RouterLink>
    </template>

    <section v-if="item" class="detail-page">
      <div class="detail-visual">
        <img :src="item.image" :alt="item.title" />
      </div>

      <div class="detail-content">
        <div class="detail-title">
          <p class="eyebrow">{{ item.category }}</p>
          <h1>{{ item.title }}</h1>
          <div class="tag-row">
            <span v-for="tag in item.tags" :key="tag" class="tag-pill">{{ tag }}</span>
          </div>
        </div>

        <SummaryGrid :item="item" />

        <div class="detail-actions">
          <RouterLink class="button" :to="{ name: 'practice', params: { id: item.slug } }">
            现场模式
            <ExternalLink :size="16" />
          </RouterLink>
        </div>

        <div class="tabs">
          <button :class="{ active: activeTab === 'card' }" type="button" @click="activeTab = 'card'">复刻卡片</button>
          <button :class="{ active: activeTab === 'analysis' }" type="button" @click="activeTab = 'analysis'">详细拆解</button>
        </div>

        <MarkdownBlock v-if="activeTab === 'card'" :source="item.cardMarkdown" />
        <MarkdownBlock v-else :source="item.analysisMarkdown" :image-src="item.image" />
      </div>
    </section>

    <section v-else class="empty-state">
      <h1>没有找到这张样片</h1>
      <RouterLink class="button" to="/">回到样片库</RouterLink>
    </section>
  </AppShell>
</template>
