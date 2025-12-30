<template>
  <div class="accounting-page">
    <div class="page-header">
      <h1>记账管理</h1>
      <el-button type="primary" @click="showCreateDialog = true">
        <el-icon><Plus /></el-icon>
        添加记录
      </el-button>
    </div>

    <!-- 筛选条件 -->
    <el-card class="filter-card">
      <el-form :model="filters" inline>
        <el-form-item label="用户">
          <el-select v-model="filters.userId" placeholder="选择用户" clearable style="width: 200px" @change="loadRecords">
            <el-option
              v-for="user in users"
              :key="user._id"
              :label="user.username"
              :value="user._id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="filters.type" placeholder="选择类型" clearable style="width: 120px" @change="loadRecords">
            <el-option label="收入" value="income" />
            <el-option label="支出" value="expense" />
          </el-select>
        </el-form-item>
        <el-form-item label="分类">
          <el-input v-model="filters.category" placeholder="输入分类" clearable style="width: 150px" @input="onCategoryInput" />
        </el-form-item>
        <el-form-item label="日期范围">
          <el-date-picker
            v-model="dateRange"
            type="daterange"
            range-separator="至"
            start-placeholder="开始日期"
            end-placeholder="结束日期"
            @change="onDateRangeChange"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="loadRecords">查询</el-button>
          <el-button @click="resetFilters">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 记录列表 -->
    <el-card>
      <el-table :data="records" v-loading="loading" stripe>
        <el-table-column prop="date" label="日期" width="120">
          <template #default="{ row }">
            {{ formatDate(row.date) }}
          </template>
        </el-table-column>
        <el-table-column prop="type" label="类型" width="80">
          <template #default="{ row }">
            <el-tag :type="row.type === 'income' ? 'success' : 'danger'">
              {{ row.type === 'income' ? '收入' : '支出' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="amount" label="金额" width="120">
          <template #default="{ row }">
            <span :class="row.type === 'income' ? 'income-amount' : 'expense-amount'">
              {{ row.type === 'income' ? '+' : '-' }}{{ row.amount }}
            </span>
          </template>
        </el-table-column>
        <el-table-column prop="category" label="分类" width="120" />
        <el-table-column prop="note" label="备注" min-width="150">
          <template #default="{ row }">
            {{ row.note || '-' }}
          </template>
        </el-table-column>
        <el-table-column prop="userId" label="用户" width="120">
          <template #default="{ row }">
            {{ getUserName(row.userId) }}
          </template>
        </el-table-column>
        <el-table-column prop="createdAt" label="创建时间" width="160">
          <template #default="{ row }">
            {{ formatDateTime(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="editRecord(row)">
              编辑
            </el-button>
            <el-button type="danger" size="small" @click="deleteRecord(row)">
              删除
            </el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-wrapper">
        <el-pagination
          v-model:current-page="pagination.page"
          v-model:page-size="pagination.limit"
          :total="pagination.total"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          @size-change="loadRecords"
          @current-change="loadRecords"
        />
      </div>
    </el-card>

    <!-- 创建/编辑对话框 -->
    <el-dialog
      v-model="showCreateDialog"
      :title="editingRecord ? '编辑记录' : '添加记录'"
      width="500px"
    >
      <el-form :model="recordForm" :rules="formRules" ref="formRef" label-width="80px">
        <el-form-item label="用户" prop="userId">
          <el-select v-model="recordForm.userId" placeholder="选择用户">
            <el-option
              v-for="user in users"
              :key="user._id"
              :label="user.username"
              :value="user._id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="类型" prop="type">
          <el-radio-group v-model="recordForm.type">
            <el-radio label="income">收入</el-radio>
            <el-radio label="expense">支出</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item label="金额" prop="amount">
          <el-input-number
            v-model="recordForm.amount"
            :min="0"
            :precision="2"
            placeholder="请输入金额"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="分类" prop="category">
          <el-input v-model="recordForm.category" placeholder="请输入分类" />
        </el-form-item>
        <el-form-item label="备注">
          <el-input
            v-model="recordForm.note"
            type="textarea"
            :rows="3"
            placeholder="请输入备注"
          />
        </el-form-item>
        <el-form-item label="日期" prop="date">
          <el-date-picker
            v-model="recordForm.date"
            type="date"
            placeholder="选择日期"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCreateDialog = false">取消</el-button>
        <el-button type="primary" @click="saveRecord">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import {
  getAccountingRecords,
  createAccountingRecord,
  updateAccountingRecord,
  deleteAccountingRecord,
  getUsers,
  type AccountingRecord
} from '../api/accounting'

// 防抖函数
const debounce = (func: Function, wait: number) => {
  let timeout: NodeJS.Timeout
  return function executedFunction(...args: any[]) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

const loading = ref(false)
const records = ref<AccountingRecord[]>([])
const users = ref<any[]>([])
const showCreateDialog = ref(false)
const editingRecord = ref<AccountingRecord | null>(null)
const formRef = ref()
const dateRange = ref<[Date, Date] | null>(null)

const filters = reactive({
  userId: '',
  type: '',
  category: '',
  startDate: '',
  endDate: ''
})

const pagination = reactive({
  page: 1,
  limit: 20,
  total: 0
})

const recordForm = reactive({
  userId: '',
  type: 'expense' as 'income' | 'expense',
  amount: 0,
  category: '',
  note: '',
  date: new Date()
})

const formRules = {
  userId: [{ required: true, message: '请选择用户', trigger: 'change' }],
  type: [{ required: true, message: '请选择类型', trigger: 'change' }],
  amount: [{ required: true, message: '请输入金额', trigger: 'blur' }],
  category: [{ required: true, message: '请输入分类', trigger: 'blur' }],
  date: [{ required: true, message: '请选择日期', trigger: 'change' }]
}

const loadRecords = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.page,
      limit: pagination.limit,
      ...filters
    }
    
    const response = await getAccountingRecords(params)
    records.value = response.data.records
    pagination.total = response.data.pagination.total
  } catch (error) {
    ElMessage.error('加载记录失败')
  } finally {
    loading.value = false
  }
}

const loadUsers = async () => {
  try {
    const response = await getUsers()
    users.value = response.data
  } catch (error) {
    ElMessage.error('加载用户列表失败')
  }
}

const onDateRangeChange = (dates: [Date, Date] | null) => {
  if (dates) {
    filters.startDate = dates[0].toISOString().split('T')[0]
    filters.endDate = dates[1].toISOString().split('T')[0]
  } else {
    filters.startDate = ''
    filters.endDate = ''
  }
}

const resetFilters = () => {
  Object.assign(filters, {
    userId: '',
    type: '',
    category: '',
    startDate: '',
    endDate: ''
  })
  dateRange.value = null
  pagination.page = 1
  loadRecords()
}

const editRecord = (record: AccountingRecord) => {
  editingRecord.value = record
  Object.assign(recordForm, {
    userId: record.userId,
    type: record.type,
    amount: record.amount,
    category: record.category,
    note: record.note || '',
    date: new Date(record.date)
  })
  showCreateDialog.value = true
}

const saveRecord = async () => {
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
    
    const data = {
      ...recordForm,
      date: recordForm.date.toISOString().split('T')[0]
    }
    
    if (editingRecord.value) {
      await updateAccountingRecord(editingRecord.value._id, data)
      ElMessage.success('更新成功')
    } else {
      await createAccountingRecord(data)
      ElMessage.success('创建成功')
    }
    
    showCreateDialog.value = false
    resetForm()
    loadRecords()
  } catch (error) {
    ElMessage.error('保存失败')
  }
}

const deleteRecord = async (record: AccountingRecord) => {
  try {
    await ElMessageBox.confirm('确定要删除这条记录吗？', '确认删除', {
      type: 'warning'
    })
    
    await deleteAccountingRecord(record._id)
    ElMessage.success('删除成功')
    loadRecords()
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

const resetForm = () => {
  editingRecord.value = null
  Object.assign(recordForm, {
    userId: '',
    type: 'expense',
    amount: 0,
    category: '',
    note: '',
    date: new Date()
  })
}

const formatDate = (dateStr: string) => {
  return new Date(dateStr).toLocaleDateString()
}

const formatDateTime = (dateStr: string) => {
  return new Date(dateStr).toLocaleString()
}

const getUserName = (userId: string) => {
  const user = users.value.find(u => u._id === userId)
  return user?.username || '未知用户'
}

// 分类输入防抖搜索
const debouncedSearch = debounce(() => {
  pagination.page = 1
  loadRecords()
}, 500)

const onCategoryInput = () => {
  debouncedSearch()
}

onMounted(() => {
  loadUsers()
  loadRecords()
})
</script>

<style scoped>
.accounting-page {
  padding: 20px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.filter-card {
  margin-bottom: 20px;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 20px;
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