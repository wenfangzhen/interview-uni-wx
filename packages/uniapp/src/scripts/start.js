#!/usr/bin/env node

const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

console.log('🚀 UniApp 项目启动助手')
console.log('========================')

// 检查依赖是否安装
if (!fs.existsSync('node_modules')) {
  console.log('📦 正在安装依赖...')
  try {
    execSync('pnpm install', { stdio: 'inherit' })
  } catch (error) {
    console.log('pnpm 不可用，使用 npm 安装依赖...')
    execSync('npm install', { stdio: 'inherit' })
  }
}

// 显示可用的启动命令
console.log('\n✨ 可用的启动命令:')
console.log('------------------')
console.log('🌐 H5 (浏览器):     pnpm dev:h5')
console.log('📱 微信小程序:       pnpm dev:mp-weixin')
console.log('📱 支付宝小程序:     pnpm dev:mp-alipay')
console.log('📱 百度小程序:       pnpm dev:mp-baidu')
console.log('📱 字节跳动小程序:   pnpm dev:mp-toutiao')
console.log('📱 App:             pnpm dev:app')

console.log('\n🔧 其他命令:')
console.log('------------------')
console.log('🔍 类型检查:         pnpm type-check')
console.log('🏗️  构建 H5:         pnpm build:h5')
console.log('🏗️  构建微信小程序:   pnpm build:mp-weixin')

console.log('\n📝 注意事项:')
console.log('------------------')
console.log('1. 请确保已配置正确的 API 地址')
console.log('2. 小程序需要在对应开发者工具中打开')
console.log('3. App 需要使用 HBuilderX 进行打包')
console.log('4. 图标文件需要替换为实际的 PNG 文件')

console.log('\n🎯 快速开始 H5 开发:')
console.log('------------------')
console.log('运行命令: pnpm dev:h5')
console.log('浏览器访问: http://localhost:8080')