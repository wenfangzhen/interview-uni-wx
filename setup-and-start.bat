@echo off
echo ====================================
echo 成长平台 - 完整启动脚本
echo ====================================

echo.
echo 1. 检查并启动MongoDB...
net start MongoDB 2>nul
if %errorlevel% neq 0 (
    echo MongoDB服务未运行，请先启动MongoDB服务
    echo 可以运行: net start MongoDB
    pause
    exit /b 1
)
echo ✓ MongoDB服务正在运行

echo.
echo 2. 安装依赖包...
cd packages\server
call npm install
cd ..\uniapp
call npm install
cd ..\..

echo.
echo 3. 初始化数据库...
cd packages\server
call npm run import-data
cd ..\..

echo.
echo 4. 启动服务...
echo 启动后端服务器...
start "Server" cmd /k "cd packages\server && npm run dev"

timeout /t 5 /nobreak > nul

echo 启动前端应用...
start "UniApp" cmd /k "cd packages\uniapp && npm run dev:h5"

echo.
echo ====================================
echo 🚀 启动完成！
echo 📡 后端服务: http://localhost:3000
echo 🌐 前端应用: http://localhost:5173
echo 📊 测试账号: admin / testuser
echo 🔑 密码: 123456
echo ====================================
pause