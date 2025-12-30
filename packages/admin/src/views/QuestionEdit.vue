<template>
  <div class="question-edit-page">
    <el-card>
      <template #header>
        <div class="card-header">
          <span>{{ isEdit ? '编辑题目' : '新建题目' }}</span>
          <el-button @click="handleBack">返回</el-button>
        </div>
      </template>

      <el-form :model="form" :rules="rules" ref="formRef" label-width="120px">
        <el-form-item label="题目标题" prop="title">
          <el-input v-model="form.title" placeholder="请输入题目标题" />
        </el-form-item>

        <el-form-item label="题目分类" prop="category">
          <el-select v-model="form.category" placeholder="请选择分类" filterable>
            <el-option
              v-for="cat in allCategories"
              :key="cat"
              :label="cat"
              :value="cat"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="难度等级" prop="difficulty">
          <el-rate v-model="form.difficulty" :max="5" />
          <span style="margin-left: 10px">{{ form.difficulty }} 星</span>
        </el-form-item>

        <el-form-item label="答案要点" prop="keyPoints">
          <el-input
            v-model="form.keyPoints"
            type="textarea"
            :rows="5"
            placeholder="支持 Markdown 格式&#10;示例：&#10;1. **核心概念**&#10;2. **应用场景**"
          />
          <el-button link @click="previewField = 'keyPoints'">预览</el-button>
        </el-form-item>

        <el-form-item label="详细答案" prop="detailAnswer">
          <el-input
            v-model="form.detailAnswer"
            type="textarea"
            :rows="8"
            placeholder="支持 Markdown 格式&#10;示例：&#10;## 标题&#10;- 列表项&#10;**加粗文本**"
          />
          <el-button link @click="previewField = 'detailAnswer'">预览</el-button>
        </el-form-item>

        <el-form-item label="底层原理" prop="principle">
          <el-input
            v-model="form.principle"
            type="textarea"
            :rows="8"
            placeholder="支持 Markdown 格式"
          />
          <el-button link @click="previewField = 'principle'">预览</el-button>
        </el-form-item>

        <el-form-item label="实际运用" prop="practicalUse">
          <el-input
            v-model="form.practicalUse"
            type="textarea"
            :rows="8"
            placeholder="支持 Markdown 格式"
          />
          <el-button link @click="previewField = 'practicalUse'">预览</el-button>
        </el-form-item>

        <el-form-item label="代码示例" prop="codeExample">
          <el-input
            v-model="form.codeExample"
            type="textarea"
            :rows="12"
            placeholder="支持 Markdown 代码块&#10;示例：&#10;```javascript&#10;console.log('Hello');&#10;```"
          />
          <el-button link @click="previewField = 'codeExample'">预览</el-button>
        </el-form-item>

        <el-form-item label="备注信息" prop="note">
          <el-input
            v-model="form.note"
            type="textarea"
            :rows="4"
            placeholder="可选：添加题目相关的备注信息，如出题背景、注意事项等"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSubmit" :loading="submitting">提交</el-button>
          <el-button @click="handleBack">取消</el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- Markdown 预览对话框 -->
    <el-dialog v-model="showPreview" title="Markdown 预览" width="60%">
      <MarkdownViewer :content="previewContent" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { getQuestionById, createQuestion, updateQuestion } from '../api/question'
import MarkdownViewer from '../components/MarkdownViewer.vue'

const route = useRoute()
const router = useRouter()

const formRef = ref()
const submitting = ref(false)
const isEdit = computed(() => !!route.params.id)
const showPreview = ref(false)
const previewField = ref('')

const allCategories = [
  'html', 'css', 'js', 'es6', 'ts', 'vue2', 'vue3', '微信小程序', 'uniapp', 'node',
  'node框架', '数据库', 'webpack', 'vite', 'tips', '常见bug', 'react', '项目难点',
  '常用工具函数', '常用正则', '常用代码片段', '设计模式', '项目架构', '项目优化',
  '计算机基础', '算法', '数据结构', '浏览器', '前端工程化', '前端场景',
  '前端系统架构设计', 'electron', 'flutter', 'nuxt', 'next', 'CI/CD', 'git',
  '项目部署', 'AI', '前端安全', '项目管理', '初级全栈开发工程师',
  '中级全栈开发工程师', '高级全栈开发工程师'
]

const form = ref({
  title: '',
  category: '',
  difficulty: 3,
  keyPoints: '',
  detailAnswer: '',
  principle: '',
  practicalUse: '',
  codeExample: '',
  note: ''
})

const rules = {
  title: [{ required: true, message: '请输入题目标题', trigger: 'blur' }],
  category: [{ required: true, message: '请选择分类', trigger: 'change' }],
  keyPoints: [{ required: true, message: '请输入答案要点', trigger: 'blur' }],
  detailAnswer: [{ required: true, message: '请输入详细答案', trigger: 'blur' }],
  principle: [{ required: true, message: '请输入底层原理', trigger: 'blur' }],
  practicalUse: [{ required: true, message: '请输入实际运用', trigger: 'blur' }]
}

// 预览内容
const previewContent = computed(() => {
  return form.value[previewField.value as keyof typeof form.value] as string || ''
})

// 监听预览字段变化
watch(previewField, (val) => {
  if (val) {
    showPreview.value = true
  }
})

watch(showPreview, (val) => {
  if (!val) {
    previewField.value = ''
  }
})

// 加载题目数据（编辑模式）
const loadQuestion = async () => {
  if (!isEdit.value) return

  try {
    const res = await getQuestionById(route.params.id as string)
    Object.assign(form.value, res.data)
  } catch (error) {
    ElMessage.error('加载题目数据失败')
    handleBack()
  }
}

// 提交
const handleSubmit = async () => {
  try {
    await formRef.value.validate()

    submitting.value = true

    if (isEdit.value) {
      await updateQuestion(route.params.id as string, form.value)
      ElMessage.success('更新成功')
    } else {
      await createQuestion(form.value)
      ElMessage.success('创建成功')
    }

    handleBack()
  } catch (error) {
    ElMessage.error('操作失败')
  } finally {
    submitting.value = false
  }
}

// 返回
const handleBack = () => {
  router.push('/questions')
}

onMounted(() => {
  loadQuestion()
})
</script>

<style scoped>
.question-edit-page {
  width: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>
