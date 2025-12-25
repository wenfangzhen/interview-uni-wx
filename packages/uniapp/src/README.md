# 面试题学习平台 - UniApp版

这是一个基于UniApp开发的全栈工程师面试题学习平台，支持在浏览器、App和微信小程序中运行。

## 功能特性

- 📚 题目分类学习
- 🎯 混合学习模式
- ⭐ 收藏功能
- ✅ 掌握状态管理
- 📝 学习日记
- 📋 待办事项
- 🔍 题目搜索
- 📊 学习统计

## 支持平台

- ✅ H5 (浏览器)
- ✅ 微信小程序
- ✅ 支付宝小程序
- ✅ 百度小程序
- ✅ 字节跳动小程序
- ✅ App (Android/iOS)

## 技术栈

- **框架**: UniApp + Vue 3
- **语言**: TypeScript
- **状态管理**: Pinia
- **构建工具**: Vite
- **UI**: 原生组件 + 自定义样式

## 开发环境要求

- Node.js >= 16
- pnpm (推荐) 或 npm
- HBuilderX (可选，用于App打包)

## 安装依赖

```bash
# 使用pnpm (推荐)
pnpm install

# 或使用npm
npm install
```

## 开发运行

### H5 (浏览器)
```bash
# 开发模式
pnpm dev:h5
# 或
npm run dev:h5

# 构建
pnpm build:h5
# 或
npm run build:h5
```

### 微信小程序
```bash
# 开发模式
pnpm dev:mp-weixin
# 或
npm run dev:mp-weixin

# 构建
pnpm build:mp-weixin
# 或
npm run build:mp-weixin
```

### 其他小程序平台
```bash
# 支付宝小程序
pnpm dev:mp-alipay

# 百度小程序
pnpm dev:mp-baidu

# 字节跳动小程序
pnpm dev:mp-toutiao
```

### App
```bash
# 开发模式
pnpm dev:app
# 或
npm run dev:app

# 构建
pnpm build:app
# 或
npm run build:app
```

## 项目结构

```
├── api/                    # API接口
├── components/             # 公共组件
├── composables/           # Vue 3 组合式API
├── config/                # 配置文件
├── pages/                 # 页面文件
├── static/                # 静态资源
├── stores/                # Pinia状态管理
├── types/                 # TypeScript类型定义
├── utils/                 # 工具函数
├── App.vue               # 应用入口
├── main.ts               # 主入口文件
├── manifest.json         # 应用配置
├── pages.json            # 页面配置
└── uni.scss              # 全局样式
```

## 配置说明

### 1. API地址配置

在 `utils/request.ts` 中配置不同平台的API地址：

```typescript
// H5平台使用代理
// #ifdef H5
BASE_URL = '/api'
// #endif

// 小程序和App使用完整地址
// #ifdef MP-WEIXIN || MP-ALIPAY || MP-BAIDU || MP-TOUTIAO
BASE_URL = 'https://your-api-domain.com/api'
// #endif
```

### 2. 微信小程序配置

1. 在 `manifest.json` 中配置小程序AppID
2. 在微信开发者工具中导入项目
3. 配置服务器域名白名单

### 3. App配置

1. 使用HBuilderX打开项目
2. 配置App图标和启动页
3. 配置原生插件（如需要）

## 部署说明

### H5部署
构建后将 `unpackage/dist/build/h5` 目录部署到Web服务器

### 小程序部署
1. 构建对应平台的小程序代码
2. 使用对应平台的开发者工具上传代码
3. 提交审核

### App部署
1. 使用HBuilderX云打包或本地打包
2. 生成安装包
3. 发布到应用商店

## 注意事项

1. **图标文件**: 当前使用占位符图标，实际使用时请替换 `static/tabbar/` 目录下的图标文件
2. **API地址**: 请根据实际后端服务地址修改配置
3. **小程序域名**: 需要在小程序后台配置服务器域名白名单
4. **跨平台兼容**: 使用条件编译确保代码在不同平台正常运行

## 开发建议

1. 使用TypeScript进行类型检查
2. 遵循UniApp的条件编译规范
3. 注意不同平台的API差异
4. 定期运行类型检查: `pnpm type-check`

## 问题排查

如果遇到问题，请检查：

1. Node.js版本是否符合要求
2. 依赖是否正确安装
3. 配置文件是否正确
4. 网络连接是否正常

## 许可证

MIT License