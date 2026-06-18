<template>
  <!--
    CommunityPostsPage.vue - 社区帖子广场（新设计风格）
  -->
  <div class="page-container pb-16 md:pb-0">
    <!-- 页面标题 -->
    <div class="mb-4">
      <h1 class="text-xl font-bold text-text-primary mb-1">💬 社区帖子广场</h1>
      <p class="text-xs text-text-tertiary">
        6大民生分区 · 全部内容围绕民生痛点
      </p>
    </div>

    <!-- 6大民生分区Tab -->
    <div class="need-card mb-4">
      <div class="flex flex-wrap gap-2 overflow-x-auto">
        <button
          v-for="zone in zones"
          :key="zone.key"
          @click="activeZone = zone.key; activeTag = ''"
          class="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs transition-all border"
          :class="activeZone === zone.key ? zone.activeColor : 'border-border-light text-text-tertiary hover:bg-cream-100'"
        >
          <span>{{ zone.icon }}</span>
          <span>{{ zone.name }}</span>
        </button>
      </div>
      <p class="text-xs text-text-tertiary mt-2 pt-2 border-t border-border-light">
        {{ currentZone?.name }}：{{ currentZone?.desc }}
      </p>
    </div>

    <!-- 标签筛选 -->
    <div class="need-card mb-4" v-if="allTags.length > 0">
      <div class="flex items-center gap-2 mb-2">
        <span class="text-xs text-text-secondary">标签筛选：</span>
        <button
          v-if="activeTag"
          @click="activeTag = ''"
          class="text-xs text-red-400 hover:text-red-500"
        >
          ✕ 清除
        </button>
      </div>
      <div class="flex flex-wrap gap-1">
        <span
          v-for="tag in allTags"
          :key="tag"
          @click="activeTag = activeTag === tag ? '' : tag"
          class="tag-hashtag"
          :class="{ 'tag-hashtag-active': activeTag === tag }"
        >
          {{ tag }}
        </span>
      </div>
    </div>

    <!-- 帖子列表 -->
    <div class="space-y-3">
      <div v-if="filteredPosts.length === 0" class="need-card text-center py-12">
        <div class="text-4xl mb-3">📭</div>
        <p class="text-text-tertiary">该分区暂无帖子</p>
        <router-link to="/publish" class="btn-primary inline-block mt-3 text-xs">去发帖</router-link>
      </div>

      <div
        v-for="post in filteredPosts"
        :key="post.id"
        class="need-card hover:shadow-md transition-shadow cursor-pointer"
      >
        <!-- 作者信息 -->
        <div class="flex items-center gap-2 mb-2">
          <div class="w-8 h-8 bg-primary-200 rounded-full flex items-center justify-center text-white text-xs font-medium">
            {{ post.author.name.charAt(0) }}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <span class="font-medium text-sm text-text-primary">{{ post.author.name }}</span>
              <span class="text-xs text-text-tertiary bg-cream-100 px-1.5 py-0.5 rounded">{{ post.author.role }}</span>
              <span v-if="post.isHot" class="text-xs text-red-500 bg-red-50 px-1.5 py-0.5 rounded">🔥 热门</span>
            </div>
          </div>
          <span class="text-xs text-text-quaternary">{{ post.createTime }}</span>
        </div>

        <!-- 标题 -->
        <h3 class="font-medium text-text-primary mb-2">{{ post.title }}</h3>

        <!-- 内容 -->
        <p class="text-xs text-text-secondary mb-3 line-clamp-2">{{ post.content }}</p>

        <!-- 活动信息 -->
        <div v-if="post.activityTime" class="mb-3 p-2 bg-primary-50 rounded-lg text-xs text-primary-600">
          <div>🕐 {{ post.activityTime }}</div>
          <div v-if="post.activityLocation">📍 {{ post.activityLocation }}</div>
        </div>

        <!-- 标签 -->
        <div class="flex flex-wrap gap-1 mb-2">
          <span
            v-for="tag in post.tags"
            :key="tag"
            class="tag-hashtag"
            :class="{ 'tag-hashtag-active': activeTag === tag }"
            @click.stop="onTagClick(tag)"
          >
            {{ tag }}
          </span>
        </div>

        <!-- 底部互动 -->
        <div class="flex items-center gap-4 text-xs text-text-tertiary pt-2 border-t border-border-light">
          <span class="cursor-pointer hover:text-primary-500 transition-colors" @click="likePost(post)">👍 {{ post.likes }}</span>
          <span>💬 {{ post.comments }}</span>
          <span class="ml-auto">{{ post.zoneName }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, reactive } from 'vue'
import { communityPosts, communityZones } from '../data/mockData.js'

const activeZone = ref('C')
const activeTag = ref('')
const likedPosts = reactive(new Set())

const zones = communityZones
const currentZone = computed(() => zones.find(z => z.key === activeZone.value))

const zonePosts = computed(() => {
  return communityPosts.filter(p => p.zone === activeZone.value)
})

const allTags = computed(() => {
  const tags = new Set()
  zonePosts.value.forEach(p => {
    p.tags.forEach(t => tags.add(t))
  })
  return [...tags]
})

const filteredPosts = computed(() => {
  if (!activeTag.value) return zonePosts.value
  return zonePosts.value.filter(p => p.tags.includes(activeTag.value))
})

function switchZone(key) {
  activeZone.value = key
  activeTag.value = ''
}

function onTagClick(tag) {
  activeTag.value = activeTag.value === tag ? '' : tag
}

function likePost(post) {
  if (likedPosts.has(post.id)) return
  likedPosts.add(post.id)
  post.likes++
}
</script>