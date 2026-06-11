<script setup lang="ts">
import { computed } from 'vue'
import { ArrowLeft, Camera, MapPin, MessageCircle, Palette, Ruler, Sparkles } from 'lucide-vue-next'
import AppShell from '../components/AppShell.vue'
import { findItem } from '../lib/library'

const props = defineProps<{
  id: string
}>()

const item = computed(() => findItem(decodeURIComponent(props.id)))
</script>

<template>
  <AppShell>
    <template #actions>
      <RouterLink v-if="item" class="button button--ghost" :to="{ name: 'detail', params: { id: item.slug } }">
        <ArrowLeft :size="16" />详情
      </RouterLink>
    </template>

    <section v-if="item" class="practice-page">
      <div class="practice-hero">
        <img :src="item.image" :alt="item.title" />
        <div>
          <p class="eyebrow">{{ item.category }}</p>
          <h1>{{ item.title }}</h1>
        </div>
      </div>

      <div class="practice-list">
        <article v-if="item.summary.focalLength" class="practice-item">
          <Camera :size="22" />
          <span>焦段</span>
          <strong>{{ item.summary.focalLength }}</strong>
        </article>
        <article v-if="item.summary.cameraHeight" class="practice-item">
          <MapPin :size="22" />
          <span>机位</span>
          <strong>{{ item.summary.cameraHeight }}</strong>
        </article>
        <article v-if="item.summary.distance" class="practice-item">
          <Ruler :size="22" />
          <span>距离</span>
          <strong>{{ item.summary.distance }}</strong>
        </article>
        <article v-if="item.summary.composition" class="practice-item practice-item--wide">
          <Sparkles :size="22" />
          <span>构图</span>
          <strong>{{ item.summary.composition }}</strong>
        </article>
        <article v-if="item.summary.action" class="practice-item practice-item--wide">
          <Sparkles :size="22" />
          <span>动作</span>
          <strong>{{ item.summary.action }}</strong>
        </article>
        <article v-if="item.summary.prompt" class="practice-item practice-item--wide practice-item--prompt">
          <MessageCircle :size="22" />
          <span>口令</span>
          <strong>{{ item.summary.prompt }}</strong>
        </article>
        <article v-if="item.summary.lut" class="practice-item practice-item--wide">
          <Palette :size="22" />
          <span>LUT / 色彩</span>
          <strong>{{ item.summary.lut }}</strong>
        </article>
      </div>
    </section>

    <section v-else class="empty-state">
      <h1>没有找到这张复刻卡</h1>
      <RouterLink class="button" to="/">回到样片库</RouterLink>
    </section>
  </AppShell>
</template>
