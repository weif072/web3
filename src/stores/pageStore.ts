import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getPages, createPage, updatePage, deletePage, type Page } from '@/api/pages'

export const usePageStore = defineStore('page', () => {
  const pages = ref<Page[]>([])
  const loading = ref(false)
  const total = ref(0)

  // 获取页面列表
  const fetchPages = async (params?: any) => {
    loading.value = true
    try {
      const res = await getPages(params)
      pages.value = (res as any[]) || []
      total.value = (res as any[]).length || 0
      return pages.value
    } catch (error) {
      console.error('Failed to fetch pages:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  // 添加页面
  const addPage = async (data: Omit<Page, 'id'>) => {
    try {
      const res = await createPage(data)
      pages.value.push(res)
      return res
    } catch (error) {
      console.error('Failed to create page:', error)
      throw error
    }
  }

  // 编辑页面
  const editPage = async (id: string | number, data: Partial<Page>) => {
    try {
      await updatePage(id, data)
      const index = pages.value.findIndex((p) => p.id === id)
      if (index !== -1) {
        pages.value[index] = { ...pages.value[index], ...data } as Page
      }
      return pages.value[index]
    } catch (error) {
      console.error('Failed to update page:', error)
      throw error
    }
  }

  // 删除页面
  const removePage = async (id: string | number) => {
    try {
      await deletePage(id)
      pages.value = pages.value.filter((p) => p.id !== id)
    } catch (error) {
      console.error('Failed to delete page:', error)
      throw error
    }
  }

  const pageCount = computed(() => pages.value.length)

  return {
    pages,
    loading,
    total,
    pageCount,
    fetchPages,
    addPage,
    editPage,
    removePage,
  }
})
