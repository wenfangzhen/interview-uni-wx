# API 集成说明

## 当前状态

✅ **uniapp 已完全使用 server 接口数据**

所有页面都已经集成了后端API，没有使用任何模拟数据：

### 已集成的功能

1. **题目管理**
   - 获取题目列表（支持分页和分类筛选）
   - 随机获取题目（混合学习）
   - 按分类随机获取题目
   - 更新题目状态（收藏、掌握、备注）
   - 获取收藏/已掌握/有备注的题目

2. **学习日记**
   - 获取日记列表
   - 创建/更新/删除日记
   - 按日期查询日记

3. **待办事项**
   - 获取待办列表
   - 创建/更新/删除待办
   - 切换完成状态

4. **分类管理**
   - 获取所有分类及题目数量

### API 配置

- **开发环境**: `http://localhost:3000/api`
- **配置文件**: `packages/uniapp/.env`
- **请求工具**: `packages/uniapp/utils/request.ts`

### 启动方式

1. **完整初始化**（推荐首次使用）:
   ```bash
   # Windows
   setup-and-start.bat
   ```

2. **快速启动**（已初始化过）:
   ```bash
   # Windows
   start-dev.bat
   ```

3. **手动启动**:
   ```bash
   # 启动后端
   cd packages/server
   npm run dev

   # 启动前端
   cd packages/uniapp  
   npm run dev:h5
   ```

### 数据初始化

如果题目没有显示，可能需要初始化数据库：

```bash
cd packages/server
npm run import-data
```

### 问题排查

#### 1. 题目不显示的可能原因

**检查后端服务**:
```bash
# 测试API接口
node test-api.js
```

**检查数据库**:
- 确保MongoDB服务正在运行
- 确保数据库已初始化（运行 `npm run import-data`）

**检查网络请求**:
- 打开浏览器开发者工具
- 查看Network标签页的API请求
- 检查是否有CORS错误或404错误

#### 2. 常见错误解决

**CORS错误**:
- 确保server的cors配置正确
- 检查API地址是否正确

**数据库连接失败**:
- 检查MongoDB是否启动
- 检查.env文件中的数据库连接字符串

**端口冲突**:
- 确保3000端口（后端）和5173端口（前端）没有被占用

### 数据流程

```
uniapp页面 → API调用 → server路由 → 控制器 → 数据库 → 返回数据
```

### 主要页面API使用情况

- **首页**: 统计数据API
- **分类页**: 分类列表API  
- **学习页**: 随机题目API + 状态更新API
- **测试页**: 随机题目API + 状态更新API
- **收藏页**: 收藏题目API
- **日记页**: 日记CRUD API
- **待办页**: 待办CRUD API

### 测试账号

- **用户名**: admin 或 testuser
- **密码**: 123456

所有数据都来自server接口，无任何硬编码数据。