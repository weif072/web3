<template>
  <div class="contact-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="hero-content">
        <h1>联系我们</h1>
        <p>我们随时准备为您服务</p>
      </div>
    </section>

    <!-- Contact Info & Form -->
    <div class="page-container">
      <div class="contact-wrapper">
        <!-- Contact Information -->
        <section class="contact-info-section">
          <h2>联系信息</h2>
          <div class="info-grid">
            <div class="info-card">
              <div class="icon">📍</div>
              <h3>公司地址</h3>
              <p>广州市天河区珠江新城</p>
              <p class="small">1号楼 1803室</p>
            </div>
            <div class="info-card">
              <div class="icon">📞</div>
              <h3>联系电话</h3>
              <p>400-123-4567</p>
              <p class="small">周一至周日 09:00-18:00</p>
            </div>
            <div class="info-card">
              <div class="icon">📧</div>
              <h3>电子邮箱</h3>
              <p>info@teabrand.com</p>
              <p class="small">24小时内回复</p>
            </div>
            <div class="info-card">
              <div class="icon">⏰</div>
              <h3>营业时间</h3>
              <p>周一至周日</p>
              <p class="small">10:00 - 22:00</p>
            </div>
          </div>
        </section>

        <!-- Contact Form -->
        <section class="contact-form-section">
          <h2>发送消息</h2>
          <form @submit.prevent="submitContact" class="contact-form">
            <div class="form-row">
              <div class="form-group">
                <label>姓名 *</label>
                <input v-model="contactForm.name" type="text" placeholder="请输入您的姓名" required />
              </div>
              <div class="form-group">
                <label>电话 *</label>
                <input v-model="contactForm.phone" type="tel" placeholder="请输入您的电话" required />
              </div>
            </div>

            <div class="form-group">
              <label>邮箱</label>
              <input v-model="contactForm.email" type="email" placeholder="请输入您的邮箱" />
            </div>

            <div class="form-group">
              <label>主题 *</label>
              <select v-model="contactForm.subject" required>
                <option value="">请选择主题</option>
                <option value="咨询">产品咨询</option>
                <option value="加盟">加盟合作</option>
                <option value="反馈">意见反馈</option>
                <option value="其他">其他</option>
              </select>
            </div>

            <div class="form-group">
              <label>消息 *</label>
              <textarea v-model="contactForm.message" placeholder="请详细描述您的需求或想法..." rows="5" required></textarea>
            </div>

            <button type="submit" class="submit-btn">发送消息</button>
          </form>
        </section>
      </div>

      <!-- Map Section -->
      <section class="map-section">
        <h2>我们的位置</h2>
        <div class="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3440.9865821568097!2d113.32676107623061!3d23.128901489127246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDA3NTAuNyJOIDExM8KwMTknNDQuMCJF!5e0!3m2!1szh-CN!2scn!4v"
            width="100%"
            height="400"
            style="border: 0"
            :allowfullscreen="true"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      <!-- FAQ Section -->
      <section class="faq-section">
        <h2>常见问题</h2>
        <div class="faq-grid">
          <div class="faq-item">
            <h3>⌚ 多久会收到回复？</h3>
            <p>我们承诺在24小时内回复您的所有邮件。电话咨询可直接拨打400-123-4567。</p>
          </div>
          <div class="faq-item">
            <h3>🤝 如何加盟合作？</h3>
            <p>欢迎有志之士咨询加盟。请在消息主题中选择"加盟合作"，我们会有专门的团队联系您。</p>
          </div>
          <div class="faq-item">
            <h3>📦 产品能送到我家吗？</h3>
            <p>我们目前主要通过门店销售，请查询最近的门店位置。加盟咨询请联系我们。</p>
          </div>
          <div class="faq-item">
            <h3>💝 有优惠活动吗？</h3>
            <p>我们经常推出各种优惠活动，关注微博和微信公众号了解最新的促销信息。</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessage } from 'element-plus'

const contactForm = reactive({
  name: '',
  phone: '',
  email: '',
  subject: '',
  message: ''
})

const submitContact = () => {
  if (!contactForm.name || !contactForm.phone || !contactForm.subject || !contactForm.message) {
    ElMessage.error('请填写所有必填项')
    return
  }

  ElMessage.success('消息已发送成功！我们会尽快与您联系。')
  
  // Reset form
  contactForm.name = ''
  contactForm.phone = ''
  contactForm.email = ''
  contactForm.subject = ''
  contactForm.message = ''
}
</script>

<style scoped>
.contact-page {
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

.hero-section {
  background:
    radial-gradient(circle at 16% 22%, rgba(127, 143, 119, 0.2) 0%, transparent 42%),
    linear-gradient(145deg, #fbf7ef 0%, #f0e8d9 100%);
  padding: 96px 40px;
  text-align: center;
  color: var(--text-main);
  position: relative;
  overflow: hidden;
  border-bottom: 1px solid var(--line);
}

.hero-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: 2%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(179, 139, 89, 0.2) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.hero-content {
  max-width: 1400px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

.hero-content h1 {
  font-size: 56px;
  font-weight: 300;
  margin-bottom: 16px;
  letter-spacing: 0.1em;
}

.hero-content p {
  font-size: 16px;
  color: var(--text-soft);
  font-weight: 300;
  letter-spacing: 0.03em;
}

.page-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 86px 40px;
}

.contact-info-section h2,
.contact-form-section h2,
.map-section h2,
.faq-section h2 {
  font-size: 38px;
  font-weight: 300;
  margin-bottom: 48px;
  color: var(--text-main);
  letter-spacing: 0.08em;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
  margin-bottom: 72px;
}

.info-card {
  text-align: center;
  padding: 30px 20px;
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border-top: 3px solid var(--accent);
}

.info-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 16px 28px rgba(56, 48, 38, 0.12);
  background: var(--accent);
  color: #f7f3e9;
}

.info-card .icon {
  font-size: 36px;
  margin-bottom: 14px;
}

.info-card h3 {
  font-size: 16px;
  font-weight: 400;
  margin-bottom: 12px;
}

.info-card p {
  font-size: 13px;
  line-height: 1.8;
  margin: 8px 0;
  font-weight: 300;
}

.info-card p.small {
  font-size: 12px;
  color: var(--text-soft);
}

.info-card:hover p.small {
  color: rgba(247, 243, 233, 0.75);
}

.contact-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 58px;
  margin-bottom: 82px;
}

.contact-form {
  background: var(--bg-card);
  border: 1px solid var(--line);
  padding: 60px;
  border-radius: 0;
  box-shadow: 0 14px 26px rgba(56, 48, 38, 0.1);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group label {
  display: block;
  font-size: 12px;
  font-weight: 400;
  color: var(--text-soft);
  margin-bottom: 8px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 14px 18px;
  border: 1px solid rgba(127, 143, 119, 0.32);
  border-radius: 0;
  font-size: 14px;
  font-family: inherit;
  background: #fff;
  color: var(--text-main);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #9c927f;
}

.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(127, 143, 119, 0.14);
}

.submit-btn {
  width: 100%;
  padding: 16px;
  background: transparent;
  color: var(--accent-dark);
  border: 1px solid var(--accent);
  border-radius: 0;
  font-size: 12px;
  font-weight: 400;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: 0.24em;
  text-transform: uppercase;
  margin-top: 8px;
}

.submit-btn:hover {
  background: var(--accent);
  color: #f7f3e9;
  transform: translateY(-1px);
  box-shadow: 0 10px 22px rgba(95, 111, 87, 0.24);
}

.map-section {
  margin-bottom: 82px;
}

.map-container {
  border-radius: 0;
  overflow: hidden;
  border: 1px solid var(--line);
  box-shadow: 0 12px 24px rgba(56, 48, 38, 0.1);
}

.faq-section {
  margin-bottom: 60px;
}

.faq-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
}

.faq-item {
  padding: 32px;
  background: var(--bg-card);
  border: 1px solid var(--line);
  border-radius: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.faq-item:hover {
  background: #f6f1e6;
  transform: translateY(-4px);
}

.faq-item h3 {
  font-size: 15px;
  font-weight: 400;
  color: var(--text-main);
  margin-bottom: 12px;
  letter-spacing: 0.05em;
}

.faq-item p {
  font-size: 13px;
  color: var(--text-soft);
  line-height: 1.8;
  font-weight: 300;
}

/* Responsive */
@media (max-width: 1024px) {
  .info-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .contact-wrapper {
    grid-template-columns: 1fr;
    gap: 60px;
  }

  .hero-content h1 {
    font-size: 48px;
  }

  .contact-form-section h2 {
    margin-top: 0;
  }
}

@media (max-width: 768px) {
  .page-container {
    padding: 60px 20px;
  }

  .hero-section {
    padding: 60px 20px;
  }

  .hero-content h1 {
    font-size: 36px;
  }

  .hero-content p {
    font-size: 16px;
  }

  .contact-info-section h2,
  .contact-form-section h2,
  .map-section h2,
  .faq-section h2 {
    font-size: 28px;
    margin-bottom: 40px;
  }

  .info-grid,
  .faq-grid {
    grid-template-columns: 1fr;
  }

  .contact-form {
    padding: 40px;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .contact-wrapper {
    gap: 40px;
  }
}
</style>
