import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import Confetti from '@/components/lottery/Confetti.vue'

describe('Confetti', () => {
  beforeEach(() => {
    HTMLCanvasElement.prototype.getContext = vi.fn(() => ({
      clearRect: vi.fn(),
      fillRect: vi.fn(),
    }))
    
    vi.stubGlobal('window', {
      innerWidth: 800,
      innerHeight: 600,
      requestAnimationFrame: (cb) => setTimeout(cb, 16),
      cancelAnimationFrame: (id) => clearTimeout(id)
    })
  })
  
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })
  
  it('should render canvas element', () => {
    const wrapper = mount(Confetti)
    
    expect(wrapper.find('canvas').exists()).toBe(true)
  })
  
  it('should not start animation when isActive is false', () => {
    const wrapper = mount(Confetti, {
      props: {
        isActive: false
      }
    })
    
    expect(wrapper.find('canvas').exists()).toBe(true)
    expect(wrapper.vm.isAnimating).toBe(false)
  })
  
  it('should start animation when isActive changes to true', async () => {
    vi.useFakeTimers()
    
    const wrapper = mount(Confetti, {
      props: {
        isActive: false
      }
    })
    
    expect(wrapper.vm.isAnimating).toBe(false)
    
    await wrapper.setProps({ isActive: true })
    vi.advanceTimersByTime(50)
    
    expect(wrapper.vm.isAnimating).toBe(true)
  })
  
  it('should have correct CSS class for positioning', () => {
    const wrapper = mount(Confetti)
    const canvas = wrapper.find('canvas')
    
    expect(canvas.classes()).toContain('confetti-canvas')
  })
})
