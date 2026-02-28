<template>
  <div class="about-page">
    <div class="page-container">
      <!-- About Section -->
      <section class="about-section">
        <div class="about-text">
          <h1>关于我们</h1>
          <p>
            我们是一家致力于为消费者提供优质饮品的品牌。秉承"品质第一、诚信经营"的理念，
            我们致力于打造最好的饮品体验。
          </p>
          <p>
            从创立之初，我们就坚持使用最优质的原料，采用科学的制作工艺，为广大消费者带来
            健康、美味的饮品。我们的每一杯饮品都是对品质的承诺。
          </p>
        </div>
        <div class="about-image">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='500' height='400'%3E%3Crect fill='%23f0f0f0' width='500' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='28' fill='%23888' text-anchor='middle' dominant-baseline='middle'%3EAbout Us%3C/text%3E%3C/svg%3E" alt="About" />
        </div>
      </section>

      <!-- Values -->
      <section class="values-section">
        <h2>核心价值</h2>
        <div class="values-grid">
          <div class="value-card">
            <div class="icon">🎯</div>
            <h3>品质优先</h3>
            <p>每一杯饮品都经过严格的质量控制</p>
          </div>
          <div class="value-card">
            <div class="icon">💚</div>
            <h3>健康营养</h3>
            <p>采用天然原料，关注消费者健康</p>
          </div>
          <div class="value-card">
            <div class="icon">😊</div>
            <h3>客户至上</h3>
            <p>以客户满意度为目标，提供最优服务</p>
          </div>
        </div>
      </section>

      <!-- Stats -->
      <section class="stats-section">
        <div class="stat">
          <div class="number">500+</div>
          <p>门店数量</p>
        </div>
        <div class="stat">
          <div class="number">1000万+</div>
          <p>服务消费者</p>
        </div>
        <div class="stat">
          <div class="number">50+</div>
          <p>产品种类</p>
        </div>
        <div class="stat">
          <div class="number">99%</div>
          <p>满意度</p>
        </div>
      </section>

    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.about-page {
  --bg-main: #f4f0e6;
  --bg-soft: #efe8d9;
  --bg-card: #fffdf8;
  --text-main: #2f2a22;
  --text-soft: #6f6658;
  --accent: #7f8f77;
  --accent-dark: #5f6f57;
  --line: rgba(127, 143, 119, 0.3);

  background: var(--bg-main);
  min-height: 100vh;
  overflow-x: hidden;
  color: var(--text-main);
}

.page-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
}

.about-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 90px;
  align-items: center;
  padding: 104px 0;
}

.about-text h1 {
  font-size: 52px;
  font-weight: 300;
  margin-bottom: 26px;
  color: var(--text-main);
  line-height: 1.25;
  letter-spacing: 0.08em;
}

.about-text p {
  font-size: 16px;
  color: var(--text-soft);
  line-height: 1.85;
  margin-bottom: 20px;
  font-weight: 300;
  letter-spacing: 0.02em;
}

.about-image img {
  width: 100%;
  border-radius: 0;
  border: 1px solid var(--line);
  box-shadow: 0 20px 44px rgba(56, 48, 38, 0.12);
}

.values-section {
  padding: 100px 40px;
  background: var(--bg-soft);
  margin: 60px -40px 0 -40px;
}

.values-section h2 {
  text-align: center;
  font-size: 42px;
  font-weight: 300;
  margin-bottom: 62px;
  color: var(--text-main);
  letter-spacing: 0.08em;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 34px;
}

.value-card {
  background: var(--bg-card);
  padding: 42px 32px;
  text-align: center;
  border-radius: 0;
  border: 1px solid var(--line);
  border-top: 3px solid var(--accent);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 24px rgba(56, 48, 38, 0.07);
}

.value-card:hover {
  transform: translateY(-6px);
  border-color: rgba(127, 143, 119, 0.5);
  box-shadow: 0 18px 30px rgba(56, 48, 38, 0.13);
}

.icon {
  font-size: 42px;
  margin-bottom: 18px;
}

.value-card h3 {
  font-size: 18px;
  font-weight: 400;
  color: var(--text-main);
  margin-bottom: 12px;
  letter-spacing: 0.05em;
}

.value-card p {
  font-size: 14px;
  color: var(--text-soft);
  line-height: 1.8;
  font-weight: 300;
}

.stats-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 36px;
  padding: 98px 0;
  text-align: center;
}

.stat {
  background: rgba(255, 253, 248, 0.75);
  border: 1px solid var(--line);
  padding: 28px 16px;
}

.stat .number {
  font-size: 44px;
  font-weight: 400;
  color: var(--accent-dark);
  margin-bottom: 12px;
  letter-spacing: 0.02em;
}

.stat p {
  font-size: 12px;
  color: var(--text-soft);
  font-weight: 400;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

/* Responsive */
@media (max-width: 1024px) {
  .about-section {
    gap: 60px;
  }

  .about-text h1 {
    font-size: 42px;
  }

  .values-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .stats-section {
    grid-template-columns: repeat(2, 1fr);
    gap: 40px;
  }
}

@media (max-width: 768px) {
  .page-container {
    padding: 0 20px;
  }

  .about-section {
    grid-template-columns: 1fr;
    gap: 40px;
    padding: 80px 0;
  }

  .about-text h1,
  .values-section h2 {
    font-size: 32px;
  }

  .values-section {
    padding: 80px 20px;
    margin: 40px -20px 0 -20px;
  }

  .values-grid,
  .stats-section {
    grid-template-columns: 1fr;
    gap: 20px;
  }
}
</style>


