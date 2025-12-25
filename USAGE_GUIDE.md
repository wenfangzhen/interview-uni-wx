# 面试题学习平台 - 使用指南

## 🎯 功能概览

本平台已实现以下完整功能：

### ✅ 核心功能
1. **用户系统**：注册、登录、JWT 认证
2. **艾宾浩斯复习系统**：科学复习计划
3. **错题本**：自动收集和分析
4. **Markdown 支持**：所有内容支持 Markdown 格式
5. **代码示例**：题目包含完整代码示例
6. **一键登录**：快速测试账号登录

---

## 🚀 快速开始

### 1. 启动 MongoDB 数据库

确保 MongoDB 正在运行：
```bash
# macOS/Linux
mongod

# 或使用 Docker
docker run -d -p 27017:27017 --name mongodb mongo
```

### 2. 配置环境变量

在 `packages/server/.env` 创建文件（如不存在）：
```bash
# MongoDB 连接地址
MONGODB_URI=mongodb://localhost:27017/interview-platform

# 服务器端口
PORT=3000

# 环境
NODE_ENV=development

# JWT 密钥
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# JWT 过期时间
JWT_EXPIRES_IN=7d
```

### 3. 安装依赖

```bash
# 后端
cd packages/server
npm install

# 后台管理
cd packages/admin
npm install
```

### 4. 导入测试数据

```bash
cd packages/server
npm run import-data
```

成功后会看到：
```
✅ 所有数据导入完成！
📊 共导入 XXX 道题目
📂 涵盖 XX 个分类
👥 创建 3 个测试用户

🔑 测试账号：
   用户名: admin / testuser / demo
   密码: 123456
```

### 5. 启动服务

```bash
# 启动后端（端口 3000）
cd packages/server
npm run dev

# 启动后台管理（端口 5173）
cd packages/admin
npm run dev
```

---

## 🔑 测试账号

系统提供 3 个测试账号，密码均为 `123456`：

| 账号 | 角色 | 说明 | 数据 |
|------|------|------|------|
| **admin** | 管理员 | 管理员账号 | 完整统计数据 |
| **testuser** | 用户 | 测试用户 | 包含复习计划和错题 |
| **demo** | 用户 | 演示账号 | 基础数据 |

### 一键登录

后台管理和 uniapp 都支持一键登录：
- 点击"快速登录"按钮
- 选择账号（testuser / demo）
- 自动填充并登录

---

## 📱 功能详解

### 1. 用户系统

#### 注册新用户
- 访问登录页面
- 切换到"注册"标签
- 填写信息：
  - 用户名（3-20字符）
  - 邮箱
  - 密码（至少6字符）
  - 确认密码

#### 登录
- 使用用户名或邮箱登录
- 输入密码
- 或点击"一键登录"使用测试账号

#### JWT 认证
- 登录成功后自动保存 Token
- Token 有效期 7 天
- 所有 API 请求自动携带 Token
- Token 过期自动跳转登录页

---

### 2. 艾宾浩斯复习系统

#### 创建复习计划

**API 调用**：
```javascript
POST /api/reviews
Authorization: Bearer <token>

{
  "questionId": "题目ID"
}
```

#### 查看今日复习

**API 调用**：
```javascript
GET /api/reviews/today
Authorization: Bearer <token>
```

**返回数据**：
```json
{
  "code": 200,
  "data": [
    {
      "scheduleId": "xxx",
      "nextReviewDate": "2024-12-25",
      "reviewStage": 1,
      "memoryStrength": 3,
      "question": { /* 题目详情 */ }
    }
  ]
}
```

#### 完成复习并评估

**API 调用**：
```javascript
PUT /api/reviews/:scheduleId/complete
Authorization: Bearer <token>

{
  "memoryStrength": 4  // 1-5星评分
}
```

**记忆强度说明**：
- ⭐ (1星)：完全不记得
- ⭐⭐ (2星)：模糊印象
- ⭐⭐⭐ (3星)：大致记得
- ⭐⭐⭐⭐ (4星)：记得很清楚
- ⭐⭐⭐⭐⭐ (5星)：完全掌握

**复习间隔自动调整**：
- 评分 ≥ 4星：进入下一阶段
- 评分 ≤ 2星：退回上一阶段
- 评分 3星：保持当前阶段

#### 复习阶段

```
阶段 0: 新学习 → 1天后
阶段 1: 第1次复习 → 2天后
阶段 2: 第2次复习 → 4天后
阶段 3: 第3次复习 → 7天后
阶段 4: 第4次复习 → 15天后
阶段 5: 第5次复习 → 30天后（完成）
```

---

### 3. 错题本功能

#### 添加错题

**API 调用**：
```javascript
POST /api/wrong-questions
Authorization: Bearer <token>

{
  "questionId": "题目ID",
  "reason": "答错原因（可选）"
}
```

#### 查看错题列表

**API 调用**：
```javascript
GET /api/wrong-questions?isCorrected=false&page=1&pageSize=20
Authorization: Bearer <token>
```

**查询参数**：
- `isCorrected`: 是否已订正（true/false）
- `page`: 页码
- `pageSize`: 每页数量

#### 标记为已订正

**API 调用**：
```javascript
PUT /api/wrong-questions/:id/correct
Authorization: Bearer <token>
```

#### 错题统计

**API 调用**：
```javascript
GET /api/wrong-questions/stats
Authorization: Bearer <token>
```

**返回数据**：
```json
{
  "code": 200,
  "data": {
    "totalCount": 10,
    "uncorrectedCount": 5,
    "correctedCount": 5,
    "categoryStats": [
      { "category": "js", "count": 3 },
      { "category": "vue3", "count": 2 }
    ]
  }
}
```

---

### 4. 题目管理

#### 获取题目列表

**API 调用**：
```javascript
GET /api/questions?category=js&page=1&pageSize=20
```

**查询参数**：
- `category`: 分类（可选）
- `search`: 搜索关键词（可选）
- `page`: 页码
- `pageSize`: 每页数量

#### 获取题目详情

**API 调用**：
```javascript
GET /api/questions/:id
```

**返回数据包含**：
- 题目标题
- 答案要点（Markdown）
- 详细答案（Markdown）
- 底层原理（Markdown）
- 实际运用（Markdown）
- **代码示例（Markdown 代码块）**
- 难度等级（1-5星）

---

### 5. Markdown 和代码示例

#### 支持的 Markdown 语法

**标题**：
```markdown
# 一级标题
## 二级标题
### 三级标题
```

**文本样式**：
```markdown
**粗体**
*斜体*
`行内代码`
```

**列表**：
```markdown
- 无序列表
- 列表项

1. 有序列表
2. 列表项
```

**代码块**：
````markdown
```javascript
function example() {
  console.log('Hello World');
}
```
````

**表格**：
```markdown
| 列1 | 列2 |
|-----|-----|
| 内容1 | 内容2 |
```

#### 代码示例格式

题目的 `codeExample` 字段包含完整代码示例：

````markdown
```javascript
// 闭包示例
function createCounter() {
  let count = 0;

  return {
    increment() {
      count++;
      return count;
    },
    getCount() {
      return count;
    }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.getCount());  // 1
```
````

---

## 🎨 后台管理系统

### 访问地址
```
http://localhost:5173
```

### 功能模块

#### 1. 控制台（Dashboard）
- 查看总体统计
- 快速访问各模块

#### 2. 题目管理
- **列表页面**：查看所有题目
- **新建题目**：添加新题目
- **编辑题目**：修改题目内容
- **Markdown 预览**：实时预览 Markdown 效果
- **代码高亮**：highlight.js 语法高亮

#### 3. 学习日记
- 记录学习笔记
- Markdown 编辑器

#### 4. 待办事项
- 管理学习计划
- 任务清单

#### 5. 用户管理
- 退出登录
- 个人信息（开发中）

---

## 📱 Uniapp 移动端

### 页面说明

#### 1. 登录页面 (`pages/login/login`)
- 登录表单
- 注册表单
- 一键登录按钮

#### 2. 首页 (`pages/index/index`)
- 学习统计
- 快速入口
- 今日复习提醒

#### 3. 分类页面 (`pages/category/category`)
- 浏览所有分类
- 查看分类题目数量

#### 4. 题目详情 (`pages/detail/detail`)
- 查看题目完整内容
- Markdown 渲染（rich-text）
- 代码示例展示
- 收藏/掌握/备注操作

#### 5. 个人中心 (`pages/profile/profile`)
- 用户信息
- 学习统计
- 退出登录

---

## 🔌 完整 API 列表

### 认证相关
```
POST   /api/auth/register      # 注册
POST   /api/auth/login         # 登录
GET    /api/auth/me            # 获取当前用户
PUT    /api/auth/profile       # 更新个人资料
PUT    /api/auth/password      # 修改密码
```

### 题目相关
```
GET    /api/questions          # 题目列表
GET    /api/questions/:id      # 题目详情
POST   /api/questions          # 创建题目（需认证）
PUT    /api/questions/:id      # 更新题目（需认证）
DELETE /api/questions/:id      # 删除题目（需认证）
GET    /api/questions/category/:category  # 分类题目
```

### 复习系统
```
POST   /api/reviews            # 创建复习计划
GET    /api/reviews/today      # 今日复习
GET    /api/reviews            # 所有复习计划
GET    /api/reviews/stats      # 复习统计
PUT    /api/reviews/:id/complete  # 完成复习
```

### 错题本
```
POST   /api/wrong-questions    # 添加错题
GET    /api/wrong-questions    # 错题列表
GET    /api/wrong-questions/stats  # 错题统计
PUT    /api/wrong-questions/:id/correct  # 标记订正
DELETE /api/wrong-questions/:id  # 删除错题
```

### 日记相关
```
GET    /api/diaries            # 日记列表
POST   /api/diaries            # 创建日记
PUT    /api/diaries/:id        # 更新日记
DELETE /api/diaries/:id        # 删除日记
```

### 待办事项
```
GET    /api/todos              # 待办列表
POST   /api/todos              # 创建待办
PUT    /api/todos/:id          # 更新待办
DELETE /api/todos/:id          # 删除待办
```

---

## 💡 使用建议

### 学习流程

**第一步：首次学习**
1. 浏览题目分类
2. 选择感兴趣的题目
3. 仔细阅读题目详情
4. 查看代码示例
5. 理解答案和原理

**第二步：创建复习计划**
```javascript
// 学习完成后立即创建复习计划
POST /api/reviews
{ "questionId": "刚学的题目ID" }
```

**第三步：每日复习**
1. 查看今日复习任务
2. 回忆题目答案
3. 查看正确答案
4. 评估记忆强度（1-5星）
5. 系统自动安排下次复习

**第四步：错题管理**
- 答错时自动添加到错题本
- 定期复习错题
- 订正后标记
- 查看错题统计

### 最佳实践

✅ **每天坚持**
- 每天完成复习任务
- 积累连续学习天数
- 养成学习习惯

✅ **诚实评估**
- 记忆强度评估要诚实
- 不确定的给低分
- 让系统安排更多复习

✅ **针对性学习**
- 查看错题统计
- 找出薄弱分类
- 重点强化

✅ **及时备注**
- 记录易错点
- 添加个人理解
- 方便日后回顾

---

## 🐛 常见问题

### Q1: Token 过期怎么办？
**A**: 系统会自动跳转到登录页，重新登录即可。

### Q2: 如何重置复习计划？
**A**: 暂不支持重置，可以通过数据库直接删除对应记录。

### Q3: 能否修改复习间隔？
**A**: 可以修改 `ReviewSchedule.js` 中的 `REVIEW_INTERVALS` 数组。

### Q4: Markdown 不显示怎么办？
**A**: 后台管理：检查是否安装 marked 和 highlight.js
     uniapp：使用 rich-text 组件，需要预处理 Markdown。

### Q5: 如何添加新分类？
**A**: 在 Question 模型的 category enum 中添加新分类。

---

## 📊 数据统计

### 用户统计字段
```javascript
stats: {
  totalDays: 30,        // 总学习天数
  streakDays: 7,        // 连续学习天数
  lastStudyDate: Date,  // 最后学习日期
  totalQuestions: 150,  // 总学习题目数
  masteredQuestions: 80 // 已掌握题目数
}
```

### 复习统计
- 今日待复习数
- 总复习题目数
- 已完成复习数
- 各阶段分布

### 错题统计
- 总错题数
- 未订正数
- 已订正数
- 分类错题分布

---

## 🎓 学习建议

### 新手用户
1. 从基础分类开始（HTML、CSS、JS）
2. 每天学习 5-10 道新题
3. 及时完成复习任务
4. 多看代码示例

### 进阶用户
1. 学习进阶分类（算法、架构设计）
2. 关注错题统计
3. 针对性强化薄弱环节
4. 定期回顾已掌握题目

### 面试准备
1. 重点复习常见分类
2. 完成所有错题订正
3. 确保核心题目达到 5 星
4. 理解底层原理
5. 能够用自己的话解释

---

## 📝 技术栈

### 后端
- Express.js
- MongoDB + Mongoose
- JWT 认证
- bcryptjs 密码加密

### 后台管理
- Vue 3 + TypeScript
- Element Plus
- marked（Markdown 解析）
- highlight.js（代码高亮）

### Uniapp
- Vue 3 + TypeScript
- uni-ui
- Pinia 状态管理

---

## 🎉 开始使用

1. 确保 MongoDB 正在运行
2. 导入测试数据
3. 启动后端服务
4. 启动后台管理
5. 使用测试账号登录
6. 开始学习之旅！

**测试账号快速登录**：
- 用户名：`testuser`
- 密码：`123456`
- 或点击"一键登录"按钮

祝学习愉快！🚀
