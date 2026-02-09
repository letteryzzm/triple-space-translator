# 常见问题快速修复

## ❌ 问题 0: MacKeyServer 权限错误（macOS）⭐

### 错误信息
```
UnhandledPromiseRejectionWarning: Error: Command failed: chmod +x "MacKeyServer"
chmod: Unable to change file mode on MacKeyServer: Operation not permitted
```

### ✅ 解决方法

**方法 1: 使用修复脚本（推荐）**
```bash
./fix-permissions.sh
```

**方法 2: 手动修复**
```bash
chmod +x node_modules/node-global-key-listener/bin/MacKeyServer
```

**方法 3: 重新安装依赖**
```bash
rm -rf node_modules
npm install
./fix-permissions.sh
```

### 说明
`node-global-key-listener` 需要给 MacKeyServer 二进制文件添加执行权限。这个脚本已经集成到 `setup.sh` 中，会自动修复。

---

## ❌ 问题 1: NODE_MODULE_VERSION 错误

### 错误信息
```
Error: The module 'robotjs.node' was compiled against a different Node.js version
NODE_MODULE_VERSION 127. This version requires NODE_MODULE_VERSION 119.
```

### ✅ 解决方法

```bash
npm run rebuild
```

或者手动运行：
```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npx electron-rebuild
```

### 原理
robotjs 是原生模块，需要针对 Electron 的 Node.js 版本重新编译。项目已配置 `postinstall` 脚本自动处理，但有时需要手动运行。

---

## ❌ 问题 2: Electron 下载失败

### 错误信息
```
RequestError: Client network socket disconnected
npm ERR! command failed: node install.js
```

### ✅ 解决方法

项目已配置 `.npmrc` 使用国内镜像，如果还是失败：

```bash
# 清理并重新安装
rm -rf node_modules package-lock.json
npm install
```

或者设置环境变量：
```bash
export ELECTRON_MIRROR="https://npmmirror.com/mirrors/electron/"
npm install
```

---

## ❌ 问题 3: 三次空格没反应（macOS）

### ✅ 解决方法

1. **授予辅助功能权限**
   - 系统偏好设置 > 安全性与隐私 > 隐私 > 辅助功能
   - 勾选 "Electron" 或应用名称

2. **授予输入监控权限**
   - 系统偏好设置 > 安全性与隐私 > 隐私 > 输入监控
   - 勾选 "Electron" 或应用名称

3. **重启应用**
   ```bash
   # 完全退出后重新启动
   npm start
   ```

---

## ❌ 问题 4: 翻译失败或无响应

### 可能原因
1. 网络连接问题
2. 翻译 API 服务不可用
3. 防火墙拦截

### ✅ 解决方法

**方法 1: 检查网络**
```bash
curl -I https://translate.googleapis.com
```

**方法 2: 配置有道翻译 API**

创建 `config.json`:
```json
{
  "translator": {
    "apiType": "youdao",
    "apiKey": "你的key",
    "apiSecret": "你的secret"
  }
}
```

注册有道翻译 API: https://ai.youdao.com/

**方法 3: 检查终端日志**

查看错误信息：
```
Google 翻译失败: ...
备用翻译失败: ...
```

---

## ❌ 问题 5: robotjs 编译失败（macOS）

### 错误信息
```
gyp: No Xcode or CLT version detected!
```

### ✅ 解决方法

安装 Xcode Command Line Tools:
```bash
xcode-select --install
```

如果已安装但仍失败，重置工具：
```bash
sudo rm -rf $(xcode-select -print-path)
xcode-select --install
```

---

## ❌ 问题 6: 选中的文本不正确

### macOS
- **预期行为**: 选中光标到行首的文本
- **解决方法**: 将光标放在要翻译的文本末尾

### Windows/Linux
- **预期行为**: 选中整行
- **解决方法**: 确保文本在同一行

---

## ❌ 问题 7: 无法退出应用

### ✅ 解决方法

**方法 1**: 托盘图标右键 > 退出

**方法 2**: 终端按 `Ctrl+C`

**方法 3**: 强制终止
```bash
# macOS/Linux
pkill -f "electron.*triple-space"

# 或者查找进程ID后kill
ps aux | grep electron
kill <PID>
```

---

## ❌ 问题 8: 权限被拒绝（macOS）

### 错误信息
```
Error: Permission denied
操作被拒绝
```

### ✅ 解决方法

1. 完全退出应用
2. 打开系统偏好设置
3. 安全性与隐私 > 隐私
4. 移除现有的权限条目（如果有）
5. 重新启动应用
6. 重新授予权限

---

## ❌ 问题 9: 应用图标不显示（macOS）

### ✅ 解决方法

系统托盘图标应该在菜单栏右上角。如果没有看到：

1. 检查应用是否真正启动：
   ```bash
   ps aux | grep electron
   ```

2. 查看终端是否有错误日志

3. 尝试重启应用

---

## ❌ 问题 10: npm install 卡住不动

### ✅ 解决方法

**方法 1**: 使用 cnpm
```bash
npm install -g cnpm --registry=https://registry.npmmirror.com
cnpm install
```

**方法 2**: 清理缓存
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**方法 3**: 增加超时时间
```bash
npm install --fetch-timeout=60000
```

---

## 📞 获取更多帮助

1. **查看详细文档**
   - [INSTALL.md](INSTALL.md) - 安装问题
   - [USAGE.md](USAGE.md) - 使用指南
   - [TESTING.md](TESTING.md) - 功能测试

2. **查看日志**
   - 启动应用时的终端输出
   - 翻译时的控制台日志

3. **提交 Issue**
   - GitHub Issues（如果有仓库）
   - 附上错误日志和系统信息

---

## 🛠️ 调试命令合集

```bash
# 重新编译原生模块
npm run rebuild

# 清理并重新安装
rm -rf node_modules package-lock.json && npm install

# 检查进程
ps aux | grep electron

# 终止所��� Electron 进程
pkill -f electron

# 测试网络
curl -I https://translate.googleapis.com

# 查看 Node.js 版本
node -v

# 查看 Electron 版本
npx electron -v

# 检查 robotjs
npm list robotjs

# 完整重置
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
npm run rebuild
```

---

## ✅ 预防措施

1. **定期更新依赖**
   ```bash
   npm update
   npm run rebuild
   ```

2. **备份配置**
   ```bash
   cp config.json config.backup.json
   ```

3. **保持网络稳定**
   - 使用稳定的网络连接
   - 必要时使用 VPN

4. **关注系统更新**
   - macOS 系统更新后可能需要重新授权
