# UniApp 白屏问题修复指南

## 问题诊断

已发现并修复的问题：

### 1. pages.json 配置错误 ✅ 已修复
- **问题**: tabBar 中引用了 `pages/category/category` 页面，但该页面未在 pages 数组中定义
- **修复**: 已在 pages 数组中添加 category 页面配置

### 2. 环境变量缺失 ✅ 已修复
- **问题**: 缺少 `.env` 文件导致 API 请求配置错误
- **修复**: 已创建 `.env` 文件并配置正确的 API 地址

## 启动步骤

### 1. 启动后端服务器
```bash
cd packages/server
npm run dev
```

### 2. 启动 UniApp 项目
```bash
cd packages/uniapp
npm run dev:h5
```

## 常见白屏原因及解决方案

### 1. 后端服务未启动
- **现象**: 页面白屏，控制台显示网络请求失败
- **解决**: 确保后端服务器在 http://localhost:3000 运行

### 2. API 请求失败
- **现象**: 页面加载但数据为空
- **解决**: 检查 `.env` 文件中的 `VITE_API_BASE_URL` 配置

### 3. 路由配置错误
- **现象**: 特定页面白屏
- **解决**: 检查 `pages.json` 中的页面路径配置

### 4. 组件导入错误
- **现象**: 页面部分区域白屏
- **解决**: 检查 Vue 组件的导入路径和语法

## 调试方法

### 1. 浏览器开发者工具
- 打开 F12 查看 Console 错误信息
- 检查 Network 面板的 API 请求状态

### 2. UniApp 开发者工具
- 使用 HBuilderX 或微信开发者工具调试
- 查看编译错误和运行时错误

### 3. 日志输出
- 在关键位置添加 `console.log` 输出
- 检查数据流和组件生命周期

## 预防措施

1. **定期检查配置文件**: 确保 `pages.json`、`manifest.json` 配置正确
2. **环境变量管理**: 保持 `.env` 文件与 `.env.example` 同步
3. **依赖版本控制**: 定期更新并测试依赖包兼容性
4. **代码规范**: 使用 TypeScript 和 ESLint 减少运行时错误