# Triple Space Translator - 三次空格翻译工具

一个桌面端后台静默程序，通过三次快速空格唤起，将当前行的输入文本转换成英文（或中文）。

## ✨ 功能特点

- 🚀 **全局监听**：在任何应用中都可以使用
- ⚡ **快速翻译**：三次快速空格即可触发翻译
- 🔄 **智能识别**：自动识别中英文，双向翻译
- 🎯 **无缝替换**：自动替换当前行的文本
- 🌙 **后台运行**：静默运行，不影响正常使用

## 🎮 使用方法

1. 在任意输入框中输入文本
2. 将光标放在行尾
3. 快速按三次空格键（500ms内）
4. 程序会自动：
   - 选中当前行文本
   - 翻译文本
   - 替换为翻译结果

## 🚀 快速开始

### 方法一：使用完整设置脚本（推荐）✨

```bash
./setup.sh
```

这个脚本会自动：
- 检查并安装依赖
- 重新编译原生模块（robotjs）
- 提示权限设置（macOS）
- 启动应用

### 方法二：使用启动脚本

```bash
./start.sh
```

### 方法三：手动启动

```bash
npm install  # 首次运行需要安装依赖
npm start
```

**⚠️ 注意**: 如果遇到 `NODE_MODULE_VERSION` 错误，运行：
```bash
npm run rebuild
```

## 📦 详细安装说明

### 安装依赖

```bash
npm install
```

**如果遇到网络问题**，请查看 [INSTALL.md](INSTALL.md) 文件。

### 安装 robotjs (可能需要额外步骤)

**macOS:**
```bash
# 需要 Xcode Command Line Tools
xcode-select --install

# 如果遇到问题，可能需要安装额外依赖
npm install robotjs --build-from-source
```

**Windows:**
```bash
# 需要安装 windows-build-tools
npm install --global windows-build-tools

npm install robotjs
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install libxtst-dev libpng++-dev

npm install robotjs
```

## 🚀 运行

### 开发模式
```bash
npm start
```

### 打包应用

**macOS:**
```bash
npm run build:mac
```

**Windows:**
```bash
npm run build:win
```

**Linux:**
```bash
npm run build:linux
```

打包后的应用会在 `dist` 目录中。

## ⚙️ 配置

可以通过 `config.json` 文件配置翻译API（可选）：

```json
{
  "translator": {
    "apiType": "free",  // "free" 或 "youdao"
    "apiKey": "",       // 如果使用有道API，填写key
    "apiSecret": ""     // 如果使用有道API，填写secret
  },
  "keyboard": {
    "tripleSpaceThreshold": 500  // 三次空格的时间阈值（毫秒）
  }
}
```

## 🔑 权限说明

### macOS
首次运行时，macOS 会要求以下权限：
- **辅助功能权限**：用于全局键盘监听和模拟键盘操作
- **输入监控权限**：用于检测键盘事件

前往 `系统偏好设置 > 安全性与隐私 > 隐私 > 辅助功能`，勾选本应用。

### Windows
可能需要以管理员权限运行。

### Linux
可能需要配置 X11 权限。

## 🛠️ 技术栈

- **Electron**: 跨平台桌面应用框架
- **node-global-key-listener**: 全局键盘监听
- **robotjs**: 键盘鼠标模拟
- **Google Translate API**: 免费翻译接口（可配置其他API）

## 📝 注意事项

1. **翻译API**: 默认使用 Google Translate 的免费接口，可能不太稳定。建议在生产环境中配置有道、百度等付费API。

2. **键盘权限**: 程序需要键盘监听权限，请确保在系统设置中授予相应权限。

3. **兼容性**:
   - macOS: 10.10+
   - Windows: 7+
   - Linux: 主流发行版

4. **性能**: robotjs 在某些系统上编译可能需要额外配置，如遇问题请查看 robotjs 官方文档。

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 License

MIT License
