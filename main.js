const { app, BrowserWindow, Menu, ipcMain, globalShortcut } = require('electron');
const path = require('path');
const config = require('./config');

// 保持对窗口对象的全局引用，如果不这样做的话，当JavaScript对象被
// 垃圾回收的时候，窗口会被自动地关闭
let mainWindow;

function createWindow() {
  // 创建浏览器窗口
  mainWindow = new BrowserWindow({
    ...config.window,
    webPreferences: {
      ...config.security,
      preload: path.join(__dirname, 'preload.js')
    },
    // 设置图标
    icon: config.icon ? path.join(__dirname, config.icon) : undefined,
    // 设置窗口标题
    title: config.appTitle
  });

  // 设置用户代理（如果配置了的话）
  if (config.userAgent) {
    mainWindow.webContents.setUserAgent(config.userAgent);
  }

  // 加载指定的网址
  mainWindow.loadURL(config.targetUrl);

  // 页面加载完成后设置缩放比例和注入关闭按钮
  mainWindow.webContents.on('did-finish-load', () => {
    mainWindow.webContents.setZoomFactor(config.zoomFactor);
    
    // 注入关闭按钮的CSS和HTML
     mainWindow.webContents.insertCSS(`
       .electron-close-btn {
         position: fixed !important;
         top: 15px !important;
         right: 15px !important;
         width: 40px !important;
         height: 40px !important;
         background: linear-gradient(135deg, #ff6b6b, #ee5a24) !important;
         border: 2px solid rgba(255, 255, 255, 0.9) !important;
         border-radius: 50% !important;
         color: white !important;
         font-size: 20px !important;
         font-weight: 600 !important;
         cursor: pointer !important;
         display: flex !important;
         align-items: center !important;
         justify-content: center !important;
         transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
         z-index: 999999 !important;
         box-shadow: 0 4px 12px rgba(238, 90, 36, 0.3), 0 2px 4px rgba(0, 0, 0, 0.1) !important;
         font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
         line-height: 1 !important;
         text-align: center !important;
         backdrop-filter: blur(10px) !important;
         user-select: none !important;
       }
       .electron-close-btn:hover {
         background: linear-gradient(135deg, #ff5252, #d84315) !important;
         transform: scale(1.1) translateY(-1px) !important;
         box-shadow: 0 6px 16px rgba(238, 90, 36, 0.4), 0 4px 8px rgba(0, 0, 0, 0.15) !important;
         border-color: rgba(255, 255, 255, 1) !important;
       }
       .electron-close-btn:active {
         transform: scale(0.95) !important;
         box-shadow: 0 2px 8px rgba(238, 90, 36, 0.3) !important;
       }
       @keyframes electron-close-btn-appear {
         from {
           opacity: 0;
           transform: scale(0.8) translateY(-10px);
         }
         to {
           opacity: 1;
           transform: scale(1) translateY(0);
         }
       }
       .electron-close-btn {
         animation: electron-close-btn-appear 0.3s ease-out !important;
       }
     `);
    
    // 注入关闭按钮的HTML和JavaScript
    mainWindow.webContents.executeJavaScript(`
      (function() {
        // 移除已存在的关闭按钮
        const existingBtn = document.querySelector('.electron-close-btn');
        if (existingBtn) {
          existingBtn.remove();
        }
        
        // 创建关闭按钮
        const closeBtn = document.createElement('div');
        closeBtn.className = 'electron-close-btn';
        closeBtn.innerHTML = '×';
        closeBtn.title = '关闭应用';
        
        // 添加点击事件
        closeBtn.addEventListener('click', function() {
          if (window.electronAPI && window.electronAPI.closeApp) {
            window.electronAPI.closeApp();
          } else {
            // 备用方案
            window.close();
          }
        });
        
        // 添加到页面
        document.body.appendChild(closeBtn);
      })();
    `);
  });

  // 当窗口被关闭时发出
  mainWindow.on('closed', function () {
    // 取消引用 window 对象，如果你的应用支持多窗口的话，
    // 通常会把多个 window 对象存放在一个数组里面，
    // 与此同时，你应该删除相应的元素。
    mainWindow = null;
  });

  // 可选：隐藏菜单栏
  Menu.setApplicationMenu(null);

  // 开发时打开开发者工具（根据配置）
  if (config.openDevTools) {
    mainWindow.webContents.openDevTools();
  }

  // 处理新窗口打开（防止弹出新窗口）
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // 在新窗口中打开链接
    const newWindow = new BrowserWindow({
      ...config.newWindow,
      webPreferences: {
        ...config.security
      }
    });
    newWindow.loadURL(url);
    return { action: 'allow' };
  });
}

// 注册缩放快捷键
function registerShortcuts() {
  // 放大快捷键
  globalShortcut.register('CommandOrControl+Plus', () => {
    if (mainWindow) {
      const currentZoom = mainWindow.webContents.getZoomFactor();
      mainWindow.webContents.setZoomFactor(currentZoom + 0.1);
    }
  });

  // 缩小快捷键
  globalShortcut.register('CommandOrControl+-', () => {
    if (mainWindow) {
      const currentZoom = mainWindow.webContents.getZoomFactor();
      mainWindow.webContents.setZoomFactor(Math.max(0.1, currentZoom - 0.1));
    }
  });

  // 重置缩放快捷键
  globalShortcut.register('CommandOrControl+0', () => {
    if (mainWindow) {
      mainWindow.webContents.setZoomFactor(1.0);
    }
  });

  // 设置初始缩放
  globalShortcut.register('CommandOrControl+1', () => {
    if (mainWindow) {
      mainWindow.webContents.setZoomFactor(config.zoomFactor);
    }
  });
}

// IPC处理器 - 缩放控制
ipcMain.on('zoom-in', () => {
  if (mainWindow) {
    const currentZoom = mainWindow.webContents.getZoomFactor();
    mainWindow.webContents.setZoomFactor(currentZoom + 0.1);
  }
});

ipcMain.on('zoom-out', () => {
  if (mainWindow) {
    const currentZoom = mainWindow.webContents.getZoomFactor();
    mainWindow.webContents.setZoomFactor(Math.max(0.1, currentZoom - 0.1));
  }
});

ipcMain.on('zoom-reset', () => {
  if (mainWindow) {
    mainWindow.webContents.setZoomFactor(1.0);
  }
});

ipcMain.on('zoom-to', (event, factor) => {
  if (mainWindow) {
    mainWindow.webContents.setZoomFactor(factor);
  }
});

ipcMain.handle('get-zoom-factor', () => {
  if (mainWindow) {
    return mainWindow.webContents.getZoomFactor();
  }
  return 1.0;
});

// IPC处理器 - 关闭应用
ipcMain.on('close-app', () => {
  if (mainWindow) {
    mainWindow.close();
  }
});

// Electron 会在初始化后并准备
// 创建浏览器窗口时，调用这个函数。
// 部分 API 在 ready 事件触发后才能使用。
app.whenReady().then(() => {
  createWindow();
  registerShortcuts();
});

// 当全部窗口关闭时退出。
app.on('window-all-closed', function () {
  // 在 macOS 上，除非用户用 Cmd + Q 确定地退出，
  // 否则绝大部分应用及其菜单栏会保持激活。
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', function () {
  // 在macOS上，当单击dock图标并且没有其他窗口打开时，
  // 通常在应用程序中重新创建一个窗口。
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

// 在这个文件中，你可以续写应用剩下主进程代码。
// 也可以拆分成几个文件，然后用 require 导入。