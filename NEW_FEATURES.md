# 新增功能说明文档

## 📋 概览

本次更新为面试题学习平台添加了三个核心功能，以及题目代码示例和 Markdown 格式支持。

## 🎯 新增功能

### 1. 用户系统和认证（User Authentication）

#### 功能描述
完整的用户注册、登录和认证系统，基于 JWT (JSON Web Token) 实现安全的用户会话管理。

#### 核心特性

**✅ 用户注册**
- 用户名、邮箱、密码注册
- 密码加密存储（bcrypt）
- 用户名和邮箱唯一性验证
- 自动生成 JWT Token

**✅ 用户登录**
- 支持用户名或邮箱登录
- 密码安全验证
- 返回用户信息和 Token
- 账号状态检查

**✅ 用户信息管理**
- 获取当前用户信息
- 更新个人资料（昵称、头像、签名）
- 修改密码
- 学习统计数据

**✅ JWT 认证中间件**
- 自动验证 Token
- Token 过期检测
- 受保护路由拦截

#### API 接口

```javascript
// 注册
POST /api/auth/register
Body: { username, email, password, nickname }
Response: { token, user }

// 登录
POST /api/auth/login
Body: { username, password }
Response: { token, user }

// 获取当前用户
GET /api/auth/me
Headers: { Authorization: 'Bearer <token>' }
Response: { user }

// 更新个人资料
PUT /api/auth/profile
Headers: { Authorization: 'Bearer <token>' }
Body: { nickname, avatar, bio }

// 修改密码
PUT /api/auth/password
Headers: { Authorization: 'Bearer <token>' }
Body: { oldPassword, newPassword }
```

#### 数据模型

```javascript
User {
  _id: ObjectId
  username: String       // 用户名（唯一）
  email: String          // 邮箱（唯一）
  password: String       // 加密密码
  nickname: String       // 昵称
  avatar: String         // 头像URL
  bio: String            // 个性签名
  role: String           // 角色（user/admin）
  stats: {
    totalDays: Number            // 总学习天数
    streakDays: Number           // 连续学习天数
    lastStudyDate: Date          // 最后学习日期
    totalQuestions: Number       // 总学习题目数
    masteredQuestions: Number    // 已掌握题目数
  }
  isActive: Boolean      // 账号状态
  createdAt: Date
  updatedAt: Date
}
```

---

### 2. 艾宾浩斯复习系统（Spaced Repetition）

#### 功能描述
基于艾宾浩斯遗忘曲线的智能复习系统，自动安排最佳复习时间，提升学习效果。

#### 核心特性

**✅ 复习计划管理**
- 自动创建复习计划
- 6 个复习阶段（1天、2天、4天、7天、15天、30天）
- 动态调整复习间隔
- 记忆强度评估

**✅ 智能复习提醒**
- 获取今日需要复习的题目
- 按复习紧急程度排序
- 复习进度追踪

**✅ 记忆强度评估**
- 5 级记忆强度（1-5星）
- 根据评估调整复习计划
- 记忆不牢固自动降级
- 记忆牢固进入下一阶段

**✅ 复习统计分析**
- 今日待复习数量
- 总复习题目数
- 已完成复习数
- 各阶段题目分布

#### API 接口

```javascript
// 创建复习计划
POST /api/reviews
Headers: { Authorization: 'Bearer <token>' }
Body: { questionId }

// 获取今日复习题目
GET /api/reviews/today
Headers: { Authorization: 'Bearer <token>' }
Response: { list: [...] }

// 完成复习并评估
PUT /api/reviews/:scheduleId/complete
Headers: { Authorization: 'Bearer <token>' }
Body: { memoryStrength: 1-5 }

// 获取所有复习计划
GET /api/reviews?isCompleted=false
Headers: { Authorization: 'Bearer <token>' }
Response: { list, pagination }

// 获取复习统计
GET /api/reviews/stats
Headers: { Authorization: 'Bearer <token>' }
Response: { todayCount, totalCount, completedCount, stageDistribution }
```

#### 复习算法

**艾宾浩斯遗忘曲线间隔**：
```
阶段 0: 新学习 → 1天后复习
阶段 1: 第1次复习 → 2天后复习
阶段 2: 第2次复习 → 4天后复习
阶段 3: 第3次复习 → 7天后复习
阶段 4: 第4次复习 → 15天后复习
阶段 5: 第5次复习 → 30天后复习（完成）
```

**动态调整规则**：
- 记忆强度 ≥ 4星：进入下一阶段
- 记忆强度 ≤ 2星：退回上一阶段
- 记忆强度 3星：保持当前阶段，延长间隔

#### 数据模型

```javascript
ReviewSchedule {
  _id: ObjectId
  userId: ObjectId       // 用户ID
  questionId: ObjectId   // 题目ID
  nextReviewDate: Date   // 下次复习日期
  reviewStage: Number    // 复习阶段（0-5）
  memoryStrength: Number // 记忆强度（1-5）
  reviewCount: Number    // 复习次数
  lastReviewDate: Date   // 最后复习时间
  isCompleted: Boolean   // 是否完成所有复习
  createdAt: Date
  updatedAt: Date
}
```

---

### 3. 错题本功能（Wrong Questions）

#### 功能描述
自动收集答错的题目，提供统计分析，支持针对性强化训练。

#### 核心特性

**✅ 错题收集**
- 自动记录答错题目
- 记录答错次数
- 添加错误原因备注
- 最后答错时间追踪

**✅ 错题管理**
- 查看所有错题
- 按是否订正筛选
- 分页浏览
- 删除错题记录

**✅ 订正标记**
- 标记已订正
- 记录订正时间
- 重新答错自动取消订正

**✅ 错题统计**
- 总错题数
- 未订正错题数
- 已订正错题数
- 按分类统计错题分布

#### API 接口

```javascript
// 添加错题
POST /api/wrong-questions
Headers: { Authorization: 'Bearer <token>' }
Body: { questionId, reason }

// 获取错题列表
GET /api/wrong-questions?isCorrected=false
Headers: { Authorization: 'Bearer <token>' }
Response: { list, pagination }

// 标记为已订正
PUT /api/wrong-questions/:id/correct
Headers: { Authorization: 'Bearer <token>' }

// 删除错题记录
DELETE /api/wrong-questions/:id
Headers: { Authorization: 'Bearer <token>' }

// 获取错题统计
GET /api/wrong-questions/stats
Headers: { Authorization: 'Bearer <token>' }
Response: { totalCount, uncorrectedCount, correctedCount, categoryStats }
```

#### 数据模型

```javascript
WrongQuestion {
  _id: ObjectId
  userId: ObjectId       // 用户ID
  questionId: ObjectId   // 题目ID
  wrongCount: Number     // 答错次数
  lastWrongDate: Date    // 最后答错时间
  reason: String         // 答错原因/备注
  isCorrected: Boolean   // 是否已订正
  correctedDate: Date    // 订正时间
  createdAt: Date
  updatedAt: Date
}
```

---

### 4. 代码示例支持（Code Examples）

#### 功能描述
为每道题目添加代码示例字段，支持多种编程语言代码展示。

#### 新增字段

```javascript
Question {
  // ... 原有字段
  codeExample: String    // 代码示例（Markdown格式）
  difficulty: Number     // 难度等级（1-5）
}
```

#### 使用示例

````markdown
```javascript
// 闭包示例
function createCounter() {
  let count = 0;
  return {
    increment() {
      count++;
      return count;
    }
  };
}
```
````

---

### 5. Markdown 格式支持

#### 功能描述
所有题目内容字段（答案要点、详细答案、底层原理、实际运用、代码示例）都支持 Markdown 格式。

#### 支持的 Markdown 语法

**✅ 标题**
```markdown
# 一级标题
## 二级标题
### 三级标题
```

**✅ 文本样式**
```markdown
**粗体文本**
*斜体文本*
~~删除线~~
`行内代码`
```

**✅ 列表**
```markdown
- 无序列表项
- 无序列表项

1. 有序列表项
2. 有序列表项
```

**✅ 代码块**
````markdown
```javascript
const message = 'Hello World';
console.log(message);
```
````

**✅ 引用**
```markdown
> 这是引用文本
```

**✅ 链接和图片**
```markdown
[链接文本](https://example.com)
![图片描述](https://example.com/image.png)
```

**✅ 表格**
```markdown
| 列1 | 列2 | 列3 |
|-----|-----|-----|
| 内容1 | 内容2 | 内容3 |
```

#### 前端渲染

**后台管理系统**：
- 使用 `marked` + `highlight.js` 渲染
- 代码高亮显示
- 实时预览功能
- GitHub 风格样式

**uniapp 移动端**：
- 使用 `rich-text` 组件渲染
- 或集成第三方 Markdown 渲染库

---

## 🔧 技术实现

### 后端技术栈

```javascript
- Express.js       // Web 框架
- MongoDB          // 数据库
- Mongoose         // ODM
- bcryptjs         // 密码加密
- jsonwebtoken     // JWT 认证
- dotenv           // 环境变量
```

### 前端技术栈（后台管理）

```javascript
- Vue 3            // 前端框架
- Element Plus     // UI 组件库
- marked           // Markdown 解析
- highlight.js     // 代码高亮
- axios            // HTTP 客户端
```

---

## 📦 数据库迁移

### 新增集合（Collections）

1. **users** - 用户表
2. **reviewschedules** - 复习计划表
3. **wrongquestions** - 错题本表

### 更新集合

**questions** - 新增字段：
- `codeExample`: String
- `difficulty`: Number (1-5)

**userquestionstatuses** - 新增字段：
- `nextReviewDate`: Date
- `reviewCount`: Number
- `reviewInterval`: Number
- `memoryLevel`: Number (0-5)
- `lastReviewDate`: Date

---

## 🚀 使用流程

### 1. 用户注册和登录

```javascript
// 1. 注册新用户
POST /api/auth/register
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "123456",
  "nickname": "测试用户"
}

// 2. 登录获取 Token
POST /api/auth/login
{
  "username": "testuser",
  "password": "123456"
}
// 返回: { token, user }

// 3. 后续请求携带 Token
Headers: { Authorization: 'Bearer <token>' }
```

### 2. 使用复习系统

```javascript
// 1. 学习新题目后创建复习计划
POST /api/reviews
{ "questionId": "题目ID" }

// 2. 查看今日需要复习的题目
GET /api/reviews/today

// 3. 完成复习并评估记忆强度
PUT /api/reviews/:scheduleId/complete
{ "memoryStrength": 4 }  // 1-5星

// 4. 查看复习统计
GET /api/reviews/stats
```

### 3. 使用错题本

```javascript
// 1. 答错题目时添加到错题本
POST /api/wrong-questions
{ "questionId": "题目ID", "reason": "概念混淆" }

// 2. 查看未订正的错题
GET /api/wrong-questions?isCorrected=false

// 3. 订正后标记
PUT /api/wrong-questions/:id/correct

// 4. 查看错题统计
GET /api/wrong-questions/stats
```

---

## 📱 前端集成

### 后台管理系统

**Markdown 编辑器组件**：
```vue
<template>
  <el-form-item label="详细答案">
    <el-input v-model="form.detailAnswer" type="textarea" />
    <el-button @click="preview">预览</el-button>
  </el-form-item>
</template>
```

**Markdown 渲染组件**：
```vue
<template>
  <MarkdownViewer :content="question.detailAnswer" />
</template>

<script setup>
import MarkdownViewer from '@/components/MarkdownViewer.vue'
</script>
```

### uniapp 移动端

**存储 Token**：
```javascript
// 登录后保存
uni.setStorageSync('token', token)

// 请求时携带
const token = uni.getStorageSync('token')
headers: { Authorization: `Bearer ${token}` }
```

---

## 🎯 使用建议

### 学习流程建议

1. **首次学习新题目**
   - 完整阅读题目和答案
   - 理解代码示例
   - 创建复习计划

2. **答题测试**
   - 使用测试模式
   - 答错自动加入错题本
   - 记录错误原因

3. **定期复习**
   - 每日查看待复习题目
   - 按艾宾浩斯曲线复习
   - 评估记忆强度

4. **强化训练**
   - 专门复习错题本
   - 订正后再次测试
   - 确保完全掌握

### 最佳实践

✅ **每日学习**
- 坚持每天学习
- 完成当日复习任务
- 积累连续学习天数

✅ **诚实评估**
- 复习时诚实评估记忆强度
- 不确定的选择较低评分
- 让系统安排更多复习

✅ **及时订正**
- 答错后立即查看正确答案
- 理解错误原因
- 记录易混淆点

✅ **定期整理**
- 定期查看错题统计
- 针对薄弱分类加强学习
- 已掌握题目可删除错题记录

---

## ⚙️ 配置说明

### 环境变量

在 `packages/server/.env` 中配置：

```bash
# JWT 配置
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d

# MongoDB 配置
MONGODB_URI=mongodb://localhost:27017/interview-platform

# 服务器配置
PORT=3000
NODE_ENV=development
```

### 安全建议

⚠️ **生产环境必须修改**：
- 使用强随机字符串作为 `JWT_SECRET`
- 启用 HTTPS
- 设置合理的 Token 过期时间
- 实施请求频率限制

---

## 📊 性能优化

### 数据库索引

所有新增集合都已创建必要索引：

```javascript
// users
{ username: 1 }
{ email: 1 }

// reviewschedules
{ userId: 1, questionId: 1 } (unique)
{ userId: 1, nextReviewDate: 1, isCompleted: 1 }

// wrongquestions
{ userId: 1, questionId: 1 } (unique)
{ userId: 1, isCorrected: 1 }
```

---

## 🐛 常见问题

### Q1: 如何重置复习计划？
A: 删除 ReviewSchedule 集合中对应记录即可重新创建。

### Q2: Token 过期怎么办？
A: 前端检测到 401 错误，自动跳转到登录页重新登录。

### Q3: 能否修改复习间隔？
A: 可以修改 `ReviewSchedule.js` 中的 `REVIEW_INTERVALS` 数组。

### Q4: Markdown 不渲染怎么办？
A: 检查是否安装了 `marked` 和 `highlight.js` 依赖。

---

## 📝 更新日志

### Version 2.0.0 - 2024-12-25

**新增功能**：
- ✅ 用户系统和 JWT 认证
- ✅ 艾宾浩斯复习系统
- ✅ 错题本功能
- ✅ 题目代码示例支持
- ✅ 全面 Markdown 格式支持

**改进**：
- ✅ 题目新增难度等级字段
- ✅ 用户状态新增学习统计
- ✅ 后台管理新增 Markdown 预览
- ✅ 优化数据库索引性能

---

## 🎉 总结

本次更新极大地增强了学习平台的功能性和用户体验：

1. **个性化学习**：用户系统支持个人数据追踪
2. **科学复习**：艾宾浩斯曲线提升记忆效果
3. **精准提升**：错题本帮助针对性强化
4. **丰富内容**：Markdown和代码示例让学习更直观

开始使用这些新功能，让你的面试准备更加高效！🚀
