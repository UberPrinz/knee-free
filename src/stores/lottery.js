import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useLotteryStore = defineStore('lottery', () => {
  const prizes = ref([])
  const currentPrize = ref(null)
  const attempts = ref(0)
  const guaranteedWin = ref(null)
  const history = ref([])
  
  function setPrizes(newPrizes, guaranteedWinConfig = null) {
    prizes.value = newPrizes
    guaranteedWin.value = guaranteedWinConfig
  }
  
  function draw() {
    attempts.value++
    
    if (guaranteedWin.value?.enabled && attempts.value >= guaranteedWin.value.afterAttempts) {
      const guaranteedPrize = prizes.value.find(p => p.id === guaranteedWin.value.prizeId)
      if (guaranteedPrize) {
        currentPrize.value = guaranteedPrize
        history.value.push({
          prizeId: guaranteedPrize.id,
          timestamp: Date.now(),
          guaranteed: true
        })
        return guaranteedPrize
      }
    }
    
    const totalWeight = prizes.value.reduce((sum, p) => sum + p.weight, 0)
    let random = Math.random() * totalWeight
    
    for (const prize of prizes.value) {
      if (random < prize.weight) {
        currentPrize.value = prize
        history.value.push({
          prizeId: prize.id,
          timestamp: Date.now(),
          guaranteed: false
        })
        return prize
      }
      random -= prize.weight
    }
    
    const fallback = prizes.value[0]
    currentPrize.value = fallback
    return fallback
  }
  
  function reset() {
    attempts.value = 0
    currentPrize.value = null
  }
  
  function resetHistory() {
    history.value = []
  }
  
  return {
    prizes,
    currentPrize,
    attempts,
    guaranteedWin,
    history,
    setPrizes,
    draw,
    reset,
    resetHistory
  }
})
