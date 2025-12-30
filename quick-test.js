// 快速测试脚本
const http = require('http');

const testHealth = () => {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/health',
      method: 'GET'
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        if (res.statusCode === 200) {
          console.log('✅ 后端服务正常运行');
          console.log('🌐 访问地址: http://localhost:3000');
        } else {
          console.log('❌ 后端服务异常，状态码:', res.statusCode);
        }
        resolve();
      });
    });

    req.on('error', (error) => {
      console.log('❌ 无法连接到后端服务');
      console.log('💡 请确保后端服务已启动: cd packages/server && npm run dev');
      resolve();
    });

    req.setTimeout(3000, () => {
      console.log('❌ 连接超时');
      req.destroy();
      resolve();
    });

    req.end();
  });
};

console.log('🔍 检查后端服务状态...\n');
testHealth();