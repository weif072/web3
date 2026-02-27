<template>
  <div class="page">
    <el-card>
      <template #header>
        <span>首页内容管理</span>
      </template>

      <el-tabs>
        <!-- Banner 轮播 -->
        <el-tab-pane label="Banner 轮播">
          <div style="margin-bottom: 16px">
            <el-button type="primary" @click="openAddBanner">新增轮播</el-button>
          </div>
          <el-table :data="homeConfigStore.banners" style="width: 100%">
            <el-table-column prop="title" label="标题" />
            <el-table-column prop="imageUrl" label="图片" width="200" />
            <el-table-column prop="link" label="链接" width="150" />
            <el-table-column prop="order" label="排序" width="80" />
            <el-table-column label="操作" width="150">
              <template #default="{ row }">
                <el-button size="small" @click="openEditBanner(row)">编辑</el-button>
                <el-button size="small" type="danger" @click="deleteBanner(row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 热销产品 -->
        <el-tab-pane label="热销产品">
          <div style="margin-bottom: 16px">
            <el-button type="primary" @click="openAddHotProduct">新增热销</el-button>
          </div>
          <el-table :data="homeConfigStore.hotProducts" style="width: 100%">
            <el-table-column prop="productName" label="产品名称" />
            <el-table-column prop="image" label="图片" width="220" />
            <el-table-column prop="price" label="价格" width="100" />
            <el-table-column prop="order" label="排序" width="80" />
            <el-table-column label="操作" width="150">
              <template #default="{ row }">
                <el-button size="small" @click="openEditHotProduct(row)">编辑</el-button>
                <el-button size="small" type="danger" @click="deleteHotProduct(row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 新品上市 -->
        <el-tab-pane label="新品上市">
          <div style="margin-bottom: 16px">
            <el-button type="primary" @click="openAddNewProduct">新增新品</el-button>
          </div>
          <el-table :data="homeConfigStore.newProducts" style="width: 100%">
            <el-table-column prop="productName" label="产品名称" />
            <el-table-column prop="launchDate" label="上市日期" width="150" />
            <el-table-column label="操作" width="150">
              <template #default="{ row }">
                <el-button size="small" @click="openEditNewProduct(row)">编辑</el-button>
                <el-button size="small" type="danger" @click="deleteNewProduct(row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>

        <!-- 活动信息 -->
        <el-tab-pane label="活动信息">
          <div style="margin-bottom: 16px">
            <el-button type="primary" @click="openAddActivity">新增活动</el-button>
          </div>
          <el-table :data="homeConfigStore.activities" style="width: 100%">
            <el-table-column prop="title" label="活动标题" />
            <el-table-column prop="startDate" label="开始时间" width="150" />
            <el-table-column prop="endDate" label="结束时间" width="150" />
            <el-table-column label="操作" width="150">
              <template #default="{ row }">
                <el-button size="small" @click="openEditActivity(row)">编辑</el-button>
                <el-button size="small" type="danger" @click="deleteActivity(row.id)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </el-tab-pane>
      </el-tabs>
    </el-card>

    <!-- Banner 对话框 -->
    <el-dialog v-model="bannerVisible" :title="bannerEditId ? '编辑轮播' : '新增轮播'" width="500px">
      <el-form :model="bannerForm" label-width="100px">
        <el-form-item label="标题" required>
          <el-input v-model="bannerForm.title" />
        </el-form-item>
        <el-form-item label="图片URL" required>
          <el-input v-model="bannerForm.imageUrl" />
        </el-form-item>
        <el-form-item label="链接">
          <el-input v-model="bannerForm.link" placeholder="可选" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="bannerForm.order" :min="1" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="bannerVisible = false">取消</el-button>
        <el-button type="primary" @click="saveBanner">保存</el-button>
      </template>
    </el-dialog>

    <!-- 热销产品对话框 -->
    <el-dialog v-model="hotProductVisible" :title="hotProductEditId ? '编辑热销' : '新增热销'" width="500px">
      <el-form :model="hotProductForm" label-width="100px">
        <el-form-item label="产品名称" required>
          <el-input v-model="hotProductForm.productName" />
        </el-form-item>
        <el-form-item label="产品图片">
          <el-input v-model="hotProductForm.image" placeholder="输入图片URL" />
        </el-form-item>
        <el-form-item label="产品描述">
          <el-input v-model="hotProductForm.description" type="textarea" :rows="3" placeholder="输入产品描述" />
        </el-form-item>
        <el-form-item label="价格" required>
          <el-input-number v-model="hotProductForm.price" :precision="2" :min="0" />
        </el-form-item>
        <el-form-item label="排序">
          <el-input-number v-model="hotProductForm.order" :min="1" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="hotProductVisible = false">取消</el-button>
        <el-button type="primary" @click="saveHotProduct">保存</el-button>
      </template>
    </el-dialog>

    <!-- 新品对话框 -->
    <el-dialog v-model="newProductVisible" :title="newProductEditId ? '编辑新品' : '新增新品'" width="500px">
      <el-form :model="newProductForm" label-width="100px">
        <el-form-item label="产品名称" required>
          <el-input v-model="newProductForm.productName" />
        </el-form-item>
        <el-form-item label="产品图片">
          <el-input v-model="newProductForm.image" placeholder="输入图片URL" />
        </el-form-item>
        <el-form-item label="产品描述">
          <el-input v-model="newProductForm.description" type="textarea" :rows="3" placeholder="输入产品描述" />
        </el-form-item>
        <el-form-item label="上市日期" required>
          <el-date-picker v-model="newProductForm.launchDate" type="date" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="newProductVisible = false">取消</el-button>
        <el-button type="primary" @click="saveNewProduct">保存</el-button>
      </template>
    </el-dialog>

    <!-- 活动对话框 -->
    <el-dialog v-model="activityVisible" :title="activityEditId ? '编辑活动' : '新增活动'" width="500px">
      <el-form :model="activityForm" label-width="100px">
        <el-form-item label="活动标题" required>
          <el-input v-model="activityForm.title" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="activityForm.description" type="textarea" :rows="3" />
        </el-form-item>
        <el-form-item label="开始时间" required>
          <el-date-picker v-model="activityForm.startDate" type="datetime" />
        </el-form-item>
        <el-form-item label="结束时间" required>
          <el-date-picker v-model="activityForm.endDate" type="datetime" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="activityVisible = false">取消</el-button>
        <el-button type="primary" @click="saveActivity">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useHomeConfigStore } from '@/stores/homeConfigStore'

const homeConfigStore = useHomeConfigStore()

// Banner 相关
const bannerVisible = ref(false)
const bannerEditId = ref(null)
const bannerForm = ref({
  title: '',
  imageUrl: '',
  link: '',
  order: 1
})

const openAddBanner = () => {
  bannerEditId.value = null
  bannerForm.value = { title: '', imageUrl: '', link: '', order: 1 }
  bannerVisible.value = true
}

const openEditBanner = (row: any) => {
  bannerEditId.value = row.id
  bannerForm.value = { ...row }
  bannerVisible.value = true
}

const saveBanner = async () => {
  if (!bannerForm.value.title || !bannerForm.value.imageUrl) {
    ElMessage.error('请填写必要信息')
    return
  }
  try {
    if (bannerEditId.value) {
      await homeConfigStore.editBanner(bannerEditId.value, bannerForm.value)
      ElMessage.success('Banner 更新成功')
    } else {
      await homeConfigStore.addBanner(bannerForm.value)
      ElMessage.success('Banner 新增成功')
    }
    bannerVisible.value = false
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const deleteBanner = async (id: any) => {
  try {
    await ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' })
    await homeConfigStore.removeBanner(id)
    ElMessage.success('删除成功')
  } catch (error) {
    // 用户取消
  }
}

// 热销产品相关
const hotProductVisible = ref(false)
const hotProductEditId = ref(null)
const hotProductForm = ref({
  productName: '',
  image: '',
  description: '',
  price: 0,
  order: 1
})

const openAddHotProduct = () => {
  hotProductEditId.value = null
  hotProductForm.value = { productName: '', image: '', description: '', price: 0, order: 1 }
  hotProductVisible.value = true
}

const openEditHotProduct = (row: any) => {
  hotProductEditId.value = row.id
  hotProductForm.value = { ...row }
  hotProductVisible.value = true
}

const saveHotProduct = async () => {
  if (!hotProductForm.value.productName) {
    ElMessage.error('请填写产品名称')
    return
  }
  try {
    if (hotProductEditId.value) {
      await homeConfigStore.editHotProduct(hotProductEditId.value, hotProductForm.value)
      ElMessage.success('热销产品更新成功')
    } else {
      await homeConfigStore.addHotProduct(hotProductForm.value)
      ElMessage.success('热销产品新增成功')
    }
    hotProductVisible.value = false
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const deleteHotProduct = async (id: any) => {
  try {
    await ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' })
    await homeConfigStore.removeHotProduct(id)
    ElMessage.success('删除成功')
  } catch (error) {
    // 用户取消
  }
}

// 新品相关
const newProductVisible = ref(false)
const newProductEditId = ref(null)
const newProductForm = ref({
  productName: '',
  image: '',
  description: '',
  launchDate: ''
})

const openAddNewProduct = () => {
  newProductEditId.value = null
  newProductForm.value = { productName: '', image: '', description: '', launchDate: '' }
  newProductVisible.value = true
}

const openEditNewProduct = (row: any) => {
  newProductEditId.value = row.id
  newProductForm.value = { ...row }
  newProductVisible.value = true
}

const saveNewProduct = async () => {
  if (!newProductForm.value.productName) {
    ElMessage.error('请填写产品名称')
    return
  }
  try {
    if (newProductEditId.value) {
      await homeConfigStore.editNewProduct(newProductEditId.value, newProductForm.value)
      ElMessage.success('新品更新成功')
    } else {
      await homeConfigStore.addNewProduct(newProductForm.value)
      ElMessage.success('新品新增成功')
    }
    newProductVisible.value = false
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const deleteNewProduct = async (id: any) => {
  try {
    await ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' })
    await homeConfigStore.removeNewProduct(id)
    ElMessage.success('删除成功')
  } catch (error) {
    // 用户取消
  }
}

// 活动相关
const activityVisible = ref(false)
const activityEditId = ref(null)
const activityForm = ref({
  title: '',
  description: '',
  startDate: '',
  endDate: ''
})

const openAddActivity = () => {
  activityEditId.value = null
  activityForm.value = { title: '', description: '', startDate: '', endDate: '' }
  activityVisible.value = true
}

const openEditActivity = (row: any) => {
  activityEditId.value = row.id
  activityForm.value = { ...row }
  activityVisible.value = true
}

const saveActivity = async () => {
  if (!activityForm.value.title) {
    ElMessage.error('请填写活动标题')
    return
  }
  try {
    if (activityEditId.value) {
      await homeConfigStore.editActivity(activityEditId.value, activityForm.value)
      ElMessage.success('活动更新成功')
    } else {
      await homeConfigStore.addActivity(activityForm.value)
      ElMessage.success('活动新增成功')
    }
    activityVisible.value = false
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const deleteActivity = async (id: any) => {
  try {
    await ElMessageBox.confirm('确定删除？', '提示', { type: 'warning' })
    await homeConfigStore.removeActivity(id)
    ElMessage.success('删除成功')
  } catch (error) {
    // 用户取消
  }
}

// 初始化
onMounted(() => {
  homeConfigStore.fetchHomeConfig().catch(() => {
    ElMessage.warning('首页配置加载失败，使用本地数据')
  })
})
</script>

<style scoped>
.page {
  padding: 16px;
}
</style>