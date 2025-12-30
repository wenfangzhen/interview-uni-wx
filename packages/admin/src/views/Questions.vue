<template>
  <div class="questions-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>题目列表</span>
          <el-button type="primary" @click="handleCreate">新建题目</el-button>
        </div>
      </template>

      <!-- 搜索表单 -->
      <el-form :inline="true" :model="searchForm" class="search-form">
        <el-form-item label="分类">
          <el-select v-model="searchForm.category" placeholder="请选择分类" clearable style="width: 150px" @change="handleSearch">
            <el-option
              v-for="cat in categories"
              :key="cat.name"
              :label="cat.name"
              :value="cat.name"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="关键词">
          <el-input v-model="searchForm.keyword" placeholder="搜索标题或备注" clearable style="width: 200px" @input="onKeywordInput" />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">搜索</el-button>
          <el-button @click="handleReset">重置</el-button>
        </el-form-item>
      </el-form>

      <!-- 题目表格 -->
      <el-table :data="questionList" stripe v-loading="loading">
        <el-table-column prop="title" label="题目标题" min-width="300" />
        <el-table-column prop="category" label="分类" width="150" />
        <el-table-column label="备注" width="200">
          <template #default="{ row }">
            <el-text v-if="row.note" class="note-text" truncated>{{ row.note }}</el-text>
            <el-text v-else type="info">暂无备注</el-text>
          </template>
        </el-table-column>
        <el-table-column label="创建时间" width="200">
          <template #default="{ row }">
            {{ formatDate(row.createdAt) }}
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" size="small" @click="handleEdit(row._id)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(row._id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.pageSize"
        :total="pagination.total"
        :page-sizes="[10, 20, 50, 100]"
        layout="total, sizes, prev, pager, next, jumper"
        @current-change="loadQuestions"
        @size-change="loadQuestions"
        class="pagination"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getQuestions, deleteQuestion, getCategories } from '../api/question'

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

const router = useRouter()

const loading = ref(false)
const questionList = ref<any[]>([])
const categories = ref<any[]>([])
const searchForm = ref({ category: '', keyword: '' })
const pagination = ref({
  page: 1,
  pageSize: 20,
  total: 0
})

// 加载题目列表
const loadQuestions = async () => {
  loading.value = true
  try {
    const params = {
      page: pagination.value.page,
      pageSize: pagination.value.pageSize,
      ...(searchForm.value.category && { category: searchForm.value.category }),
      ...(searchForm.value.keyword && { keyword: searchForm.value.keyword })
    }
    const res = await getQuestions(params)
    questionList.value = res.data.list
    pagination.value.total = res.data.pagination.total
  } catch (error) {
    ElMessage.error('加载题目列表失败')
  } finally {
    loading.value = false
  }
}

// 加载分类
const loadCategories = async () => {
  try {
    const res = await getCategories()
    categories.value = res.data
  } catch (error) {
    console.error('加载分类失败:', error)
  }
}

// 搜索
const handleSearch = () => {
  pagination.value.page = 1
  loadQuestions()
}

// 重置
const handleReset = () => {
  searchForm.value.category = ''
  searchForm.value.keyword = ''
  handleSearch()
}

// 关键词输入防抖搜索
const debouncedSearch = debounce(() => {
  handleSearch()
}, 500)

const onKeywordInput = () => {
  debouncedSearch()
}

// 新建
const handleCreate = () => {
  router.push('/questions/create')
}

// 编辑
const handleEdit = (id: string) => {
  router.push(`/questions/edit/${id}`)
}

// 删除
const handleDelete = async (id: string) => {
  try {
    await ElMessageBox.confirm('确定要删除这道题目吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    await deleteQuestion(id)
    ElMessage.success('删除成功')
    loadQuestions()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleString('zh-CN')
}

onMounted(() => {
  loadQuestions()
  loadCategories()
})
</script>

<style scoped>
.questions-page {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.search-form {
  margin-bottom: 20px;
}

.pagination {
  margin-top: 20px;
  justify-content: flex-end;
}

.note-text {
  color: #606266;
  font-style: italic;
}
</style>
