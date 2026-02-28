import { defineStore } from 'pinia'
import { ref } from 'vue'
import {
  type HomeBasicInfo,
  getHomeConfig,
  updateHomeBasicInfo,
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
  const normalizeBrandModules = (modules?: Array<{ title: string; content: string }>) => {
    const list = Array.isArray(modules) ? modules.slice(0, 4) : []
    while (list.length < 4) {
      list.push({ title: '', content: '' })
    }
    return list
  }

  const hotProducts = ref<any[]>([])
  const newProducts = ref<any[]>([])
  const activities = ref<any[]>([])
  const basicInfo = ref<HomeBasicInfo>({
    heroTitle: '一杯好茶',
    heroSubtitle: '用心做好每一杯茶',
    heroButtonText: '浏览产品',
    heroButtonLink: '/web/products',
    heroBackgroundType: 'default',
    heroBackgroundImageUrl: '',
    heroVideoUrl: '',
    heroVideoPoster: '',
    brandModules: normalizeBrandModules([
      { title: '品牌主张', content: '让当代茶饮回归茶本身，以稳定品质传递温和、真实、可持续的生活方式。' },
      { title: '品牌价值观', content: '真材实料、长期主义、诚实沟通，用稳定品质建立长期信任。' },
      { title: '品牌愿景', content: '成为更具东方审美与国际表达力的新式茶饮品牌，让好茶走进更多人的日常。' },
      { title: '市场定位', content: '面向追求质感生活的城市消费者，提供兼具风味层次与空间体验的精品茶饮。' }
    ])
  })
  const loading = ref(false)

  // 获取首页配置
  const fetchHomeConfig = async () => {
    loading.value = true
    try {
      const res = await getHomeConfig()
      hotProducts.value = res.hotProducts || []
      newProducts.value = res.newProducts || []
      activities.value = res.activities || []
      if (res.basicInfo) {
        basicInfo.value = {
          ...basicInfo.value,
          ...res.basicInfo,
          brandModules: normalizeBrandModules(res.basicInfo.brandModules || basicInfo.value.brandModules)
        }
      }
      return res
    } catch (error) {
      console.error('Failed to fetch home config:', error)
      throw error
    } finally {
      loading.value = false
    }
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

  const saveBasicInfo = async (data: HomeBasicInfo) => {
    await updateHomeBasicInfo(data)
    basicInfo.value = {
      ...data,
      brandModules: normalizeBrandModules(data.brandModules || [])
    }
  }

  return {
    hotProducts,
    newProducts,
    activities,
    basicInfo,
    loading,
    fetchHomeConfig,
    addHotProduct,
    editHotProduct,
    removeHotProduct,
    addNewProduct,
    editNewProduct,
    removeNewProduct,
    addActivity,
    editActivity,
    removeActivity,
    saveBasicInfo
  }
})
