#!/bin/bash

# 修复 node-global-key-listener 权限问题

echo "🔧 修复键盘监听器权限..."

MAC_KEY_SERVER="./node_modules/node-global-key-listener/bin/MacKeyServer"

if [ -f "$MAC_KEY_SERVER" ]; then
    echo "📁 找到 MacKeyServer"

    # 检查当前权限
    if [ -x "$MAC_KEY_SERVER" ]; then
        echo "✅ MacKeyServer 已有执行权限"
    else
        echo "⚠️  MacKeyServer 缺少执行权限，正在修复..."
        chmod +x "$MAC_KEY_SERVER"

        if [ $? -eq 0 ]; then
            echo "✅ 权限修复成功"
        else
            echo "❌ 权限修复失败，可能需要管理员权限"
            echo "请手动运行: chmod +x $MAC_KEY_SERVER"
            exit 1
        fi
    fi
else
    echo "⚠️  未找到 MacKeyServer"
    echo "请确保已安装依赖: npm install"
fi

echo ""
echo "✨ 修复完成！"
