<template>
  <view class="container">
    <form @submit="handleSubmit">
      <!-- 类型选择 -->
      <view class="form-section">
        <text class="section-title">记录类型</text>
        <view class="type-selector">
          <button 
            type="button"
            class="type-btn" 
            :class="{ active: form.type === 'income' }"
            @tap="form.type = 'income'"
          >
            <text class="type-icon">💰</text>
            <text class="type-text">收入</text>
          </button>
          <button 
            type="button"
            class="type-btn" 
            :class="{ active: form.type === 'expense' }"
            @tap="form.type = 'expense'"
          >
            <text class="type-icon">💸</text>
            <text class="type-text">支出</text>
          </button>
        </view>
      </view>

      <!-- 金额输入 -->
      <view class="form-section">
        <text class="section-title">金额</text>
        <input 
          class="amount-input"
          type="digit"
          placeholder="请输入金额"
          v-model="form.amount"
          :focus="true"
        />
      </view>

      <!-- 分类选择 -->
      <view class="form-section">
        <text class="section-title">分类</text>
        <view class="category-grid">
          <button
            v-for="category in currentCategories"
            :key="category"
            type="button"
            class="category-btn"
            :class="{ active: form.category === category }"
            @tap="form.category = category"
          >
            {{ category }}
          </button>
        </view>
      </view>

      <!-- 备注 -->
      <view class="form-section">
        <text class="section-title">备注</text>
        <textarea 
          class="note-input"
          placeholder="添加备注（可选）"
          v-model="form.note"
          maxlength="100"
        />
      </view>

      <!-- 日期选择 -->
      <view class="form-section">
        <text class="section-title">日期</text>
        <picker 
          mode="date" 
          :value="form.date" 
          @change="onDateChange"
          class="date-picker"
        >
          <view class="date-display">
            {{ formatDisplayDate(form.date) }}
          </view>
        </picker>
      </view>

      <!-- 提交按钮 -->
      <view class="submit-section">
        <button class="submit-btn" @tap="handleSubmit">
          {{ isEdit ? '更新记录' : '添加记录' }}
        </button>
        <button v-if="isEdit" class="delete-btn" @tap="handleDelete">
          删除记录
        </button>
      </view>
    </form>
  </view>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { createAccountingRecord, updateAccountingRecord, deleteAccountingRecord, getAccountingRecord } from '../../api/accounting'

interface RecordForm {
  type: 'income' | 'expense'
  amount: string
  category: string
  note: string
  date: string
}

const form = ref<RecordForm>({
  type: 'expense',
  amount: '',
  category: '',
  note: '',
  date: new Date().toISOString().split('T')[0]
})

const isEdit = ref(false)
const recordId = ref('')

// 分类数据
const incomeCategories = ['工资', '奖金', '投资收益', '兼职', '礼金', '其他收入']
const expenseCategories = ['餐饮', '交通', '购物', '娱乐', '医疗', '教育', '房租', '水电', '通讯', '其他支出']

const currentCategories = computed(() => {
  return form.value.type === 'income' ? incomeCategories : expenseCategories
})

const onDateChange = (e: any) => {
  form.value.date = e.detail.value
}

const formatDisplayDate = (dateStr: string) => {
  const date = new Date(dateStr)
  const today = new Date()
  
  if (dateStr === today.toISOString().split('T')[0]) {
    return '今天'
  }
  
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)
  if (dateStr === yesterday.toISOString().split('T')[0]) {
    return '昨天'
  }
  
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
}

const handleSubmit = async () => {
  if (!form.value.amount || !form.value.category) {
    uni.showToast({
      title: '请填写完整信息',
      icon: 'error'
    })
    return
  }

  const amount = parseFloat(form.value.amount)
  if (isNaN(amount) || amount <= 0) {
    uni.showToast({
      title: '请输入有效金额',
      icon: 'error'
    })
    return
  }

  try {
    const recordData = {
      type: form.value.type,
      amount,
      category: form.value.category,
      note: form.value.note,
      date: form.value.date
    }

    if (isEdit.value) {
      await updateAccountingRecord(recordId.value, recordData)
      uni.showToast({
        title: '更新成功',
        icon: 'success'
      })
    } else {
      await createAccountingRecord(recordData)
      uni.showToast({
        title: '添加成功',
        icon: 'success'
      })
    }

    setTimeout(() => {
      uni.navigateBack()
    }, 1500)
  } catch (error) {
    console.error('操作失败:', error)
    uni.showToast({
      title: '操作失败',
      icon: 'error'
    })
  }
}

const handleDelete = async () => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这条记录吗？',
    success: async (res) => {
      if (res.confirm) {
        try {
          await deleteAccountingRecord(recordId.value)
          uni.showToast({
            title: '删除成功',
            icon: 'success'
          })
          setTimeout(() => {
            uni.navigateBack()
          }, 1500)
        } catch (error) {
          console.error('删除失败:', error)
          uni.showToast({
            title: '删除失败',
            icon: 'error'
          })
        }
      }
    }
  })
}

onMounted(async () => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const options = (currentPage as any).options

  if (options.type) {
    form.value.type = options.type
  }

  if (options.id) {
    isEdit.value = true
    recordId.value = options.id
    try {
      const record = await getAccountingRecord(options.id)
      form.value = {
        type: record.type,
        amount: record.amount.toString(),
        category: record.category,
        note: record.note || '',
        date: record.date.split('T')[0]
      }
    } catch (error) {
      console.error('加载记录失败:', error)
      uni.showToast({
        title: '加载失败',
        icon: 'error'
      })
    }
  }
})
</script>

<style scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.form-section {
  background: white;
  border-radius: 12rpx;
  padding: 30rpx;
  margin-bottom: 20rpx;
}

.section-title {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 20rpx;
}

.type-selector {
  display: flex;
  gap: 20rpx;
}

.type-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx;
  border-radius: 8rpx;
  border: 2rpx solid #e0e0e0;
  background: white;
}

.type-btn.active {
  border-color: #409EFF;
  background: #f0f8ff;
}

.type-icon {
  font-size: 40rpx;
  margin-bottom: 10rpx;
}

.type-text {
  font-size: 26rpx;
  color: #333;
}

.amount-input {
  width: 100%;
  font-size: 48rpx;
  font-weight: bold;
  text-align: center;
  padding: 20rpx;
  border: 2rpx solid #e0e0e0;
  border-radius: 8rpx;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15rpx;
}

.category-btn {
  padding: 20rpx;
  border-radius: 8rpx;
  border: 2rpx solid #e0e0e0;
  background: white;
  font-size: 26rpx;
  color: #333;
}

.category-btn.active {
  border-color: #409EFF;
  background: #f0f8ff;
  color: #409EFF;
}

.note-input {
  width: 100%;
  min-height: 120rpx;
  padding: 20rpx;
  border: 2rpx solid #e0e0e0;
  border-radius: 8rpx;
  font-size: 28rpx;
}

.date-picker {
  width: 100%;
}

.date-display {
  padding: 20rpx;
  border: 2rpx solid #e0e0e0;
  border-radius: 8rpx;
  font-size: 28rpx;
  color: #333;
}

.submit-section {
  padding: 30rpx;
}

.submit-btn {
  width: 100%;
  background: linear-gradient(135deg, #409EFF, #3a8ee6);
  color: white;
  border-radius: 12rpx;
  font-size: 32rpx;
  font-weight: bold;
  padding: 25rpx;
  margin-bottom: 20rpx;
}

.delete-btn {
  width: 100%;
  background: #F44336;
  color: white;
  border-radius: 12rpx;
  font-size: 28rpx;
  padding: 20rpx;
}
</style>