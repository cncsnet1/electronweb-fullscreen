@echo off
echo 启动Electron应用...
echo.

REM 检查依赖是否已安装
if not exist "node_modules" (
    echo 错误：依赖未安装，请先运行 install.bat
    pause
    exit /b 1
)

echo 正在启动应用...
npm start

pause 