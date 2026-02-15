<template>
  <canvas 
    ref="canvasRef"
    class="confetti-canvas"
  ></canvas>
</template>

<script setup>
import { ref, watch, onUnmounted } from 'vue'

const props = defineProps({
  isActive: {
    type: Boolean,
    default: false
  },
  duration: {
    type: Number,
    default: 3000
  },
  particleCount: {
    type: Number,
    default: 100
  }
})

const emit = defineEmits(['complete'])

const canvasRef = ref(null)
const isAnimating = ref(false)
let animationId = null
let startTime = null

watch(() => props.isActive, (active) => {
  if (active && !isAnimating.value) {
    startAnimation()
  }
}, { immediate: true, flush: 'post' })

function startAnimation() {
  const canvas = canvasRef.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  
  const particles = []
  
  for (let i = 0; i < props.particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      color: `hsl(${Math.random() * 360}, 100%, 50%)`,
      size: Math.random() * 10 + 5,
      speedY: Math.random() * 3 + 2,
      speedX: Math.random() * 2 - 1
    })
  }
  
  isAnimating.value = true
  startTime = Date.now()
  
  function animate() {
    const elapsed = Date.now() - startTime
    
    if (elapsed > props.duration) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      isAnimating.value = false
      emit('complete')
      return
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    let activeParticles = 0
    particles.forEach(p => {
      p.y += p.speedY
      p.x += p.speedX
      
      if (p.y < canvas.height) {
        ctx.fillStyle = p.color
        ctx.fillRect(p.x, p.y, p.size, p.size)
        activeParticles++
      }
    })
    
    if (activeParticles > 0) {
      animationId = requestAnimationFrame(animate)
    } else {
      isAnimating.value = false
      emit('complete')
    }
  }
  
  animate()
}

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
})

defineExpose({
  isAnimating
})
</script>

<style scoped>
.confetti-canvas {
  @apply fixed inset-0 pointer-events-none;
  z-index: 99;
}
</style>
