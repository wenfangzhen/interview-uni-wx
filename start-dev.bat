@echo off
echo 启动开发环境...

echo 启动后端服务器...
start "Server" cmd /k "cd packages\server && npm run dev"

timeout /t 3 /nobreak > nul

echo 启动前端应用...
start "UniApp" cmd /k "cd packages\uniapp && npm run dev:h5"

echo 开发环境启动完成！
echo 后端服务: http://localhost:3000
echo 前端应用: http://localhost:5173
pause