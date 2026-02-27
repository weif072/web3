// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

// 布局
import AdminLayout from '@/layouts/AdminLayout.vue'
import WebLayout from '@/layouts/WebLayout.vue'

// Admin 页面
import Dashboard from '@/views/dashboard/Index.vue'
import HomeConfig from '@/views/home-config/Index.vue'
import Products from '@/views/products/Index.vue'
import Settings from '@/views/settings/Index.vue'

// Web 页面
import WebHome from '@/views/web/Home.vue'
import WebProducts from '@/views/web/Products.vue'
import WebAbout from '@/views/web/About.vue'
import WebContact from '@/views/web/Contact.vue'

const routes: Array<RouteRecordRaw> = [
  // Web 网站路由
  {
    path: '/web',
    component: WebLayout,
    redirect: '/web/home',
    children: [
      { path: 'home', component: WebHome, name: 'WebHome' },
      { path: 'products', component: WebProducts, name: 'WebProducts' },
      { path: 'about', component: WebAbout, name: 'WebAbout' },
      { path: 'contact', component: WebContact, name: 'WebContact' }
    ]
  },

  // Admin 管理后台路由 - 只保留商品管理相关
  {
    path: '/admin',
    component: AdminLayout,
    redirect: '/admin/home-config',
    children: [
      { path: 'dashboard', component: Dashboard, name: 'Dashboard' },
      { path: 'home-config', component: HomeConfig, name: 'HomeConfig' },
      { path: 'products', component: Products, name: 'Products' },
      { path: 'settings', component: Settings, name: 'Settings' }
    ]
  },

  // 重定向默认路由到 web
  {
    path: '/',
    redirect: '/web/home'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router