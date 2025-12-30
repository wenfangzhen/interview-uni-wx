<template>
  <view class="container">
    <view class="form-card card">
      <view class="form-item">
        <text class="form-label">日期</text>
        <input class="form-input" type="text" v-model="formData.date" placeholder="YYYY-MM-DD" />
      </view>

      <view class="form-item">
        <text class="form-label">今日工作</text>
        <textarea class="form-textarea" v-model="formData.work" placeholder="记录今天的工作内容..." />
      </view>

      <view class="form-item">
        <text class="form-label">今日学习</text>
        <textarea class="form-textarea" v-model="formData.study" placeholder="记录今天的学习内容..." />
      </view>

      <view class="form-item">
        <text class="form-label">今日心情</text>
        <textarea class="form-textarea" v-model="formData.mood" placeholder="记录今天的心情..." />
      </view>

      <view class="form-actions">
        <button class="action-btn btn-primary" @tap="saveDiary">保存</button>
        <button v-if="diaryId" class="action-btn btn-danger" @tap="deleteDiary">删除</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { ref } from 'vue'
import { getDiaryById, createDiary, updateDiary, deleteDiary as deleteDiaryApi } from '../../api/diary'

const diaryId = ref<string>('')
const formData = ref({
  date: new Date().toISOString().split('T')[0],
  work: '',
  study: '',
  mood: ''
})

const loadDiary = async (id: string) => {
  try {
    console.log('加载日记ID:', id, '类型:', typeof id)
    if (!id || typeof id !== 'string') {
      console.error('无效的日记ID:', id)
      return
    }
    const res = await getDiaryById(id)
    formData.value = {
      date: res.date,
      work: res.work,
      study: res.study,
      mood: res.mood
    }
  } catch (error) {
    console.error('加载日记失败:', error)
  }
}

const saveDiary = async () => {
  try {
    if (diaryId.value) {
      await updateDiary(diaryId.value, formData.value)
      uni.showToast({ title: '更新成功', icon: 'success' })
    } else {
      await createDiary(formData.value)
      uni.showToast({ title: '创建成功', icon: 'success' })
    }
    setTimeout(() => uni.navigateBack(), 1000)
  } catch (error) {
    console.error('保存日记失败:', error)
  }
}

const deleteDiary = () => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这篇日记吗？',
    success: async (res) => {
      if (res.confirm && diaryId.value) {
        await deleteDiaryApi(diaryId.value)
        uni.showToast({ title: '删除成功', icon: 'success' })
        setTimeout(() => uni.navigateBack(), 1000)
      }
    }
  })
}

onLoad((options: any) => {
  console.log('页面参数:', options)
  console.log('options.id:', options.id, '类型:', typeof options.id)
  
  // 检查是否是对象被转换成了字符串
  if (options.id === '[object Object]') {
    console.error('检测到[object Object]，这是一个对象被转换为字符串的结果')
    uni.showToast({ title: '参数错误', icon: 'error' })
    return
  }
  
  if (options.id && typeof options.id === 'string' && options.id !== 'undefined' && options.id !== 'null') {
    diaryId.value = options.id
    loadDiary(options.id)
  }
})
</script>

<style scoped>
.container { padding: 20rpx; }
.form-card { padding: 30rpx; }
.form-item { margin-bottom: 30rpx; }
.form-label { display: block; font-size: 28rpx; font-weight: bold; color: #303133; margin-bottom: 12rpx; }
.form-input { width: 100%; padding: 20rpx; border: 2rpx solid #dcdfe6; border-radius: 8rpx; font-size: 28rpx; }
.form-textarea { width: 100%; min-height: 200rpx; padding: 20rpx; border: 2rpx solid #dcdfe6; border-radius: 8rpx; font-size: 28rpx; }
.form-actions { display: flex; gap: 20rpx; margin-top: 40rpx; }
.action-btn { flex: 1; }
.btn-danger { background-color: #f56c6c; color: #ffffff; }
</style>
