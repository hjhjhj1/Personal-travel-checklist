<template>
  <div class="checklist-container">
    <div class="checklist-header">
      <div class="header-left">
        <button class="back-btn" @click="$emit('back')">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="15 18 9 12 15 6"></polyline>
          </svg>
          返回
        </button>
        <div class="title-info">
          <h1 class="checklist-title">{{ currentChecklist?.templateName }}</h1>
          <span class="checklist-count">
            共 {{ items.length }} 件物品，已打包 {{ packedItems.length }} 件
          </span>
        </div>
      </div>
      <div class="header-actions">
        <button class="action-btn icon-btn" @click="handleReset" title="重置所有">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="23 4 23 10 17 10"></polyline>
            <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
          </svg>
        </button>
        <button class="action-btn icon-btn" @click="handleSaveAsTemplate" title="保存为我的模板">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
            <polyline points="17 21 17 13 7 13 7 21"></polyline>
            <polyline points="7 3 7 8 15 8"></polyline>
          </svg>
        </button>
        <button class="action-btn icon-btn" @click="handleExportExcel" title="导出Excel">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
        </button>
      </div>
    </div>

    <div class="progress-section">
      <CircularProgress
        :progress="progress"
        :size="140"
        :stroke-width="10"
        progress-color="#3b82f6"
        label="打包进度"
      />
      <div class="progress-info">
        <div class="progress-stat">
          <span class="stat-number">{{ unpackedItems.length }}</span>
          <span class="stat-label">待打包</span>
        </div>
        <div class="progress-divider"></div>
        <div class="progress-stat">
          <span class="stat-number">{{ packedItems.length }}</span>
          <span class="stat-label">已打包</span>
        </div>
        <div class="progress-divider"></div>
        <div class="progress-stat">
          <span class="stat-number">{{ progress }}%</span>
          <span class="stat-label">完成率</span>
        </div>
      </div>
    </div>

    <div class="add-item-section">
      <div class="add-item-form">
        <input
          v-model="newItemName"
          type="text"
          placeholder="添加物品名称..."
          @keyup.enter="handleAddItem"
        />
        <select v-model="newItemCategory">
          <option value="其他">其他</option>
          <option v-for="cat in categories" :key="cat" :value="cat">{{ cat }}</option>
        </select>
        <button class="add-btn" @click="handleAddItem" :disabled="!newItemName.trim()">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
          添加
        </button>
      </div>
    </div>

    <div class="items-section">
      <div class="unpacked-section" v-if="unpackedItems.length > 0">
        <div class="section-header">
          <h3 class="section-title">
            <span class="title-icon">📦</span>
            待打包物品
            <span class="item-count">({{ unpackedItems.length }})</span>
          </h3>
          <button class="mark-all-btn" @click="handleMarkAllPacked">
            全部打包
          </button>
        </div>
        <div class="items-list">
          <TravelItem
            v-for="item in sortedUnpackedItems"
            :key="item.id"
            :item="item"
            @toggle="handleToggleItem"
            @delete="handleDeleteItem"
          />
        </div>
      </div>

      <div class="packed-section" v-if="packedItems.length > 0">
        <div class="section-header collapsible" @click="packedCollapsed = !packedCollapsed">
          <h3 class="section-title">
            <span class="title-icon">✅</span>
            已打包物品
            <span class="item-count">({{ packedItems.length }})</span>
          </h3>
          <svg
            class="collapse-icon"
            :class="{ rotated: packedCollapsed }"
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="6 9 12 15 18 9"></polyline>
          </svg>
        </div>
        <div class="items-list" v-show="!packedCollapsed">
          <TravelItem
            v-for="item in sortedPackedItems"
            :key="item.id"
            :item="item"
            @toggle="handleToggleItem"
            @delete="handleDeleteItem"
          />
        </div>
      </div>

      <div class="empty-state" v-if="items.length === 0">
        <div class="empty-icon">📋</div>
        <h3>清单是空的</h3>
        <p>添加一些物品开始你的打包之旅吧！</p>
      </div>
    </div>
  </div>

  <div v-if="showSaveTemplateModal" class="modal-overlay" @click.self="showSaveTemplateModal = false">
    <div class="modal-content">
      <div class="modal-header">
        <h3>保存为我的模板</h3>
        <button class="close-btn" @click="showSaveTemplateModal = false">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="modal-body">
        <div class="form-group">
          <label>模板名称</label>
          <input
            v-model="saveTemplateName"
            type="text"
            placeholder="输入模板名称"
          />
        </div>
        <div class="form-group">
          <label>模板描述</label>
          <input
            v-model="saveTemplateDesc"
            type="text"
            placeholder="输入模板描述（可选）"
          />
        </div>
        <div class="form-group">
          <label class="checkbox-label">
            <input type="checkbox" v-model="saveOnlyPacked" />
            只保存已打包的物品
          </label>
        </div>
      </div>
      <div class="modal-footer">
        <button class="secondary-btn" @click="showSaveTemplateModal = false">取消</button>
        <button class="primary-btn" @click="handleConfirmSaveTemplate" :disabled="!saveTemplateName.trim()">
          保存模板
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useChecklistStore } from '../stores/checklist'
import { useTemplateStore } from '../stores/template'
import CircularProgress from './CircularProgress.vue'
import TravelItem from './TravelItem.vue'
import * as XLSX from 'xlsx'
import type { TravelChecklist, TravelItem as TravelItemType } from '../types'

const emit = defineEmits(['back'])

const checklistStore = useChecklistStore()
const templateStore = useTemplateStore()

const newItemName = ref('')
const newItemCategory = ref('其他')
const packedCollapsed = ref(false)
const showSaveTemplateModal = ref(false)
const saveTemplateName = ref('')
const saveTemplateDesc = ref('')
const saveOnlyPacked = ref(false)

const currentChecklist = computed(() => checklistStore.currentChecklist)
const items = computed(() => checklistStore.items)
const unpackedItems = computed(() => checklistStore.unpackedItems)
const packedItems = computed(() => checklistStore.packedItems)
const progress = computed(() => checklistStore.progress)
const categories = computed(() => checklistStore.categories)

const sortedUnpackedItems = computed(() => {
  return [...unpackedItems.value].sort((a, b) => a.category.localeCompare(b.category))
})

const sortedPackedItems = computed(() => {
  return [...packedItems.value].sort((a, b) => a.category.localeCompare(b.category))
})

const handleToggleItem = (id: string) => {
  checklistStore.toggleItem(id)
}

const handleDeleteItem = (id: string) => {
  if (confirm('确定要删除这个物品吗？')) {
    checklistStore.removeItem(id)
  }
}

const handleAddItem = () => {
  if (newItemName.value.trim()) {
    checklistStore.addItem(newItemName.value.trim(), newItemCategory.value)
    newItemName.value = ''
    newItemCategory.value = '其他'
  }
}

const handleReset = () => {
  if (confirm('确定要重置所有物品的打包状态吗？')) {
    checklistStore.resetAllItems()
  }
}

const handleMarkAllPacked = () => {
  if (confirm('确定要将所有待打包物品标记为已打包吗？')) {
    checklistStore.markAllAsPacked()
  }
}

const handleSaveAsTemplate = () => {
  saveTemplateName.value = currentChecklist.value?.templateName || ''
  saveTemplateDesc.value = ''
  saveOnlyPacked.value = false
  showSaveTemplateModal.value = true
}

const handleConfirmSaveTemplate = () => {
  if (!saveTemplateName.value.trim()) return

  let itemsToSave: TravelItemType[] = items.value
  if (saveOnlyPacked.value) {
    itemsToSave = packedItems.value
  }

  templateStore.createCustomTemplate(
    saveTemplateName.value,
    saveTemplateDesc.value,
    itemsToSave
  )

  showSaveTemplateModal.value = false
  alert('模板保存成功！')
}

const handleExportExcel = () => {
  if (!currentChecklist.value) return

  const data = items.value.map(item => ({
    '物品名称': item.name,
    '分类': item.category,
    '状态': item.isPacked ? '已打包' : '待打包',
    '自定义': item.isCustom ? '是' : '否'
  }))

  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, '打包清单')

  worksheet['!cols'] = [
    { wch: 30 },
    { wch: 15 },
    { wch: 10 },
    { wch: 10 }
  ]

  const now = new Date()
  const dateStr = now.toISOString().split('T')[0]
  const fileName = `${currentChecklist.value.templateName}-打包清单-${dateStr}.xlsx`

  XLSX.writeFile(workbook, fileName)
}
</script>

<style scoped>
.checklist-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.checklist-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.back-btn {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s ease;
}

.back-btn:hover {
  background: #f9fafb;
  border-color: #9ca3af;
  color: #374151;
}

.title-info {
  display: flex;
  flex-direction: column;
}

.checklist-title {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.checklist-count {
  font-size: 14px;
  color: #6b7280;
  margin-top: 4px;
}

.header-actions {
  display: flex;
  gap: 8px;
}

.action-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s ease;
}

.action-btn:hover {
  background: #f9fafb;
  border-color: #3b82f6;
  color: #3b82f6;
}

.icon-btn {
  padding: 8px;
}

.progress-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 40px;
  padding: 24px;
  background: white;
  border-radius: 16px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.progress-info {
  display: flex;
  align-items: center;
  gap: 24px;
}

.progress-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-number {
  font-size: 2rem;
  font-weight: 700;
  color: #1f2937;
}

.stat-label {
  font-size: 14px;
  color: #6b7280;
  margin-top: 4px;
}

.progress-divider {
  width: 1px;
  height: 40px;
  background: #e5e7eb;
}

.add-item-section {
  margin-bottom: 24px;
}

.add-item-form {
  display: flex;
  gap: 12px;
  padding: 16px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.add-item-form input,
.add-item-form select {
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;
}

.add-item-form input:focus,
.add-item-form select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.add-item-form input {
  flex: 1;
  min-width: 200px;
}

.add-item-form select {
  width: 120px;
}

.add-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease;
}

.add-btn:hover:not(:disabled) {
  background: #2563eb;
}

.add-btn:disabled {
  background: #93c5fd;
  cursor: not-allowed;
}

.items-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.section-header.collapsible {
  cursor: pointer;
  padding: 8px 0;
  border-radius: 8px;
  transition: background 0.2s ease;
}

.section-header.collapsible:hover {
  background: #f9fafb;
  padding-left: 8px;
  padding-right: 8px;
  margin-left: -8px;
  margin-right: -8px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.title-icon {
  font-size: 18px;
}

.item-count {
  font-weight: normal;
  color: #6b7280;
  font-size: 14px;
}

.mark-all-btn {
  padding: 6px 12px;
  background: white;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 13px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.2s ease;
}

.mark-all-btn:hover {
  background: #eff6ff;
  border-color: #3b82f6;
  color: #3b82f6;
}

.collapse-icon {
  transition: transform 0.3s ease;
}

.collapse-icon.rotated {
  transform: rotate(-180deg);
}

.unpacked-section,
.packed-section {
  background: #f9fafb;
  border-radius: 12px;
  padding: 16px;
}

.items-list {
  max-height: 400px;
  overflow-y: auto;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  background: white;
  border-radius: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.empty-icon {
  font-size: 3rem;
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 8px 0;
}

.empty-state p {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  border-radius: 16px;
  width: 90%;
  max-width: 480px;
  max-height: 90vh;
  overflow: auto;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-bottom: 1px solid #e5e7eb;
}

.modal-header h3 {
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  color: #6b7280;
  transition: all 0.2s ease;
}

.close-btn:hover {
  color: #1f2937;
  background: #f3f4f6;
}

.modal-body {
  padding: 20px;
}

.form-group {
  margin-bottom: 16px;
}

.form-group:last-child {
  margin-bottom: 0;
}

.form-group label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 8px;
}

.form-group input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;
  box-sizing: border-box;
}

.form-group input:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.checkbox-label {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
}

.checkbox-label input {
  width: auto;
  margin: 0;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
}

.primary-btn {
  padding: 10px 24px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease;
}

.primary-btn:hover:not(:disabled) {
  background: #2563eb;
}

.primary-btn:disabled {
  background: #93c5fd;
  cursor: not-allowed;
}

.secondary-btn {
  padding: 10px 24px;
  background: white;
  color: #6b7280;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.secondary-btn:hover {
  background: #f9fafb;
}
</style>
