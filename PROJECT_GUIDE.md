# CMS 系统 - 前后端完整搭建说明

## 🎉 项目状态

### ✅ 已完成
1. **前端项目** (`cms-admin`)
   - Vue 3 + TypeScript + Vite
   - Element Plus UI 框架
   - Pinia 状态管理
   - Axios HTTP 客户端
   - 完整的 CRUD 页面：产品、页面、视频、首页配置、系统设置

2. **后端项目** (`cms-backend`)
   - Node.js + Express
   - SQLite 数据库
   - 完整的 RESTful API
   - CORS 跨域支持
   - 数据库自动初始化

3. **API 集成**
   - 前端 Axios 配置
   - API 服务层 (`src/api/`)
   - Pinia Stores (`src/stores/`)
   - 响应拦截处理

## 📁 项目结构

```
C:\Users\11691\
├── cms-admin/                  # 前端项目
│   ├── src/
│   │   ├── api/               # API 服务层
│   │   ├── stores/            # Pinia 状态管理
│   │   ├── views/             # 页面组件
│   │   ├── router/            # 路由配置
│   │   └── App.vue
│   └── package.json
│
└── cms-backend/               # 后端项目
    ├── routes/               # API 路由
    ├── config/               # 数据库配置
    ├── utils/                # 工具函数
    ├── index.js              # 主文件
    └── package.json
```

## 🚀 快速启动

### 启动后端服务

```bash
cd C:\Users\11691\cms-backend
npm install       # 已完成
node index.js     # 启动（已在后台运行）
```

**后端服务地址**: `http://localhost:3000`
**API 基础路径**: `http://localhost:3000/api`

### 启动前端开发服务

```bash
cd C:\Users\11691\cms-admin
npm run dev
```

**前端地址**: `http://localhost:5173` (Vite 默认端口)

## 📚 前端页面功能

### 1. 产品管理 (`/products`)
- ✅ 查询产品列表
- ✅ 新增产品
- ✅ 编辑产品
- ✅ 删除产品
- **API**: `GET/POST/PUT/DELETE /api/products`

### 2. 页面管理 (`/pages`)
- ✅ 页面 CRUD
- ✅ 发布/草稿状态
- **API**: `GET/POST/PUT/DELETE /api/pages`

### 3. 视频管理 (`/videos`)
- ✅ 视频 CRUD
- ✅ 视频信息管理
- **API**: `GET/POST/PUT/DELETE /api/videos`

### 4. 首页配置 (`/home-config`)
- ✅ Banner 轮播管理
- ✅ 热销产品展示
- ✅ 新品上市
- ✅ 活动促销
- **API**: `GET/POST/PUT/DELETE /api/home-config`

### 5. 系统设置 (`/settings`)
- ✅ 网站基本信息
- ✅ 联系方式配置
- ✅ ICP 备案号
- **API**: `GET/PUT /api/settings`

## 🔌 API 端点列表

### Products (产品)
```
GET    /api/products              # 获取所有产品
POST   /api/products              # 新增产品
PUT    /api/products/:id          # 编辑产品
DELETE /api/products/:id          # 删除产品
```

### Pages (页面)
```
GET    /api/pages                 # 获取所有页面
POST   /api/pages                 # 新增页面
PUT    /api/pages/:id             # 编辑页面
DELETE /api/pages/:id             # 删除页面
```

### Videos (视频)
```
GET    /api/videos                # 获取所有视频
POST   /api/videos                # 新增视频
PUT    /api/videos/:id            # 编辑视频
DELETE /api/videos/:id            # 删除视频
```

### Home Config (首页配置)
```
GET    /api/home-config           # 获取首页配置
POST   /api/home-config/banners   # 添加 Banner
PUT    /api/home-config/banners/:id
DELETE /api/home-config/banners/:id

POST   /api/home-config/hot-products
PUT    /api/home-config/hot-products/:id
DELETE /api/home-config/hot-products/:id

POST   /api/home-config/new-products
PUT    /api/home-config/new-products/:id
DELETE /api/home-config/new-products/:id

POST   /api/home-config/activities
PUT    /api/home-config/activities/:id
DELETE /api/home-config/activities/:id
```

### Settings (系统设置)
```
GET    /api/settings              # 获取设置
PUT    /api/settings              # 更新设置
```

## 💾 数据库说明

**数据库类型**: SQLite  
**数据库文件**: `cms-backend/cms.db` (自动创建)

### 数据表
- `products` - 产品表
- `pages` - 页面表
- `videos` - 视频表
- `banners` - Banner 表
- `hot_products` - 热销产品表
- `new_products` - 新品表
- `activities` - 活动表
- `settings` - 系统设置表

## 🔧 开发指南

### 添加新的 API 端点

1. **在后端创建路由** (`cms-backend/routes/`)
```javascript
import express from 'express'
const router = express.Router()

router.get('/', (req, res) => {
  // 业务逻辑
})

export default router
```

2. **在 `index.js` 中注册路由**
```javascript
import myRoutes from './routes/myfile.js'
app.use('/api/myendpoint', myRoutes)
```

3. **在前端创建 API 服务** (`src/api/`)
```typescript
import request from './request'

export const getMyData = () => {
  return request.get('/myendpoint')
}
```

4. **创建 Pinia Store** (`src/stores/`)
```typescript
import { defineStore } from 'pinia'
import { getMyData } from '@/api/...'

export const useMyStore = defineStore('my', () => {
  // store 逻辑
})
```

5. **在组件中使用**
```typescript
import { useMyStore } from '@/stores'
const myStore = useMyStore()
```

## 🌐 环境变量配置

### 前端 `.env` 文件
```
VITE_API_BASE_URL=http://localhost:3000/api
```

### 生产环境 `.env.production`
```
VITE_API_BASE_URL=https://api.yourdomain.com/api
```

## 📋 响应格式

### 成功响应
```json
{
  "code": 200,
  "message": "Success",
  "data": { ... }
}
```

### 错误响应
```json
{
  "code": 400,
  "message": "Error message",
  "data": null
}
```

## 🛠️ 常见问题

### Q: 前端无法连接到后端？
**A**: 
1. 确保后端已启动: `node index.js`
2. 检查 `.env` 文件中的 `VITE_API_BASE_URL`
3. 检查后端和前端的 CORS 配置

### Q: 数据库没有初始化？
**A**: 后端会自动创建数据库和表，首次运行时会输出初始化信息

### Q: 如何重置数据库？
**A**: 删除 `cms-backend/cms.db` 文件，重启后端服务

## 📝 下一步计划

1. **认证系统** - 实现用户登录和权限控制
2. **上传功能** - 支持图片和文件上传
3. **搜索和过滤** - 添加高级查询功能
4. **分页** - 实现表格分页
5. **富文本编辑器** - 用于页面和活动描述
6. **数据导出** - 支持 Excel 导出
7. **日志系统** - 记录操作日志
8. **缓存优化** - Redis 缓存

## 📞 技术栈

**前端**:
- Vue 3
- TypeScript
- Vite
- Pinia
- Axios
- Element Plus

**后端**:
- Node.js
- Express
- SQLite3
- CORS
- Body Parser

## ✨ 特点

- 🎨 响应式设计，支持多设备
- 🚀 快速开发，热更新
- 📦 模块化架构，易于扩展
- 🔐 完整的错误处理
- 📊 直观的数据管理界面
- 💾 自动数据库初始化

---

**创建时间**: 2026-02-27  
**项目版本**: 1.0.0
