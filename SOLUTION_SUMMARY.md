# 分类页面题目不显示问题 - 解决方案

## 🎯 问题描述
从题目分类页面点击"背题"或"测试"按钮后，进入学习页面但没有题目显示。

## 🔧 已实施的修复

### 1. 支持混合模式和分类模式
- ✅ 修改study.vue和test.vue页面，支持两种参数模式：
  - `category` 参数：分类学习模式
  - `mode=mixed` 参数：混合学习模式

### 2. 改进错误处理
- ✅ 添加loading状态显示
- ✅ 添加错误提示toast
- ✅ 改进空状态处理

### 3. 调试工具
- ✅ 创建API调试页面 (`/pages/debug/debug`)
- ✅ 创建后端诊断脚本 (`debug-categories.js`)
- ✅ 添加详细的问题排查指南

## 🚀 使用方法

### 立即解决问题
1. **完整重启**：
   ```bash
   setup-and-start.bat
   ```

2. **验证修复**：
   - 访问首页 → 点击"API调试"
   - 测试各个分类的题目获取

### 问题诊断
如果问题仍然存在：

1. **后端诊断**：
   ```bash
   node debug-categories.js
   ```

2. **前端调试**：
   - 进入应用 → 首页 → API调试
   - 逐个测试API接口

## 📋 检查清单

- [ ] MongoDB服务正在运行
- [ ] 后端服务启动成功 (http://localhost:3000)
- [ ] 数据库已初始化 (`npm run import-data`)
- [ ] 前端应用启动成功 (http://localhost:5173)
- [ ] 分类列表API返回数据
- [ ] 各分类题目API返回数据

## 🔍 关键修复点

### study.vue 和 test.vue
```javascript
// 支持两种模式
if (mode.value === 'mixed') {
  res = await getRandomQuestions(20)
} else {
  res = await getRandomQuestionsByCategory(category.value)
}
```

### 参数处理
```javascript
onLoad((options: any) => {
  if (options.category) {
    category.value = decodeURIComponent(options.category)
    loadQuestions()
  } else if (options.mode) {
    mode.value = options.mode
    loadQuestions()
  }
})
```

## 📊 数据库分类映射

确保以下分类在数据库中存在：
- `html` - HTML相关题目
- `css` - CSS相关题目  
- `js` - JavaScript题目
- `es6` - ES6特性题目
- `ts` - TypeScript题目
- `vue3` - Vue3题目
- `react` - React题目
- `node` - Node.js题目

## 🎉 预期结果

修复后的行为：
1. 点击分类页面的"背题"按钮 → 显示该分类的题目
2. 点击分类页面的"测试"按钮 → 显示该分类的题目（测试模式）
3. 从首页进入"混合学习" → 显示所有分类的随机题目
4. 所有页面都有适当的loading和错误提示

## 🆘 如果问题持续

1. 查看 `TROUBLESHOOTING.md` 详细排查指南
2. 运行诊断脚本获取详细信息
3. 检查浏览器控制台和后端日志