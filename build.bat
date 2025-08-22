@echo off
echo 正在打包Electron应用...
echo.

REM 检查依赖是否已安装
if not exist "node_modules" (
    echo 错误：依赖未安装，请先运行 install.bat
    pause
    exit /b 1
)

echo 开始打包，这可能需要几分钟时间...
echo.

REM 清理之前的构建
if exist "dist" (
    echo 清理之前的构建文件...
    rmdir /s /q "dist"
)

REM 执行打包
npm run dist

if %errorlevel% neq 0 (
    echo.
    echo 打包失败，请检查错误信息
    pause
    exit /b 1
)

echo.
echo 打包完成！
echo.
echo 生成的文件在 dist 目录中：
dir /b "dist"
echo.
echo 你可以运行 dist 目录中的安装程序来安装应用
echo.
pause 