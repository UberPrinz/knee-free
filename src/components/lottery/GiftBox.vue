<template>
  <div 
    class="gift-box-container"
    @click="$emit('click')"
  >
    <div 
      class="gift-box"
      :class="[
        isShaking ? 'animate-shake' : 'animate-float'
      ]"
    >
      <div class="ribbon-vertical"></div>
      <div class="ribbon-horizontal"></div>
      <span class="text-6xl">🎁</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  isShaking: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<style scoped>
.gift-box-container {
  @apply w-36 h-36 mx-auto mb-8 relative cursor-pointer transition-transform;
}

.gift-box-container:active {
  @apply scale-95;
}

.gift-box {
  @apply w-full h-full rounded-2xl relative shadow-lg flex items-center justify-center;
  background: #ff6b6b;
}

.ribbon-vertical {
  @apply absolute w-5 h-full left-1/2 -translate-x-1/2;
  background: #ffe3e3;
}

.ribbon-horizontal {
  @apply absolute w-full h-5 top-1/2 -translate-y-1/2;
  background: #ffe3e3;
}
</style>
