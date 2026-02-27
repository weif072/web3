import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface AppState {
  sidebarOpen: boolean
  theme: 'light' | 'dark'
}

export const useAppStore = defineStore('app', () => {
  const sidebarOpen = ref(true)
  const theme = ref<'light' | 'dark'>('light')

  // 切换侧边栏
  const toggleSidebar = () => {
    sidebarOpen.value = !sidebarOpen.value
  }

  // 切换主题
  const setTheme = (newTheme: 'light' | 'dark') => {
    theme.value = newTheme
  }

  return {
    sidebarOpen,
    theme,
    toggleSidebar,
    setTheme,
  }
})
