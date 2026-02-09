#!/bin/bash

# 三次空格翻译工具 - 启动脚本

echo "🚀 启动三次空格翻译工具..."
echo ""

# 检查 node_modules 是否存在
if [ ! -d "node_modules" ]; then
    echo "❌ 未找到依赖，正在安装..."
    npm install
    echo ""
fi

# 检查是否在 macOS
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo "💡 macOS 检测到"
    echo "⚠️  请确保已授予以下权限："
    echo "   1. 系统偏好设置 > 安全性与隐私 > 隐私 > 辅助功能"
    echo "   2. 系统偏好设置 > 安全性与隐私 > 隐私 > 输入监控"
    echo ""
    echo "按任意键继续..."
    read -n 1 -s
    echo ""
fi

# 启动应用
echo "✅ 启动应用..."
echo "📝 使用方法："
echo "   1. 在任意输入框输入文本"
echo "   2. 快速按三次空格键（500ms内）"
echo "   3. 文本将自动翻译并替换"
echo ""
echo "🛑 按 Ctrl+C 退出应用"
echo ""
echo "================================================"
echo ""

npm start
