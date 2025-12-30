import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue')
  },
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/Layout.vue'),
    children: [
      {
        path: '',
        name: 'DashboardHome',
        component: () => import('../views/Dashboard.vue'),
        meta: { title: '控制台' }
      },
      {
        path: '/questions',
        name: 'Questions',
        component: () => import('../views/Questions.vue'),
        meta: { title: '题目管理' }
      },
      {
        path: '/questions/create',
        name: 'QuestionCreate',
        component: () => import('../views/QuestionEdit.vue'),
        meta: { title: '创建题目' }
      },
      {
        path: '/questions/edit/:id',
        name: 'QuestionEdit',
        component: () => import('../views/QuestionEdit.vue'),
        meta: { title: '编辑题目' }
      },
      {
        path: '/diaries',
        name: 'Diaries',
        component: () => import('../views/Diaries.vue'),
        meta: { title: '学习日记' }
      },
      {
        path: '/todos',
        name: 'Todos',
        component: () => import('../views/Todos.vue'),
        meta: { title: '待办事项' }
      },
      {
        path: '/accounting',
        name: 'Accounting',
        component: () => import('../views/Accounting.vue'),
        meta: { title: '记账管理' }
      },
      {
        path: '/accounting/stats',
        name: 'AccountingStats',
        component: () => import('../views/AccountingStats.vue'),
        meta: { title: '记账统计' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.path === '/login') {
    next()
  } else if (!token) {
    next('/login')
  } else {
    next()
  }
})

export default router
