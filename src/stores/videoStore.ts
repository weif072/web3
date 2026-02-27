import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getVideos, createVideo, updateVideo, deleteVideo, type Video } from '@/api/videos'

export const useVideoStore = defineStore('video', () => {
  const videos = ref<Video[]>([])
  const loading = ref(false)
  const total = ref(0)

  // 获取视频列表
  const fetchVideos = async (params?: any) => {
    loading.value = true
    try {
      const res = await getVideos(params)
      videos.value = (res as any[]) || []
      total.value = (res as any[]).length || 0
      return videos.value
    } catch (error) {
      console.error('Failed to fetch videos:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  // 添加视频
  const addVideo = async (data: Omit<Video, 'id'>) => {
    try {
      const res = await createVideo(data)
      videos.value.push(res)
      return res
    } catch (error) {
      console.error('Failed to create video:', error)
      throw error
    }
  }

  // 编辑视频
  const editVideo = async (id: string | number, data: Partial<Video>) => {
    try {
      await updateVideo(id, data)
      const index = videos.value.findIndex((v) => v.id === id)
      if (index !== -1) {
        videos.value[index] = { ...videos.value[index], ...data } as Video
      }
      return videos.value[index]
    } catch (error) {
      console.error('Failed to update video:', error)
      throw error
    }
  }

  // 删除视频
  const removeVideo = async (id: string | number) => {
    try {
      await deleteVideo(id)
      videos.value = videos.value.filter((v) => v.id !== id)
    } catch (error) {
      console.error('Failed to delete video:', error)
      throw error
    }
  }

  const videoCount = computed(() => videos.value.length)

  return {
    videos,
    loading,
    total,
    videoCount,
    fetchVideos,
    addVideo,
    editVideo,
    removeVideo,
  }
})
