<template>
  <div class="products-page">
    <div class="page-container">
      <div class="page-header">
        <h1>精选产品</h1>
        <p>品味优质好茶</p>
      </div>

      <!-- 分类筛选 -->
      <div class="filter-bar">
        <button
          v-for="category in categories"
          :key="category"
          :class="['filter-btn', { active: selectedCategory === category }]"
          @click="selectedCategory = category"
        >
          {{ category }}
        </button>
      </div>

      <!-- 产品网格 -->
      <div v-if="filteredProducts.length > 0" class="products-grid">
        <div v-for="product in filteredProducts" :key="product.id" class="product-item">
          <div class="product-image">
            <img :src="product.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22280%22 height=%22280%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22280%22 height=%22280%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2216%22 fill=%22%23888%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ENo Image%3C/text%3E%3C/svg%3E'" :alt="product.name" />
          </div>
          <h3>{{ product.name }}</h3>
          <p class="desc">{{ product.description }}</p>
          <p class="price">¥{{ product.price }}</p>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-else class="empty">
        <p>暂无产品</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.products-page {
  background: linear-gradient(180deg, #f7f7f3 0%, #fafaf8 100%);
  min-height: 100vh;
}

.page-container {
  max-width: 1320px;
  margin: 0 auto;
  padding: 88px 28px;
}

.page-header {
  text-align: center;
  margin-bottom: 56px;
  position: relative;
}

.page-header h1 {
  font-size: 52px;
  font-weight: 800;
  margin-bottom: 10px;
  color: #000;
  letter-spacing: -1px;
  line-height: 1.2;
}

.page-header p {
  font-size: 15px;
  color: #757575;
  font-weight: 400;
  letter-spacing: 0.5px;
}

.filter-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 42px;
  flex-wrap: wrap;
  justify-content: center;
}

.filter-btn {
  padding: 10px 22px;
  border: 1px solid #ddd;
  background: #fff;
  cursor: pointer;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: 0.3px;
}

.filter-btn:hover {
  border-color: #111;
  color: #111;
  transform: translateY(-1px);
}

.filter-btn.active {
  background: #111;
  color: #fff;
  border-color: #111;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.product-item {
  text-align: left;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
  border-radius: 18px;
  border: 1px solid rgba(0, 0, 0, 0.08);
  background: #fff;
  overflow: hidden;
  padding-bottom: 18px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.04);
}

.product-item:hover {
  transform: translateY(-8px);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.08);
}

.product-image {
  width: 100%;
  aspect-ratio: 1;
  margin-bottom: 16px;
  background: #f5f5f5;
  border-radius: 0;
  overflow: hidden;
  position: relative;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.product-item:hover .product-image img {
  transform: scale(1.08);
}

.product-item h3 {
  font-size: 17px;
  font-weight: 700;
  color: #000;
  margin: 0 16px 8px;
  letter-spacing: 0.2px;
}

.desc {
  font-size: 13px;
  color: #7f7f7f;
  margin: 0 16px 14px;
  line-height: 1.6;
  height: 40px;
  overflow: hidden;
}

.price {
  font-size: 22px;
  font-weight: 800;
  color: #111;
  margin: 0 16px;
  letter-spacing: -0.3px;
}

.empty {
  text-align: center;
  padding: 90px 20px;
  color: #7b7b7b;
  font-size: 16px;
}

/* Responsive */
@media (max-width: 1024px) {
  .page-container {
    padding: 80px 30px;
  }

  .page-header h1 {
    font-size: 42px;
  }

  .products-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 30px;
  }
}

@media (max-width: 768px) {
  .page-container {
    padding: 60px 20px;
  }

  .page-header h1 {
    font-size: 32px;
  }

  .page-header p {
    font-size: 14px;
  }

  .filter-bar {
    margin-bottom: 40px;
  }

  .products-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

  .product-image {
    margin-bottom: 16px;
  }

  .product-item h3 {
    font-size: 14px;
  }

  .price {
    font-size: 18px;
  }
}
</style>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
const selectedCategory = ref('全部')
const categories = ['全部', '热饮', '冷饮', '甜品', '周边']

const products = computed(() => productStore.products || [])

const filteredProducts = computed(() => {
  if (selectedCategory.value === '全部') {
    return products.value
  }
  return products.value.filter(p => p.category === selectedCategory.value)
})

onMounted(() => {
  productStore.fetchProducts().catch(() => {
    ElMessage.warning('产品加载失败')
  })
})
</script>


