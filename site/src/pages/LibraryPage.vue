<script setup lang="ts">
import { computed, ref } from 'vue'
import { Filter, Search, X } from 'lucide-vue-next'
import AppShell from '../components/AppShell.vue'
import PhotoCard from '../components/PhotoCard.vue'
import { categories, fuse, items, tags } from '../lib/library'

const query = ref('')
const selectedCategory = ref('全部')
const selectedTags = ref<string[]>([])
const showFilters = ref(false)

const categoryOptions = computed(() => ['全部', ...categories])

const popularTags = computed(() => {
  const counts = new Map<string, number>()
  for (const item of items) {
    for (const tag of item.tags) counts.set(tag, (counts.get(tag) || 0) + 1)
  }
  return [...tags].sort((a, b) => (counts.get(b) || 0) - (counts.get(a) || 0)).slice(0, 48)
})

const filtered = computed(() => {
  const base = query.value.trim() ? fuse.search(query.value.trim()).map((result) => result.item) : items
  return base.filter((item) => {
    const categoryMatch = selectedCategory.value === '全部' || item.category === selectedCategory.value
    const tagMatch = selectedTags.value.every((tag) => item.tags.includes(tag))
    return categoryMatch && tagMatch
  })
})

function toggleTag(tag: string) {
  selectedTags.value = selectedTags.value.includes(tag)
    ? selectedTags.value.filter((item) => item !== tag)
    : [...selectedTags.value, tag]
}

function clearFilters() {
  query.value = ''
  selectedCategory.value = '全部'
  selectedTags.value = []
}
</script>

<template>
  <AppShell>
    <template #actions>
      <button class="icon-button mobile-only" type="button" @click="showFilters = true">
        <Filter :size="18" />
      </button>
    </template>

    <section class="hero-panel">
      <div>
        <p class="eyebrow">Reference Library</p>
        <h1>把样片变成外拍时能直接执行的复刻卡片</h1>
        <p>当前共 {{ items.length }} 张样片。支持分类、标签和关键词搜索，移动端可直接查看现场模式。</p>
      </div>
      <div class="hero-stats">
        <strong>{{ items.length }}</strong>
        <span>参考样片</span>
      </div>
    </section>

    <section class="toolbar">
      <label class="search-box">
        <Search :size="18" />
        <input v-model="query" type="search" placeholder="搜索 60mm、低机位、夜景、口令..." />
      </label>
      <button class="button button--ghost desktop-only" type="button" @click="clearFilters">清空</button>
    </section>

    <section class="layout">
      <aside class="filter-panel desktop-only">
        <div class="filter-heading">
          <strong>筛选</strong>
          <button type="button" @click="clearFilters">清空</button>
        </div>
        <div class="filter-section">
          <span>分类</span>
          <button
            v-for="category in categoryOptions"
            :key="category"
            :class="['filter-chip', { active: selectedCategory === category }]"
            type="button"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>
        <div class="filter-section">
          <span>标签</span>
          <button
            v-for="tag in popularTags"
            :key="tag"
            :class="['filter-chip', { active: selectedTags.includes(tag) }]"
            type="button"
            @click="toggleTag(tag)"
          >
            {{ tag }}
          </button>
        </div>
      </aside>

      <section class="results">
        <div class="results-bar">
          <span>{{ filtered.length }} 个结果</span>
          <div class="active-tags" v-if="selectedCategory !== '全部' || selectedTags.length">
            <span v-if="selectedCategory !== '全部'" class="tag-pill">{{ selectedCategory }}</span>
            <span v-for="tag in selectedTags" :key="tag" class="tag-pill">{{ tag }}</span>
          </div>
        </div>
        <div class="photo-grid">
          <PhotoCard v-for="item in filtered" :key="item.id" :item="item" />
        </div>
      </section>
    </section>

    <div v-if="showFilters" class="sheet-backdrop" @click.self="showFilters = false">
      <aside class="mobile-sheet">
        <div class="filter-heading">
          <strong>筛选</strong>
          <button class="icon-button" type="button" @click="showFilters = false"><X :size="18" /></button>
        </div>
        <div class="filter-section">
          <span>分类</span>
          <button
            v-for="category in categoryOptions"
            :key="category"
            :class="['filter-chip', { active: selectedCategory === category }]"
            type="button"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>
        <div class="filter-section">
          <span>标签</span>
          <button
            v-for="tag in popularTags"
            :key="tag"
            :class="['filter-chip', { active: selectedTags.includes(tag) }]"
            type="button"
            @click="toggleTag(tag)"
          >
            {{ tag }}
          </button>
        </div>
        <button class="button button--full" type="button" @click="showFilters = false">查看结果</button>
      </aside>
    </div>
  </AppShell>
</template>
