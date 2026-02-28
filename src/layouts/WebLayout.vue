<template>
  <div class="web-layout">
    <!-- 导航栏 -->
    <header class="web-header">
      <div class="header-container">
        <router-link to="/web/home" class="logo-wrap">
          <span class="logo-cn">茶叙</span>
          <span class="logo-en">TEABRAND</span>
        </router-link>
        <nav class="nav-menu">
          <router-link to="/web/home" class="nav-link">首页</router-link>
          <router-link to="/web/products" class="nav-link">产品</router-link>
          <router-link to="/web/about" class="nav-link">关于我们</router-link>
          <router-link to="/web/contact" class="nav-link">联系我们</router-link>
        </nav>
      </div>
    </header>

    <!-- 主内容 -->
    <main class="web-main">
      <router-view />
    </main>

    <!-- 页脚 -->
    <footer class="web-footer">
      <div class="footer-container">
        <div class="footer-top">
          <div class="footer-column">
            <h3 class="footer-brand">茶叙 TEABRAND</h3>
            <p class="brand-desc">一杯好茶，讲究茶底、工艺与当季风味的平衡。</p>
          </div>
          <div class="footer-column">
            <h4>关注我们</h4>
            <div class="social-links">
              <a href="#">微信</a>
              <a href="#">微博</a>
              <a href="#">小红书</a>
            </div>
          </div>
          <div class="footer-column">
            <h4>联系方式</h4>
            <p>电话：400-123-4567</p>
            <p>邮箱：info@teabrand.com</p>
          </div>
          <div class="footer-column">
            <h4>加盟合作</h4>
            <p>诚招全国加盟合作伙伴</p>
            <a href="tel:400-123-4567" class="contact-btn">立即咨询</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; 2024 TEABRAND. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.web-layout {
  --bg-main: #f4f0e6;
  --bg-soft: #efe8d9;
  --bg-card: #fffdf8;
  --text-main: #2f2a22;
  --text-soft: #6f6658;
  --accent: #7f8f77;
  --accent-dark: #5f6f57;
  --line: rgba(127, 143, 119, 0.3);

  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--bg-main);
  font-family: 'Noto Serif SC', 'Source Han Serif CN', 'STSong', serif;
  color: var(--text-main);
}

.web-header {
  background: rgba(250, 246, 237, 0.9);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(10px);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;
  height: 74px;
  padding: 0 28px;
}

.logo-wrap {
  display: flex;
  align-items: baseline;
  gap: 10px;
  text-decoration: none;
}

.logo-cn {
  font-size: 23px;
  letter-spacing: 3px;
  font-weight: 500;
  color: var(--text-main);
}

.logo-en {
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--text-soft);
  font-weight: 500;
}

.nav-menu {
  display: flex;
  gap: 34px;
  align-items: center;
}

.nav-link {
  color: var(--text-soft);
  text-decoration: none;
  font-size: 13px;
  font-weight: 400;
  transition: color 0.3s;
  position: relative;
  padding-bottom: 3px;
  letter-spacing: 0.08em;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -7px;
  left: 0;
  width: 0;
  height: 1px;
  background: var(--accent);
  transition: width 0.3s;
}

.nav-link:hover,
.nav-link.router-link-active {
  color: var(--accent-dark);
}

.nav-link:hover::after,
.nav-link.router-link-active::after {
  width: 100%;
}

.admin-link {
  background: var(--accent-dark);
  color: #f7f3e9 !important;
  padding: 8px 18px;
  border-radius: 2px;
  font-size: 13px;
}

.admin-link::after {
  display: none;
}

.admin-link:hover {
  background: var(--accent);
  color: #f7f3e9 !important;
}

.web-main {
  flex: 1;
}

.web-footer {
  background: linear-gradient(160deg, #2c362b 0%, #222b21 100%);
  color: #f7f3e9;
  padding: 74px 32px 30px;
  margin-top: 90px;
  border-top: 1px solid rgba(230, 214, 188, 0.24);
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
}

.footer-top {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 46px;
  margin-bottom: 40px;
  padding-bottom: 40px;
  border-bottom: 1px solid rgba(230, 214, 188, 0.22);
}

.footer-brand {
  font-size: 22px;
  letter-spacing: 2px;
  margin: 0 0 14px;
}

.brand-desc {
  font-size: 13px;
  color: rgba(247, 243, 233, 0.7);
  line-height: 1.8;
  max-width: 280px;
}

.footer-column h4 {
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 20px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.footer-column p {
  font-size: 13px;
  color: rgba(247, 243, 233, 0.76);
  margin-bottom: 8px;
  line-height: 1.6;
}

.social-links {
  display: flex;
  gap: 20px;
}

.social-links a,
.footer-column a {
  color: rgba(247, 243, 233, 0.74);
  text-decoration: none;
  font-size: 13px;
  transition: color 0.3s;
}

.social-links a:hover,
.footer-column a:hover {
  color: #ead9bf;
}

.contact-btn {
  display: inline-block;
  background: transparent;
  color: #ead9bf;
  border: 1px solid rgba(234, 217, 191, 0.75);
  padding: 9px 18px;
  border-radius: 0;
  font-weight: 400;
  margin-top: 12px;
  font-size: 13px !important;
  letter-spacing: 0.08em;
}

.contact-btn:hover {
  background: #ead9bf;
  color: #253024;
}

.footer-bottom {
  text-align: center;
  font-size: 12px;
  color: rgba(247, 243, 233, 0.55);
}

@media (max-width: 768px) {
  .header-container {
    padding: 0 16px;
    height: 58px;
  }

  .nav-menu {
    gap: 16px;
  }

  .logo-cn {
    font-size: 18px;
  }

  .logo-en {
    display: none;
  }

  .footer-top {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>
