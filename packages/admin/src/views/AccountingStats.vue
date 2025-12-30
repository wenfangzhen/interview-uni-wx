<template>
  <div class="stats-page">
    <div class="page-header">
      <h1>记账统计</h1>
    </div>

    <!-- 筛选条件 -->
    <el-card class="filter-card">
      <el-form :model="filters" inline>
        <el-form-item label="用户">
          <el-select v-model="filters.userId" placeholder="选择用户" clearable style="width: 200px" @change="loadStats">
            <el-option
              v-for="user in users"
              :key="user._id"
              :label="user.username"
              :value="user._id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="年份">
          <el-date-picker
            v-model="filters.year"
            type="year"
            placeholder="选择年份"
            style="width: 120px"
            @change="loadStats"
          />
        </el-form-item>
        <el-form-item label="月份">
          <el-select v-model="filters.month" placeholder="选择月份" clearable style="width: 100px" @change="loadStats">
            <el-option
              v-for="month in 12"
              :key="month"
              :label="`${month}月`"
              :value="month"
            />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadStats">查询</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 统计卡片 -->
    <div class="stats-cards">
      <el-card class="stat-card income-card">
        <div class="stat-content">
          <div class="stat-icon">💰</div>
          <div class="stat-info">
            <div class="stat-label">总收入</div>
            <div class="stat-value">{{ monthlyStats.income || 0 }}</div>
          </div>
        </div>
      </el-card>
      
      <el-card class="stat-card expense-card">
        <div class="stat-content">
          <div class="stat-icon">💸</div>
          <div class="stat-info">
            <div class="stat-label">总支出</div>
            <div class="stat-value">{{ monthlyStats.expense || 0 }}</div>
          </div>
        </div>
      </el-card>
      
      <el-card class="stat-card balance-card">
        <div class="stat-content">
          <div class="stat-icon">📊</div>
          <div class="stat-info">
            <div class="stat-label">结余</div>
            <div class="stat-value" :class="(monthlyStats.balance || 0) >= 0 ? 'positive' : 'negative'">
              {{ monthlyStats.balance || 0 }}
            </div>
          </div>
        </div>
      </el-card>
    </div>

    <!-- 图表区域 -->
    <div class="charts-section">
      <el-row :gutter="20">
        <el-col :span="12">
          <el-card>
            <template #header>
              <div class="card-header">
                <span>收支趋势</span>
              </div>
            </template>
            <div ref="trendChartRef" style="height: 300px;"></div>
          </el-card>
        </el-col>
        
        <el-col :span="12">
          <el-card>
            <template #header>
              <div class="card-header">
                <span>分类统计</span>
                <el-radio-group v-model="categoryType" @change="loadCategoryStats">
                  <el-radio-button label="income">收入</el-radio-button>
                  <el-radio-button label="expense">支出</el-radio-button>
                </el-radio-group>
              </div>
            </template>
            <div ref="categoryChartRef" style="height: 300px;"></div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 分类详情表格 -->
    <el-card>
      <template #header>
        <div class="card-header">
          <span>分类详情</span>
        </div>
      </template>
      <el-table :data="categoryStats" stripe>
        <el-table-column prop="_id.category" label="分类" />
        <el-table-column prop="_id.type" label="类型">
          <template #default="{ row }">
            <el-tag :type="row._id.type === 'income' ? 'success' : 'danger'">
              {{ row._id.type === 'income' ? '收入' : '支出' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="total" label="总金额">
          <template #default="{ row }">
            <span :class="row._id.type === 'income' ? 'income-amount' : 'expense-amount'">
              {{ row.total }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="count" label="记录数" />
        <el-table-column label="平均金额">
          <template #default="{ row }">
            {{ (row.total / row.count).toFixed(2) }}
          </template>
        </el-table-column>
      </el-table>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import {
  getUsers,
  getMonthlyStats,
  getCategoryStats,
  getYearlyStats,
  type MonthlyStats
} from '../api/accounting'

const users = ref<any[]>([])
const monthlyStats = ref<MonthlyStats>({
  income: 0,
  expense: 0,
  balance: 0,
  year: new Date().getFullYear(),
  month: new Date().getMonth() + 1
})
const categoryStats = ref<any[]>([])
const yearlyStats = ref<any>({})
const categoryType = ref<'income' | 'expense'>('expense')

const trendChartRef = ref()
const categoryChartRef = ref()
let trendChart: echarts.ECharts | null = null
let categoryChart: echarts.ECharts | null = null

const filters = reactive({
  userId: '',
  year: new Date().getFullYear(),
  month: new Date().getMonth() + 1
})

const loadUsers = async () => {
  try {
    const response = await getUsers()
    users.value = response.data
  } catch (error) {
    ElMessage.error('加载用户列表失败')
  }
}

const loadStats = async () => {
  try {
    const params = {
      year: filters.year,
      month: filters.month,
      userId: filters.userId || undefined
    }
    
    // 加载月度统计
    const monthlyResponse = await getMonthlyStats(params)
    monthlyStats.value = monthlyResponse.data
    
    // 加载年度统计（用于趋势图）
    const yearlyResponse = await getYearlyStats({
      year: filters.year,
      userId: filters.userId || undefined
    })
    yearlyStats.value = yearlyResponse.data
    
    // 更新趋势图
    updateTrendChart()
    
    // 加载分类统计
    loadCategoryStats()
  } catch (error) {
    ElMessage.error('加载统计数据失败')
  }
}

const loadCategoryStats = async () => {
  try {
    const params = {
      type: categoryType.value,
      year: filters.year,
      month: filters.month,
      userId: filters.userId || undefined
    }
    
    const response = await getCategoryStats(params)
    categoryStats.value = response.data.stats
    
    // 更新分类图表
    updateCategoryChart()
  } catch (error) {
    ElMessage.error('加载分类统计失败')
  }
}

const initCharts = () => {
  nextTick(() => {
    if (trendChartRef.value) {
      trendChart = echarts.init(trendChartRef.value)
    }
    if (categoryChartRef.value) {
      categoryChart = echarts.init(categoryChartRef.value)
    }
  })
}

const updateTrendChart = () => {
  if (!trendChart || !yearlyStats.value.months) return
  
  const months = yearlyStats.value.months
  const monthNames = months.map((_: any, index: number) => `${index + 1}月`)
  const incomeData = months.map((month: any) => month.income)
  const expenseData = months.map((month: any) => month.expense)
  const balanceData = months.map((month: any) => month.balance)
  
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['收入', '支出', '结余']
    },
    xAxis: {
      type: 'category',
      data: monthNames
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '收入',
        type: 'line',
        data: incomeData,
        itemStyle: { color: '#67c23a' }
      },
      {
        name: '支出',
        type: 'line',
        data: expenseData,
        itemStyle: { color: '#f56c6c' }
      },
      {
        name: '结余',
        type: 'bar',
        data: balanceData,
        itemStyle: { color: '#409eff' }
      }
    ]
  }
  
  trendChart.setOption(option)
}

const updateCategoryChart = () => {
  if (!categoryChart || !categoryStats.value.length) return
  
  const data = categoryStats.value.map(item => ({
    name: item._id.category,
    value: item.total
  }))
  
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: '{a} <br/>{b}: {c} ({d}%)'
    },
    series: [
      {
        name: categoryType.value === 'income' ? '收入分类' : '支出分类',
        type: 'pie',
        radius: '50%',
        data,
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  }
  
  categoryChart.setOption(option)
}

onMounted(() => {
  loadUsers()
  loadStats()
  initCharts()
})
</script>

<style scoped>
.stats-page {
  padding: 20px;
}

.page-header {
  margin-bottom: 20px;
}

.filter-card {
  margin-bottom: 20px;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 20px;
}

.stat-card {
  border-radius: 8px;
}

.income-card {
  border-left: 4px solid #67c23a;
}

.expense-card {
  border-left: 4px solid #f56c6c;
}

.balance-card {
  border-left: 4px solid #409eff;
}

.stat-content {
  display: flex;
  align-items: center;
  gap: 15px;
}

.stat-icon {
  font-size: 40px;
}

.stat-info {
  flex: 1;
}

.stat-label {
  font-size: 14px;
  color: #666;
  margin-bottom: 5px;
}

.stat-value {
  font-size: 24px;
  font-weight: bold;
  color: #333;
}

.stat-value.positive {
  color: #67c23a;
}

.stat-value.negative {
  color: #f56c6c;
}

.charts-section {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.income-amount {
  color: #67c23a;
  font-weight: bold;
}

.expense-amount {
  color: #f56c6c;
  font-weight: bold;
}
</style>