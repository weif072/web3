<template>
  <div class="page">
    <el-card>
      <template #header>
        <div class="header">
          <span>产品管理</span>
          <el-button type="primary" @click="openAdd">新增产品</el-button>
        </div>
      </template>

      <el-table :data="productStore.products" style="width: 100%">
        <el-table-column prop="name" label="产品名称" />
        <el-table-column prop="category" label="分类" width="100" />
        <el-table-column prop="price" label="价格" width="100" />
        <el-table-column prop="status" label="状态" width="100">
          <template #default="{ row }">
            <el-tag :type="row.status === '上架' ? 'success' : 'info'">
              {{ row.status }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="200">
          <template #default="{ row }">
            <el-button size="small" @click="openEdit(row)">编辑</el-button>
            <el-button size="small" type="danger" @click="remove(row.id)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-card>

    <!-- 弹窗 -->
    <el-dialog v-model="visible" :title="isEdit ? '编辑产品' : '新增产品'" width="500px">
      <el-form :model="form" label-width="80px">
        <el-form-item label="名称" required>
          <el-input v-model="form.name" placeholder="输入产品名称" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="form.category" placeholder="选择分类">
            <el-option label="热饮" value="热饮" />
            <el-option label="冷饮" value="冷饮" />
            <el-option label="甜品" value="甜品" />
            <el-option label="其他" value="其他" />
          </el-select>
        </el-form-item>
        <el-form-item label="价格" required>
          <el-input v-model.number="form.price" type="number" placeholder="输入价格" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="form.description" type="textarea" :rows="3" placeholder="输入产品描述" />
        </el-form-item>
        <el-form-item label="图片">
          <el-input v-model="form.image" placeholder="输入图片URL" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="form.status" placeholder="选择状态">
            <el-option label="上架" value="上架" />
            <el-option label="下架" value="下架" />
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
import { useProductStore } from '@/stores'
import type { Product } from '@/api/products'

const productStore = useProductStore()
const visible = ref(false)
const isEdit = ref(false)
const editId = ref<string | number | null>(null)

const form = reactive<Omit<Product, 'id'>>({
  name: '',
  price: 0,
  status: '上架',
  description: '',
  image: '',
  category: '其他'
})

// 初始化时加载数据
onMounted(async () => {
  try {
    await productStore.fetchProducts()
  } catch (error) {
    ElMessage.error('加载产品列表失败')
  }
})

function openAdd() {
  isEdit.value = false
  editId.value = null
  form.name = ''
  form.price = 0
  form.status = '上架'
  form.description = ''
  form.image = ''
  form.category = '其他'
  visible.value = true
}

function openEdit(row: Product) {
  isEdit.value = true
  editId.value = row.id
  form.name = row.name
  form.price = row.price
  form.status = row.status
  form.description = row.description || ''
  form.image = row.image || ''
  form.category = row.category || '其他'
  visible.value = true
}

async function submit() {
  if (!form.name) {
    ElMessage.error('请输入产品名称')
    return
  }

  try {
    if (isEdit.value && editId.value !== null) {
      await productStore.editProduct(editId.value, form)
      ElMessage.success('编辑成功')
    } else {
      await productStore.addProduct(form)
      ElMessage.success('新增成功')
    }
    visible.value = false
  } catch (error) {
    ElMessage.error('操作失败，请稍后重试')
  }
}

async function remove(id: string | number) {
  try {
    await productStore.removeProduct(id)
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