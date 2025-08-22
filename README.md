# Web to Desktop App

这是一个使用Electron将网址打包成桌面应用的示例项目。

## 功能特性

- 🖥️ 启动时自动全屏显示
- 🌐 加载指定的网址
- 🔒 安全的渲染进程隔离
- 📦 可打包成Windows exe文件
- 🎯 隐藏菜单栏，提供更好的全屏体验
- 🔍 支持页面缩放（默认80%）

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 修改目标网址

在 `main.js` 文件中修改 `TARGET_URL` 变量：

```javascript
const TARGET_URL = 'https://your-website.com'; // 修改为你的网址
```

### 3. 测试运行

```bash
npm start
```

### 4. 打包成exe

```bash
npm run dist
```

打包后的文件将在 `dist` 目录中生成。

## 配置说明

### 修改应用信息

在 `package.json` 中修改以下字段：

- `name`: 应用名称
- `description`: 应用描述
- `author`: 作者信息
- `build.productName`: 打包后的应用名称

### 页面缩放设置

在 `config.js` 中修改 `zoomFactor` 字段：

- `0.8`: 80%缩放（当前设置）
- `1.0`: 100%缩放（正常大小）
- `1.2`: 120%缩放（大字体）
- `0.7`: 70%缩放（小字体，适合4K屏幕）

### 自定义图标

1. 准备一个 `.ico` 格式的图标文件
2. 将文件命名为 `icon.ico` 并放在项目根目录
3. 在 `main.js` 中取消注释图标配置行

### 窗口配置

在 `main.js` 的 `createWindow` 函数中可以调整：

- `fullscreen`: 是否全屏启动
- `autoHideMenuBar`: 是否隐藏菜单栏
- `width/height`: 窗口尺寸（非全屏时）
- `zoomFactor`: 页面缩放比例

## 快捷键

- `F11`: 切换全屏模式
- `Ctrl+R`: 刷新页面
- `Alt+Left`: 返回上一页
- `Alt+Right`: 前进到下一页
- `Ctrl+Q`: 退出应用
- `Ctrl++`: 放大页面
- `Ctrl+-`: 缩小页面
- `Ctrl+0`: 重置页面缩放

## 注意事项

1. 确保目标网址支持在Electron中正常显示
2. 某些网站可能会检测到Electron环境并限制功能
3. 建议在生产环境中移除开发者工具相关代码
4. 打包前请测试应用的所有功能

## 故障排除

### 应用无法启动
- 检查Node.js版本是否兼容
- 确认所有依赖已正确安装

### 网址无法加载
- 检查网络连接
- 确认网址格式正确
- 某些网站可能需要特殊的用户代理设置

### 打包失败
- 确保有足够的磁盘空间
- 检查Windows Defender是否阻止了打包过程
- 尝试以管理员身份运行命令提示符

## 许可证

MIT License 