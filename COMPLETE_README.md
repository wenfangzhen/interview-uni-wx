# 面试题学习平台 - 全栈项目完整文档

## 📋 项目简介

这是一个功能完整的面试题学习平台，包含 **uniapp 移动端**、**后台管理系统** 和 **Node.js 后端服务**。支持多平台运行（微信小程序、App、H5、PC），提供题目学习、测试、收藏、日记、待办等丰富功能。

## 🛠️ 技术栈

### uniapp 移动端
- **框架**: Vue3 + TypeScript + uniapp
- **状态管理**: Pinia + pinia-plugin-persistedstate
- **构建工具**: Vite
- **支持平台**: 微信小程序、App（iOS/Android）、H5、PC

### 后台管理系统
- **框架**: Vue3 + TypeScript
- **UI 组件**: Element Plus
- **路由**: Vue Router 4
- **状态管理**: Pinia
- **HTTP 客户端**: Axios
- **构建工具**: Vite

### 后端服务
- **运行时**: Node.js
- **框架**: Express
- **数据库**: MongoDB + Mongoose
- **中间件**: CORS、Body-Parser

## 📁 项目结构

```
interview-learning-platform/
├── packages/
│   ├── uniapp/                    # uniapp 移动端
│   │   ├── src/
│   │   │   ├── api/              # API 接口
│   │   │   ├── pages/            # 页面组件
│   │   │   ├── stores/           # 状态管理
│   │   │   ├── types/            # TypeScript 类型
│   │   │   ├── utils/            # 工具函数
│   │   │   ├── App.vue           # 根组件
│   │   │   └── main.ts           # 入口文件
│   │   ├── pages.json            # 页面配置
│   │   ├── manifest.json         # 应用配置
│   │   └── package.json
│   │
│   ├── admin/                     # 后台管理系统
│   │   ├── src/
│   │   │   ├── api/              # API 接口
│   │   │   ├── router/           # 路由配置
│   │   │   ├── views/            # 页面组件
│   │   │   ├── App.vue           # 根组件
│   │   │   └── main.ts           # 入口文件
│   │   ├── index.html
│   │   ├── vite.config.ts
│   │   └── package.json
│   │
│   └── server/                    # Node.js 后端
│       ├── src/
│       │   ├── config/           # 配置文件
│       │   ├── models/           # 数据模型
│       │   ├── controllers/      # 控制器
│       │   ├── routes/           # 路由
│       │   └── index.js          # 入口文件
│       ├── scripts/
│       │   └── seed.js           # 假数据导入脚本
│       ├── .env                  # 环境变量
│       └── package.json
│
├── package.json                   # 根项目配置
├── pnpm-workspace.yaml           # pnpm workspace 配置
└── PROJECT_README.md             # 项目说明
```

## 🚀 快速开始

### 环境要求

- **Node.js**: >= 16.0.0
- **pnpm**: >= 8.0.0
- **MongoDB**: >= 4.4
- **HBuilderX**: 最新版（用于 uniapp 开发，可选）

### 1. 安装依赖

在项目根目录运行：

```bash
pnpm install
```

这会自动安装所有子项目（uniapp、admin、server）的依赖。

### 2. 配置 MongoDB

确保 MongoDB 服务已启动。默认连接地址为：

```
mongodb://localhost:27017/interview-platform
```

如需修改，请编辑 `packages/server/.env` 文件。

### 3. 导入假数据

```bash
pnpm run import
```

此命令会：
- 连接到 MongoDB 数据库
- 清空现有题目数据
- 为所有 42 个分类生成示例题目（共 200+ 道）
- 每道题包含：标题、分类、答案要点、详细答案、底层原理、实际运用

### 4. 启动开发环境

#### 方式一：同时启动前后端（推荐）

```bash
pnpm run dev
```

这会同时启动：
- 后端服务: http://localhost:3000
- 后台管理: http://localhost:8081

#### 方式二：分别启动

```bash
# 启动后端服务
pnpm run dev:server

# 启动后台管理系统
pnpm run dev:admin

# 启动 uniapp（需要在 HBuilderX 中打开 packages/uniapp 项目）
pnpm run dev:uniapp
```

### 5. uniapp 开发

uniapp 项目需要在 HBuilderX 中运行：

1. 打开 HBuilderX
2. 导入 `packages/uniapp` 项目
3. 运行到：
   - 微信小程序：需要先配置 appid
   - H5：浏览器预览
   - App：需要配置证书和打包

或者使用 CLI（需要全局安装 @dcloudio/uni-cli）：

```bash
cd packages/uniapp
npm run dev:h5          # H5
npm run dev:mp-weixin   # 微信小程序
npm run dev:app         # App
```

## 🌟 功能特性

### 一、题目管理（42个分类）

#### 所有分类列表：
- **前端基础**: html, css, js, es6, ts
- **框架**: vue2, vue3, react
- **移动端**: 微信小程序, uniapp
- **后端**: node, node框架, 数据库
- **工具**: webpack, vite, git
- **工程化**: 前端工程化, CI/CD, 项目部署
- **架构**: 设计模式, 项目架构, 项目优化, 前端系统架构设计
- **基础**: 计算机基础, 算法, 数据结构, 浏览器
- **跨端**: electron, flutter, nuxt, next
- **其他**: tips, 常见bug, 项目难点, 常用工具函数, 常用正则, 常用代码片段, 前端场景, 前端安全, 项目管理, AI
- **职级**: 初级全栈开发工程师, 中级全栈开发工程师, 高级全栈开发工程师

#### 题目内容结构：
每道题包含：
- **题目标题**: 问题描述
- **答案要点**: 核心知识点总结
- **详细答案**: 完整的答案解析
- **底层原理**: 技术实现机制和原理
- **实际运用**: 项目中的应用场景和案例

### 二、学习模式

#### 1. 背题模式
- 按分类选择题目
- 随机打乱题目顺序
- 显示完整答案和解析
- 支持上一题/下一题导航
- 实时标记收藏/掌握状态

#### 2. 测试模式
- 初始隐藏答案
- 思考后查看答案
- 自我评估（掌握/待复习/不会）
- 自动跳转下一题

#### 3. 混合学习
- 从所有分类随机抽取 20 道题
- 支持背题和测试两种模式
- 全面检验学习效果

### 三、个人功能

#### 1. 收藏功能
- 点击收藏按钮标记题目
- 个人中心查看所有收藏
- 方便重点复习

#### 2. 已掌握标记
- 标记已经掌握的题目
- 统计学习进度
- 过滤已掌握题目

#### 3. 备注功能
- 为题目添加个人笔记
- 记录学习心得和疑问
- 查看所有有备注的题目

### 四、学习日记

- 记录每日工作内容
- 记录学习内容和收获
- 记录当日心情感悟
- 支持创建、编辑、删除
- 按日期查看历史日记

### 五、待办事项（TodoList）

- 创建待办任务
- 设置优先级（低/中/高）
- 设置截止日期
- 标记完成状态
- 删除待办事项

### 六、后台管理系统

#### 功能模块：
1. **控制台**: 统计数据展示
2. **题目管理**:
   - 题目列表（分页、搜索、筛选）
   - 新建题目
   - 编辑题目
   - 删除题目
3. **学习日记管理**: 查看所有用户日记
4. **待办事项管理**: 查看所有待办

#### 特点：
- 响应式布局，适配 PC 和平板
- Element Plus UI 组件
- 完整的 CRUD 操作
- 表单验证
- 加载状态提示

## 📡 API 接口文档

### 基础信息

- **BaseURL**: http://localhost:3000/api
- **响应格式**: JSON

```typescript
{
  code: 200,           // 状态码
  message: "成功",     // 提示信息
  data: any            // 返回数据
}
```

### 题目相关接口

#### 1. 获取题目列表
- **接口**: `GET /questions`
- **参数**:
  - `category`: 分类（可选）
  - `page`: 页码（默认 1）
  - `pageSize`: 每页数量（默认 20）
  - `userId`: 用户ID（默认 default-user-001）

#### 2. 获取题目详情
- **接口**: `GET /questions/:id`

#### 3. 获取随机题目
- **接口**: `GET /questions/random`
- **参数**:
  - `count`: 数量（默认 20）

#### 4. 根据分类获取随机题目
- **接口**: `GET /questions/random/category`
- **参数**:
  - `category`: 分类（必填）
  - `count`: 数量（可选）

#### 5. 更新题目状态
- **接口**: `PUT /questions/:id/status`
- **参数**:
  - `isCollected`: 是否收藏
  - `isMastered`: 是否掌握
  - `note`: 备注

#### 6. 获取收藏题目
- **接口**: `GET /questions/collected`

#### 7. 获取已掌握题目
- **接口**: `GET /questions/mastered`

#### 8. 获取有备注的题目
- **接口**: `GET /questions/noted`

#### 9. 获取分类列表
- **接口**: `GET /categories`

#### 10. 创建题目（后台）
- **接口**: `POST /questions`
- **参数**: 题目对象

#### 11. 更新题目（后台）
- **接口**: `PUT /questions/:id`

#### 12. 删除题目（后台）
- **接口**: `DELETE /questions/:id`

### 日记相关接口

#### 1. 获取日记列表
- **接口**: `GET /diaries`
- **参数**:
  - `page`: 页码
  - `pageSize`: 每页数量

#### 2. 获取日记详情
- **接口**: `GET /diaries/:id`

#### 3. 创建日记
- **接口**: `POST /diaries`

#### 4. 更新日记
- **接口**: `PUT /diaries/:id`

#### 5. 删除日记
- **接口**: `DELETE /diaries/:id`

### 待办相关接口

#### 1. 获取待办列表
- **接口**: `GET /todos`
- **参数**:
  - `completed`: 是否完成（可选）

#### 2. 创建待办
- **接口**: `POST /todos`

#### 3. 更新待办
- **接口**: `PUT /todos/:id`

#### 4. 切换待办状态
- **接口**: `PUT /todos/:id/toggle`

#### 5. 删除待办
- **接口**: `DELETE /todos/:id`

## 🗄️ 数据库设计

### Question（题目表）

```javascript
{
  _id: ObjectId,          // MongoDB 自动生成
  title: String,          // 题目标题
  category: String,       // 分类
  keyPoints: String,      // 答案要点
  detailAnswer: String,   // 详细答案
  principle: String,      // 底层原理
  practicalUse: String,   // 实际运用
  createdAt: Date,        // 创建时间
  updatedAt: Date         // 更新时间
}
```

### UserQuestionStatus（用户题目状态表）

```javascript
{
  _id: ObjectId,
  userId: String,         // 用户ID
  questionId: ObjectId,   // 题目ID
  isCollected: Boolean,   // 是否收藏
  isMastered: Boolean,    // 是否掌握
  note: String,           // 备注
  createdAt: Date,
  updatedAt: Date
}
```

### Diary（学习日记表）

```javascript
{
  _id: ObjectId,
  userId: String,         // 用户ID
  date: String,           // 日期
  work: String,           // 今日工作
  study: String,          // 今日学习
  mood: String,           // 今日心情
  createdAt: Date,
  updatedAt: Date
}
```

### Todo（待办事项表）

```javascript
{
  _id: ObjectId,
  userId: String,         // 用户ID
  content: String,        // 待办内容
  completed: Boolean,     // 是否完成
  priority: String,       // 优先级（low/medium/high）
  deadline: String,       // 截止日期
  createdAt: Date,
  updatedAt: Date
}
```

## 📝 开发注意事项

### 1. MongoDB 连接

确保 MongoDB 服务已启动：

```bash
# macOS/Linux
mongod

# Windows
net start MongoDB
```

### 2. 端口占用

默认端口：
- 后端服务: 3000
- 后台管理: 8081
- uniapp H5: 8080

如有冲突，请修改配置文件。

### 3. API 地址配置

- **uniapp**: `packages/uniapp/src/utils/request.ts`
- **后台管理**: `packages/admin/src/api/request.ts`

### 4. 跨域配置

已在后端添加 CORS 中间件，无需额外配置。

### 5. 微信小程序配置

1. 在 `packages/uniapp/manifest.json` 中配置 appid
2. 在微信开发者工具中：
   - 设置 > 本地设置 > 不校验合法域名

## 🔧 构建和部署

### 构建 uniapp

```bash
pnpm run build:uniapp
```

### 构建后台管理

```bash
pnpm run build:admin
```

构建产物在 `packages/admin/dist` 目录。

### 部署后端

```bash
pnpm run start
```

## 📖 开发指南

### 添加新的题目分类

1. 修改 `packages/server/src/models/Question.js` 中的 enum
2. 修改 `packages/uniapp/src/types/index.ts` 中的 CategoryType
3. 修改 `packages/admin/src/views/QuestionEdit.vue` 中的 allCategories

### 添加新的 API 接口

1. 在 `packages/server/src/controllers/` 中添加控制器函数
2. 在 `packages/server/src/routes/` 中添加路由
3. 在 `packages/uniapp/src/api/` 和 `packages/admin/src/api/` 中添加接口调用

## 🐛 常见问题

### 1. MongoDB 连接失败

**原因**: MongoDB 服务未启动
**解决**: 启动 MongoDB 服务

### 2. pnpm install 报错

**原因**: pnpm 版本过低
**解决**: 升级 pnpm `npm install -g pnpm@latest`

### 3. uniapp 无法运行

**原因**: 未安装 HBuilderX 或 CLI
**解决**: 下载安装 HBuilderX

### 4. 接口请求 404

**原因**: 后端服务未启动
**解决**: 运行 `pnpm run dev:server`

## 📄 License

MIT

## 👥 贡献

欢迎提交 Issue 和 Pull Request！

## 📮 联系方式

如有问题，请提交 Issue。

---

**祝你学习愉快！🎉**
