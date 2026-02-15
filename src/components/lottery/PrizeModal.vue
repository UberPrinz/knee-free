<template>
  <div v-show="isVisible" class="modal">
    <div class="modal-content animate-pop-in">
      <span class="prize-icon">{{ prize.icon }}</span>
      <div class="prize-name">{{ prize.name }}</div>
      <div class="prize-desc">{{ prize.desc }}</div>
      <button class="btn-close" @click="$emit('close')">
        开心收下 ❤️
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isVisible: {
    type: Boolean,
    default: false
  },
  prize: {
    type: Object,
    required: true
  }
})

defineEmits(['close'])
</script>

<style scoped>
.modal {
  @apply fixed inset-0 z-50 flex items-center justify-center;
  background: rgba(0, 0, 0, 0.6);
}

.modal-content {
  @apply w-11/12 max-w-sm p-8 rounded-3xl text-center relative;
  background: white;
}

.prize-icon {
  @apply text-7xl block mb-4;
}

.prize-name {
  @apply text-2xl font-bold mb-3;
  color: #c2255c;
}

.prize-desc {
  @apply text-sm mb-5;
  color: #666;
}

.btn-close {
  @apply px-8 py-3 rounded-full text-white text-base cursor-pointer border-0;
  background: #e64980;
}
</style>
