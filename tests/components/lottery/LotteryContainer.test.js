import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import LotteryContainer from '@/components/lottery/LotteryContainer.vue'

describe('LotteryContainer', () => {
  const mockConfig = {
    title: '亲爱的亲爱的,情人节快乐',
    subtitle: '没来得及准备礼物,想把运气交给你',
    allowRetry: true,
    prizes: [
      { id: 1, name: 'Prize 1', icon: '🎁', desc: 'Desc 1', weight: 50 },
      { id: 2, name: 'Prize 2', icon: '🎁', desc: 'Desc 2', weight: 50 }
    ]
  }
  
  beforeEach(() => {
    setActivePinia(createPinia())
    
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
  
  it('should render title and subtitle', () => {
    const wrapper = mount(LotteryContainer, {
      props: {
        config: mockConfig
      },
      global: {
        plugins: [createPinia()]
      }
    })
    
    expect(wrapper.find('h1').text()).toBe('亲爱的亲爱的,情人节快乐')
    expect(wrapper.find('.subtitle').text()).toContain('没来得及准备礼物')
  })
  
  it('should show draw button initially', () => {
    const wrapper = mount(LotteryContainer, {
      props: {
        config: mockConfig
      },
      global: {
        plugins: [createPinia()]
      }
    })
    
    const button = wrapper.find('.btn-draw')
    expect(button.exists()).toBe(true)
    expect(button.text()).toBe('点击开启惊喜')
  })
  
  it('should disable button while drawing', async () => {
    vi.useFakeTimers()
    
    const wrapper = mount(LotteryContainer, {
      props: {
        config: mockConfig
      },
      global: {
        plugins: [createPinia()]
      }
    })
    
    const button = wrapper.find('.btn-draw')
    expect(button.element.disabled).toBe(false)
    
    const promise = wrapper.vm.startLottery()
    
    await wrapper.vm.$nextTick()
    expect(button.element.disabled).toBe(true)
    
    vi.advanceTimersByTime(2500)
    await promise
    
    vi.useRealTimers()
  })
  
  it('should update button text after first draw', async () => {
    vi.useFakeTimers()
    
    const wrapper = mount(LotteryContainer, {
      props: {
        config: mockConfig
      },
      global: {
        plugins: [createPinia()]
      }
    })
    
    const promise = wrapper.vm.startLottery()
    vi.advanceTimersByTime(2500)
    await promise
    await wrapper.vm.$nextTick()
    
    const button = wrapper.find('.btn-draw')
    expect(button.text()).toContain('再抽一次')
    
    vi.useRealTimers()
  })
})
