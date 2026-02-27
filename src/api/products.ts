import request from './request'

export interface Product {
  id: string | number
  name: string
  price: number
  status: '上架' | '下架'
  description?: string
  image?: string
  category?: string
}

// 获取产品列表
export const getProducts = (params?: any) => {
  return request.get<any, Product[]>('/products', { params })
}

// 获取产品详情
export const getProduct = (id: string | number) => {
  return request.get<any, Product>(`/products/${id}`)
}

// 新增产品
export const createProduct = (data: Omit<Product, 'id'>) => {
  return request.post<any, Product>('/products', data)
}

// 编辑产品
export const updateProduct = (id: string | number, data: Partial<Product>) => {
  return request.put<any, Product>(`/products/${id}`, data)
}

// 删除产品
export const deleteProduct = (id: string | number) => {
  return request.delete(`/products/${id}`)
}
