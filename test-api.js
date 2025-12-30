// API测试脚本
const http = require('http');

const testAPI = (path, description) => {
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
          console.log(`✅ ${description}: ${res.statusCode === 200 ? '成功' : '失败'}`);
          if (result.data) {
            if (Array.isArray(result.data)) {
              console.log(`   数据量: ${result.data.length} 条`);
            } else if (result.data.list) {
              console.log(`   数据量: ${result.data.list.length} 条`);
            }
          }
        } catch (error) {
          console.log(`❌ ${description}: 解析失败`);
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

const runTests = async () => {
  console.log('====================================');
  console.log('🧪 API 接口测试');
  console.log('====================================\n');

  const tests = [
    ['/health', '健康检查'],
    ['/categories', '获取分类列表'],
    ['/questions?page=1&pageSize=5', '获取题目列表'],
    ['/questions/random?count=5', '获取随机题目'],
    ['/questions/collected', '获取收藏题目'],
    ['/questions/mastered', '获取已掌握题目'],
    ['/diaries', '获取学习日记'],
    ['/todos', '获取待办事项']
  ];

  for (const [path, description] of tests) {
    await testAPI(path, description);
    await new Promise(resolve => setTimeout(resolve, 100)); // 短暂延迟
  }

  console.log('\n====================================');
  console.log('测试完成！');
  console.log('如果所有接口都显示成功，说明后端服务正常运行');
  console.log('====================================');
};

runTests();