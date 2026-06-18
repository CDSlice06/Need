<template>
  <!--
    PostCard.vue - 社区帖子卡片组件（新设计风格）
  -->
  <div class="need-card hover:shadow-md transition-shadow cursor-pointer">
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
        @click.stop="$emit('tag-click', tag)"
      >
        {{ tag }}
      </span>
    </div>

    <!-- 底部互动 -->
    <div class="flex items-center gap-4 text-xs text-text-tertiary pt-2 border-t border-border-light">
      <span>👍 {{ post.likes }}</span>
      <span>💬 {{ post.comments }}</span>
      <span class="ml-auto">{{ post.zoneName }}</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  post: { type: Object, required: true },
  activeTag: { type: String, default: '' },
})

defineEmits(['tag-click'])
</script>