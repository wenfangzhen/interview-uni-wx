// 分类问题诊断脚本
const http = require('http');

const makeRequest = (path, description) => {
  return new Promise((resolve) => {
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: `/api${path}`,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const result = JSON.parse(data);
          console.log(`\n=== ${description} ===`);
          console.log(`状态码: ${res.statusCode}`);
          if (result.data) {
            console.log('返回数据:', JSON.stringify(result.data, null, 2));
          } else {
            console.log('完整响应:', JSON.stringify(result, null, 2));
          }
        } catch (error) {
          console.log(`❌ ${description}: 解析失败`);
          console.log('原始响应:', data);
        }
        resolve();
      });
    });

    req.on('error', (error) => {
      console.log(`❌ ${description}: 连接失败 - ${error.message}`);
      resolve();
    });

    req.setTimeout(5000, () => {
      console.log(`❌ ${description}: 请求超时`);
      req.destroy();
      resolve();
    });

    req.end();
  });
};

const runDiagnostics = async () => {
  console.log('🔍 开始诊断分类和题目问题...\n');

  // 1. 检查分类列表
  await makeRequest('/categories', '获取分类列表');

  // 2. 检查每个已知分类的题目
  const knownCategories = ['html', 'css', 'js', 'es6', 'ts', 'vue3', 'react', 'node'];
  
  for (const category of knownCategories) {
    await makeRequest(`/questions/random/category?category=${category}&count=3`, `获取${category}分类题目`);
    await new Promise(resolve => setTimeout(resolve, 200)); // 短暂延迟
  }

  // 3. 检查混合模式
  await makeRequest('/questions/random?count=5', '获取混合模式题目');

  console.log('\n🏁 诊断完成！');
  console.log('\n💡 如果某个分类返回空数组，说明该分类没有题目或分类名称不匹配');
  console.log('💡 检查数据库是否已初始化：cd packages/server && npm run import-data');
};

runDiagnostics();