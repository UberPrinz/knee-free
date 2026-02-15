<template>
  <div class="lottery-container">
    <Confetti :isActive="showConfetti" @complete="showConfetti = false" />
    
    <div class="content-box">
      <h1>{{ config.title }}</h1>
      <p class="subtitle">{{ config.subtitle }}</p>
      
      <GiftBox 
        :isShaking="isDrawing"
        @click="startLottery"
      />
      
      <button 
        class="btn-draw"
        :disabled="isDrawing"
        @click="startLottery"
      >
        {{ buttonText }}
      </button>
    </div>
    
    <PrizeModal 
      :isVisible="showModal"
      :prize="currentPrize || {}"
      @close="closeModal"
    />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useLotteryStore } from '@/stores/lottery.js'
import GiftBox from './GiftBox.vue'
import PrizeModal from './PrizeModal.vue'
import Confetti from './Confetti.vue'

const props = defineProps({
  config: {
    type: Object,
    required: true
  }
})

const lotteryStore = useLotteryStore()

const isDrawing = ref(false)
const showModal = ref(false)
const showConfetti = ref(false)
const hasDrawn = ref(false)

const currentPrize = computed(() => lotteryStore.currentPrize)

const buttonText = computed(() => {
  if (isDrawing.value) {
    return '正在抽取好运...'
  }
  return hasDrawn.value ? '再抽一次 (如果不满意的话?)' : '点击开启惊喜'
})

lotteryStore.setPrizes(
  props.config.prizes,
  props.config.guaranteedWin
)

async function startLottery() {
  if (isDrawing.value) return
  
  isDrawing.value = true
  lotteryStore.reset()
  
  await new Promise(resolve => setTimeout(resolve, 2000))
  
  const prize = lotteryStore.draw()
  
  isDrawing.value = false
  hasDrawn.value = true
  showModal.value = true
  showConfetti.value = true
}

function closeModal() {
  showModal.value = false
}
</script>

<style scoped>
.lottery-container {
  @apply min-h-screen flex items-center justify-center p-4;
  background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 99%, #fad0c4 100%);
}

.content-box {
  @apply w-11/12 max-w-md p-10 rounded-3xl text-center relative;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 10px 30px rgba(214, 51, 108, 0.3);
}

h1 {
  @apply text-3xl font-bold mb-2;
  color: #c2255c;
}

.subtitle {
  @apply text-base mb-8;
  color: #862e9c;
}

.btn-draw {
  @apply px-10 py-4 text-xl rounded-full text-white border-0 cursor-pointer transition-all;
  background: linear-gradient(45deg, #fa5252, #e64980);
  box-shadow: 0 4px 15px rgba(230, 73, 128, 0.4);
}

.btn-draw:hover:not(:disabled) {
  @apply transform scale-105;
}

.btn-draw:disabled {
  @apply cursor-not-allowed opacity-60;
  background: #ccc;
  box-shadow: none;
}
</style>
