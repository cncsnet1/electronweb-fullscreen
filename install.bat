@echo off
echo 正在安装Electron应用依赖...
echo.

REM 检查Node.js是否安装
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 错误：未检测到Node.js，请先安装Node.js
    echo 下载地址：https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js版本：
node --version
echo.

echo 正在安装npm依赖包...
npm install

if %errorlevel% neq 0 (
    echo.
    echo 安装失败，请检查网络连接或尝试使用管理员权限运行
    pause
    exit /b 1
)

echo.
echo 依赖安装完成！
echo.
echo 现在你可以：
echo 1. 运行 "npm start" 来测试应用
echo 2. 运行 "npm run dist" 来打包成exe文件
echo.
pause 