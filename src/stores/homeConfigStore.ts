import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  getHomeConfig,
  createBanner,
  updateBanner,
  deleteBanner,
  createHotProduct,
  updateHotProduct,
  deleteHotProduct,
  createNewProduct,
  updateNewProduct,
  deleteNewProduct,
  createActivity,
  updateActivity,
  deleteActivity
} from '@/api/homeConfig'

export const useHomeConfigStore = defineStore('homeConfig', () => {
  const banners = ref<any[]>([])
  const hotProducts = ref<any[]>([])
  const newProducts = ref<any[]>([])
  const activities = ref<any[]>([])
  const loading = ref(false)

  // 获取首页配置
  const fetchHomeConfig = async () => {
    loading.value = true
    try {
      const res = await getHomeConfig()
      banners.value = res.banners || []
      hotProducts.value = res.hotProducts || []
      newProducts.value = res.newProducts || []
      activities.value = res.activities || []
      return res
    } catch (error) {
      console.error('Failed to fetch home config:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  // Banner CRUD
  const addBanner = async (data: any) => {
    await createBanner(data)
    await fetchHomeConfig()
  }

  const editBanner = async (id: string | number, data: any) => {
    await updateBanner(id, data)
    await fetchHomeConfig()
  }

  const removeBanner = async (id: string | number) => {
    await deleteBanner(id)
    await fetchHomeConfig()
  }

  // 热销产品 CRUD
  const addHotProduct = async (data: any) => {
    await createHotProduct(data)
    await fetchHomeConfig()
  }

  const editHotProduct = async (id: string | number, data: any) => {
    await updateHotProduct(id, data)
    await fetchHomeConfig()
  }

  const removeHotProduct = async (id: string | number) => {
    await deleteHotProduct(id)
    await fetchHomeConfig()
  }

  // 新品 CRUD
  const addNewProduct = async (data: any) => {
    await createNewProduct(data)
    await fetchHomeConfig()
  }

  const editNewProduct = async (id: string | number, data: any) => {
    await updateNewProduct(id, data)
    await fetchHomeConfig()
  }

  const removeNewProduct = async (id: string | number) => {
    await deleteNewProduct(id)
    await fetchHomeConfig()
  }

  // 活动 CRUD
  const addActivity = async (data: any) => {
    await createActivity(data)
    await fetchHomeConfig()
  }

  const editActivity = async (id: string | number, data: any) => {
    await updateActivity(id, data)
    await fetchHomeConfig()
  }

  const removeActivity = async (id: string | number) => {
    await deleteActivity(id)
    await fetchHomeConfig()
  }

  return {
    banners,
    hotProducts,
    newProducts,
    activities,
    loading,
    fetchHomeConfig,
    addBanner,
    editBanner,
    removeBanner,
    addHotProduct,
    editHotProduct,
    removeHotProduct,
    addNewProduct,
    editNewProduct,
    removeNewProduct,
    addActivity,
    editActivity,
    removeActivity
  }
})
