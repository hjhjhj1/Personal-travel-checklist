import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { TravelTemplate, TravelItem } from '../types'
import { defaultTemplates } from '../data/templates'

const generateId = () => Math.random().toString(36).substring(2, 9)

const STORAGE_KEY = 'my-travel-templates'

export const useTemplateStore = defineStore('template', () => {
  const customTemplates = ref<TravelTemplate[]>([])
  const selectedTemplateId = ref<string | null>(null)

  const allTemplates = computed(() => {
    return [...defaultTemplates, ...customTemplates.value]
  })

  const selectedTemplate = computed(() => {
    if (!selectedTemplateId.value) return null
    return allTemplates.value.find(t => t.id === selectedTemplateId.value) || null
  })

  const loadCustomTemplates = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        customTemplates.value = JSON.parse(stored)
      }
    } catch (e) {
      console.error('Failed to load custom templates:', e)
    }
  }

  const saveCustomTemplates = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customTemplates.value))
    } catch (e) {
      console.error('Failed to save custom templates:', e)
    }
  }

  const selectTemplate = (templateId: string) => {
    selectedTemplateId.value = templateId
  }

  const createCustomTemplate = (name: string, description: string, items: TravelItem[]): TravelTemplate => {
    const template: TravelTemplate = {
      id: `custom-${generateId()}`,
      name,
      icon: '📝',
      description,
      isCustom: true,
      items: items.map(item => ({
        ...item,
        id: generateId()
      }))
    }
    customTemplates.value.push(template)
    saveCustomTemplates()
    return template
  }

  const deleteCustomTemplate = (templateId: string) => {
    const index = customTemplates.value.findIndex(t => t.id === templateId)
    if (index > -1) {
      customTemplates.value.splice(index, 1)
      if (selectedTemplateId.value === templateId) {
        selectedTemplateId.value = null
      }
      saveCustomTemplates()
    }
  }

  const updateCustomTemplate = (templateId: string, updates: Partial<TravelTemplate>) => {
    const template = customTemplates.value.find(t => t.id === templateId)
    if (template) {
      Object.assign(template, updates)
      saveCustomTemplates()
    }
  }

  const addItemToCustomTemplate = (templateId: string, item: Omit<TravelItem, 'id'>) => {
    const template = customTemplates.value.find(t => t.id === templateId)
    if (template) {
      template.items.push({
        ...item,
        id: generateId()
      })
      saveCustomTemplates()
    }
  }

  const removeItemFromCustomTemplate = (templateId: string, itemId: string) => {
    const template = customTemplates.value.find(t => t.id === templateId)
    if (template) {
      const index = template.items.findIndex(i => i.id === itemId)
      if (index > -1) {
        template.items.splice(index, 1)
        saveCustomTemplates()
      }
    }
  }

  return {
    customTemplates,
    selectedTemplateId,
    allTemplates,
    selectedTemplate,
    loadCustomTemplates,
    selectTemplate,
    createCustomTemplate,
    deleteCustomTemplate,
    updateCustomTemplate,
    addItemToCustomTemplate,
    removeItemFromCustomTemplate
  }
})
