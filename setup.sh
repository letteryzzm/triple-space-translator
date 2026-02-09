#!/bin/bash

# 三次空格翻译工具 - 完整设置脚本

echo "================================================"
echo "  🚀 三次空格翻译工具 - 完整设置向导"
echo "================================================"
echo ""

# 颜色定义
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# 步骤 1: 检查依赖
echo "📦 步骤 1/3: 检查依赖..."
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️  未找到依赖，开始安装...${NC}"
    npm install
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ 依赖安装成功${NC}"
    else
        echo -e "${RED}❌ 依赖安装失败，请检查网络连接${NC}"
        exit 1
    fi
else
    echo -e "${GREEN}✅ 依赖已安装${NC}"
fi
echo ""

# 步骤 2: 重新编译原生模块
echo "🔧 步骤 2/4: 编译原生模块..."
npm run rebuild > /dev/null 2>&1
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ 原生模块编译成功${NC}"
else
    echo -e "${YELLOW}⚠️  原生模块编译可能失败，尝试继续...${NC}"
fi
echo ""

# 步骤 3: 修复权限（macOS）
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🔐 步骤 3/4: 修复键盘监听器权限..."
    ./fix-permissions.sh > /dev/null 2>&1
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ 权限修复成功${NC}"
    else
        echo -e "${YELLOW}⚠️  权限修复失败，手动运行: ./fix-permissions.sh${NC}"
    fi
    echo ""
fi

# 步骤 4: macOS 权限提示
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "🔐 步骤 4/4: 权限设置（macOS）"
    echo -e "${YELLOW}⚠️  重要: macOS 用户首次运行需要授予权限${NC}"
    echo ""
    echo "请在应用启动后，按照提示完成以下设置："
    echo ""
    echo "1️⃣  系统偏好设置 > 安全性与隐私 > 隐私"
    echo "2️⃣  选择「辅助功能」"
    echo "3️⃣  点击左下角🔒解锁"
    echo "4️⃣  勾选「Electron」或「三次空格翻译」"
    echo "5️⃣  选择「输入监控」"
    echo "6️⃣  同样勾选「Electron」或「三次空格翻译」"
    echo ""
    echo -e "${RED}⚠️  授权后请重启应用！${NC}"
    echo ""
    echo "按任意键继续启动应用..."
    read -n 1 -s
    echo ""
else
    echo "✅ 步骤 3/4: 检查完成"
    echo "✅ 步骤 4/4: 检查完成"
    echo ""
fi

echo "================================================"
echo "  🎯 ��用即将启动"
echo "================================================"
echo ""
echo "📝 使用说明:"
echo "   1. 在任意输入框输入文本"
echo "   2. 将光标放在文本末尾"
echo "   3. 快速按三次空格键（500ms内）"
echo "   4. 文本将自动翻译并替换"
echo ""
echo "🔄 中英互译:"
echo "   - 中文 → 英文: 你好世界 → Hello World"
echo "   - 英文 → 中文: Hello World → 你好世界"
echo ""
echo "🛑 退出应用:"
echo "   - 方式1: 点击托盘图标 → 退出"
echo "   - 方式2: 在终端按 Ctrl+C"
echo ""
echo "📚 更多帮助:"
echo "   - 详细使用指南: 查看 USAGE.md"
echo "   - 功能测试: 查看 TESTING.md"
echo "   - 安装问题: 查看 INSTALL.md"
echo ""
echo "================================================"
echo ""
echo -e "${GREEN}✨ 启动中...${NC}"
echo ""

# 启动应用
npm start
