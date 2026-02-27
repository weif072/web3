import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getProducts, createProduct, updateProduct, deleteProduct, type Product } from '@/api/products'

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const total = ref(0)

  // 获取产品列表
  const fetchProducts = async (params?: any) => {
    loading.value = true
    try {
      const res = await getProducts(params)
      products.value = (res as any[]) || []
      total.value = (res as any[]).length || 0
      return products.value
    } catch (error) {
      console.error('Failed to fetch products:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  // 添加产品
  const addProduct = async (data: Omit<Product, 'id'>) => {
    try {
      const res = await createProduct(data)
      products.value.push(res)
      return res
    } catch (error) {
      console.error('Failed to create product:', error)
      throw error
    }
  }

  // 编辑产品
  const editProduct = async (id: string | number, data: Partial<Product>) => {
    try {
      await updateProduct(id, data)
      const index = products.value.findIndex((p) => p.id === id)
      if (index !== -1) {
        products.value[index] = { ...products.value[index], ...data } as Product
      }
      return products.value[index]
    } catch (error) {
      console.error('Failed to update product:', error)
      throw error
    }
  }

  // 删除产品
  const removeProduct = async (id: string | number) => {
    try {
      await deleteProduct(id)
      products.value = products.value.filter((p) => p.id !== id)
    } catch (error) {
      console.error('Failed to delete product:', error)
      throw error
    }
  }

  const productCount = computed(() => products.value.length)

  return {
    products,
    loading,
    total,
    productCount,
    fetchProducts,
    addProduct,
    editProduct,
    removeProduct,
  }
})
