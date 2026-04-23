<template>
  <div class="item-card" :class="{ packed: item.isPacked }">
    <label class="item-checkbox">
      <input
        type="checkbox"
        :checked="item.isPacked"
        @change="$emit('toggle', item.id)"
      />
      <span class="checkmark"></span>
    </label>
    <div class="item-info">
      <span class="item-name" :class="{ strikethrough: item.isPacked }">{{ item.name }}</span>
      <span class="item-category">{{ item.category }}</span>
    </div>
    <div class="item-actions">
      <button
        v-if="item.isCustom"
        class="action-btn delete-btn"
        @click="$emit('delete', item.id)"
        title="删除"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          <line x1="10" y1="11" x2="10" y2="17"></line>
          <line x1="14" y1="11" x2="14" y2="17"></line>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TravelItem } from '../types'

interface Props {
  item: TravelItem
}

defineProps<Props>()

const emit = defineEmits<{
  toggle: [id: string]
  delete: [id: string]
}>()
</script>

<style scoped>
.item-card {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  background: white;
  border-radius: 8px;
  margin-bottom: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
}

.item-card:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.item-card.packed {
  opacity: 0.6;
  background: #f9fafb;
}

.item-checkbox {
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
  margin-right: 12px;
}

.item-checkbox input {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  height: 0;
  width: 0;
}

.checkmark {
  height: 22px;
  width: 22px;
  background-color: white;
  border: 2px solid #d1d5db;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.item-checkbox:hover input ~ .checkmark {
  border-color: #3b82f6;
}

.item-checkbox input:checked ~ .checkmark {
  background-color: #3b82f6;
  border-color: #3b82f6;
}

.checkmark::after {
  content: '';
  display: none;
  width: 6px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
  margin-bottom: 2px;
}

.item-checkbox input:checked ~ .checkmark::after {
  display: block;
}

.item-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.item-name {
  font-size: 14px;
  color: #1f2937;
  font-weight: 500;
}

.item-name.strikethrough {
  text-decoration: line-through;
  color: #9ca3af;
}

.item-category {
  font-size: 12px;
  color: #6b7280;
  margin-top: 2px;
}

.item-actions {
  display: flex;
  align-items: center;
}

.action-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 6px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
}

.delete-btn {
  color: #ef4444;
}

.delete-btn:hover {
  background-color: #fef2f2;
}
</style>
