<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useTemplateStore } from './stores/template'
import { useChecklistStore } from './stores/checklist'
import TemplateSelector from './components/TemplateSelector.vue'
import TravelChecklist from './components/TravelChecklist.vue'

const templateStore = useTemplateStore()
const checklistStore = useChecklistStore()

const hasActiveChecklist = computed(() => !!checklistStore.currentChecklist)

const handleBackToTemplates = () => {
  if (checklistStore.items.length > 0) {
    if (!confirm('确定要返回模板选择吗？当前清单数据将被保留。')) {
      return
    }
  }
  templateStore.selectTemplate('')
  checklistStore.clearChecklist()
}

onMounted(() => {
  templateStore.loadCustomTemplates()
  checklistStore.loadChecklist()
})
</script>

<template>
  <div class="app-container">
    <header class="app-header">
      <div class="header-content">
        <h1 class="app-title">
          <span class="title-icon">🧳</span>
          个人旅行清单
        </h1>
        <p class="app-subtitle">每次旅行前列清单，打钩收拾，不怕漏东西</p>
      </div>
    </header>
    <main class="app-main">
      <TravelChecklist v-if="hasActiveChecklist" @back="handleBackToTemplates" />
      <TemplateSelector v-else />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  min-height: 100vh;
}

.app-container {
  min-height: 100vh;
}

.app-header {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.header-content {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}

.app-title {
  font-size: 1.75rem;
  font-weight: 700;
  color: #1f2937;
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 4px;
}

.title-icon {
  font-size: 2rem;
}

.app-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin: 0;
}

.app-main {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px;
}
</style>
