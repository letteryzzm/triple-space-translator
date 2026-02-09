# 项目文件说明

## 📂 项目结构

```
triple-space-translator/
├── main.js                 # 主程序入口
├── src/
│   └── translator.js       # 翻译服务模块
├── package.json            # 项目配置和依赖
├── .npmrc                  # npm 配置（使用国内镜像）
├── .gitignore              # Git 忽略文件
├── config.example.json     # 配置示例文件
├── start.sh                # 启动脚本
├── README.md               # 项目说明文档
├── USAGE.md                # 使用指南
├── INSTALL.md              # 安装问题解决方案
└── LICENSE                 # 开源协议
```

## 📄 核心文件说明

### main.js
主程序文件，包含：
- Electron 应用初始化
- 系统托盘创建
- 全局键盘监听（node-global-key-listener）
- 三次空格检测逻辑
- 文本选中、复制、粘贴的自动化流程
- 调用翻译服务

**关键类**：`TripleSpaceTranslator`
- `initialize()`: 初始化应用
- `createTray()`: 创建系统托盘
- `startKeyboardListener()`: 启动键盘监听
- `handleSpacePress()`: 处理空格键按下事件
- `handleTripleSpace()`: 处理三次空格触发的翻译流程

### src/translator.js
翻译服务模块，包含：
- 语言检测（中文/英文）
- Google Translate 免费接口调用
- MyMemory 翻译接口（备用）
- 有道翻译 API 支持
- 配置文件读取

**关键类**：`TranslatorService`
- `detectLanguage()`: 检测文本语言
- `translate()`: 翻译文本（主入口）
- `translateWithGoogle()`: 使用 Google 翻译
- `translateWithFallback()`: 备用翻译方案
- `translateWithYoudao()`: 使用有道翻译

### package.json
项目配置文件，包含：
- 依赖包列表
- npm 脚本命令
- Electron Builder 打包配置

**主要依赖**：
- `electron`: 桌面应用框架
- `node-global-key-listener`: 全局键盘监听
- `robotjs`: 键盘鼠标自动化
- `axios`: HTTP 请求库（未在当前版本使用，可用于扩展）

### config.example.json
配置文件示例，可复制为 `config.json` 使用

## 🔧 技术实现细节

### 三次空格��测算法

```javascript
// 记录每次空格按下的时间戳
spacePressTimes.push(Date.now())

// 只保留最近3次
if (spacePressTimes.length > 3) {
  spacePressTimes.shift()
}

// 检查是否在阈值时间内（500ms）
if (spacePressTimes.length === 3) {
  const timeDiff = lastPress - firstPress
  if (timeDiff <= 500) {
    // 触发翻译
  }
}
```

### 文本处理流程

1. **选中文本**
   - macOS: `Cmd+Shift+Left`（选中光标到行首）
   - Windows/Linux: `Shift+Home`（选中整行）

2. **复制文本**
   - macOS: `Cmd+C`
   - Windows/Linux: `Ctrl+C`

3. **读取剪贴板**
   ```javascript
   const text = clipboard.readText()
   ```

4. **翻译文本**
   ```javascript
   const translated = await translator.translate(text)
   ```

5. **写回剪贴板**
   ```javascript
   clipboard.writeText(translated)
   ```

6. **粘贴替换**
   - macOS: `Cmd+V`
   - Windows/Linux: `Ctrl+V`

### 语言检测

使用正则表达式检测中文字符：
```javascript
/[\u4e00-\u9fa5]/.test(text)
```
- 如果包含中文 → 中文转英文
- 如果不包含中文 → 英文转中文

### 翻译API调用

**Google Translate（默认）**
```
https://translate.googleapis.com/translate_a/single?client=gtx&sl=zh-CN&tl=en&dt=t&q=文本
```

**MyMemory（备用）**
```
https://api.mymemory.translated.net/get?q=文本&langpair=zh-CN|en
```

**有道翻译（需配置）**
```
https://openapi.youdao.com/api
```
需要 appKey 和 appSecret，使用 MD5 签名验证

## 🎯 使用的关键技术

1. **Electron**: 跨平台桌面应用框架
2. **node-global-key-listener**: 系统级键盘事件监听
3. **robotjs**: 模拟键盘输入
4. **clipboard**: Electron 内置剪贴板 API
5. **Tray**: Electron 系统托盘

## 🔐 权限要求

### macOS
- **辅助功能权限**：允许应用模拟键盘操作
- **输入监控权限**：允许应用监听键盘事件

### Windows
- 可能需要管理员权限（用于全局键盘监听）

### Linux
- 需要 X11 相关权限

## 📝 开发注意事项

1. **robotjs 编译问题**
   - macOS: 需要 Xcode Command Line Tools
   - Windows: 需要 windows-build-tools
   - Linux: 需要 libxtst-dev 和 libpng++-dev

2. **网络问题**
   - 使用 `.npmrc` 配置国内镜像加速下载
   - Electron 下载可能需要代理或镜像

3. **性能优化**
   - 使用 `isProcessing` 标志避免重复触发
   - 设置合适的延迟时间（50-100ms）确保系统响应

4. **错误处理**
   - 网络请求添加超时（5秒）
   - 翻译失败时返回原文
   - 提供备用翻译接口

## 🚀 扩展建议

1. **添加更多翻译引擎**
   - 百度翻译
   - 腾讯翻译
   - DeepL

2. **配置界面**
   - 使用 Electron 创建设置窗口
   - 可视化配置选项

3. **翻译历史**
   - 保存翻译记录
   - 提供历史查询

4. **快捷键自定义**
   - 允许用户自定义触发方式
   - 支持更多快捷键组合

5. **智能优化**
   - 根据上下文优化翻译
   - 专业术语词典
   - 缓存常用翻译

## 📚 参考资源

- [Electron 文档](https://www.electronjs.org/docs)
- [node-global-key-listener](https://www.npmjs.com/package/node-global-key-listener)
- [robotjs 文档](http://robotjs.io/docs/)
- [Google Translate API](https://cloud.google.com/translate)
