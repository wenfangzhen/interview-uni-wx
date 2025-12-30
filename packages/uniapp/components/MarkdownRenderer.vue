<template>
  <view class="markdown-content">
    <rich-text :nodes="renderedContent" class="rich-text"></rich-text>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  content: string
}

const props = defineProps<Props>()

// 简单的Markdown渲染器
const renderedContent = computed(() => {
  if (!props.content) return ''
  
  let html = props.content
  
  // 处理代码块
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (match, lang, code) => {
    return `<div class="code-block">
      ${lang ? `<div class="code-lang">${lang.toUpperCase()}</div>` : ''}
      <pre class="code-content">${escapeHtml(code.trim())}</pre>
    </div>`
  })
  
  // 处理行内代码
  html = html.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
  
  // 处理标题（按顺序处理，避免冲突）
  html = html.replace(/^#### (.*$)/gm, '<h4 class="h4">$1</h4>')
  html = html.replace(/^### (.*$)/gm, '<h3 class="h3">$1</h3>')
  html = html.replace(/^## (.*$)/gm, '<h2 class="h2">$1</h2>')
  html = html.replace(/^# (.*$)/gm, '<h1 class="h1">$1</h1>')
  
  // 处理粗体
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong class="bold">$1</strong>')
  
  // 处理斜体
  html = html.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
  
  // 处理有序列表
  html = html.replace(/^\d+\. (.*$)/gm, '<li class="ordered-list-item">$1</li>')
  
  // 处理无序列表
  html = html.replace(/^- (.*$)/gm, '<li class="list-item">$1</li>')
  
  // 包装列表
  html = html.replace(/(<li class="list-item">.*?<\/li>)/gs, '<ul class="list">$1</ul>')
  html = html.replace(/(<li class="ordered-list-item">.*?<\/li>)/gs, '<ol class="ordered-list">$1</ol>')
  
  // 处理链接
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a class="link" href="$2">$1</a>')
  
  // 处理分割线
  html = html.replace(/^---$/gm, '<hr class="divider" />')
  
  // 处理换行和段落
  html = html.replace(/\n\n+/g, '</p><p class="paragraph">')
  html = html.replace(/\n/g, '<br/>')
  
  // 包装段落
  if (!html.startsWith('<')) {
    html = `<p class="paragraph">${html}</p>`
  }
  
  return html
})

// HTML转义函数
const escapeHtml = (text: string) => {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  }
  return text.replace(/[&<>"']/g, (m) => map[m])
}
</script>

<style scoped>
.markdown-content {
  line-height: 1.6;
}

.rich-text {
  font-size: 28rpx;
  color: #606266;
}
</style>