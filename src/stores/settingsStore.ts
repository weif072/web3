import { defineStore } from 'pinia'
import { reactive } from 'vue'
import { getSettings, updateSettings, type Settings } from '@/api/settings'

export const useSettingsStore = defineStore('settings', () => {
  const settings = reactive<Settings>({
    siteName: '',
    siteDescription: '',
    contactEmail: '',
    contactPhone: '',
    siteUrl: '',
    icpNumber: ''
  })

  // 获取设置
  const fetchSettings = async () => {
    try {
      const res = await getSettings()
      Object.assign(settings, res)
      return res
    } catch (error) {
      console.error('Failed to fetch settings:', error)
      throw error
    }
  }

  // 保存设置
  const saveSettings = async (data: Partial<Settings>) => {
    try {
      await updateSettings({ ...settings, ...data })
      Object.assign(settings, data)
    } catch (error) {
      console.error('Failed to save settings:', error)
      throw error
    }
  }

  return {
    settings,
    fetchSettings,
    saveSettings
  }
})
