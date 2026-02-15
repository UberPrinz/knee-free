import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useLotteryStore } from '@/stores/lottery.js'

describe('lottery store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })
  
  const mockPrizes = [
    { id: 1, name: 'Prize 1', weight: 50 },
    { id: 2, name: 'Prize 2', weight: 50 }
  ]
  
  describe('initialization', () => {
    it('should initialize with empty prizes', () => {
      const store = useLotteryStore()
      expect(store.prizes).toEqual([])
      expect(store.currentPrize).toBe(null)
      expect(store.attempts).toBe(0)
    })
    
    it('should set prizes', () => {
      const store = useLotteryStore()
      store.setPrizes(mockPrizes)
      expect(store.prizes).toEqual(mockPrizes)
    })
  })
  
  describe('draw', () => {
    it('should return a prize when drawing', () => {
      const store = useLotteryStore()
      store.setPrizes(mockPrizes)
      
      const prize = store.draw()
      expect(prize).toBeDefined()
      expect(prize.id).toBeDefined()
      expect(prize.name).toBeDefined()
      expect(store.currentPrize).toEqual(prize)
      expect(store.attempts).toBe(1)
    })
    
    it('should increment attempts on each draw', () => {
      const store = useLotteryStore()
      store.setPrizes(mockPrizes)
      
      store.draw()
      expect(store.attempts).toBe(1)
      
      store.draw()
      expect(store.attempts).toBe(2)
    })
    
    it('should trigger guaranteed win after N attempts', () => {
      const store = useLotteryStore()
      store.setPrizes(mockPrizes, {
        enabled: true,
        afterAttempts: 3,
        prizeId: 1
      })
      
      store.draw()
      store.draw()
      const prize = store.draw()
      
      expect(prize.id).toBe(1)
      expect(store.attempts).toBe(3)
    })
  })
  
  describe('reset', () => {
    it('should reset attempts and current prize', () => {
      const store = useLotteryStore()
      store.setPrizes(mockPrizes)
      
      store.draw()
      expect(store.attempts).toBe(1)
      
      store.reset()
      expect(store.attempts).toBe(0)
      expect(store.currentPrize).toBe(null)
    })
  })
})
