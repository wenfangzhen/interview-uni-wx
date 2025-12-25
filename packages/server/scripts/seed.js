import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Question from '../src/models/Question.js'
import User from '../src/models/User.js'
import ReviewSchedule from '../src/models/ReviewSchedule.js'
import WrongQuestion from '../src/models/WrongQuestion.js'

dotenv.config()

/**
 * 假数据种子脚本
 * 为每个分类生成示例题目
 */

// 所有分类
const categories = [
  'html', 'css', 'js', 'es6', 'ts',
  'vue2', 'vue3', '微信小程序', 'uniapp', 'node',
  'node框架', '数据库', 'webpack', 'vite', 'tips',
  '常见bug', 'react', '项目难点', '常用工具函数', '常用正则',
  '常用代码片段', '设计模式', '项目架构', '项目优化', '计算机基础',
  '算法', '数据结构', '浏览器', '前端工程化', '前端场景',
  '前端系统架构设计', 'electron', 'flutter', 'nuxt', 'next',
  'CI/CD', 'git', '项目部署', 'AI', '前端安全',
  '项目管理', '初级全栈开发工程师', '中级全栈开发工程师', '高级全栈开发工程师'
]

// 为每个分类生成示例题目
const generateQuestions = () => {
  const questions = []

  categories.forEach(category => {
    // 每个分类生成 5-10 道题
    const count = Math.floor(Math.random() * 6) + 5

    for (let i = 1; i <= count; i++) {
      questions.push({
        title: `${category} - 面试题 ${i}：${getQuestionTitle(category, i)}`,
        category,
        difficulty: Math.floor(Math.random() * 3) + 2, // 难度2-4
        keyPoints: `关于 ${category} 的关键知识点：\n\n1. **核心概念理解**\n2. **常见应用场景**\n3. **最佳实践方法**\n4. **注意事项和陷阱**`,
        detailAnswer: `## 详细答案\n\n这是关于 **${category}** 的详细答案。\n\n首先，我们需要理解 ${category} 的基本概念和工作原理。${category} 在现代 Web 开发中扮演着重要角色，它能够帮助我们解决实际开发中的诸多问题。\n\n### 核心要点\n\n- **第一点**：基础概念和定义\n- **第二点**：核心特性和功能\n- **第三点**：使用方法和技巧\n- **第四点**：常见问题和解决方案\n\n通过掌握这些知识点，我们可以更好地应用 ${category} 来提升开发效率和代码质量。`,
        principle: `## 底层原理\n\n### 1. 技术实现机制\n\n从技术层面来看，${category} 的实现依赖于特定的算法和数据结构。它通过优化内存管理和执行效率，确保在各种场景下都能高效运行。\n\n### 2. 工作流程\n\n当我们使用 ${category} 时，系统会经历初始化、处理、渲染等多个阶段。每个阶段都有其特定的职责和优化空间。\n\n### 3. 性能优化原理\n\n为了提升性能，${category} 采用了诸如 **缓存**、**懒加载**、**虚拟化** 等多种优化策略。`,
        practicalUse: `## 实际项目运用\n\n### 场景一：大型企业级应用\n\n在开发大型企业级应用时，我们可以使用 ${category} 来解决复杂的业务逻辑。例如，在电商平台中，利用 ${category} 可以优化商品列表的渲染性能，提升用户体验。\n\n### 场景二：移动端应用开发\n\n在移动端开发中，${category} 能够帮助我们适配不同尺寸的屏幕，并确保应用在各种设备上都能流畅运行。\n\n### 场景三：性能优化实践\n\n当项目遇到性能瓶颈时，我们可以通过 ${category} 的特性来进行针对性优化，比如减少重绘、优化加载时间等。\n\n### 实际案例\n\n在我参与的某个项目中，通过应用 ${category} 的相关技术，成功将页面加载时间从 3 秒优化到 1 秒以内，显著提升了用户满意度。`,
        codeExample: getCodeExample(category, i)
      })
    }
  })

  return questions
}

// 根据分类生成题目标题
function getQuestionTitle(category, index) {
  const titles = {
    'html': ['HTML5 新特性有哪些', '语义化标签的优势', 'meta标签的作用', '表单验证方法', 'Canvas 和 SVG 的区别'],
    'css': ['盒模型详解', 'Flex布局原理', 'Grid布局应用', '动画性能优化', 'BFC 的理解'],
    'js': ['闭包的理解和应用', '原型链机制', '事件循环机制', 'this指向问题', '深拷贝实现方法'],
    'vue3': ['Composition API 优势', '响应式原理', '虚拟DOM diff算法', '组件通信方式', '生命周期钩子'],
    'react': ['Hooks 使用场景', 'Redux 状态管理', '组件优化方法', 'React Fiber 架构', '虚拟DOM原理'],
    'node': ['事件循环机制', '中间件原理', '流(Stream)的应用', '集群和进程管理', '内存管理'],
    '算法': ['二分查找实现', '快速排序原理', '动态规划思想', '树的遍历方法', '图的最短路径']
  }

  const categoryTitles = titles[category] || [
    '基础概念理解', '核心特性解析', '实际应用场景', '性能优化方法', '最佳实践总结',
    '常见问题解决', '进阶技巧分享', '架构设计思路'
  ]

  return categoryTitles[(index - 1) % categoryTitles.length]
}

// 生成代码示例
function getCodeExample(category, index) {
  const examples = {
    'js': `\`\`\`javascript
// 闭包示例
function createCounter() {
  let count = 0;

  return {
    increment() {
      count++;
      return count;
    },
    decrement() {
      count--;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.getCount());  // 2
\`\`\``,
    'vue3': `\`\`\`vue
<script setup lang="ts">
import { ref, computed } from 'vue'

// 响应式数据
const count = ref(0)

// 计算属性
const doubleCount = computed(() => count.value * 2)

// 方法
const increment = () => {
  count.value++
}
</script>

<template>
  <div>
    <p>Count: {{ count }}</p>
    <p>Double: {{ doubleCount }}</p>
    <button @click="increment">增加</button>
  </div>
</template>
\`\`\``,
    'react': `\`\`\`jsx
import { useState, useEffect } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = \`Count: \${count}\`;
  }, [count]);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        增加
      </button>
    </div>
  );
}

export default Counter;
\`\`\``,
    'node': `\`\`\`javascript
// Express 中间件示例
const express = require('express');
const app = express();

// 日志中间件
app.use((req, res, next) => {
  console.log(\`\${req.method} \${req.url}\`);
  next();
});

// 路由处理
app.get('/api/users', async (req, res) => {
  try {
    const users = await User.find();
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

app.listen(3000, () => {
  console.log('Server running on port 3000');
});
\`\`\``,
    '算法': `\`\`\`javascript
// 二分查找算法
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (arr[mid] === target) {
      return mid; // 找到目标，返回索引
    } else if (arr[mid] < target) {
      left = mid + 1; // 在右半部分查找
    } else {
      right = mid - 1; // 在左半部分查找
    }
  }

  return -1; // 未找到
}

// 使用示例
const sortedArray = [1, 3, 5, 7, 9, 11, 13, 15];
console.log(binarySearch(sortedArray, 7));  // 输出: 3
console.log(binarySearch(sortedArray, 10)); // 输出: -1
\`\`\``,
    'css': `\`\`\`css
/* Flex 布局示例 */
.container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 20px;
  padding: 20px;
}

.item {
  flex: 1;
  min-width: 0;
  padding: 15px;
  background-color: #f0f0f0;
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.item:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}
\`\`\``
  }

  return examples[category] || `\`\`\`javascript
// ${category} 代码示例
console.log('这是 ${category} 的示例代码');

// 实现功能
function example() {
  // 具体实现逻辑
  return 'result';
}

// 使用示例
const result = example();
console.log(result);
\`\`\``
}

// 创建测试用户
const createTestUsers = async () => {
  const testUsers = [
    {
      username: 'admin',
      email: 'admin@example.com',
      password: '123456',
      nickname: '管理员',
      role: 'admin',
      bio: '这是管理员账号',
      stats: {
        totalDays: 30,
        streakDays: 7,
        lastStudyDate: new Date(),
        totalQuestions: 150,
        masteredQuestions: 80
      }
    },
    {
      username: 'testuser',
      email: 'test@example.com',
      password: '123456',
      nickname: '测试用户',
      role: 'user',
      bio: '这是测试账号，可以一键登录',
      stats: {
        totalDays: 15,
        streakDays: 3,
        lastStudyDate: new Date(),
        totalQuestions: 50,
        masteredQuestions: 20
      }
    },
    {
      username: 'demo',
      email: 'demo@example.com',
      password: '123456',
      nickname: 'Demo用户',
      role: 'user',
      bio: '演示账号',
      stats: {
        totalDays: 5,
        streakDays: 2,
        lastStudyDate: new Date(),
        totalQuestions: 20,
        masteredQuestions: 5
      }
    }
  ]

  const users = []
  for (const userData of testUsers) {
    const user = await User.create(userData)
    users.push(user)
    console.log(`✓ 创建用户: ${user.username}`)
  }

  return users
}

// 为测试用户创建复习计划和错题数据
const createUserData = async (users, questions) => {
  if (users.length === 0 || questions.length === 0) return

  const testUser = users[1] // 使用 testuser

  // 创建 5 个复习计划
  const reviewSchedules = []
  for (let i = 0; i < 5 && i < questions.length; i++) {
    const nextDate = new Date()
    nextDate.setDate(nextDate.getDate() + (i % 3)) // 0-2天后复习

    reviewSchedules.push({
      userId: testUser._id,
      questionId: questions[i]._id,
      nextReviewDate: nextDate,
      reviewStage: i % 3, // 0-2阶段
      memoryStrength: Math.floor(Math.random() * 3) + 2, // 2-4星
      reviewCount: i
    })
  }

  if (reviewSchedules.length > 0) {
    await ReviewSchedule.insertMany(reviewSchedules)
    console.log(`✓ 创建 ${reviewSchedules.length} 个复习计划`)
  }

  // 创建 3 个错题记录
  const wrongQuestions = []
  for (let i = 5; i < 8 && i < questions.length; i++) {
    wrongQuestions.push({
      userId: testUser._id,
      questionId: questions[i]._id,
      wrongCount: Math.floor(Math.random() * 3) + 1,
      reason: `第${i}题容易混淆的知识点`,
      isCorrected: i % 2 === 0
    })
  }

  if (wrongQuestions.length > 0) {
    await WrongQuestion.insertMany(wrongQuestions)
    console.log(`✓ 创建 ${wrongQuestions.length} 个错题记录`)
  }
}

// 主函数
const seedDatabase = async () => {
  try {
    console.log('正在连接数据库...')
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('数据库连接成功！')

    console.log('\n正在清空现有数据...')
    await Question.deleteMany({})
    await User.deleteMany({})
    await ReviewSchedule.deleteMany({})
    await WrongQuestion.deleteMany({})
    console.log('清空完成！')

    console.log('\n正在生成题目数据...')
    const questions = generateQuestions()
    console.log(`生成了 ${questions.length} 道题目`)

    console.log('正在导入题目到数据库...')
    const insertedQuestions = await Question.insertMany(questions)
    console.log('题目导入成功！')

    console.log('\n正在创建测试用户...')
    const users = await createTestUsers()
    console.log('用户创建成功！')

    console.log('\n正在创建用户学习数据...')
    await createUserData(users, insertedQuestions)
    console.log('用户数据创建成功！')

    console.log('\n====================================')
    console.log('✅ 所有数据导入完成！')
    console.log(`📊 共导入 ${questions.length} 道题目`)
    console.log(`📂 涵盖 ${categories.length} 个分类`)
    console.log(`👥 创建 ${users.length} 个测试用户`)
    console.log('\n🔑 测试账号：')
    console.log('   用户名: admin / testuser / demo')
    console.log('   密码: 123456')
    console.log('====================================\n')

    process.exit(0)
  } catch (error) {
    console.error('导入失败:', error)
    process.exit(1)
  }
}

// 执行导入
seedDatabase()
