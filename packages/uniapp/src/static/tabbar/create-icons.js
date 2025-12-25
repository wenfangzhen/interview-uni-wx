// 这是一个用于生成简单PNG图标的脚本
// 在实际项目中，你应该使用专业的图标文件

const fs = require('fs')

// 创建一个简单的24x24像素的PNG图标
function createSimpleIcon(color, filename) {
  // 这里应该使用图像处理库来创建真正的PNG文件
  // 为了演示，我们创建一个占位符文件
  const placeholder = `<!-- ${filename} - ${color} -->`
  fs.writeFileSync(filename, placeholder)
}

// 创建图标
createSimpleIcon('#666666', 'home.png')
createSimpleIcon('#409EFF', 'home-active.png')
createSimpleIcon('#666666', 'category.png')
createSimpleIcon('#409EFF', 'category-active.png')
createSimpleIcon('#666666', 'profile.png')
createSimpleIcon('#409EFF', 'profile-active.png')

console.log('图标文件已创建，请替换为实际的PNG图标文件')