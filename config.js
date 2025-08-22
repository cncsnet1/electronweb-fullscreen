// 应用配置文件
// 在这里修改你的应用设置

module.exports = {
  // 要加载的网址
  targetUrl: 'http://127.0.0.1/',
  //targetUrl: 'http://baidu.com',
  // 应用标题
  appTitle: '不忘初心 勤勇向前',
  
  // 应用图标
  icon: 'ico.png',
  
  // 窗口设置
  window: {
    width: 1920,
    height: 1080,
    fullscreen: true,        // 是否全屏启动
    autoHideMenuBar: true,   // 是否隐藏菜单栏
    resizable: true,         // 是否可调整大小
    minimizable: true,       // 是否可最小化
    maximizable: true,       // 是否可最大化
    closable: true           // 是否可关闭
  },
  
  // 安全设置
  security: {
    nodeIntegration: false,      // 禁用Node.js集成
    contextIsolation: true,      // 启用上下文隔离
    enableRemoteModule: false,   // 禁用远程模块
    webSecurity: true            // 启用web安全
  },
  
  // 用户代理设置（可选）
  userAgent: null, // 设置为null使用默认，或设置自定义用户代理
  
  // 页面缩放比例（1.0 = 100%, 0.8 = 80%, 1.2 = 120%）
  zoomFactor: 0.8,
  
  // 是否在开发模式下打开开发者工具
  openDevTools: false,
  
  // 新窗口设置
  newWindow: {
    width: 1200,
    height: 800,
    autoHideMenuBar: true
  }
};