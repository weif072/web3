<template>
  <div class="admin-page dashboard-page">
    <el-row :gutter="16">
      <el-col :span="6">
        <el-card class="admin-card metric-card">访问量：1,234</el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="admin-card metric-card">产品数：12</el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="admin-card metric-card">页面数：8</el-card>
      </el-col>
      <el-col :span="6">
        <el-card class="admin-card metric-card">视频数：3</el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.dashboard-page {
  padding-top: 24px;
}

.metric-card {
  font-size: 18px;
  letter-spacing: 0.05em;
  color: var(--text-main);
}
</style>