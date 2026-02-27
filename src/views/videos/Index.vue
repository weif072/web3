<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="header">
          <span>视频管理</span>
          <el-button type="primary" @click="openAdd">新增视频</el-button>
        </div>
      </template>

      <el-table :data="videoStore.videos" style="width: 100%">
        <el-table-column prop="title" label="视频标题" />
        <el-table-column prop="duration" label="时长(秒)" width="100" />
        <el-table-column prop="status" label="状态" width="120">
          <template #default="{ row }">
            <el-tag :type="row.status === 'published' ? 'success' : 'info'">
              {{ row.status === 'published' ? '已发布' : '草稿' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="180">
          <template #default="{ row }">
            <el-button size="small" @click="openEdit(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="remove(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 编辑弹窗 -->
    <el-dialog v-model="visible" :title="isEdit ? '编辑视频' : '新增视频'" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="标题">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="视频URL">
          <el-input v-model="form.url" />
        </el-form-item>
        <el-form-item label="缩略图">
          <el-input v-model="form.thumbnail" placeholder="缩略图URL" />
        </el-form-item>
        <el-form-item label="时长(秒)">
          <el-input v-model.number="form.duration" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="4" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status">
            <el-option label="已发布" value="published" />
            <el-option label="草稿" value="draft" />
          </el-select>
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="submit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { useVideoStore } from '@/stores'
import type { Video } from '@/api/videos'

const videoStore = useVideoStore()
const visible = ref(false)
const isEdit = ref(false)
const editId = ref<string | number | null>(null)

const form = reactive<Omit<Video, 'id'>>({
  title: '',
  url: '',
  description: '',
  thumbnail: '',
  duration: 0,
  status: 'draft'
})

onMounted(async () => {
  try {
    // 本地模拟数据
    videoStore.videos = [
      { id: 1, title: '产品演示', url: 'https://example.com/video1.mp4', duration: 300, status: 'published' },
      { id: 2, title: '使用教程', url: 'https://example.com/video2.mp4', duration: 600, status: 'published' }
    ]
  } catch (error) {
    ElMessage.error('加载视频列表失败')
  }
})

function openAdd() {
  isEdit.value = false
  editId.value = null
  form.title = ''
  form.url = ''
  form.description = ''
  form.thumbnail = ''
  form.duration = 0
  form.status = 'draft'
  visible.value = true
}

function openEdit(row: Video) {
  isEdit.value = true
  editId.value = row.id
  form.title = row.title
  form.url = row.url
  form.description = row.description || ''
  form.thumbnail = row.thumbnail || ''
  form.duration = row.duration || 0
  form.status = row.status
  visible.value = true
}

async function submit() {
  if (!form.title) {
    ElMessage.error('请输入视频标题')
    return
  }
  if (!form.url) {
    ElMessage.error('请输入视频URL')
    return
  }

  try {
    if (isEdit.value && editId.value !== null) {
      await videoStore.editVideo(editId.value, form)
      ElMessage.success('编辑成功')
    } else {
      await videoStore.addVideo(form)
      ElMessage.success('新增成功')
    }
    visible.value = false
  } catch (error) {
    ElMessage.error('操作失败，请稍后重试')
  }
}

async function remove(id: string | number) {
  try {
    await videoStore.removeVideo(id)
    ElMessage.success('删除成功')
  } catch (error) {
    ElMessage.error('删除失败，请稍后重试')
  }
}
</script>

<style scoped>
.page {
  padding: 16px;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>