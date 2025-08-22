// 预加载脚本
// 在渲染进程加载之前运行，可以安全地访问Node.js API

const { contextBridge, ipcRenderer } = require('electron');

// 暴露受保护的API到渲染进程
contextBridge.exposeInMainWorld('electronAPI', {
  // 可以在这里添加你需要的API
  platform: process.platform,
  version: process.versions.electron,
  
  // 示例：发送消息到主进程
  sendMessage: (message) => ipcRenderer.send('message', message),
  
  // 示例：接收主进程消息
  onMessage: (callback) => ipcRenderer.on('message', callback),
  
  // 退出全屏
  exitFullscreen: () => ipcRenderer.send('exit-fullscreen'),
  
  // 重新加载页面
  reload: () => ipcRenderer.send('reload'),
  
  // 返回上一页
  goBack: () => ipcRenderer.send('go-back'),
  
  // 前进到下一页
  goForward: () => ipcRenderer.send('go-forward'),
  
  // 缩放控制
  zoomIn: () => ipcRenderer.send('zoom-in'),
  zoomOut: () => ipcRenderer.send('zoom-out'),
  zoomReset: () => ipcRenderer.send('zoom-reset'),
  zoomTo: (factor) => ipcRenderer.send('zoom-to', factor),
  getZoomFactor: () => ipcRenderer.invoke('get-zoom-factor'),
  
  // 关闭应用
  closeApp: () => ipcRenderer.send('close-app')
});

// 可选：添加一些全局变量
window.addEventListener('DOMContentLoaded', () => {
  console.log('预加载脚本已加载');
});