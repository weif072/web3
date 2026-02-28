<template>
  <div class="products-page">
    <div class="page-container">
      <section class="series-section" v-if="seriesGroups.length > 0">
        <div class="series-layout">
          <aside class="series-sidebar">
            <h2>产品系列</h2>
            <button
              v-for="group in seriesGroups"
              :key="`series-${group.name}`"
              :class="['series-btn', { active: selectedSeriesName === group.name }]"
              @click="selectedSeriesName = group.name"
            >
              <span class="name">{{ group.name }}</span>
            </button>
          </aside>

          <div class="series-content">
            <article
              v-for="item in activeSeriesItems"
              :key="item.id"
              class="product-row"
            >
              <div class="product-media">
                <img
                  :src="item.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22760%22 height=%22540%22%3E%3Crect fill=%22%23efe8d9%22 width=%22760%22 height=%22540%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2226%22 fill=%22%238d826f%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ESeries Preview%3C/text%3E%3C/svg%3E'"
                  :alt="item.name || item.productName"
                />
              </div>
              <div class="product-info">
                <h3>{{ item.name || item.productName }}</h3>
                <p>{{ getDisplayDescription(item.description) }}</p>
              </div>
            </article>

            <div v-if="activeSeriesItems.length === 0" class="empty-in-series">
              <p>该系列暂无产品</p>
            </div>
          </div>
        </div>
      </section>

      <div v-else class="empty">
        <p>暂无产品</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Noto+Serif+SC:wght@400;500;600;700&family=Cormorant+Garamond:wght@400;500&display=swap');

.products-page {
  --bg-main: #f4f0e6;
  --bg-soft: #ede6d7;
  --bg-card: #fffdf8;
  --text-main: #2f2a22;
  --text-soft: #6f6658;
  --accent: #7f8f77;
  --accent-soft: #9aaa90;
  --line: rgba(127, 143, 119, 0.28);

  background: var(--bg-main);
  min-height: 100vh;
  color: var(--text-main);
  font-family: 'Noto Serif SC', 'Source Han Serif CN', serif;
}

.page-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 64px 32px 80px;
}

.series-section {
  margin-bottom: 20px;
  width: 100%;
  padding: 0;
}

.series-layout {
  display: grid;
  grid-template-columns: 250px 1fr;
  gap: 36px;
  align-items: start;
  margin: 0 auto;
  padding: 0;
}

.series-sidebar {
  padding: 14px 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.series-sidebar h2 {
  margin: 0 0 20px;
  font-size: 56px;
  font-weight: 400;
  letter-spacing: 0.08em;
  color: var(--text-main);
  line-height: 1.1;
  font-family: 'Noto Serif SC', serif;
}

.series-btn {
  width: 100%;
  text-align: left;
  border: 0;
  background: transparent;
  color: var(--text-soft);
  padding: 8px 0;
  cursor: pointer;
  font-size: 36px;
  letter-spacing: 0.06em;
  font-weight: 400;
  transition: color 0.24s ease;
  font-family: 'Noto Serif SC', serif;
  line-height: 1.2;
}

.series-btn .name {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  text-align: left;
  width: 100%;
}

.series-btn:hover {
  color: var(--accent-dark);
}

.series-btn.active {
  color: #0b2b4f;
}

.series-content {
  display: flex;
  flex-direction: column;
  gap: 26px;
}

.product-row {
  display: grid;
  grid-template-columns: minmax(260px, 420px) 1fr;
  gap: 24px;
  align-items: stretch;
  background: transparent;
  min-height: 300px;
}

.product-media {
  padding: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  background: transparent;
}

.product-media img {
  width: min(100%, 380px);
  height: auto;
  max-height: 320px;
  object-fit: contain;
}

.product-info {
  padding: 28px 22px;
}

.product-info h3 {
  margin: 0 0 14px;
  font-size: 38px;
  font-weight: 400;
  color: #0b2b4f;
  letter-spacing: 0.06em;
  line-height: 1.2;
}

.product-info p {
  margin: 0;
  max-width: 640px;
  font-size: 26px;
  line-height: 1.7;
  color: var(--text-soft);
  letter-spacing: 0.01em;
}

.empty {
  text-align: center;
  padding: 90px 20px;
  color: var(--text-soft);
  font-size: 16px;
}

.empty-in-series {
  padding: 40px 16px;
  text-align: center;
  color: var(--text-soft);
}

/* Responsive */
@media (max-width: 1024px) {
  .page-container {
    padding: 72px 24px;
  }

  .series-layout {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .series-sidebar {
    padding: 0;
  }

  .series-sidebar h2 {
    font-size: 40px;
    margin-bottom: 14px;
  }

  .series-btn {
    font-size: 24px;
  }

  .product-row {
    grid-template-columns: 1fr;
    min-height: auto;
  }

  .product-media {
    border-right: 0;
  }

  .product-info h3 {
    font-size: 30px;
  }

  .product-info p {
    font-size: 20px;
  }
}

@media (max-width: 768px) {
  .page-container {
    padding: 56px 20px 68px;
  }

  .series-layout {
    gap: 20px;
  }

  .series-sidebar h2 {
    font-size: 34px;
  }

  .series-btn {
    font-size: 20px;
  }

  .product-row {
    gap: 0;
  }

  .product-media img {
    max-height: 260px;
  }

  .product-info {
    padding: 22px 16px;
  }

  .product-info h3 {
    font-size: 24px;
    margin-bottom: 10px;
  }

  .product-info p {
    font-size: 14px;
    line-height: 1.75;
  }
}
</style>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { useProductStore } from '@/stores/productStore'

const productStore = useProductStore()
const selectedSeriesName = ref('')
const DESCRIPTION_LIMIT = 64

const products = computed(() => productStore.products || [])
const getSeriesName = (product: any) => {
  if (product?.category) {
    return product.category
  }

  const name = product?.name || product?.productName || '成品系列'
  const splitMark = ['（', '(', '·', '-', ' '].find(mark => name.includes(mark))
  return splitMark ? name.split(splitMark)[0] : name
}

const seriesGroups = computed(() => {
  const map = new Map<string, any[]>()

  products.value.forEach((product) => {
    const key = getSeriesName(product)
    if (!map.has(key)) {
      map.set(key, [])
    }
    map.get(key)?.push(product)
  })

  return Array.from(map.entries()).map(([name, items]) => ({ name, items }))
})

const activeSeriesGroup = computed(() => {
  return seriesGroups.value.find(group => group.name === selectedSeriesName.value) || seriesGroups.value[0]
})

const activeSeriesItems = computed(() => {
  return activeSeriesGroup.value?.items || []
})

const getDisplayDescription = (description?: string) => {
  const fallback = '甄选优质原料，呈现层次分明的口感体验。'
  const text = (description || fallback).trim()
  if (text.length <= DESCRIPTION_LIMIT) {
    return text
  }
  return `${text.slice(0, DESCRIPTION_LIMIT)}…`
}

watch(seriesGroups, (groups) => {
  if (groups.length === 0) {
    selectedSeriesName.value = ''
    return
  }

  const hasSeries = groups.some(group => group.name === selectedSeriesName.value)
  if (!hasSeries) {
    const firstGroup = groups[0]
    if (firstGroup) {
      selectedSeriesName.value = firstGroup.name
    }
  }
}, { immediate: true })

onMounted(() => {
  productStore.fetchProducts().catch(() => {
    ElMessage.warning('产品加载失败')
  })
})
</script>


