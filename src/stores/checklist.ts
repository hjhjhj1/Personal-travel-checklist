import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { TravelItem, TravelChecklist } from '../types'

const generateId = () => Math.random().toString(36).substring(2, 9)

const STORAGE_KEY = 'current-checklist'

export const useChecklistStore = defineStore('checklist', () => {
  const currentChecklist = ref<TravelChecklist | null>(null)

  const items = computed(() => currentChecklist.value?.items || [])

  const unpackedItems = computed(() => {
    return items.value.filter(item => !item.isPacked)
  })

  const packedItems = computed(() => {
    return items.value.filter(item => item.isPacked)
  })

  const progress = computed(() => {
    const total = items.value.length
    if (total === 0) return 0
    const packed = items.value.filter(i => i.isPacked).length
    return Math.round((packed / total) * 100)
  })

  const categories = computed(() => {
    const cats = new Set<string>()
    items.value.forEach(item => cats.add(item.category))
    return Array.from(cats)
  })

  const loadChecklist = () => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        currentChecklist.value = JSON.parse(stored)
      }
    } catch (e) {
      console.error('Failed to load checklist:', e)
    }
  }

  const saveChecklist = () => {
    try {
      if (currentChecklist.value) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(currentChecklist.value))
      }
    } catch (e) {
      console.error('Failed to save checklist:', e)
    }
  }

  const createChecklist = (templateId: string, templateName: string, items: TravelItem[]) => {
    const now = new Date().toISOString()
    currentChecklist.value = {
      id: generateId(),
      templateId,
      templateName,
      items: items.map(item => ({
        ...item,
        id: generateId(),
        isPacked: false
      })),
      createdAt: now,
      updatedAt: now
    }
    saveChecklist()
  }

  const toggleItem = (itemId: string) => {
    if (!currentChecklist.value) return

    const item = currentChecklist.value.items.find(i => i.id === itemId)
    if (item) {
      item.isPacked = !item.isPacked
      currentChecklist.value.updatedAt = new Date().toISOString()
      saveChecklist()
    }
  }

  const addItem = (name: string, category: string = '其他') => {
    if (!currentChecklist.value) return

    const newItem: TravelItem = {
      id: generateId(),
      name,
      category,
      isPacked: false,
      isCustom: true
    }

    currentChecklist.value.items.push(newItem)
    currentChecklist.value.updatedAt = new Date().toISOString()
    saveChecklist()
  }

  const removeItem = (itemId: string) => {
    if (!currentChecklist.value) return

    const index = currentChecklist.value.items.findIndex(i => i.id === itemId)
    if (index > -1) {
      currentChecklist.value.items.splice(index, 1)
      currentChecklist.value.updatedAt = new Date().toISOString()
      saveChecklist()
    }
  }

  const updateItem = (itemId: string, updates: Partial<TravelItem>) => {
    if (!currentChecklist.value) return

    const item = currentChecklist.value.items.find(i => i.id === itemId)
    if (item) {
      Object.assign(item, updates)
      currentChecklist.value.updatedAt = new Date().toISOString()
      saveChecklist()
    }
  }

  const clearChecklist = () => {
    currentChecklist.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  const resetAllItems = () => {
    if (!currentChecklist.value) return

    currentChecklist.value.items.forEach(item => {
      item.isPacked = false
    })
    currentChecklist.value.updatedAt = new Date().toISOString()
    saveChecklist()
  }

  const markAllAsPacked = () => {
    if (!currentChecklist.value) return

    currentChecklist.value.items.forEach(item => {
      item.isPacked = true
    })
    currentChecklist.value.updatedAt = new Date().toISOString()
    saveChecklist()
  }

  return {
    currentChecklist,
    items,
    unpackedItems,
    packedItems,
    progress,
    categories,
    loadChecklist,
    createChecklist,
    toggleItem,
    addItem,
    removeItem,
    updateItem,
    clearChecklist,
    resetAllItems,
    markAllAsPacked
  }
})
