import Vue from 'vue'
import Router from 'vue-router'
Vue.use(Router)
import Layout from '@/layout'
export const constantRoutes = [
  {
    path: '/redirect',
    component: Layout,
    hidden: true,
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@/views/redirect/index')
      }
    ]
  },
  {
    path: '/login',
    component: () => import('@/views/login/index'),
    hidden: true
  },
  {
    path: '/',
    component: Layout,
    redirect: '/welcome',
    children: [
      {
        path: 'welcome',
        component: () => import('@/views/welcome'),
        name: 'welcome',
        meta: { title: '欢迎', icon: 'welcome', affix: true }
      }
    ]
  },
  
  {
    path: '/title1',
    component: Layout,
    redirect: '/title1',
    children: [
      {
        path: 'title1',
        component: () => import('@/views/dashboard'),
        name: 'Dashboard',
        meta: { title: 'title1', icon: 'dashboard',  }
      }
    ]
  },
  {
    path: '/title2',
    component: Layout,
    redirect: '/title2',
    children: [
      {
        path: 'title2',
        component: () => import('@/views/documentation'),
        name: 'documentation',
        meta: { title: 'title2', icon: 'documentation', }
      }
    ]
  },
  {
    path: '/title3',
    component: Layout,
    redirect: 'noRedirect',
    name: 'ComponentDemo',
    meta: {
      title: 'title3',
      icon: 'component'
    },
    children: [
      {
        path: 'news',
        component: () => import('@/views/news/new1'),
        name: 'news',
        meta: { title: 'news1' }
      },
      {
        path: 'news1',
        component: () => import('@/views/news/new2'),
        name: 'new2s',
        meta: { title: 'news2' }
      },
    ]
  },
  {
    path: '/404',
    component: () => import('@/views/error-page/404'),
    hidden: true,
  },
 
  {
    path: '*',
    redirect: '/404',
    hidden: true
  }
]

const createRouter = () => new Router({
  mode: 'history', 
  scrollBehavior: () => ({ y: 0 }),
  routes: constantRoutes
})
const router = createRouter()
export function resetRouter() {
  const newRouter = createRouter()
  router.matcher = newRouter.matcher 
}

export default router
