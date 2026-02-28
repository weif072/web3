<template>
  <div class="sidebar">
    <div class="logo">
      <router-link to="/admin/home-config" class="logo-link">管理后台</router-link>
    </div>

    <el-menu
      router
      :default-active="$route.path"
      class="sidebar-menu"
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
  height: 72px;
  line-height: 72px;
  text-align: center;
  color: var(--text-main);
  border-bottom: 1px solid var(--line);
}

.logo-link {
  color: var(--text-main);
  text-decoration: none;
  display: block;
  letter-spacing: 0.12em;
  font-size: 18px;
}

.back-to-site {
  color: var(--text-soft) !important;
}

:deep(.sidebar-menu) {
  border-right: 0;
  background: transparent;
}

:deep(.el-menu-item) {
  color: var(--text-soft);
  letter-spacing: 0.08em;
}

:deep(.el-menu-item:hover) {
  background: rgba(127, 143, 119, 0.12);
  color: var(--text-main);
}

:deep(.el-menu-item.is-active) {
  color: var(--accent-dark);
  background: rgba(127, 143, 119, 0.18);
}

:deep(.el-divider) {
  background-color: var(--line);
  margin: 10px 0 !important;
}
</style>