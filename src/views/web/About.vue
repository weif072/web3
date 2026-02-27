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

      <!-- Contact -->
      <section class="contact-section">
        <h2>联系我们</h2>
        <div class="contact-grid">
          <div class="contact-info">
            <h3>📍 地址</h3>
            <p>广州市天河区珠江新城</p>
          </div>
          <div class="contact-info">
            <h3>📞 电话</h3>
            <p>400-123-4567</p>
          </div>
          <div class="contact-info">
            <h3>📧 邮箱</h3>
            <p>info@teabrand.com</p>
          </div>
          <div class="contact-info">
            <h3>⏰ 营业时间</h3>
            <p>周一至周日 10:00-22:00</p>
          </div>
        </div>

        <!-- 留言表单 -->
        <form @submit.prevent="submitForm" class="contact-form">
          <h3>留言反馈</h3>
          <div class="form-group">
            <input v-model="form.name" type="text" placeholder="您的名字" required />
          </div>
          <div class="form-group">
            <input v-model="form.phone" type="tel" placeholder="联系电话" required />
          </div>
          <div class="form-group">
            <input v-model="form.email" type="email" placeholder="邮箱地址" />
          </div>
          <div class="form-group">
            <textarea v-model="form.message" placeholder="留言内容" rows="4" required></textarea>
          </div>
          <button type="submit" class="submit-btn">提交留言</button>
        </form>
      </section>

      <!-- Join -->
      <section class="join-section">
        <h2>加盟合作</h2>
        <p>寻求有志之士加盟，共同打造茶饮梦想</p>
        <button class="join-btn" @click="showJoinDialog = true">立即咨询</button>
      </section>
    </div>

    <!-- Join Dialog -->
    <el-dialog v-model="showJoinDialog" title="加盟咨询" width="500px">
      <el-form :model="joinForm" label-width="100px">
        <el-form-item label="您的名字">
          <el-input v-model="joinForm.name" />
        </el-form-item>
        <el-form-item label="联系电话">
          <el-input v-model="joinForm.phone" />
        </el-form-item>
        <el-form-item label="所在城市">
          <el-input v-model="joinForm.city" />
        </el-form-item>
        <el-form-item label="咨询内容">
          <el-input v-model="joinForm.message" type="textarea" :rows="4" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showJoinDialog = false">取消</el-button>
        <el-button type="primary" @click="submitJoin">提交</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const form = ref({
  name: '',
  phone: '',
  email: '',
  message: ''
})

const showJoinDialog = ref(false)
const joinForm = ref({
  name: '',
  phone: '',
  city: '',
  message: ''
})

const submitForm = () => {
  ElMessage.success('感谢您的留言，我们会尽快回复')
  form.value = { name: '', phone: '', email: '', message: '' }
}

const submitJoin = () => {
  ElMessage.success('加盟咨询已提交，我们会尽快与您联系')
  showJoinDialog.value = false
  joinForm.value = { name: '', phone: '', city: '', message: '' }
}
</script>

<style scoped>
.about-page {
  background: #fff;
  min-height: 100vh;
  overflow-x: hidden;
}

.page-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 40px;
}

/* About Section */
.about-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 100px;
  align-items: center;
  padding: 120px 0;
}

.about-text h1 {
  font-size: 56px;
  font-weight: 800;
  margin-bottom: 32px;
  color: #000;
  line-height: 1.2;
  letter-spacing: -1px;
}

.about-text p {
  font-size: 16px;
  color: #666;
  line-height: 1.9;
  margin-bottom: 20px;
  font-weight: 400;
}

.about-image img {
  width: 100%;
  border-radius: 0;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
}

/* Values Section */
.values-section {
  padding: 120px 40px;
  background: #fafafa;
  margin: 60px -40px 0 -40px;
}

.values-section h2 {
  text-align: center;
  font-size: 48px;
  font-weight: 800;
  margin-bottom: 80px;
  color: #000;
  letter-spacing: -1px;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 50px;
}

.value-card {
  background: #fff;
  padding: 50px 40px;
  text-align: center;
  border-radius: 0;
  border-top: 5px solid #000;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
}

.value-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.12);
}

.icon {
  font-size: 56px;
  margin-bottom: 24px;
}

.value-card h3 {
  font-size: 20px;
  font-weight: 700;
  color: #000;
  margin-bottom: 12px;
  letter-spacing: 0.3px;
}

.value-card p {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  font-weight: 400;
}

/* Stats Section */
.stats-section {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 60px;
  padding: 120px 0;
  text-align: center;
}

.stat .number {
  font-size: 50px;
  font-weight: 800;
  color: #000;
  margin-bottom: 12px;
  letter-spacing: -1px;
}

.stat p {
  font-size: 14px;
  color: #666;
  font-weight: 600;
  letter-spacing: 0.5px;
  text-transform: uppercase;
}

/* Contact Section */
.contact-section {
  padding: 120px 0;
}

.contact-section h2 {
  text-align: center;
  font-size: 48px;
  font-weight: 800;
  margin-bottom: 80px;
  color: #000;
  letter-spacing: -1px;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 50px;
  margin-bottom: 100px;
}

.contact-info {
  text-align: center;
  padding: 40px;
  background: #f9f9f9;
  border-radius: 0;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.contact-info:hover {
  background: #000;
  color: #fff;
}

.contact-info h3 {
  font-size: 16px;
  font-weight: 700;
  color: inherit;
  margin-bottom: 12px;
  letter-spacing: 0.5px;
}

.contact-info p {
  font-size: 14px;
  color: inherit;
  font-weight: 400;
  line-height: 1.8;
}

.contact-form {
  background: #f5f5f5;
  padding: 60px;
  border-radius: 0;
  max-width: 700px;
  margin: 0 auto;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
}

.contact-form h3 {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 40px;
  color: #000;
  letter-spacing: -0.5px;
}

.form-group {
  margin-bottom: 24px;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 14px 18px;
  border: 2px solid #e8e8e8;
  border-radius: 0;
  font-size: 14px;
  font-family: inherit;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: #fff;
  color: #000;
}

.form-group input::placeholder,
.form-group textarea::placeholder {
  color: #999;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #000;
  box-shadow: 0 0 0 3px rgba(0, 0, 0, 0.05);
}

.submit-btn {
  width: 100%;
  padding: 16px;
  background: #000;
  color: #fff;
  border: none;
  border-radius: 0;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: 1px;
  text-transform: uppercase;
  margin-top: 8px;
}

.submit-btn:hover {
  background: #333;
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

/* Join Section */
.join-section {
  background: linear-gradient(135deg, #000 0%, #1a1a1a 100%);
  color: #fff;
  padding: 120px 40px;
  text-align: center;
  margin: 100px -40px 0 -40px;
  position: relative;
  overflow: hidden;
}

.join-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -10%;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.join-section h2 {
  font-size: 56px;
  font-weight: 800;
  margin-bottom: 24px;
  position: relative;
  z-index: 1;
  letter-spacing: -1px;
}

.join-section p {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 48px;
  position: relative;
  z-index: 1;
  font-weight: 300;
  line-height: 1.6;
}

.join-btn {
  background: #fff;
  color: #000;
  border: none;
  padding: 16px 48px;
  border-radius: 0;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  letter-spacing: 1px;
  text-transform: uppercase;
  position: relative;
  z-index: 1;
}

.join-btn:hover {
  background: #f5f5f5;
  transform: translateY(-2px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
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

  .contact-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 30px;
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
  .values-section h2,
  .contact-section h2,
  .join-section h2 {
    font-size: 32px;
  }

  .values-section {
    padding: 80px 20px;
    margin: 40px -20px 0 -20px;
  }

  .values-grid,
  .contact-grid,
  .stats-section {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .contact-form {
    padding: 40px;
  }

  .join-section {
    padding: 80px 20px;
    margin: 80px -20px 0 -20px;
  }

  .join-section h2 {
    font-size: 28px;
  }
}
</style>


