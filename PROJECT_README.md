# 面试题学习平台 - 全栈项目

## 📋 项目简介

这是一个功能完整的面试题学习平台，包含 uniapp 移动端、后台管理系统和 Node.js 后端服务。

## 🛠️ 技术栈

- **uniapp 端**: Vue3 + TypeScript + uniapp
- **后台管理**: Vue3 + TypeScript + Element Plus + Vite
- **后端服务**: Node.js + Express + MongoDB
- **包管理**: pnpm + workspace

## 📁 项目结构

```
interview-learning-platform/
├── packages/
│   ├── uniapp/          # uniapp 移动端项目
│   ├── admin/           # 后台管理系统
│   └── server/          # Node.js 后端服务
├── package.json         # 根项目配置
├── pnpm-workspace.yaml  # pnpm workspace 配置
└── PROJECT_README.md    # 项目说明文档
```

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- pnpm >= 8.0.0
- MongoDB >= 4.4

### 安装依赖

```bash
pnpm install
```

### 导入假数据

```bash
pnpm run import
```

### 启动开发环境

```bash
# 同时启动前端和后端
pnpm run dev

# 或者分别启动
pnpm run dev:server   # 启动后端服务
pnpm run dev:uniapp   # 启动 uniapp 端
pnpm run dev:admin    # 启动后台管理
```

### 构建生产版本

```bash
pnpm run build:uniapp  # 构建 uniapp
pnpm run build:admin   # 构建后台管理
```

## 📱 uniapp 开发说明

1. 安装 HBuilderX
2. 导入 `packages/uniapp` 项目
3. 运行到微信小程序/App/H5

## 🌟 功能特性

### 题目管理
- 30+ 题目分类
- 答案要点、详细答案、底层原理、项目运用
- 收藏、已掌握、备注功能

### 学习模式
- 背题模式（随机顺序）
- 测试模式（随机顺序）
- 混合学习（随机20题）

### 个人中心
- 收藏题目管理
- 已掌握题目查看
- 学习日记功能
- TodoList 待办事项

### 多端支持
- 微信小程序
- App（Android/iOS）
- H5 网页
- PC 端后台管理

## 📡 API 接口

后端服务运行在 `http://localhost:3000`

主要接口：
- `/api/questions` - 题目相关
- `/api/categories` - 分类管理
- `/api/users` - 用户相关
- `/api/diaries` - 学习日记
- `/api/todos` - 待办事项

## 📝 开发注意事项

1. 确保 MongoDB 服务已启动
2. 首次运行需要导入假数据
3. uniapp 需要在 HBuilderX 中运行
4. 修改 API 地址需要在各项目的配置文件中修改

## 📄 License

MIT
