import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import PrizeModal from '@/components/lottery/PrizeModal.vue'

describe('PrizeModal', () => {
  const mockPrize = {
    id: 1,
    name: '¥5200 现金红包',
    desc: '520,就是我对你最直接的爱!',
    icon: '🧧'
  }
  
  it('should not show when isVisible is false', () => {
    const wrapper = mount(PrizeModal, {
      props: {
        isVisible: false,
        prize: mockPrize
      }
    })
    
    expect(wrapper.find('.modal').isVisible()).toBe(false)
  })
  
  it('should show prize information when visible', () => {
    const wrapper = mount(PrizeModal, {
      props: {
        isVisible: true,
        prize: mockPrize
      }
    })
    
    expect(wrapper.find('.modal').isVisible()).toBe(true)
    expect(wrapper.find('.prize-icon').text()).toBe('🧧')
    expect(wrapper.find('.prize-name').text()).toBe('¥5200 现金红包')
    expect(wrapper.find('.prize-desc').text()).toBe('520,就是我对你最直接的爱!')
  })
  
  it('should emit close event when close button clicked', async () => {
    const wrapper = mount(PrizeModal, {
      props: {
        isVisible: true,
        prize: mockPrize
      }
    })
    
    await wrapper.find('.btn-close').trigger('click')
    
    expect(wrapper.emitted('close')).toBeTruthy()
    expect(wrapper.emitted('close')).toHaveLength(1)
  })
  
  it('should have pop-in animation when visible', () => {
    const wrapper = mount(PrizeModal, {
      props: {
        isVisible: true,
        prize: mockPrize
      }
    })
    
    const content = wrapper.find('.modal-content')
    expect(content.classes()).toContain('animate-pop-in')
  })
})
