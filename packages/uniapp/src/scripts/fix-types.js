#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

// 需要修复的页面文件
const pageFiles = [
  'pages/diary/diary.vue',
  'pages/todo/todo.vue',
  'pages/noted/noted.vue',
  'pages/mastered/mastered.vue',
  'pages/diary-edit/diary-edit.vue',
  'pages/test/test.vue',
  'pages/mixed/mixed.vue',
  'pages/category/category.vue',
  'pages/study/study.vue',
  'pages/detail/detail.vue',
  'pages/profile/profile.vue',
  'pages/collection/collection.vue'
]

// 修复Vue导入
function fixVueImports(content) {
  // 替换直接从vue导入为从composables导入
  content = content.replace(
    /import\s*{\s*([^}]+)\s*}\s*from\s*['"]vue['"]/g,
    "import { $1 } from '../../composables/vue'"
  )
  
  return content
}

// 修复API响应类型
function fixApiResponseTypes(content) {
  // 添加类型断言来解决unknown类型问题
  content = content.replace(
    /(\w+)\.(\w+)/g,
    (match, obj, prop) => {
      if (prop === 'length' || prop === 'total' || prop === 'list') {
        return `(${obj} as any).${prop}`
      }
      return match
    }
  )
  
  return content
}

// 处理单个文件
function processFile(filePath) {
  try {
    if (!fs.existsSync(filePath)) {
      console.log(`文件不存在: ${filePath}`)
      return
    }
    
    let content = fs.readFileSync(filePath, 'utf8')
    const originalContent = content
    
    // 应用修复
    content = fixVueImports(content)
    
    // 只有当内容发生变化时才写入文件
    if (content !== originalContent) {
      fs.writeFileSync(filePath, content, 'utf8')
      console.log(`已修复: ${filePath}`)
    } else {
      console.log(`无需修复: ${filePath}`)
    }
  } catch (error) {
    console.error(`处理文件失败 ${filePath}:`, error.message)
  }
}

// 主函数
function main() {
  console.log('开始修复TypeScript类型错误...')
  
  pageFiles.forEach(processFile)
  
  console.log('修复完成!')
  console.log('\n请重新运行项目以查看修复结果。')
}

main()