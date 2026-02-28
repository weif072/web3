<template>
  <el-container class="layout">
    <el-aside width="220px" class="aside">
      <SidebarMenu />
    </el-aside>

    <el-container>
      <el-header class="header">
        <TopHeader />
      </el-header>

      <el-main class="main">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import SidebarMenu from "@/components/SidebarMenu.vue";
import TopHeader from "@/components/TopHeader.vue";
</script>

<style scoped>
.layout {
  height: 100vh;
  background: var(--bg-main);
}

.aside {
  background: var(--bg-soft);
  color: var(--text-main);
  border-right: 1px solid var(--line);
}

.header {
  background: rgba(250, 246, 237, 0.9);
  border-bottom: 1px solid var(--line);
  display: flex;
  align-items: center;
  padding: 0 20px;
}

.main {
  background: var(--bg-main);
  padding: 0;
}
</style>