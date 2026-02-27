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
}

.aside {
  background: #0f172a;
  color: #fff;
}

.header {
  background: #fff;
  border-bottom: 1px solid #eee;
  display: flex;
  align-items: center;
  padding: 0 16px;
}

.main {
  background: #f5f7fa;
  padding: 16px;
}
</style>