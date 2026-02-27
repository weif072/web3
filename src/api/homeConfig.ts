import request from './request'

export interface HomeConfig {
  banners: any[]
  hotProducts: any[]
  newProducts: any[]
  activities: any[]
  basicInfo?: any
}

// 获取首页配置
export const getHomeConfig = () => {
  return request.get<any, HomeConfig>('/home-config')
}

// Banner 管理
export const createBanner = (data: any) => {
  return request.post('/home-config/banners', data)
}

export const updateBanner = (id: string | number, data: any) => {
  return request.put(`/home-config/banners/${id}`, data)
}

export const deleteBanner = (id: string | number) => {
  return request.delete(`/home-config/banners/${id}`)
}

// 热销产品
export const createHotProduct = (data: any) => {
  return request.post('/home-config/hot-products', data)
}

export const updateHotProduct = (id: string | number, data: any) => {
  return request.put(`/home-config/hot-products/${id}`, data)
}

export const deleteHotProduct = (id: string | number) => {
  return request.delete(`/home-config/hot-products/${id}`)
}

// 新品
export const createNewProduct = (data: any) => {
  return request.post('/home-config/new-products', data)
}

export const updateNewProduct = (id: string | number, data: any) => {
  return request.put(`/home-config/new-products/${id}`, data)
}

export const deleteNewProduct = (id: string | number) => {
  return request.delete(`/home-config/new-products/${id}`)
}

// 活动
export const createActivity = (data: any) => {
  return request.post('/home-config/activities', data)
}

export const updateActivity = (id: string | number, data: any) => {
  return request.put(`/home-config/activities/${id}`, data)
}

export const deleteActivity = (id: string | number) => {
  return request.delete(`/home-config/activities/${id}`)
}
