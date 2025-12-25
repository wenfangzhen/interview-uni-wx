/**
 * 环境配置
 */

interface EnvConfig {
  API_BASE_URL: string
  APP_NAME: string
  VERSION: string
}

// 开发环境配置
const development: EnvConfig = {
  API_BASE_URL: 'http://localhost:3000/api',
  APP_NAME: '面试题学习平台(开发版)',
  VERSION: '1.0.0-dev'
}

// 生产环境配置
const production: EnvConfig = {
  API_BASE_URL: 'https://your-api-domain.com/api',
  APP_NAME: '面试题学习平台',
  VERSION: '1.0.0'
}

// 根据环境变量选择配置
const env = process.env.NODE_ENV === 'production' ? production : development

export default env