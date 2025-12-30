# 问题排查指南

## 🚨 分类页面点击背题/测试没有题目显示

### 快速诊断步骤

#### 1. 检查后端服务状态
```bash
# 测试后端API
node debug-categories.js
```

#### 2. 检查数据库数据
```bash
# 重新初始化数据库
cd packages/server
npm run import-data
```

#### 3. 使用内置调试工具
1. 启动uniapp应用
2. 进入首页 → 点击"API调试"
3. 依次测试各个API接口

### 常见问题及解决方案

#### 问题1：分类列表为空
**症状**：分类页面显示"暂无题目分类"

**解决方案**：
```bash
# 1. 检查MongoDB是否运行
net start MongoDB

# 2. 重新导入数据
cd packages/server
npm run import-data

# 3. 重启后端服务
npm run dev
```

#### 问题2：特定分类没有题目
**症状**：点击某个分类的背题/测试按钮，显示"暂无题目"

**可能原因**：
- 分类名称大小写不匹配
- 数据库中该分类确实没有题目
- API参数传递错误

**解决方案**：
1. 运行 `node debug-categories.js` 查看具体哪个分类有问题
2. 检查控制台日志，查看传递的分类参数
3. 确认数据库中的分类名称格式

#### 问题3：API请求失败
**症状**：控制台显示网络错误或404错误

**解决方案**：
```bash
# 1. 检查后端服务是否启动
curl http://localhost:3000/api/health

# 2. 检查端口是否被占用
netstat -ano | findstr :3000

# 3. 重启服务
cd packages/server
npm run dev
```

### 调试工具使用

#### 1. 后端API测试
```bash
# 测试所有API接口
node test-api.js

# 详细诊断分类问题
node debug-categories.js
```

#### 2. 前端调试页面
访问：首页 → API调试
- 测试分类列表
- 测试混合题目
- 测试各分类题目

#### 3. 浏览器开发者工具
1. 打开F12开发者工具
2. 查看Network标签页
3. 观察API请求和响应

### 数据库分类对照表

| 显示名称 | 数据库值 | 题目数量 |
|---------|---------|---------|
| HTML | html | 1 |
| CSS | css | 2 |
| JavaScript | js | 1 |
| ES6 | es6 | 1 |
| TypeScript | ts | 1 |
| Vue3 | vue3 | 1 |
| React | react | 1 |
| Node.js | node | 1 |

### 日志查看

#### 前端日志
打开浏览器控制台，查看：
- 页面参数接收日志
- API调用日志
- 错误信息

#### 后端日志
查看终端输出：
- 接收到的分类参数
- 数据库查询结果
- 错误堆栈

### 完整重置步骤

如果问题持续存在，执行完整重置：

```bash
# 1. 停止所有服务
# Ctrl+C 停止前后端服务

# 2. 重新初始化
setup-and-start.bat

# 3. 验证数据
node debug-categories.js
```

### 联系支持

如果以上步骤都无法解决问题，请提供：
1. 浏览器控制台截图
2. 后端终端日志
3. `debug-categories.js` 的输出结果