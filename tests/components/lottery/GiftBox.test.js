import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import GiftBox from '@/components/lottery/GiftBox.vue'

describe('GiftBox', () => {
  it('should render gift box with ribbon', () => {
    const wrapper = mount(GiftBox)
    
    expect(wrapper.find('.gift-box').exists()).toBe(true)
    expect(wrapper.find('.ribbon-vertical').exists()).toBe(true)
    expect(wrapper.find('.ribbon-horizontal').exists()).toBe(true)
  })
  
  it('should have float animation by default', () => {
    const wrapper = mount(GiftBox)
    const box = wrapper.find('.gift-box')
    
    expect(box.classes()).toContain('animate-float')
  })
  
  it('should emit click event when clicked', async () => {
    const wrapper = mount(GiftBox)
    
    await wrapper.find('.gift-box-container').trigger('click')
    
    expect(wrapper.emitted('click')).toBeTruthy()
    expect(wrapper.emitted('click')).toHaveLength(1)
  })
  
  it('should add shake animation when isShaking is true', async () => {
    const wrapper = mount(GiftBox, {
      props: {
        isShaking: true
      }
    })
    
    const box = wrapper.find('.gift-box')
    expect(box.classes()).toContain('animate-shake')
  })
  
  it('should remove float animation when isShaking is true', async () => {
    const wrapper = mount(GiftBox, {
      props: {
        isShaking: true
      }
    })
    
    const box = wrapper.find('.gift-box')
    expect(box.classes()).not.toContain('animate-float')
  })
})
