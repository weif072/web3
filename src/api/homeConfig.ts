import request from './request'

export interface BrandModule {
  title: string
  content: string
}

export interface HomeBasicInfo {
  heroTitle: string
  heroSubtitle: string
  heroButtonText: string
  heroButtonLink: string
  heroBackgroundType: 'default' | 'image' | 'video'
  heroBackgroundImageUrl: string
  heroVideoUrl: string
  heroVideoPoster: string
  brandModules: BrandModule[]
}

export interface HomeConfig {
  hotProducts: any[]
  newProducts: any[]
  activities: any[]
  basicInfo?: HomeBasicInfo
}

// 获取首页配置
export const getHomeConfig = () => {
  return request.get<any, HomeConfig>('/home-config')
}

export const getHomeBasicInfo = () => {
  return request.get<any, HomeBasicInfo>('/home-config/basic-info')
}

export const updateHomeBasicInfo = (data: HomeBasicInfo) => {
  return request.put('/home-config/basic-info', data)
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
