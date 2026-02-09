# Electron 下载失败解决方案

## 问题原因
Electron 在安装时需要下载较大的二进制文件，可能会因为网络问题导致下载失败。

## 解决方案

### 方案一：使用国内镜像（推荐）✅

在项目根目录已经创建了 `.npmrc` 文件，配置 Electron 使用国内镜像。

安装依赖：
```bash
npm install
```

**注意**：项目已配置 `postinstall` 脚本，会自动重新编译原生模块（如 robotjs）。

### 方案二：手动重新编译原生模块

如果遇到模块版本不匹配错误（如 `NODE_MODULE_VERSION` 错误），运行：

```bash
npm run rebuild
```

或者：

```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npx electron-rebuild
```

### 方案三：跳过 Electron 下载，手动安装

```bash
# 跳过 Electron 安装脚本
export ELECTRON_SKIP_BINARY_DOWNLOAD=1
npm install --ignore-scripts

# 然后单独安装 Electron
npm install electron --save-dev
```

### 方案四：使用 cnpm

```bash
npm install -g cnpm --registry=https://registry.npmmirror.com
cnpm install
```

### 方案五：清理缓存后重试

```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## 推荐执行步骤

1. 首先尝试方案一（国内镜像）
2. 如果还不行，尝试方案二（环境变量）
3. 最后尝试方案三（跳过下载）

## 注意事项

- 如果你在使用 VPN 或代理，可能需要暂时关闭
- 如果网络环境较好，也可以等待一段时间后重试
- macOS 系统还需要安装 Xcode Command Line Tools：`xcode-select --install`
