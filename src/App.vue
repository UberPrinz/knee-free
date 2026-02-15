<template>
  <div id="app">
    <div v-if="loading" class="loading">
      <p>Loading...</p>
    </div>
    
    <div v-else-if="error" class="error">
      <p>Failed to load configuration</p>
      <p>{{ error }}</p>
    </div>
    
    <LotteryContainer v-else-if="config?.modules?.lottery?.enabled" :config="config.modules.lottery.config" />
    
    <div v-else class="no-content">
      <p>No modules enabled</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { loadConfig } from '@/utils/configLoader.js'
import LotteryContainer from '@/components/lottery/LotteryContainer.vue'

const config = ref(null)
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    config.value = await loadConfig()
  } catch (e) {
    error.value = e.message
    console.error('Failed to load config:', e)
  } finally {
    loading.value = false
  }
})
</script>

<style>
.loading,
.error,
.no-content {
  @apply min-h-screen flex items-center justify-center text-center;
}

.error {
  @apply text-red-600;
}
</style>
