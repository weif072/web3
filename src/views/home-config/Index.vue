<template>
  <div class="admin-page">
    <el-card class="admin-card">
      <template #header>
        <span class="admin-title">首页内容管理</span>
      </template>

      <el-tabs>
        <!-- 首页基础信息 -->
        <el-tab-pane label="首页基础信息">
          <el-form :model="basicInfoForm" label-width="130px" style="max-width: 900px">
            <el-form-item label="主标题" required>
              <el-input v-model="basicInfoForm.heroTitle" />
            </el-form-item>
            <el-form-item label="副标题" required>
              <el-input v-model="basicInfoForm.heroSubtitle" />
            </el-form-item>
            <el-form-item label="按钮文字" required>
              <el-input v-model="basicInfoForm.heroButtonText" />
            </el-form-item>
            <el-form-item label="按钮链接" required>
              <el-input v-model="basicInfoForm.heroButtonLink" placeholder="例如 /web/products" />
            </el-form-item>
            <el-form-item label="背景类型" required>
              <el-radio-group v-model="basicInfoForm.heroBackgroundType">
                <el-radio-button label="default" value="default">默认渐变</el-radio-button>
                <el-radio-button label="image" value="image">背景图片</el-radio-button>
                <el-radio-button label="video" value="video">背景视频</el-radio-button>
              </el-radio-group>
            </el-form-item>
            <el-form-item v-if="basicInfoForm.heroBackgroundType === 'image'" label="背景图片 URL" required>
              <el-space style="width: 100%" direction="vertical" fill>
                <el-input v-model="basicInfoForm.heroBackgroundImageUrl" placeholder="输入背景图片地址" />
                <el-button @click="triggerHeroImageSelect">本地上传图片</el-button>
              </el-space>
              <input
                ref="heroImageFileInput"
                type="file"
                accept="image/*"
                style="display: none"
                @change="onHeroImageFileChange"
              />
            </el-form-item>
            <el-form-item v-if="basicInfoForm.heroBackgroundType === 'video'" label="背景视频 URL" required>
              <el-space style="width: 100%" direction="vertical" fill>
                <el-input v-model="basicInfoForm.heroVideoUrl" placeholder="输入 mp4 视频地址" />
                <el-button @click="triggerHeroVideoSelect">本地上传视频</el-button>
              </el-space>
              <input
                ref="heroVideoFileInput"
                type="file"
                accept="video/*"
                style="display: none"
                @change="onHeroVideoFileChange"
              />
            </el-form-item>
            <el-form-item v-if="basicInfoForm.heroBackgroundType === 'video'" label="视频封面图">
              <el-input v-model="basicInfoForm.heroVideoPoster" placeholder="可选" />
            </el-form-item>

            <el-divider>品牌介绍模块（4 项）</el-divider>
            <div v-for="(item, index) in basicInfoForm.brandModules" :key="`brand-module-${index}`">
              <el-form-item :label="`模块${index + 1}标题`" required>
                <el-input v-model="item.title" />
              </el-form-item>
              <el-form-item :label="`模块${index + 1}文案`" required>
                <el-input v-model="item.content" type="textarea" :rows="3" />
              </el-form-item>
            </div>

            <el-form-item>
              <el-button type="primary" @click="saveBasicInfo">保存基础信息</el-button>
              <el-button @click="resetBasicInfo">重置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>

        <!-- 热销产品 -->
        <el-tab-pane label="热销产品">
          <div class="admin-action">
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
          <div class="admin-action">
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
          <div class="admin-action">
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
import type { HomeBasicInfo } from '@/api/homeConfig'
import { useHomeConfigStore } from '@/stores/homeConfigStore'

const homeConfigStore = useHomeConfigStore()

const createDefaultBasicInfo = (): HomeBasicInfo => ({
  heroTitle: '一杯好茶',
  heroSubtitle: '用心做好每一杯茶',
  heroButtonText: '浏览产品',
  heroButtonLink: '/web/products',
  heroBackgroundType: 'default',
  heroBackgroundImageUrl: '',
  heroVideoUrl: '',
  heroVideoPoster: '',
  brandModules: [
    { title: '品牌主张', content: '让当代茶饮回归茶本身，以稳定品质传递温和、真实、可持续的生活方式。' },
    { title: '品牌价值观', content: '真材实料、长期主义、诚实沟通，用稳定品质建立长期信任。' },
    { title: '品牌愿景', content: '成为更具东方审美与国际表达力的新式茶饮品牌，让好茶走进更多人的日常。' },
    { title: '市场定位', content: '面向追求质感生活的城市消费者，提供兼具风味层次与空间体验的精品茶饮。' }
  ]
})

const basicInfoForm = ref<HomeBasicInfo>(createDefaultBasicInfo())
const heroImageFileInput = ref<HTMLInputElement | null>(null)
const heroVideoFileInput = ref<HTMLInputElement | null>(null)

const readLocalFileAsDataUrl = (file: File) => {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result || ''))
    reader.onerror = () => reject(new Error('文件读取失败'))
    reader.readAsDataURL(file)
  })
}

const triggerHeroImageSelect = () => {
  heroImageFileInput.value?.click()
}

const triggerHeroVideoSelect = () => {
  heroVideoFileInput.value?.click()
}

const onHeroImageFileChange = async (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  if (file.size > 5 * 1024 * 1024) {
    ElMessage.error('图片大小不能超过 5MB')
    input.value = ''
    return
  }

  try {
    basicInfoForm.value.heroBackgroundImageUrl = await readLocalFileAsDataUrl(file)
    basicInfoForm.value.heroBackgroundType = 'image'
    ElMessage.success('图片已选择')
  } catch (error) {
    ElMessage.error('图片读取失败')
  } finally {
    input.value = ''
  }
}

const onHeroVideoFileChange = async (event: Event) => {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return

  if (file.size > 30 * 1024 * 1024) {
    ElMessage.error('视频大小不能超过 30MB')
    input.value = ''
    return
  }

  try {
    basicInfoForm.value.heroVideoUrl = await readLocalFileAsDataUrl(file)
    basicInfoForm.value.heroBackgroundType = 'video'
    ElMessage.success('视频已选择')
  } catch (error) {
    ElMessage.error('视频读取失败')
  } finally {
    input.value = ''
  }
}

const normalizeBrandModules = (modules?: Array<{ title: string; content: string }>) => {
  const list = Array.isArray(modules) ? modules.slice(0, 4) : []
  while (list.length < 4) {
    list.push({ title: '', content: '' })
  }
  return list
}

const syncBasicInfoForm = () => {
  const fromStore = homeConfigStore.basicInfo
  const defaults = createDefaultBasicInfo()
  basicInfoForm.value = {
    ...defaults,
    ...fromStore,
    brandModules: normalizeBrandModules(fromStore?.brandModules || defaults.brandModules)
  }
}

const resetBasicInfo = () => {
  syncBasicInfoForm()
}

const saveBasicInfo = async () => {
  if (!basicInfoForm.value.heroTitle || !basicInfoForm.value.heroSubtitle || !basicInfoForm.value.heroButtonText || !basicInfoForm.value.heroButtonLink) {
    ElMessage.error('请填写首页主视觉必填项')
    return
  }

  if (basicInfoForm.value.heroBackgroundType === 'image' && !basicInfoForm.value.heroBackgroundImageUrl) {
    ElMessage.error('图片模式下请填写背景图片 URL')
    return
  }

  if (basicInfoForm.value.heroBackgroundType === 'video' && !basicInfoForm.value.heroVideoUrl) {
    ElMessage.error('视频模式下请填写背景视频 URL')
    return
  }

  const invalidBrandModule = basicInfoForm.value.brandModules.some(item => !item.title || !item.content)
  if (invalidBrandModule) {
    ElMessage.error('请完整填写品牌介绍 4 个模块')
    return
  }

  try {
    await homeConfigStore.saveBasicInfo({
      ...basicInfoForm.value,
      brandModules: normalizeBrandModules(basicInfoForm.value.brandModules)
    })
    ElMessage.success('首页基础信息保存成功')
  } catch (error) {
    ElMessage.error('保存失败')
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
  }).finally(() => {
    syncBasicInfoForm()
  })
})
</script>