# 项目架构指南

## 已完成的搭建工作

### 1. 依赖安装
- ✅ axios - HTTP 客户端库
- ✅ pinia - Vue 3 状态管理（已在package.json中）
- ✅ element-plus - UI 组件库（已在package.json中）

### 2. 文件结构

```
src/
├── api/                    # API 服务层
│   ├── request.ts          # axios 实例配置
│   ├── products.ts         # 产品 API
│   ├── pages.ts            # 页面 API
│   └── videos.ts           # 视频 API
├── stores/                 # Pinia 状态管理
│   ├── appStore.ts         # 全局应用状态
│   ├── productStore.ts     # 产品管理
│   ├── pageStore.ts        # 页面管理
│   ├── videoStore.ts       # 视频管理
│   └── index.ts            # 导出所有 store
├── views/                  # 页面组件
│   ├── products/           # 产品管理页面
│   ├── pages/              # 页面管理页面
│   ├── videos/             # 视频管理页面
│   ├── settings/           # 系统设置页面
│   ├── dashboard/          # 仪表盘页面
│   └── home-config/        # 首页配置页面
└── ...
```

## 使用指南

### 3.1 调用 API

**示例：产品 API**
```typescript
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/api/products'

// 获取产品列表
const products = await getProducts({ page: 1, limit: 10 })

// 新增产品
const newProduct = await createProduct({
  name: '新产品',
  price: 99,
  status: '上架'
})

// 编辑产品
const updated = await updateProduct(1, { name: '更新名称' })

// 删除产品
await deleteProduct(1)
```

### 3.2 使用 Pinia Store

在组件中使用 store：
```typescript
import { useProductStore } from '@/stores'

const productStore = useProductStore()

// 获取产品列表
await productStore.fetchProducts()

// 添加产品
await productStore.addProduct({ name: '新商品', price: 100, status: '上架' })

// 编辑产品
await productStore.editProduct(id, { name: '新名称' })

// 删除产品
await productStore.removeProduct(id)

// 访问数据
console.log(productStore.products)  // 产品列表
console.log(productStore.loading)   // 加载状态
console.log(productStore.total)     // 总数
console.log(productStore.productCount)  // 计算属性 - 产品数量
```

## API 响应拦截器说明

目前的拦截器假设后端返回的数据格式为：
```typescript
{
  code: 200 | 0,
  data: any,
  message: string
}
```

如果你的后端返回格式不同，需要修改 `src/api/request.ts` 中的拦截器逻辑。

## 配置 API 基础 URL

在 `.env` 和 `.env.production` 文件中配置：
```
VITE_API_BASE_URL=http://localhost:3000/api
```

## 下一步建议

1. **连接真实后端** - 将模拟数据替换为真实 API 调用
2. **添加认证** - 在 request.ts 中实现 token 存储和刷新逻辑
3. **表单验证** - 为各个表单添加规则验证
4. **错误处理** - 优化错误消息显示
5. **加载动画** - 在数据加载时显示加载状态
6. **分页功能** - 添加表格分页支持
7. **搜索过滤** - 为各个页面添加搜索和过滤功能

## 已实现的页面

- ✅ 仪表盘 (Dashboard)
- ✅ 产品管理 (Products) - 完整的 CRUD 功能
- ✅ 页面管理 (Pages) - 完整的 CRUD 功能
- ✅ 视频管理 (Videos) - 完整的 CRUD 功能
- ✅ 系统设置 (Settings) - 设置表单
- ✅ 首页配置 (HomeConfig) - 待完善

## 运行项目

```bash
# 开发模式
npm run dev

# 构建生产版本
npm run build

# 预览生产版本
npm run preview
```
