import request from './request'

export interface Video {
  id: string | number
  title: string
  url: string
  thumbnail?: string
  description?: string
  duration?: number
  status: 'published' | 'draft'
  createdAt?: string
}

// 获取视频列表
export const getVideos = (params?: any) => {
  return request.get<any, Video[]>('/videos', { params })
}

// 获取视频详情
export const getVideo = (id: string | number) => {
  return request.get<any, Video>(`/videos/${id}`)
}

// 新增视频
export const createVideo = (data: Omit<Video, 'id'>) => {
  return request.post<any, Video>('/videos', data)
}

// 编辑视频
export const updateVideo = (id: string | number, data: Partial<Video>) => {
  return request.put<any, Video>(`/videos/${id}`, data)
}

// 删除视频
export const deleteVideo = (id: string | number) => {
  return request.delete(`/videos/${id}`)
}
