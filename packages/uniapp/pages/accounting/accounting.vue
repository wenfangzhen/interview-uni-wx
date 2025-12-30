<template>
  <view class="container">
    <!-- 统计卡片 -->
    <view class="stats-card">
      <view class="stats-item">
        <text class="stats-label">本月收入</text>
        <text class="stats-value income">+{{ monthlyStats.income }}</text>
      </view>
      <view class="stats-item">
        <text class="stats-label">本月支出</text>
        <text class="stats-value expense">-{{ monthlyStats.expense }}</text>
      </view>
      <view class="stats-item">
        <text class="stats-label">本月结余</text>
        <text class="stats-value" :class="monthlyStats.balance >= 0 ? 'income' : 'expense'">
          {{ monthlyStats.balance >= 0 ? '+' : '' }}{{ monthlyStats.balance }}
        </text>
      </view>
    </view>

    <!-- 快速操作 -->
    <view class="quick-actions">
      <button class="action-btn income-btn" @tap="addRecord('income')">
        <text class="btn-icon">💰</text>
        <text class="btn-text">收入</text>
      </button>
      <button class="action-btn expense-btn" @tap="addRecord('expense')">
        <text class="btn-icon">💸</text>
        <text class="btn-text">支出</text>
      </button>
    </view>

    <!-- 记录列表 -->
    <view class="records-section">
      <view class="section-header">
        <text class="section-title">最近记录</text>
        <text class="view-all" @tap="viewAllRecords">查看全部</text>
      </view>
      
      <view class="records-list">
        <view v-for="record in recentRecords" :key="record.id" class="record-item" @tap="editRecord(record)">
          <view class="record-left">
            <text class="record-category">{{ record.category }}</text>
            <text class="record-note">{{ record.note || '无备注' }}</text>
            <text class="record-date">{{ formatDate(record.date) }}</text>
          </view>
          <view class="record-right">
            <text class="record-amount" :class="record.type">
              {{ record.type === 'income' ? '+' : '-' }}{{ record.amount }}
            </text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { getAccountingRecords, getMonthlyStats } from '../../api/accounting'

interface AccountingRecord {
  id: string
  type: 'income' | 'expense'
  amount: number
  category: string
  note?: string
  date: string
}

interface MonthlyStats {
  income: number
  expense: number
  balance: number
}

const recentRecords = ref<AccountingRecord[]>([])
const monthlyStats = ref<MonthlyStats>({
  income: 0,
  expense: 0,
  balance: 0
})

const loadData = async () => {
  try {
    const [recordsResponse, stats] = await Promise.all([
      getAccountingRecords({ limit: 10 }),
      getMonthlyStats()
    ])
    recentRecords.value = recordsResponse.records
    monthlyStats.value = stats
  } catch (error) {
    console.error('加载数据失败:', error)
    uni.showToast({
      title: '加载失败',
      icon: 'error'
    })
  }
}

const addRecord = (type: 'income' | 'expense') => {
  uni.navigateTo({
    url: `/pages/accounting/add-record?type=${type}`
  })
}

const editRecord = (record: AccountingRecord) => {
  uni.navigateTo({
    url: `/pages/accounting/add-record?id=${record.id}`
  })
}

const viewAllRecords = () => {
  uni.navigateTo({
    url: '/pages/accounting/records-list'
  })
}

const formatDate = (dateStr: string) => {
  const date = new Date(dateStr)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const recordDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  
  if (recordDate.getTime() === today.getTime()) {
    return '今天'
  } else if (recordDate.getTime() === today.getTime() - 24 * 60 * 60 * 1000) {
    return '昨天'
  } else {
    return `${date.getMonth() + 1}/${date.getDate()}`
  }
}

onMounted(() => {
  loadData()
})
</script>

<style scoped>
.container {
  padding: 20rpx;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.stats-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16rpx;
  padding: 40rpx;
  margin-bottom: 30rpx;
  display: flex;
  justify-content: space-between;
}

.stats-item {
  text-align: center;
  flex: 1;
}

.stats-label {
  display: block;
  color: rgba(255, 255, 255, 0.8);
  font-size: 24rpx;
  margin-bottom: 10rpx;
}

.stats-value {
  display: block;
  color: white;
  font-size: 32rpx;
  font-weight: bold;
}

.stats-value.income {
  color: #4CAF50;
}

.stats-value.expense {
  color: #F44336;
}

.quick-actions {
  display: flex;
  gap: 20rpx;
  margin-bottom: 30rpx;
}

.action-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30rpx;
  border-radius: 12rpx;
  border: none;
}

.income-btn {
  background: linear-gradient(135deg, #4CAF50, #45a049);
  color: white;
}

.expense-btn {
  background: linear-gradient(135deg, #F44336, #d32f2f);
  color: white;
}

.btn-icon {
  font-size: 40rpx;
  margin-bottom: 10rpx;
}

.btn-text {
  font-size: 28rpx;
  font-weight: bold;
}

.records-section {
  background: white;
  border-radius: 12rpx;
  padding: 30rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.view-all {
  font-size: 26rpx;
  color: #409EFF;
}

.records-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.record-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  background: #f8f9fa;
  border-radius: 8rpx;
}

.record-left {
  flex: 1;
}

.record-category {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.record-note {
  display: block;
  font-size: 24rpx;
  color: #666;
  margin-bottom: 8rpx;
}

.record-date {
  display: block;
  font-size: 22rpx;
  color: #999;
}

.record-amount {
  font-size: 32rpx;
  font-weight: bold;
}

.record-amount.income {
  color: #4CAF50;
}

.record-amount.expense {
  color: #F44336;
}
</style>