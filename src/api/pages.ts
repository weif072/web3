import request from './request'

export interface Page {
  id: string | number
  title: string
  slug: string
  content: string
  status: 'published' | 'draft'
  createdAt?: string
  updatedAt?: string
}

// 获取页面列表
export const getPages = (params?: any) => {
  return request.get<any, Page[]>('/pages', { params })
}

// 获取页面详情
export const getPage = (id: string | number) => {
  return request.get<any, Page>(`/pages/${id}`)
}

// 新增页面
export const createPage = (data: Omit<Page, 'id'>) => {
  return request.post<any, Page>('/pages', data)
}

// 编辑页面
export const updatePage = (id: string | number, data: Partial<Page>) => {
  return request.put<any, Page>(`/pages/${id}`, data)
}

// 删除页面
export const deletePage = (id: string | number) => {
  return request.delete(`/pages/${id}`)
}
