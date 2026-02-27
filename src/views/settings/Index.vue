<template>
  <div class="settings-page">
    <el-card>
      <template #header>
        <span>系统设置</span>
      </template>

      <el-form :model="settingsStore.settings" label-width="150px">
        <el-form-item label="网站名称">
          <el-input v-model="settingsStore.settings.siteName" />
        </el-form-item>

        <el-form-item label="网站描述">
          <el-input v-model="settingsStore.settings.siteDescription" type="textarea" :rows="3" />
        </el-form-item>

        <el-form-item label="联系邮箱">
          <el-input v-model="settingsStore.settings.contactEmail" />
        </el-form-item>

        <el-form-item label="联系电话">
          <el-input v-model="settingsStore.settings.contactPhone" />
        </el-form-item>

        <el-form-item label="网站地址">
          <el-input v-model="settingsStore.settings.siteUrl" />
        </el-form-item>

        <el-form-item label="ICP备案号">
          <el-input v-model="settingsStore.settings.icpNumber" />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="submit">保存设置</el-button>
          <el-button @click="reset">重置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useSettingsStore } from '@/stores'

const settingsStore = useSettingsStore()

onMounted(async () => {
  try {
    await settingsStore.fetchSettings()
  } catch (error) {
    ElMessage.error('加载设置失败，使用默认值')
  }
})

const submit = async () => {
  try {
    await settingsStore.saveSettings(settingsStore.settings)
    ElMessage.success('设置已保存成功！')
  } catch (error) {
    ElMessage.error('保存设置失败，请检查网络连接')
  }
}

const reset = () => {
  ElMessage.info('已重置')
}
</script>

<style scoped>
.settings-page {
  padding: 16px;
}
</style>