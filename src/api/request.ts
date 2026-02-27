import axios from 'axios'
import type { AxiosInstance } from 'axios'
import { ElMessage } from 'element-plus'

// 创建 axios 实例
const request: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 10000,
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    // 可以在这里添加 token 到请求头
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 假设 API 返回的数据结构是 { code, data, message }
    const { data } = response
    if (!data) {
      return Promise.reject(new Error('返回数据为空'))
    }
    if (data.code === 200 || data.code === 0) {
      return Object.prototype.hasOwnProperty.call(data, 'data') ? data.data : data
    } else {
      const errorMsg = data.message || '请求失败'
      ElMessage.error(errorMsg)
      return Promise.reject(new Error(errorMsg))
    }
  },
  (error) => {
    if (error.response?.status === 401) {
      ElMessage.error('请先登录')
      // 可以在这里跳转到登录页
    } else if (error.response?.status === 404) {
      ElMessage.error('请求的资源不存在')
    } else if (error.message === 'Network Error') {
      ElMessage.error('网络连接失败，请检查后端服务是否启动')
    } else {
      ElMessage.error(error.message || '网络错误')
    }
    return Promise.reject(error)
  }
)

export default request
