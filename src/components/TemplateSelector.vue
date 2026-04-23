<template>
  <div class="template-selector">
    <div class="section-header">
      <h2 class="section-title">选择旅行模板</h2>
      <button class="create-btn" @click="showCreateModal = true">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="5" x2="12" y2="19"></line>
          <line x1="5" y1="12" x2="19" y2="12"></line>
        </svg>
        创建我的模板
      </button>
    </div>

    <div class="templates-grid">
      <div
        v-for="template in allTemplates"
        :key="template.id"
        class="template-card"
        :class="{
          selected: selectedTemplateId === template.id,
          custom: template.isCustom
        }"
        @click="selectTemplate(template.id)"
      >
        <div class="template-icon">{{ template.icon }}</div>
        <div class="template-info">
          <h3 class="template-name">{{ template.name }}</h3>
          <p class="template-desc">{{ template.description }}</p>
          <span class="template-count">{{ template.items.length }} 件物品</span>
        </div>
        <div class="template-actions" v-if="template.isCustom">
          <button
            class="action-btn"
            @click.stop="handleDeleteTemplate(template.id)"
            title="删除模板"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>

    <div class="action-bar" v-if="selectedTemplateId">
      <button class="primary-btn" @click="handleStartChecklist">
        开始打包
      </button>
    </div>
  </div>

  <div v-if="showCreateModal" class="modal-overlay" @click.self="showCreateModal = false">
    <div class="modal-content">
      <div class="modal-header">
        <h3>创建我的模板</h3>
        <button class="close-btn" @click="showCreateModal = false">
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
            v-model="newTemplateName"
            type="text"
            placeholder="例如：周末短途旅行"
          />
        </div>
        <div class="form-group">
          <label>模板描述</label>
          <input
            v-model="newTemplateDesc"
            type="text"
            placeholder="例如：适合2-3天的短途旅行"
          />
        </div>
        <div class="form-group">
          <label>基于已有模板（可选）</label>
          <select v-model="baseTemplateId">
            <option value="">不基于任何模板</option>
            <option v-for="t in defaultTemplates" :key="t.id" :value="t.id">
              {{ t.icon }} {{ t.name }}
            </option>
          </select>
        </div>
      </div>
      <div class="modal-footer">
        <button class="secondary-btn" @click="showCreateModal = false">取消</button>
        <button class="primary-btn" @click="handleCreateTemplate" :disabled="!newTemplateName.trim()">
          创建模板
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useTemplateStore } from '../stores/template'
import { useChecklistStore } from '../stores/checklist'
import { defaultTemplates } from '../data/templates'
import type { TravelItem } from '../types'

const templateStore = useTemplateStore()
const checklistStore = useChecklistStore()

const showCreateModal = ref(false)
const newTemplateName = ref('')
const newTemplateDesc = ref('')
const baseTemplateId = ref('')

const allTemplates = computed(() => templateStore.allTemplates)
const selectedTemplateId = computed(() => templateStore.selectedTemplateId)

const selectTemplate = (id: string) => {
  templateStore.selectTemplate(id)
}

const handleStartChecklist = () => {
  const template = templateStore.selectedTemplate
  if (template) {
    checklistStore.createChecklist(template.id, template.name, template.items)
  }
}

const handleDeleteTemplate = (id: string) => {
  if (confirm('确定要删除这个模板吗？')) {
    templateStore.deleteCustomTemplate(id)
  }
}

const handleCreateTemplate = () => {
  let items: TravelItem[] = []
  
  if (baseTemplateId.value) {
    const baseTemplate = defaultTemplates.find(t => t.id === baseTemplateId.value)
    if (baseTemplate) {
      items = [...baseTemplate.items]
    }
  }
  
  templateStore.createCustomTemplate(
    newTemplateName.value,
    newTemplateDesc.value,
    items
  )
  
  showCreateModal.value = false
  newTemplateName.value = ''
  newTemplateDesc.value = ''
  baseTemplateId.value = ''
}
</script>

<style scoped>
.template-selector {
  padding: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  color: #1f2937;
  margin: 0;
}

.create-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s ease;
}

.create-btn:hover {
  background: #2563eb;
}

.templates-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.template-card {
  display: flex;
  align-items: center;
  padding: 16px;
  background: white;
  border-radius: 12px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: relative;
}

.template-card:hover {
  border-color: #93c5fd;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.template-card.selected {
  border-color: #3b82f6;
  background: #eff6ff;
}

.template-card.custom::before {
  content: '我的模板';
  position: absolute;
  top: 8px;
  right: 8px;
  font-size: 10px;
  padding: 2px 8px;
  background: #f59e0b;
  color: white;
  border-radius: 4px;
}

.template-icon {
  font-size: 2.5rem;
  margin-right: 16px;
}

.template-info {
  flex: 1;
}

.template-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin: 0 0 4px 0;
}

.template-desc {
  font-size: 13px;
  color: #6b7280;
  margin: 0 0 6px 0;
}

.template-count {
  font-size: 12px;
  color: #3b82f6;
  font-weight: 500;
}

.template-actions {
  margin-left: 8px;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
  border-radius: 4px;
  color: #9ca3af;
  transition: all 0.2s ease;
}

.action-btn:hover {
  color: #ef4444;
  background: #fef2f2;
}

.action-bar {
  margin-top: 24px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
  display: flex;
  justify-content: center;
}

.primary-btn {
  padding: 12px 32px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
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

.form-group input,
.form-group select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 14px;
  transition: border-color 0.2s ease;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus {
  outline: none;
  border-color: #3b82f6;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 20px;
  border-top: 1px solid #e5e7eb;
}
</style>
