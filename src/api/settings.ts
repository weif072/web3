import request from './request'

export interface Settings {
  siteName: string
  siteDescription: string
  contactEmail: string
  contactPhone: string
  siteUrl: string
  icpNumber?: string
}

// 获取设置
export const getSettings = () => {
  return request.get<any, Settings>('/settings')
}

// 更新设置
export const updateSettings = (data: Settings) => {
  return request.put<any, Settings>('/settings', data)
}
