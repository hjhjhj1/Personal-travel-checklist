<template>
  <div class="circular-progress" :style="{ width: size + 'px', height: size + 'px' }">
    <svg :viewBox="`0 0 ${size} ${size}`" :width="size" :height="size">
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="bgColor"
        :stroke-width="strokeWidth"
      />
      <circle
        :cx="size / 2"
        :cy="size / 2"
        :r="radius"
        fill="none"
        :stroke="progressColor"
        :stroke-width="strokeWidth"
        :stroke-linecap="strokeLinecap"
        :stroke-dasharray="circumference"
        :stroke-dashoffset="dashOffset"
        class="progress-circle"
        :transform="`rotate(-90 ${size / 2} ${size / 2})`"
      />
    </svg>
    <div class="progress-content">
      <span class="progress-value">{{ progress }}%</span>
      <span class="progress-label">{{ label }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  progress: number
  size?: number
  strokeWidth?: number
  bgColor?: string
  progressColor?: string
  label?: string
  strokeLinecap?: 'round' | 'butt' | 'square'
}

const props = withDefaults(defineProps<Props>(), {
  size: 120,
  strokeWidth: 8,
  bgColor: '#e5e7eb',
  progressColor: '#3b82f6',
  label: '打包进度',
  strokeLinecap: 'round'
})

const radius = computed(() => (props.size - props.strokeWidth) / 2)
const circumference = computed(() => 2 * Math.PI * radius.value)
const dashOffset = computed(() => {
  const clampedProgress = Math.min(100, Math.max(0, props.progress))
  return circumference.value * (1 - clampedProgress / 100)
})
</script>

<style scoped>
.circular-progress {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.progress-circle {
  transition: stroke-dashoffset 0.5s ease-in-out;
}

.progress-content {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.progress-value {
  font-size: 1.5rem;
  font-weight: 700;
  color: #1f2937;
}

.progress-label {
  font-size: 0.75rem;
  color: #6b7280;
  margin-top: 2px;
}
</style>
