# test.vue 滑动功能问题排查与解决方案

## 问题现象
测试模式页面没有展示左右按钮，也不支持左右滑动功能。

## 可能原因分析

### 1. 数据加载问题
- 题目数据可能没有正确加载
- `showAnswers` 数组初始化可能有问题

### 2. 条件渲染问题
- 侧边按钮和swiper组件的 `v-if` 条件可能不满足
- `questions.length > 1` 条件可能为false

### 3. CSS样式问题
- z-index层级可能被其他元素覆盖
- 固定定位可能在某些平台上不生效

### 4. uniapp平台兼容性
- swiper组件在不同平台上的表现可能不同
- 事件绑定可能有平台差异

## 解决方案

### 方案1：简化条件判断
```vue
<!-- 移除复杂的条件判断，直接显示按钮 -->
<view class="nav-btn-left" @tap="prevQuestion">
  <text class="nav-icon">‹</text>
</view>
```

### 方案2：添加调试信息
```vue
<!-- 临时添加调试信息查看数据状态 -->
<view class="debug-info">
  <text>题目数量: {{ questions.length }}</text>
  <text>当前索引: {{ currentIndex }}</text>
</view>
```

### 方案3：使用不同的布局方式
```vue
<!-- 使用相对定位而不是固定定位 -->
<view class="nav-container">
  <view class="nav-btn-left">‹</view>
  <view class="nav-btn-right">›</view>
</view>
```

### 方案4：检查API调用
确保以下API正常工作：
- `getRandomQuestions(20)` - 混合模式
- `getRandomQuestionsByCategory(category.value)` - 分类模式

## 测试步骤

### 1. 检查数据加载
1. 打开浏览器开发者工具
2. 进入测试页面
3. 查看Console是否有错误信息
4. 检查Network面板API调用是否成功

### 2. 验证DOM结构
1. 检查侧边按钮元素是否存在于DOM中
2. 查看CSS样式是否正确应用
3. 确认z-index层级是否正确

### 3. 测试不同入口
1. 从混合学习页面进入：`/pages/test/test?mode=mixed`
2. 从分类页面进入：`/pages/test/test?category=xxx`
3. 直接访问：`/pages/test/test`

## 快速修复建议

### 立即可用的修复方案：
```vue
<template>
  <view class="container">
    <!-- 进度条 -->
    <view class="progress-bar">
      <view class="progress-fill" :style="{ width: progressPercent + '%' }"></view>
      <text class="progress-text">{{ currentIndex + 1 }} / {{ questions.length }}</text>
    </view>

    <!-- 简化的导航按钮 - 始终显示 -->
    <view class="nav-btn-left" @tap="prevQuestion">
      <text class="nav-icon">‹</text>
    </view>
    <view class="nav-btn-right" @tap="nextQuestion">
      <text class="nav-icon">›</text>
    </view>

    <!-- 简化的swiper - 移除复杂条件 -->
    <swiper 
      class="question-swiper" 
      :current="currentIndex" 
      @change="onSwiperChange"
      :duration="300"
    >
      <swiper-item v-for="(question, index) in questions" :key="question._id">
        <view class="question-card card">
          <!-- 题目内容 -->
        </view>
      </swiper-item>
    </swiper>
  </view>
</template>
```

## 后续优化

1. **性能优化**：恢复条件渲染以提高性能
2. **用户体验**：添加加载状态和错误处理
3. **平台适配**：针对不同平台优化样式和交互
4. **功能增强**：添加键盘快捷键支持

## 联系方式
如果问题仍然存在，请提供：
1. 浏览器控制台的错误信息
2. 网络请求的响应数据
3. 具体的操作步骤和预期结果