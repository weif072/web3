<template>
  <div class="home-page">
    <!-- Hero Banner -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-text">
          <p class="hero-kicker">新中式茶饮品牌</p>
          <h1>一杯好茶</h1>
          <p>用心做好每一杯茶</p>
          <router-link to="/web/products" class="hero-btn">浏览产品</router-link>
        </div>
        <div class="hero-image">
          <img
            :src="banners[0]?.imageUrl || banners[0]?.image_url || 'data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'600\' height=\'500\'%3E%3Crect fill=\'%23f5f5f5\' width=\'600\' height=\'500\'/%3E%3Ctext x=\'50%25\' y=\'50%25\' font-size=\'24\' fill=\'%23999\' text-anchor=\'middle\' dominant-baseline=\'middle\'%3EFeatured Product%3C/text%3E%3C/svg%3E'"
            :alt="banners[0]?.title || 'Featured'"
          />
        </div>
      </div>
    </section>

    <!-- 热销产品 -->
    <section class="featured-section">
      <div class="section-header">
        <div>
          <h2>热销产品</h2>
          <p class="section-sub">本季热度最高的人气单品</p>
        </div>
        <router-link to="/web/products" class="view-all">查看全部 →</router-link>
      </div>
      <div class="products-carousel">
        <div v-for="product in hotProducts.slice(0, 4)" :key="product.id" class="product-card">
          <div class="product-image">
            <img :src="product.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22250%22 height=%22250%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22250%22 height=%22250%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2216%22 fill=%22%23888%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ENo Image%3C/text%3E%3C/svg%3E'" :alt="product.name || product.productName" />
          </div>
          <h3>{{ product.name || product.productName }}</h3>
          <p class="price">¥{{ product.price }}</p>
        </div>
      </div>
    </section>

    <!-- 新品推荐 -->
    <section class="new-products-section">
      <div class="section-header">
        <div>
          <h2>新品上市</h2>
          <p class="section-sub">每月上新，限定风味优先尝鲜</p>
        </div>
      </div>
      <div class="new-products-grid">
        <div v-for="product in newProducts.slice(0, 3)" :key="product.id" class="new-product-item">
          <div class="product-image">
            <img :src="product.image || 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22300%22%3E%3Crect fill=%22%23f0f0f0%22 width=%22300%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2218%22 fill=%22%23888%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22%3ENew Product%3C/text%3E%3C/svg%3E'" :alt="product.name || product.productName" />
            <span class="badge">NEW</span>
          </div>
          <div class="product-info">
            <h3>{{ product.name || product.productName }}</h3>
            <p>{{ formatDate(product.launchDate || product.launch_date) }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 活动信息 -->
    <section class="activities-section" v-if="activities.length > 0">
      <div class="section-header">
        <div>
          <h2>进行中的活动</h2>
          <p class="section-sub">品牌活动与会员福利</p>
        </div>
      </div>
      <div class="activities-list">
        <div v-for="activity in activities.slice(0, 3)" :key="activity.id" class="activity-card">
          <h3>{{ activity.title }}</h3>
          <p>{{ activity.description }}</p>
          <p class="date">{{ formatDate(activity.startDate || activity.start_date) }} - {{ formatDate(activity.endDate || activity.end_date) }}</p>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="cta-section">
      <div class="cta-content">
        <h2>加入我们</h2>
        <p>寻求有志之士加盟，共同打造茶饮梦想</p>
        <router-link to="/web/about" class="cta-btn">咨询加盟</router-link>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useHomeConfigStore } from '@/stores/homeConfigStore'

const homeConfigStore = useHomeConfigStore()
const banners = ref<any[]>([])
const hotProducts = ref<any[]>([])
const newProducts = ref<any[]>([])
const activities = ref<any[]>([])

const formatDate = (date: string) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('zh-CN')
}

onMounted(() => {
  homeConfigStore.fetchHomeConfig()
    .then(() => {
      banners.value = homeConfigStore.banners || []
      hotProducts.value = homeConfigStore.hotProducts || []
      newProducts.value = homeConfigStore.newProducts || []
      activities.value = homeConfigStore.activities || []
    })
    .catch(() => {
      ElMessage.warning('加载首页内容失败')
    })
})
</script>

<style scoped>
.home-page {
  width: 100%;
  background: #f7f7f3;
  overflow-x: hidden;
}

/* Hero Section */
.hero-section {
  background: radial-gradient(circle at 15% 15%, #2a2a2a 0%, #141414 38%, #0b0b0b 100%);
  padding: 110px 40px 96px;
  position: relative;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -5%;
  width: 540px;
  height: 540px;
  background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.hero-content {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 84px;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-kicker {
  display: inline-flex;
  padding: 6px 14px;
  border: 1px solid rgba(255, 255, 255, 0.24);
  border-radius: 999px;
  font-size: 12px;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  margin-bottom: 20px;
  color: rgba(255, 255, 255, 0.78);
}

.hero-text h1 {
  font-size: 76px;
  font-weight: 800;
  margin-bottom: 16px;
  color: #fff;
  line-height: 1.1;
  letter-spacing: -1px;
}

.hero-text p {
  font-size: 19px;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 42px;
  font-weight: 300;
  line-height: 1.6;
}

.hero-btn {
  display: inline-block;
  background: #fff;
  color: #000;
  padding: 16px 48px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  border-radius: 999px;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: 1px;
  position: relative;
}

.hero-btn:hover {
  background: #fff;
  transform: translateY(-2px) scale(1.02);
}

.hero-image {
  position: relative;
}

.hero-image img {
  width: 100%;
  height: auto;
  border-radius: 24px;
  box-shadow: 0 34px 90px rgba(0, 0, 0, 0.38);
  border: 1px solid rgba(255, 255, 255, 0.16);
}

/* Main Sections */
.featured-section,
.new-products-section,
.activities-section {
  padding: 92px 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.new-products-section {
  background: #f2f2ec;
  border-radius: 28px;
}

.activities-section {
  background: #fff;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 54px;
  position: relative;
}

.section-header::after {
  content: '';
  position: absolute;
  bottom: -20px;
  left: 0;
  width: 72px;
  height: 2px;
  background: #000;
}

.section-sub {
  margin: 10px 0 0;
  color: #747474;
  font-size: 14px;
  font-weight: 400;
}

.section-header h2 {
  font-size: 46px;
  font-weight: 800;
  color: #000;
  margin: 0;
  line-height: 1.2;
}

.view-all {
  color: #666;
  text-decoration: none;
  font-size: 14px;
  transition: all 0.3s;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.view-all:hover {
  color: #000;
  transform: translateX(4px);
}

/* Products Carousel */
.products-carousel {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 26px;
}

.product-card,
.new-product-item,
.activity-card {
  background: #fff;
  border: 1px solid rgba(0, 0, 0, 0.08);
  border-radius: 18px;
  overflow: hidden;
  box-shadow: 0 12px 28px rgba(0, 0, 0, 0.04);
}

.product-card {
  text-align: center;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-12px);
}

.product-image {
  width: 100%;
  aspect-ratio: 1;
  margin-bottom: 24px;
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

.product-card:hover .product-image img {
  transform: scale(1.08);
}

.product-card h3 {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 8px;
  color: #000;
  letter-spacing: 0.3px;
}

.price {
  font-size: 20px;
  font-weight: 800;
  color: #000;
  margin: 0;
  letter-spacing: -0.5px;
}

/* New Products Section */
.new-products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 50px;
}

.new-product-item {
  text-align: center;
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.new-product-item:hover {
  transform: translateY(-8px);
}

.new-product-item .product-image {
  position: relative;
  margin-bottom: 28px;
  background: #fff;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.badge {
  position: absolute;
  top: 16px;
  right: 16px;
  background: #000;
  color: #fff;
  padding: 8px 16px;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}

.product-info h3 {
  font-size: 20px;
  font-weight: 700;
  color: #000;
  margin-bottom: 8px;
  letter-spacing: 0.3px;
}

.product-info p {
  font-size: 13px;
  color: #999;
  font-weight: 500;
}

/* Banners Section */
.banners-section {
  padding: 60px 40px;
  background: #fff;
}

.banners-container {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 50px;
}

.banner-item {
  position: relative;
  height: 450px;
  overflow: hidden;
  border-radius: 0;
  background: #f5f5f5;
}

.banner-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.banner-item:hover img {
  transform: scale(1.05);
}

.banner-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.4) 50%, transparent 100%);
  color: #fff;
  padding: 50px 40px 40px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  height: 100%;
}

.banner-overlay h3 {
  font-size: 28px;
  font-weight: 800;
  margin: 0 0 12px 0;
  letter-spacing: -0.5px;
}

.banner-overlay p {
  font-size: 14px;
  margin: 0 0 24px 0;
  color: rgba(255, 255, 255, 0.9);
  font-weight: 300;
}

.btn {
  display: inline-block;
  background: #fff;
  color: #000;
  padding: 12px 28px;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
  border-radius: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  width: fit-content;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

.btn:hover {
  background: #f5f5f5;
  transform: translateX(4px);
}

.btn-small {
  padding: 10px 20px;
  font-size: 11px;
}

/* Activities Section */
.activities-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.activity-card {
  background: #fff;
  padding: 40px;
  border-radius: 0;
  border-left: 4px solid #000;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border-top: 1px solid #e8e8e8;
  border-right: 1px solid #e8e8e8;
  border-bottom: 1px solid #e8e8e8;
}

.activity-card:hover {
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
  transform: translateY(-6px);
}

.activity-card h3 {
  font-size: 18px;
  font-weight: 700;
  color: #000;
  margin-bottom: 16px;
  margin-top: 0;
  letter-spacing: 0.3px;
}

.activity-card p {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 12px;
  font-weight: 400;
}

.activity-card .date {
  color: #999;
  font-size: 12px;
  font-weight: 600;
}

/* CTA Section */
.cta-section {
  background: linear-gradient(135deg, #000 0%, #1a1a1a 100%);
  padding: 120px 40px;
  text-align: center;
  color: #fff;
  position: relative;
  overflow: hidden;
}

.cta-section::after {
  content: '';
  position: absolute;
  top: -50%;
  left: -10%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.cta-content {
  max-width: 700px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.cta-section h2 {
  font-size: 56px;
  font-weight: 800;
  margin-bottom: 24px;
  line-height: 1.2;
  letter-spacing: -1px;
}

.cta-section p {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 48px;
  font-weight: 300;
  line-height: 1.6;
}

.cta-btn {
  display: inline-block;
  background: #fff;
  color: #000;
  padding: 16px 48px;
  text-decoration: none;
  font-size: 14px;
  font-weight: 700;
  border-radius: 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: 1px;
  text-transform: uppercase;
  position: relative;
}

.cta-btn:hover {
  background: #f5f5f5;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 1024px) {
  .hero-section {
    padding: 80px 30px;
  }

  .hero-content {
    gap: 60px;
  }

  .hero-text h1 {
    font-size: 52px;
  }

  .section-header h2 {
    font-size: 32px;
  }

  .products-carousel,
  .new-products-grid,
  .activities-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 60px 20px;
  }

  .hero-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  .hero-text h1 {
    font-size: 36px;
  }

  .hero-text p {
    font-size: 16px;
  }

  .featured-section,
  .new-products-section,
  .activities-section,
  .banners-section,
  .cta-section {
    padding: 60px 20px;
  }

  .section-header h2 {
    font-size: 28px;
  }

  .products-carousel,
  .new-products-grid,
  .activities-list,
  .banners-container {
    grid-template-columns: 1fr;
  }

  .cta-section h2 {
    font-size: 36px;
  }
}
</style>
