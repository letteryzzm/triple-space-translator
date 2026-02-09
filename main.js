const { app, BrowserWindow, Tray, Menu, globalShortcut, clipboard, nativeImage } = require('electron');
const path = require('path');
const { GlobalKeyboardListener } = require('node-global-key-listener');
const robot = require('robotjs');
const TranslatorService = require('./src/translator');

let tray = null;
let keyListener = null;
let spacePressTimes = [];
const TRIPLE_SPACE_THRESHOLD = 500; // 500毫秒内三次空格

class TripleSpaceTranslator {
  constructor() {
    this.translator = new TranslatorService();
    this.isProcessing = false;
  }

  async initialize() {
    // 创建系统托盘
    this.createTray();

    // 启动全局键盘监听
    this.startKeyboardListener();

    console.log('三次空格翻译工具已启动');
  }

  createTray() {
    // 创建托盘图标（使用简单的文本图标）
    const icon = nativeImage.createFromDataURL('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAA7AAAAOwBeShxvQAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAAFZSURBVFiF7ZY9TsNAEIW/WScQKBJSCi4AJRMJ0aRAQqJLQ0cHd6DhAlyCkoKWU3ABGgouABItRQpKJApKK/8skRfJ2HbWGyL1U1me2Xnz7M56f8AzgAL4AFSAfWADWAaWgCVgAVgE5oE5YBaYAaaByVrzE7P0bwJfQBl4Bz6BL6AMlIDvWvMTeAFegSJQqv8rwCtwV7+/BD6AD+ATKAOPwCPwBLwB78AT8Aw8A0XgHngEHoCXhq8CPACPwD1wD7zVvoJrfq/h+wd8AD/AJ/AD/AC/wC9QqvkFeK35BXgHvoCi7/0AJeAbeK0174F74A64rXk7gO8fcFtzC9zUnm4Cv0AR+AOugD/gGrgGboAb4Ba4A+6AO+AWuANugXvgvrYNcAfc1JoL4Aa4Bq6Aq5qvavhq/Q24Bi6BK+ASuKzha/tX4BK4AC6AC+C8hq/tX4AL4Bw4B86Bs4Y/A84a/BfAP8Mf1MgYYgAAAABJRU5ErkJggg==');

    tray = new Tray(icon);

    const contextMenu = Menu.buildFromTemplate([
      {
        label: '三次空格翻译工具',
        enabled: false
      },
      { type: 'separator' },
      {
        label: '状态: 运行中',
        enabled: false
      },
      { type: 'separator' },
      {
        label: '退出',
        click: () => {
          app.quit();
        }
      }
    ]);

    tray.setToolTip('三次空格翻译工具');
    tray.setContextMenu(contextMenu);
  }

  startKeyboardListener() {
    try {
      keyListener = new GlobalKeyboardListener();

      keyListener.addListener((e, down) => {
        if (e.name === 'SPACE' && down['LEFT CTRL'] === undefined && down['RIGHT CTRL'] === undefined) {
          if (e.state === 'DOWN') {
            this.handleSpacePress();
          }
        }
      });

      console.log('✅ 键盘监听器启动成功');
    } catch (error) {
      console.error('❌ 键盘监听器启动失败:', error.message);
      console.error('');
      console.error('可能的解决方案:');
      console.error('1. 授予辅助功能权限: 系统偏好设置 > 安全性与隐私 > 隐私 > 辅助功能');
      console.error('2. 授予输入监控权限: 系统偏好设置 > 安全性与隐私 > 隐私 > 输入监控');
      console.error('3. 运行: chmod +x node_modules/node-global-key-listener/bin/MacKeyServer');
      console.error('');

      // 不阻止应用启动，但提示用户
      if (tray) {
        const contextMenu = Menu.buildFromTemplate([
          {
            label: '⚠️ 键盘监听未启动',
            enabled: false
          },
          { type: 'separator' },
          {
            label: '请检查权限设置',
            enabled: false
          },
          { type: 'separator' },
          {
            label: '退出',
            click: () => {
              app.quit();
            }
          }
        ]);
        tray.setContextMenu(contextMenu);
      }
    }
  }

  handleSpacePress() {
    const now = Date.now();
    spacePressTimes.push(now);

    // 只保留最近的三次按键时间
    if (spacePressTimes.length > 3) {
      spacePressTimes.shift();
    }

    // 检查是否在阈值时间内按了三次空格
    if (spacePressTimes.length === 3) {
      const firstPress = spacePressTimes[0];
      const lastPress = spacePressTimes[2];

      if (lastPress - firstPress <= TRIPLE_SPACE_THRESHOLD) {
        console.log('检测到三次空格！');
        this.handleTripleSpace();
        spacePressTimes = []; // 清空记录
      }
    }
  }

  async handleTripleSpace() {
    if (this.isProcessing) {
      return;
    }

    this.isProcessing = true;

    try {
      // 1. 模拟 Cmd+Shift+Left 选中当前行到光标位置的文本
      const platform = process.platform;

      if (platform === 'darwin') {
        // macOS
        robot.keyTap('left', ['command', 'shift']);
      } else if (platform === 'win32') {
        // Windows
        robot.keyTap('home', ['shift']);
      } else {
        // Linux
        robot.keyTap('home', ['shift']);
      }

      // 等待选中完成
      await this.sleep(50);

      // 2. 复制选中的文本
      if (platform === 'darwin') {
        robot.keyTap('c', 'command');
      } else {
        robot.keyTap('c', 'control');
      }

      // 等待复制完成
      await this.sleep(100);

      // 3. 获取剪贴板内容
      const text = clipboard.readText();

      if (!text || text.trim().length === 0) {
        console.log('未检测到文本');
        this.isProcessing = false;
        return;
      }

      console.log('原始文本:', text);

      // 4. 翻译文本
      const translatedText = await this.translator.translate(text);

      if (!translatedText) {
        console.log('翻译失败');
        this.isProcessing = false;
        return;
      }

      console.log('翻译结果:', translatedText);

      // 5. 将翻译结果写入剪贴板
      clipboard.writeText(translatedText);

      // 6. 粘贴翻译结果（替换选中的文本）
      await this.sleep(50);
      if (platform === 'darwin') {
        robot.keyTap('v', 'command');
      } else {
        robot.keyTap('v', 'control');
      }

    } catch (error) {
      console.error('处理三次空格时出错:', error);
    } finally {
      this.isProcessing = false;
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  destroy() {
    if (keyListener) {
      keyListener.kill();
    }
  }
}

// Electron 应用初始化
app.whenReady().then(() => {
  const translator = new TripleSpaceTranslator();
  translator.initialize();
});

// 阻止应用退出
app.on('window-all-closed', (e) => {
  e.preventDefault();
});

app.on('before-quit', () => {
  if (keyListener) {
    keyListener.kill();
  }
});

// macOS 保持应用运行
app.dock?.hide();
