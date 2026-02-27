<template>
  <div class="sidebar">
    <div class="logo">
      <router-link to="/admin/home-config" class="logo-link">管理后台</router-link>
    </div>

    <el-menu
      router
      :default-active="$route.path"
      background-color="#0f172a"
      text-color="#cbd5e1"
      active-text-color="#fff"
    >
      <el-menu-item index="/admin/home-config">首页配置</el-menu-item>
      <el-menu-item index="/admin/products">商品管理</el-menu-item>
      <el-menu-item index="/admin/settings">系统设置</el-menu-item>
      <el-divider style="margin: 10px 0; border-color: rgba(255, 255, 255, 0.1);"></el-divider>
      <el-menu-item index="/web/home" class="back-to-site">
        ← 返回网站
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped>
.sidebar {
  height: 100%;
}

.logo {
  height: 56px;
  line-height: 56px;
  text-align: center;
  font-weight: bold;
  color: #fff;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.logo-link {
  color: #fff;
  text-decoration: none;
  display: block;
}

.back-to-site {
  color: #64748b !important;
}

:deep(.el-divider) {
  background-color: rgba(255, 255, 255, 0.1);
  margin: 10px 0 !important;
}
</style>