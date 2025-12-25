# 开发环境启动指南

## 一键启动所有服务

现在你可以使用以下命令同时启动所有三个服务：

```bash
pnpm run dev
```

这个命令会同时启动：
- **SERVER** (蓝色) - 后端服务器 (packages/server)
- **ADMIN** (绿色) - 后台管理系统 (packages/admin) 
- **UNIAPP** (黄色) - UniApp H5端 (packages/uniapp)

## 单独启动服务

如果你只想启动某个特定服务，可以使用：

```bash
# 只启动后端服务
pnpm run dev:server

# 只启动后台管理系统
pnpm run dev:admin

# 只启动UniApp H5端
pnpm run dev:uniapp
```

## 服务端口信息

- **后端服务**: 通常运行在 http://localhost:3000
- **后台管理系统**: 通常运行在 http://localhost:5173
- **UniApp H5端**: 通常运行在 http://localhost:5174

## 注意事项

1. 确保你已经安装了所有依赖：
   ```bash
   pnpm install
   ```

2. 确保MongoDB服务正在运行（后端服务需要）

3. 如果遇到端口冲突，请检查各个服务的配置文件

4. 使用 `Ctrl+C` 可以同时停止所有服务

## 故障排除

如果某个服务启动失败，你可以：
1. 查看控制台输出的错误信息
2. 单独启动失败的服务进行调试
3. 检查对应包的依赖是否正确安装