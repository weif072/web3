<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="header">
          <span>页面管理</span>
          <el-button type="primary" @click="openAdd">新增页面</el-button>
        </div>
      </template>

      <el-table :data="pageStore.pages" style="width: 100%">
        <el-table-column prop="title" label="页面标题" />
        <el-table-column prop="slug" label="URL别名" width="150" />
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
    <el-dialog v-model="visible" :title="isEdit ? '编辑页面' : '新增页面'" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="标题">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="URL别名">
          <el-input v-model="form.slug" />
        </el-form-item>
        <el-form-item label="内容">
          <el-input v-model="form.content" type="textarea" :rows="6" />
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
import { usePageStore } from '@/stores'
import type { Page } from '@/api/pages'

const pageStore = usePageStore()
const visible = ref(false)
const isEdit = ref(false)
const editId = ref<string | number | null>(null)

const form = reactive<Omit<Page, 'id'>>({
  title: '',
  slug: '',
  content: '',
  status: 'draft'
})

onMounted(async () => {
  try {
    // 本地模拟数据
    pageStore.pages = [
      { id: 1, title: '关于我们', slug: 'about', content: '这是关于我们的页面内容', status: 'published' },
      { id: 2, title: '联系我们', slug: 'contact', content: '这是联系我们的页面内容', status: 'published' }
    ]
  } catch (error) {
    ElMessage.error('加载页面列表失败')
  }
})

function openAdd() {
  isEdit.value = false
  editId.value = null
  form.title = ''
  form.slug = ''
  form.content = ''
  form.status = 'draft'
  visible.value = true
}

function openEdit(row: Page) {
  isEdit.value = true
  editId.value = row.id
  form.title = row.title
  form.slug = row.slug
  form.content = row.content
  form.status = row.status
  visible.value = true
}

async function submit() {
  if (!form.title) {
    ElMessage.error('请输入页面标题')
    return
  }

  try {
    if (isEdit.value && editId.value !== null) {
      await pageStore.editPage(editId.value, form)
      ElMessage.success('编辑成功')
    } else {
      await pageStore.addPage(form)
      ElMessage.success('新增成功')
    }
    visible.value = false
  } catch (error) {
    ElMessage.error('操作失败，请稍后重试')
  }
}

async function remove(id: string | number) {
  try {
    await pageStore.removePage(id)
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