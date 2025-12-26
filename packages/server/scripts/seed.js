import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Question from '../src/models/Question.js'
import User from '../src/models/User.js'
import ReviewSchedule from '../src/models/ReviewSchedule.js'
import WrongQuestion from '../src/models/WrongQuestion.js'

dotenv.config()

/**
 * 精选面试题种子数据
 * 每道题都是独特的，不使用循环生成
 */

// 精选面试题数据
const questions = [
  // HTML 相关题目
  {
    title: "HTML5 有哪些新特性？",
    category: "html",
    difficulty: 2,
    keyPoints: "1. **语义化标签**：header、nav、main、section、article、aside、footer\n2. **表单增强**：新的input类型、表单验证\n3. **多媒体支持**：audio、video标签\n4. **Canvas和SVG**：图形绘制能力\n5. **Web存储**：localStorage、sessionStorage",
    detailAnswer: "## HTML5 新特性详解\n\nHTML5 作为HTML的第五个主要版本，引入了许多革命性的特性：\n\n### 语义化标签\n- `<header>`：页面或区块的头部\n- `<nav>`：导航链接区域\n- `<main>`：文档主要内容\n- `<section>`：文档中的节\n- `<article>`：独立的文章内容\n- `<aside>`：侧边栏内容\n- `<footer>`：页面或区块的底部\n\n### 表单增强\n- 新的input类型：email、url、number、range、date等\n- 表单验证：required、pattern属性\n- placeholder占位符文本\n\n### 多媒体支持\n- `<audio>`和`<video>`标签原生支持音视频\n- 不再依赖Flash等插件",
    principle: "## 技术原理\n\n### 1. 语义化标签的实现\nHTML5语义化标签通过更明确的标签名称来表达内容的含义，浏览器和搜索引擎可以更好地理解页面结构。\n\n### 2. Canvas绘图原理\nCanvas基于即时模式图形系统，通过JavaScript API在画布上绘制图形。\n\n### 3. Web存储机制\nlocalStorage和sessionStorage基于键值对存储，数据存储在客户端。",
    practicalUse: "## 项目应用实例\n\n### 电商网站结构优化\n使用语义化标签构建清晰的页面结构，提升SEO效果。\n\n### 表单验证应用\n在用户注册页面使用HTML5表单验证，减少JavaScript代码量。\n\n### 多媒体展示\n产品展示页面使用video标签播放演示视频。",
    codeExample: "```html\n<!DOCTYPE html>\n<html lang=\"zh-CN\">\n<head>\n  <meta charset=\"UTF-8\">\n  <title>HTML5 新特性示例</title>\n</head>\n<body>\n  <header>\n    <nav>\n      <ul>\n        <li><a href=\"#home\">首页</a></li>\n        <li><a href=\"#about\">关于</a></li>\n      </ul>\n    </nav>\n  </header>\n  \n  <main>\n    <section>\n      <article>\n        <h2>文章标题</h2>\n        <p>文章内容...</p>\n      </article>\n    </section>\n    \n    <form>\n      <input type=\"email\" placeholder=\"请输入邮箱\" required>\n      <input type=\"date\" required>\n      <button type=\"submit\">提交</button>\n    </form>\n    \n    <video controls width=\"400\">\n      <source src=\"video.mp4\" type=\"video/mp4\">\n      您的浏览器不支持视频播放\n    </video>\n  </main>\n  \n  <footer>\n    <p>&copy; 2024 版权所有</p>\n  </footer>\n</body>\n</html>\n```"
  },

  {
    title: "CSS盒模型是什么？标准盒模型和IE盒模型的区别？",
    category: "css",
    difficulty: 2,
    keyPoints: "1. **盒模型组成**：content、padding、border、margin\n2. **标准盒模型**：width = content width\n3. **IE盒模型**：width = content + padding + border\n4. **box-sizing属性**：控制盒模型类型",
    detailAnswer: "## CSS盒模型详解\n\n### 盒模型的组成\n每个HTML元素都可以看作一个矩形盒子，由以下部分组成：\n- **Content（内容）**：元素的实际内容\n- **Padding（内边距）**：内容与边框之间的空间\n- **Border（边框）**：围绕内容和内边距的边界\n- **Margin（外边距）**：元素与其他元素之间的空间\n\n### 标准盒模型（W3C盒模型）\n- width和height只包含content的尺寸\n- 元素实际占用空间 = width + padding + border + margin\n\n### IE盒模型（怪异盒模型）\n- width和height包含content + padding + border\n- 元素实际占用空间 = width + margin",
    principle: "## 盒模型原理\n\n### 1. 浏览器渲染机制\n浏览器在渲染页面时，会为每个元素创建一个矩形区域，这个区域就是盒模型。\n\n### 2. 布局计算过程\n1. 解析CSS，确定盒模型类型\n2. 计算content区域尺寸\n3. 添加padding、border、margin\n4. 确定元素在页面中的最终位置",
    practicalUse: "## 实际项目应用\n\n### 响应式布局优化\n使用border-box可以更容易地创建响应式布局。\n\n### 组件设计\n在设计UI组件时，使用border-box可以确保组件尺寸的一致性。\n\n### 网格系统\n许多CSS框架使用border-box来简化网格系统的计算。",
    codeExample: "```css\n/* 全局设置border-box */\n*, *::before, *::after {\n  box-sizing: border-box;\n}\n\n/* 标准盒模型示例 */\n.standard-box {\n  box-sizing: content-box;\n  width: 200px;\n  height: 100px;\n  padding: 20px;\n  border: 5px solid #333;\n  margin: 10px;\n}\n\n/* IE盒模型示例 */\n.border-box {\n  box-sizing: border-box;\n  width: 200px;\n  height: 100px;\n  padding: 20px;\n  border: 5px solid #333;\n  margin: 10px;\n}\n\n/* 实际应用：卡片组件 */\n.card {\n  box-sizing: border-box;\n  width: 100%;\n  max-width: 300px;\n  padding: 20px;\n  border: 1px solid #ddd;\n  border-radius: 8px;\n}\n```"
  },

  {
    title: "JavaScript中的闭包是什么？有什么作用？",
    category: "js",
    difficulty: 3,
    keyPoints: "1. **闭包定义**：函数和其词法环境的组合\n2. **形成条件**：内部函数引用外部函数变量\n3. **主要作用**：数据私有化、模块化、回调函数\n4. **内存管理**：可能导致内存泄漏",
    detailAnswer: "## 闭包详解\n\n### 什么是闭包\n闭包是指一个函数和对其周围状态（词法环境）的引用捆绑在一起的组合。换句话说，闭包让你可以在一个内层函数中访问到其外层函数的作用域。\n\n### 闭包的形成条件\n1. 存在内外两层函数\n2. 内层函数引用了外层函数的变量\n3. 外层函数返回内层函数\n\n### 闭包的作用\n1. **数据私有化**：创建私有变量，外部无法直接访问\n2. **保持状态**：变量不会被垃圾回收，保持状态\n3. **模块化编程**：创建独立的功能模块",
    principle: "## 闭包原理\n\n### 1. 词法作用域\nJavaScript采用词法作用域，函数的作用域在函数定义时就确定了。\n\n### 2. 作用域链\n当函数执行时，JavaScript引擎会创建一个执行上下文，包含作用域链。\n\n### 3. 垃圾回收机制\n正常情况下，函数执行完毕后，其局部变量会被垃圾回收。但如果存在闭包，被引用的变量不会被回收。",
    practicalUse: "## 实际应用场景\n\n### 1. 模块模式\n创建具有私有变量和方法的模块，只暴露必要的接口。\n\n### 2. 防抖和节流\n在事件处理中使用闭包来控制函数执行频率。\n\n### 3. 单例模式\n确保一个类只有一个实例，并提供全局访问点。",
    codeExample: "```javascript\n// 1. 基本闭包示例\nfunction outerFunction(x) {\n  let outerVariable = x;\n  \n  function innerFunction(y) {\n    console.log(outerVariable + y);\n  }\n  \n  return innerFunction;\n}\n\nconst closure = outerFunction(10);\nclosure(5); // 输出: 15\n\n// 2. 计数器闭包\nfunction createCounter() {\n  let count = 0;\n  \n  return {\n    increment() {\n      count++;\n      return count;\n    },\n    decrement() {\n      count--;\n      return count;\n    },\n    getCount() {\n      return count;\n    }\n  };\n}\n\nconst counter = createCounter();\nconsole.log(counter.increment()); // 1\nconsole.log(counter.increment()); // 2\nconsole.log(counter.getCount());  // 2\n\n// 3. 模块模式\nconst UserModule = (function() {\n  let users = [];\n  let currentId = 0;\n  \n  function generateId() {\n    return ++currentId;\n  }\n  \n  return {\n    addUser(name, email) {\n      const user = {\n        id: generateId(),\n        name,\n        email\n      };\n      users.push(user);\n      return user;\n    },\n    \n    getUser(id) {\n      return users.find(user => user.id === id);\n    },\n    \n    getAllUsers() {\n      return [...users];\n    }\n  };\n})();\n```"
  },

  {
    title: "ES6中的Promise是什么？如何处理异步操作？",
    category: "es6",
    difficulty: 3,
    keyPoints: "1. **Promise状态**：pending、fulfilled、rejected\n2. **链式调用**：then、catch、finally方法\n3. **静态方法**：Promise.all、Promise.race\n4. **async/await**：更优雅的异步处理方式",
    detailAnswer: "## Promise详解\n\n### Promise的三种状态\n- **pending（待定）**：初始状态，既没有被兑现，也没有被拒绝\n- **fulfilled（已兑现）**：操作成功完成\n- **rejected（已拒绝）**：操作失败\n\n### Promise的优势\n1. **解决回调地狱**：避免多层嵌套的回调函数\n2. **更好的错误处理**：统一的错误处理机制\n3. **链式调用**：可以连续调用then方法\n4. **状态不可逆**：一旦状态改变就不会再变",
    principle: "## Promise实现原理\n\n### 1. 状态管理\nPromise内部维护一个状态机，确保状态只能从pending转换到fulfilled或rejected。\n\n### 2. 回调队列\nPromise内部维护两个回调队列：成功回调队列和失败回调队列。\n\n### 3. 微任务调度\nPromise的then回调会被添加到微任务队列中。",
    practicalUse: "## 实际应用场景\n\n### 1. API请求处理\n使用Promise封装HTTP请求，处理异步数据获取。\n\n### 2. 文件操作\n在Node.js中处理文件读写等异步操作。\n\n### 3. 并发控制\n使用Promise.all处理多个并发请求。",
    codeExample: "```javascript\n// 1. 基本Promise使用\nconst fetchUser = (id) => {\n  return new Promise((resolve, reject) => {\n    setTimeout(() => {\n      if (id > 0) {\n        resolve({ id, name: `用户${id}` });\n      } else {\n        reject(new Error('用户ID必须大于0'));\n      }\n    }, 1000);\n  });\n};\n\n// 使用Promise\nfetchUser(1)\n  .then(user => {\n    console.log('获取用户成功:', user);\n    return fetchUser(2);\n  })\n  .then(user => {\n    console.log('获取第二个用户:', user);\n  })\n  .catch(error => {\n    console.error('获取用户失败:', error.message);\n  })\n  .finally(() => {\n    console.log('请求完成');\n  });\n\n// 2. Promise静态方法\nconst promise1 = fetchUser(1);\nconst promise2 = fetchUser(2);\nconst promise3 = fetchUser(3);\n\n// Promise.all - 等待所有Promise完成\nPromise.all([promise1, promise2, promise3])\n  .then(users => {\n    console.log('所有用户:', users);\n  })\n  .catch(error => {\n    console.error('有用户获取失败:', error);\n  });\n\n// 3. async/await语法\nasync function getUserData() {\n  try {\n    const user = await fetchUser(1);\n    console.log('用户信息:', user);\n    return user;\n  } catch (error) {\n    console.error('获取数据失败:', error.message);\n    throw error;\n  }\n}\n```"
  },

  {
    title: "TypeScript中的泛型是什么？如何使用？",
    category: "ts",
    difficulty: 3,
    keyPoints: "1. **泛型定义**：参数化类型，提高代码复用性\n2. **泛型约束**：extends关键字限制泛型类型\n3. **泛型接口**：定义可复用的接口结构\n4. **工具类型**：Partial、Required、Pick、Omit等",
    detailAnswer: "## TypeScript泛型详解\n\n### 什么是泛型\n泛型是一种参数化类型的方式，允许我们在定义函数、接口或类时不预先指定具体的类型，而在使用时再指定类型。\n\n### 泛型的优势\n1. **类型安全**：在编译时检查类型错误\n2. **代码复用**：一套代码适用于多种类型\n3. **性能优化**：避免类型转换的开销\n4. **更好的IDE支持**：提供准确的代码提示",
    principle: "## 泛型实现原理\n\n### 1. 类型擦除\nTypeScript在编译时会进行类型检查，但在运行时会擦除类型信息。\n\n### 2. 类型推断\nTypeScript编译器会根据使用上下文自动推断泛型的具体类型。\n\n### 3. 结构化类型系统\nTypeScript采用结构化类型系统，只要对象的结构匹配，就认为类型兼容。",
    practicalUse: "## 实际应用场景\n\n### 1. API响应类型定义\n为不同的API响应定义通用的响应格式。\n\n### 2. 数据库模型\n创建通用的CRUD操作接口。\n\n### 3. 工具函数库\n创建类型安全的工具函数。",
    codeExample: "```typescript\n// 1. 基本泛型函数\nfunction identity<T>(arg: T): T {\n  return arg;\n}\n\nconst numberResult = identity<number>(42);\nconst stringResult = identity<string>('hello');\n\n// 2. 泛型接口\ninterface ApiResponse<T> {\n  success: boolean;\n  data: T;\n  message: string;\n}\n\ninterface User {\n  id: number;\n  name: string;\n  email: string;\n}\n\nconst userResponse: ApiResponse<User> = {\n  success: true,\n  data: { id: 1, name: '张三', email: 'zhangsan@example.com' },\n  message: '获取用户成功'\n};\n\n// 3. 泛型类\nclass Repository<T> {\n  private items: T[] = [];\n  \n  add(item: T): void {\n    this.items.push(item);\n  }\n  \n  findById(id: number): T | undefined {\n    return this.items.find((item: any) => item.id === id);\n  }\n  \n  getAll(): T[] {\n    return [...this.items];\n  }\n}\n\nconst userRepo = new Repository<User>();\nuserRepo.add({ id: 1, name: '张三', email: 'zhangsan@example.com' });\n\n// 4. 泛型约束\ninterface Lengthwise {\n  length: number;\n}\n\nfunction logLength<T extends Lengthwise>(arg: T): T {\n  console.log(arg.length);\n  return arg;\n}\n\nlogLength('hello');        // ✅ 字符串有length属性\nlogLength([1, 2, 3]);      // ✅ 数组有length属性\n// logLength(123);         // ❌ 数字没有length属性\n```"
  },

  {
    title: "Vue3 Composition API相比Options API有什么优势？",
    category: "vue3",
    difficulty: 3,
    keyPoints: "1. **逻辑复用**：更好的逻辑抽取和复用\n2. **类型推导**：更好的TypeScript支持\n3. **代码组织**：按功能组织代码\n4. **性能优化**：更细粒度的响应式控制",
    detailAnswer: "## Composition API vs Options API\n\n### Composition API的优势\n\n#### 1. 更好的逻辑复用\n- **Options API**：使用mixins，容易产生命名冲突\n- **Composition API**：使用composables，逻辑清晰\n\n#### 2. 更好的类型推导\n- **Options API**：TypeScript支持有限\n- **Composition API**：完美的TypeScript支持\n\n#### 3. 更灵活的代码组织\n- **Options API**：按选项类型组织\n- **Composition API**：按功能逻辑组织",
    principle: "## 技术原理\n\n### 1. 响应式系统差异\n**Options API**基于组件实例，**Composition API**基于函数式编程。\n\n### 2. 生命周期处理\n**Composition API**中生命周期钩子作为函数导入使用。\n\n### 3. 依赖注入\n**Composition API**使用provide/inject函数，更灵活。",
    practicalUse: "## 实际项目应用\n\n### 1. 大型项目重构\n将Options API组件逐步迁移到Composition API。\n\n### 2. 逻辑复用库\n创建可复用的composables库。\n\n### 3. TypeScript项目\n在TypeScript项目中获得更好的类型安全。",
    codeExample: "```vue\n<!-- Composition API 示例 -->\n<template>\n  <div>\n    <h2>用户信息</h2>\n    <p>姓名: {{ user.name }}</p>\n    <p>访问次数: {{ visitCount }}</p>\n    <button @click=\"incrementVisit\">增加访问</button>\n  </div>\n</template>\n\n<script setup lang=\"ts\">\nimport { ref, reactive } from 'vue'\nimport { useCounter } from './composables/useCounter'\n\n// 用户信息逻辑\nconst user = reactive({\n  name: '张三',\n  email: 'zhangsan@example.com'\n})\n\n// 访问计数逻辑（使用composable）\nconst { count: visitCount, increment: incrementVisit } = useCounter()\n</script>\n```\n\n```typescript\n// composables/useCounter.ts\nimport { ref } from 'vue'\n\nexport function useCounter(initialValue = 0) {\n  const count = ref(initialValue)\n  \n  const increment = () => {\n    count.value++\n  }\n  \n  const decrement = () => {\n    count.value--\n  }\n  \n  return {\n    count,\n    increment,\n    decrement\n  }\n}\n```"
  },

  {
    title: "React Hooks的原理是什么？为什么不能在条件语句中使用？",
    category: "react",
    difficulty: 4,
    keyPoints: "1. **Hooks原理**：基于链表结构存储状态\n2. **调用顺序**：依赖固定的调用顺序来匹配状态\n3. **Fiber架构**：与React Fiber调度系统集成\n4. **规则限制**：只能在函数组件顶层调用",
    detailAnswer: "## React Hooks原理深度解析\n\n### Hooks的底层实现\n\n#### 1. 链表结构\nReact使用链表来存储组件的Hooks状态。每个Hook调用都会在链表中创建一个节点。\n\n#### 2. 调用顺序的重要性\nReact通过调用顺序来匹配Hooks和对应的状态：\n- 首次渲染：创建Hook链表\n- 后续渲染：按顺序遍历链表，匹配对应的Hook\n\n### 为什么不能在条件语句中使用\n当条件改变时，Hook的调用顺序发生变化，React无法正确匹配状态。",
    principle: "## 技术原理详解\n\n### 1. useState的实现原理\nReact内部维护一个Hook链表，每次调用useState都会在链表中查找或创建对应的状态节点。\n\n### 2. useEffect的实现原理\nuseEffect会检查依赖数组的变化，决定是否执行副作用函数。\n\n### 3. Fiber架构集成\nHooks与React的Fiber架构紧密集成，每个Fiber节点维护自己的Hooks链表。",
    practicalUse: "## 实际应用和最佳实践\n\n### 1. 自定义Hooks开发\n创建可复用的逻辑，遵循Hooks规则。\n\n### 2. 性能优化\n使用useMemo、useCallback等优化Hooks避免不必要的重渲染。\n\n### 3. 状态管理\n结合useReducer和useContext实现复杂的状态管理。",
    codeExample: "```javascript\n// 1. 正确的Hooks使用方式\nfunction UserProfile({ userId }) {\n  // ✅ 总是在顶层调用\n  const [user, setUser] = useState(null);\n  const [loading, setLoading] = useState(false);\n  \n  useEffect(() => {\n    if (!userId) return;\n    \n    setLoading(true);\n    fetchUser(userId)\n      .then(setUser)\n      .finally(() => setLoading(false));\n  }, [userId]);\n  \n  if (loading) return <div>Loading...</div>;\n  if (!user) return <div>No user found</div>;\n  \n  return (\n    <div>\n      <h1>{user.name}</h1>\n      <p>{user.email}</p>\n    </div>\n  );\n}\n\n// 2. 自定义Hook示例\nfunction useApi(url) {\n  const [data, setData] = useState(null);\n  const [loading, setLoading] = useState(false);\n  const [error, setError] = useState(null);\n  \n  const fetchData = useCallback(async () => {\n    setLoading(true);\n    setError(null);\n    \n    try {\n      const response = await fetch(url);\n      const result = await response.json();\n      setData(result);\n    } catch (err) {\n      setError(err);\n    } finally {\n      setLoading(false);\n    }\n  }, [url]);\n  \n  useEffect(() => {\n    fetchData();\n  }, [fetchData]);\n  \n  return { data, loading, error, refetch: fetchData };\n}\n\n// 3. 使用自定义Hooks\nfunction App() {\n  const { data: users, loading, error } = useApi('/api/users');\n  \n  if (loading) return <div>Loading users...</div>;\n  if (error) return <div>Error: {error.message}</div>;\n  \n  return (\n    <div>\n      <h1>Users: {users?.length || 0}</h1>\n      <ul>\n        {users?.map(user => (\n          <li key={user.id}>{user.name}</li>\n        ))}\n      </ul>\n    </div>\n  );\n}\n```"
  },

  {
    title: "Node.js的事件循环机制是什么？",
    category: "node",
    difficulty: 4,
    keyPoints: "1. **事件循环阶段**：timers、pending callbacks、poll、check、close callbacks\n2. **微任务队列**：process.nextTick、Promise.then\n3. **宏任务队列**：setTimeout、setInterval、setImmediate\n4. **性能优化**：避免阻塞事件循环",
    detailAnswer: "## Node.js事件循环详解\n\n### 事件循环的六个阶段\n\n#### 1. Timer阶段\n执行setTimeout()和setInterval()的回调函数。\n\n#### 2. Pending callbacks阶段\n执行延迟到下一个循环迭代的I/O回调。\n\n#### 3. Poll阶段\n- 获取新的I/O事件\n- 执行与I/O相关的回调\n\n#### 4. Check阶段\n执行setImmediate()回调函数。\n\n#### 5. Close callbacks阶段\n执行一些关闭的回调函数。\n\n### 微任务和宏任务\n- **微任务**：process.nextTick、Promise.then\n- **宏任务**：setTimeout、setInterval、setImmediate",
    principle: "## 事件循环原理\n\n### 1. 单线程模型\nNode.js主线程是单线程的，但通过libuv库实现了异步I/O操作。\n\n### 2. libuv库\nlibuv是Node.js的核心依赖，提供了事件循环、异步I/O等功能。\n\n### 3. 非阻塞I/O\n通过事件驱动的方式，避免了传统的阻塞I/O模型。",
    practicalUse: "## 实际应用场景\n\n### 1. Web服务器\n处理大量并发HTTP请求而不阻塞。\n\n### 2. 实时应用\nWebSocket连接、聊天应用等实时通信。\n\n### 3. 数据处理\n处理大量数据而不阻塞主线程。",
    codeExample: "```javascript\n// 1. 事件循环阶段演示\nconsole.log('=== 事件循环演示开始 ===');\n\n// 同步代码\nconsole.log('1. 同步代码执行');\n\n// Timer阶段 - setTimeout\nsetTimeout(() => {\n  console.log('4. setTimeout 0ms 回调');\n}, 0);\n\n// Check阶段 - setImmediate\nsetImmediate(() => {\n  console.log('5. setImmediate 回调');\n});\n\n// 微任务 - Promise\nPromise.resolve().then(() => {\n  console.log('3. Promise.then 微任务');\n});\n\n// 微任务 - process.nextTick (优先级最高)\nprocess.nextTick(() => {\n  console.log('2. process.nextTick 微任务');\n});\n\nconsole.log('=== 同步代码执行完毕 ===');\n\n// 2. I/O操作与事件循环\nconst fs = require('fs');\n\nfs.readFile(__filename, (err, data) => {\n  if (err) {\n    console.error('文件读取错误:', err);\n    return;\n  }\n  console.log('文件读取完成，大小:', data.length, '字节');\n  \n  process.nextTick(() => {\n    console.log('文件读取回调中的 NextTick');\n  });\n  \n  Promise.resolve().then(() => {\n    console.log('文件读取回调中的 Promise');\n  });\n});\n\n// 3. 事件循环性能监控\nclass EventLoopMonitor {\n  constructor() {\n    this.samples = [];\n  }\n  \n  start() {\n    this.monitor();\n  }\n  \n  monitor() {\n    const start = process.hrtime.bigint();\n    \n    setImmediate(() => {\n      const delay = Number(process.hrtime.bigint() - start) / 1000000;\n      this.samples.push(delay);\n      \n      if (this.samples.length <= 5) {\n        console.log(`事件循环延迟: ${delay.toFixed(2)}ms`);\n        this.monitor();\n      }\n    });\n  }\n}\n\nconst monitor = new EventLoopMonitor();\nmonitor.start();\n```"
  },

  {
    title: "什么是BFC（块级格式化上下文）？如何触发？",
    category: "css",
    difficulty: 3,
    keyPoints: "1. **BFC定义**：独立的渲染区域，内部元素不影响外部\n2. **触发条件**：float、position、display、overflow等\n3. **特性**：包含浮动、阻止外边距重叠\n4. **应用场景**：清除浮动、防止边距重叠、两栏布局",
    detailAnswer: "## BFC（Block Formatting Context）详解\n\n### 什么是BFC\nBFC是Web页面的可视化CSS渲染的一部分，是块盒子的布局过程发生的区域。\n\n### BFC的特性\n1. **内部的Box会在垂直方向一个接一个地放置**\n2. **BFC的区域不会与float box重叠**\n3. **BFC是页面上的一个隔离的独立容器**\n4. **计算BFC的高度时，浮动元素也参与计算**\n\n### 如何触发BFC\n- `float`的值不是`none`\n- `position`的值是`absolute`或`fixed`\n- `display`的值是`inline-block`、`flex`等\n- `overflow`的值不是`visible`",
    principle: "## BFC原理\n\n### 1. 渲染机制\n浏览器在渲染页面时，会为每个元素创建一个格式化上下文。\n\n### 2. 独立性\nBFC内部的元素布局不会影响到外部元素。\n\n### 3. 包含关系\nBFC会包含其内部的所有元素，包括浮动元素。",
    practicalUse: "## 实际应用场景\n\n### 1. 清除浮动\n父元素高度塌陷问题的解决方案。\n\n### 2. 防止文字环绕\n阻止文字环绕浮动元素。\n\n### 3. 自适应布局\n实现左侧固定右侧自适应的两栏布局。",
    codeExample: "```css\n/* 1. 清除浮动示例 */\n.float-container {\n  border: 2px solid #e74c3c;\n  padding: 10px;\n}\n\n.float-container.bfc {\n  overflow: hidden; /* 触发BFC */\n}\n\n.float-item {\n  float: left;\n  width: 100px;\n  height: 100px;\n  background-color: #3498db;\n  margin: 10px;\n}\n\n/* 2. 两栏布局 */\n.two-column {\n  overflow: hidden;\n}\n\n.sidebar {\n  float: left;\n  width: 200px;\n  background-color: #9b59b6;\n}\n\n.main-content {\n  overflow: hidden; /* 创建BFC，避免被浮动元素覆盖 */\n  background-color: #1abc9c;\n}\n\n/* 3. 防止margin重叠 */\n.prevent-margin-collapse {\n  overflow: hidden; /* 创建新的BFC */\n}\n\n.margin-item {\n  margin: 20px 0;\n  background-color: #e67e22;\n}\n```\n\n```html\n<!-- BFC应用示例 -->\n<div class=\"float-container bfc\">\n  <div class=\"float-item\">Float 1</div>\n  <div class=\"float-item\">Float 2</div>\n  <div class=\"float-item\">Float 3</div>\n</div>\n\n<div class=\"two-column\">\n  <div class=\"sidebar\">侧边栏</div>\n  <div class=\"main-content\">\n    主内容区域，通过创建BFC避免被浮动元素覆盖\n  </div>\n</div>\n```"
  }
];

// 创建测试用户
const createTestUsers = async () => {
  const testUsers = [
    {
      username: 'admin',
      email: 'admin@example.com',
      password: '123456',
      nickname: '管理员',
      role: 'admin',
      bio: '这是管理员账号',
      stats: {
        totalDays: 30,
        streakDays: 7,
        lastStudyDate: new Date(),
        totalQuestions: 150,
        masteredQuestions: 80
      }
    },
    {
      username: 'testuser',
      email: 'test@example.com',
      password: '123456',
      nickname: '测试用户',
      role: 'user',
      bio: '这是测试账号，可以一键登录',
      stats: {
        totalDays: 15,
        streakDays: 3,
        lastStudyDate: new Date(),
        totalQuestions: 50,
        masteredQuestions: 20
      }
    }
  ]

  const users = []
  for (const userData of testUsers) {
    const user = await User.create(userData)
    users.push(user)
    console.log(`✓ 创建用户: ${user.username}`)
  }

  return users
}

// 主函数
const seedDatabase = async () => {
  try {
    console.log('正在连接数据库...')
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('数据库连接成功！')

    console.log('\n正在清空现有数据...')
    await Question.deleteMany({})
    await User.deleteMany({})
    await ReviewSchedule.deleteMany({})
    await WrongQuestion.deleteMany({})
    console.log('清空完成！')

    console.log('\n正在导入题目到数据库...')
    const insertedQuestions = await Question.insertMany(questions)
    console.log(`✓ 导入了 ${insertedQuestions.length} 道题目`)

    console.log('\n正在创建测试用户...')
    const users = await createTestUsers()
    console.log('用户创建成功！')

    console.log('\n====================================')
    console.log('✅ 所有数据导入完成！')
    console.log(`📊 共导入 ${questions.length} 道题目`)
    console.log(`👥 创建 ${users.length} 个测试用户`)
    console.log('\n🔑 测试账号：')
    console.log('   用户名: admin / testuser')
    console.log('   密码: 123456')
    console.log('====================================\n')

    process.exit(0)
  } catch (error) {
    console.error('导入失败:', error)
    process.exit(1)
  }
}

// 执行导入
seedDatabase()