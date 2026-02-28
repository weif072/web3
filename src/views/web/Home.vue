<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section" :class="{ 'hero-section--with-media': hasHeroBackgroundMedia }">
      <div class="hero-bg-media" v-if="resolvedHeroBackgroundType === 'image' && heroBackgroundImageUrl">
        <img :src="heroBackgroundImageUrl" alt="Hero Background" />
      </div>
      <div class="hero-bg-media" v-else-if="resolvedHeroBackgroundType === 'video' && heroVideoUrl">
        <video :src="heroVideoUrl" :poster="heroVideoPoster" autoplay muted loop playsinline></video>
      </div>
      <div class="hero-bg-overlay" v-if="hasHeroBackgroundMedia"></div>

      <div class="hero-content">
        <div class="hero-text">
          <h1>{{ heroTitle }}</h1>
          <p>{{ heroSubtitle }}</p>
          <router-link :to="heroButtonLink" class="hero-btn">{{ heroButtonText }}</router-link>
        </div>
      </div>
    </section>

    <div class="gold-divider"></div>

    <!-- 品牌介绍 -->
    <section class="brand-section">
      <div class="section-header">
        <div>
          <h2>品牌介绍</h2>
          <p class="section-sub">围绕品牌主张、价值观、愿景与定位构建清晰的品牌表达。</p>
        </div>
        <router-link to="/web/about" class="view-all">了解品牌 →</router-link>
      </div>
      <div class="brand-values-grid">
        <article v-for="(module, index) in brandModules" :key="`brand-module-${index}`" class="brand-value-card">
          <h3>{{ module.title }}</h3>
          <p>{{ module.content }}</p>
        </article>
      </div>
    </section>

    <div class="gold-divider"></div>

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

    <div class="gold-divider" v-if="activities.length > 0"></div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useHomeConfigStore } from '@/stores/homeConfigStore'

const homeConfigStore = useHomeConfigStore()
const activities = ref<any[]>([])

const basicInfo = computed(() => homeConfigStore.basicInfo)
const brandModules = computed(() => basicInfo.value?.brandModules || [])
const heroBackgroundType = computed(() => basicInfo.value?.heroBackgroundType || 'default')
const heroBackgroundImageUrl = computed(() => basicInfo.value?.heroBackgroundImageUrl || '')
const heroVideoUrl = computed(() => basicInfo.value?.heroVideoUrl || '')
const heroVideoPoster = computed(() => basicInfo.value?.heroVideoPoster || '')
const heroTitle = computed(() => basicInfo.value?.heroTitle || '一杯好茶')
const heroSubtitle = computed(() => basicInfo.value?.heroSubtitle || '用心做好每一杯茶')
const heroButtonText = computed(() => basicInfo.value?.heroButtonText || '浏览产品')
const heroButtonLink = computed(() => basicInfo.value?.heroButtonLink || '/web/products')
const resolvedHeroBackgroundType = computed<'default' | 'image' | 'video'>(() => {
  if (heroBackgroundType.value === 'image' && heroBackgroundImageUrl.value) return 'image'
  if (heroBackgroundType.value === 'video' && heroVideoUrl.value) return 'video'

  if (heroBackgroundImageUrl.value) return 'image'
  if (heroVideoUrl.value) return 'video'
  return 'default'
})
const hasHeroBackgroundMedia = computed(() => {
  if (resolvedHeroBackgroundType.value === 'image') return !!heroBackgroundImageUrl.value
  if (resolvedHeroBackgroundType.value === 'video') return !!heroVideoUrl.value
  return false
})

const formatDate = (date: string) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('zh-CN')
}

onMounted(() => {
  homeConfigStore.fetchHomeConfig()
    .then(() => {
      activities.value = homeConfigStore.activities || []
    })
    .catch(() => {
      ElMessage.warning('加载首页内容失败')
    })
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&display=swap');

.home-page {
  --gold: #7f8f77;
  --gold-light: #9aaa90;
  --gold-dark: #5f6f57;
  --gold-gradient: linear-gradient(90deg, transparent, #7f8f77, transparent);
  --bg-main: #f4f0e6;
  --bg-secondary: #ede6d7;
  --bg-card: #fffdf8;
  --text-primary: #2f2a22;
  --text-secondary: #6f6658;
  --text-muted: #8d826f;
  --border-gold: rgba(127, 143, 119, 0.28);
  --border-gold-hover: rgba(127, 143, 119, 0.55);
  --border-divider: rgba(47, 42, 34, 0.08);

  width: 100%;
  background: var(--bg-main);
  overflow-x: hidden;
  color: var(--text-primary);
  font-family: 'Noto Serif SC', 'Source Han Serif CN', 'STSong', serif;
}

.gold-divider {
  width: 100%;
  height: 1px;
  background: linear-gradient(90deg, transparent 0%, rgba(127,143,119,0.38) 30%, rgba(127,143,119,0.38) 70%, transparent 100%);
}

.hero-section {
  background:
    radial-gradient(ellipse at 18% 44%, rgba(127, 143, 119, 0.18) 0%, transparent 60%),
    radial-gradient(ellipse at 82% 18%, rgba(179, 139, 89, 0.14) 0%, transparent 55%),
    linear-gradient(160deg, #faf7ef 0%, #f2ebdd 48%, #ece4d4 100%);
  padding: 132px 40px 110px;
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--border-gold);
}

.hero-section--with-media {
  background: #1f1b15;
}

.hero-bg-media {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.hero-bg-media img,
.hero-bg-media video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hero-bg-overlay {
  position: absolute;
  inset: 0;
  z-index: 0;
  background: linear-gradient(110deg, rgba(20, 18, 14, 0.62) 0%, rgba(20, 18, 14, 0.35) 40%, rgba(20, 18, 14, 0.5) 100%);
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 16%;
  right: 10%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(127, 143, 119, 0.16) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.hero-section::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(127, 143, 119, 0.45), transparent);
}

.hero-content {
  max-width: 1400px;
  margin: 0 auto;
  display: block;
  align-items: center;
  position: relative;
  z-index: 1;
}

.hero-text {
  max-width: 760px;
}

.hero-text h1 {
  font-size: clamp(52px, 6vw, 80px);
  font-weight: 300;
  margin-bottom: 20px;
  color: var(--text-primary);
  line-height: 1.2;
  letter-spacing: 0.12em;
  font-family: 'Noto Serif SC', serif;
}

.hero-text p {
  font-size: 16px;
  color: var(--text-secondary);
  margin-bottom: 44px;
  font-weight: 300;
  line-height: 1.8;
  letter-spacing: 0.08em;
}

.hero-btn {
  display: inline-block;
  background: transparent;
  color: var(--gold);
  padding: 14px 48px;
  text-decoration: none;
  font-size: 12px;
  font-weight: 400;
  border-radius: 0;
  border: 1px solid var(--gold);
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  letter-spacing: 0.3em;
  font-family: 'Cinzel', serif;
  position: relative;
  overflow: hidden;
  z-index: 1;
}

.hero-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: var(--gold);
  transition: left 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  z-index: -1;
}

.hero-btn:hover {
  color: #f8f4ec;
  transform: none;
}

.hero-btn:hover::before {
  left: 0;
}

.brand-section {
  padding: 92px 40px;
  max-width: 1400px;
  margin: 0 auto;
}

.brand-values-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-top: 18px;
}

.brand-value-card {
  background: var(--bg-card);
  border: 1px solid var(--border-gold);
  padding: 34px 28px;
  transition: all 0.3s ease;
}

.brand-value-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 14px 28px rgba(56, 48, 38, 0.12);
  border-color: var(--border-gold-hover);
}

.brand-value-card h3 {
  margin: 0 0 10px;
  font-size: 24px;
  font-weight: 400;
  color: var(--text-primary);
  letter-spacing: 0.06em;
}

.brand-value-card p {
  margin: 0;
  font-size: 15px;
  color: var(--text-secondary);
  line-height: 1.95;
}

.activities-section {
  background: var(--bg-main);
  padding: 92px 40px;
  max-width: 1400px;
  margin: 0 auto;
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
  width: 60px;
  height: 1px;
  background: linear-gradient(90deg, var(--gold), transparent);
}

.section-sub {
  margin: 10px 0 0;
  color: var(--text-muted);
  font-size: 13px;
  font-weight: 300;
  letter-spacing: 0.05em;
}

.section-header h2 {
  font-size: 42px;
  font-weight: 300;
  color: var(--text-primary);
  margin: 0;
  line-height: 1.3;
  letter-spacing: 0.1em;
  font-family: 'Noto Serif SC', serif;
}

.view-all {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 12px;
  transition: all 0.3s;
  font-weight: 400;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  font-family: 'Cinzel', serif;
  border-bottom: 1px solid var(--border-gold);
  padding-bottom: 4px;
}

.view-all:hover {
  color: var(--gold);
  transform: translateX(4px);
  border-bottom-color: var(--gold);
}

.new-products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 50px;
}

.activities-list {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
}

.product-card {
  background: var(--bg-card);
  border: 1px solid var(--border-gold);
  border-radius: 0;
  overflow: hidden;
  box-shadow: none;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  cursor: pointer;
  position: relative;
}

.product-card::after {
  content: '';
  position: absolute;
  top: -1px;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, var(--gold), transparent);
  transform: scaleX(0);
  transition: transform 0.4s ease;
}

.product-card:hover {
  border-color: var(--border-gold-hover);
  transform: translateY(-5px);
  box-shadow: 0 18px 34px rgba(56, 48, 38, 0.13);
}

.product-card:hover::after {
  transform: scaleX(1);
}

.product-image {
  width: 100%;
  aspect-ratio: 1;
  margin-bottom: 20px;
  background: #f3eddf;
  border-radius: 0;
  overflow: hidden;
  position: relative;
  border-bottom: 1px solid var(--border-gold);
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

.card-info {
  padding: 20px 16px 24px;
  border-top: 1px solid var(--border-gold);
}

.product-card h3 {
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 8px;
  color: var(--text-primary);
  letter-spacing: 0.08em;
  font-family: 'Noto Serif SC', serif;
  padding: 0 16px;
}

.price {
  font-size: 18px;
  font-weight: 400;
  color: var(--gold);
  margin: 0;
  letter-spacing: 0.05em;
  font-family: 'Cormorant Garamond', serif;
}

.new-product-item {
  background: var(--bg-card);
  border: 1px solid var(--border-gold);
  border-radius: 0;
  text-align: center;
  transition: transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94),
              border-color 0.3s;
  overflow: hidden;
}

.new-product-item:hover {
  transform: translateY(-5px);
  border-color: var(--border-gold-hover);
}

.new-product-item .product-image {
  position: relative;
  margin-bottom: 0;
  background: var(--bg-secondary);
  box-shadow: none;
  border-bottom: 1px solid var(--border-gold);
}

.badge {
  position: absolute;
  top: 14px;
  right: 14px;
  background: var(--gold);
  color: #0d0d0b;
  padding: 6px 12px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  font-family: 'Cinzel', serif;
}

.product-info {
  padding: 20px 20px 24px;
}

.product-info h3 {
  font-size: 18px;
  font-weight: 300;
  color: var(--text-primary);
  margin-bottom: 8px;
  letter-spacing: 0.08em;
  font-family: 'Noto Serif SC', serif;
}

.product-info p {
  font-size: 12px;
  color: var(--text-muted);
  font-weight: 300;
  letter-spacing: 0.05em;
}

.activity-card {
  background: var(--bg-card);
  padding: 36px;
  border-radius: 0;
  border-left: 2px solid var(--gold);
  border-top: 1px solid var(--border-gold);
  border-right: 1px solid var(--border-gold);
  border-bottom: 1px solid var(--border-gold);
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.activity-card:hover {
  box-shadow: 0 16px 30px rgba(56, 48, 38, 0.14);
  transform: translateY(-4px);
  border-left-color: var(--gold-light);
}

.activity-card h3 {
  font-size: 17px;
  font-weight: 400;
  color: var(--text-primary);
  margin-bottom: 14px;
  margin-top: 0;
  letter-spacing: 0.06em;
  font-family: 'Noto Serif SC', serif;
}

.activity-card p {
  font-size: 13px;
  color: var(--text-secondary);
  line-height: 1.9;
  margin-bottom: 10px;
  font-weight: 300;
}

.activity-card .date {
  color: var(--gold);
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0.1em;
  font-family: 'Cinzel', serif;
}

@media (max-width: 1024px) {
  .hero-section {
    padding: 80px 30px;
  }

  .hero-text h1 {
    font-size: 52px;
  }

  .section-header h2 {
    font-size: 32px;
  }

  .activities-list {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-section {
    padding: 60px 20px;
  }

  .hero-text h1 {
    font-size: 36px;
    font-weight: 300;
    letter-spacing: 0.08em;
  }

  .hero-text p {
    font-size: 16px;
  }

  .brand-section,
  .activities-section {
    padding: 60px 20px;
  }

  .section-header h2 {
    font-size: 28px;
  }

  .activities-list {
    grid-template-columns: 1fr;
  }
}
</style>
