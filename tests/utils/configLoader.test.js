import { describe, it, expect } from 'vitest'
import { validateConfig } from '@/utils/configLoader.js'

describe('configLoader', () => {
  describe('validateConfig', () => {
    it('should validate a minimal valid config', () => {
      const config = {
        version: '1.0',
        basic: {
          title: '情人节快乐',
          partnerName: '亲爱的'
        },
        modules: {
          lottery: {
            enabled: true,
            config: {
              prizes: [
                { id: 1, name: 'Prize 1', weight: 50 }
              ]
            }
          }
        }
      }
      
      const result = validateConfig(config)
      expect(result.valid).toBe(true)
    })
    
    it('should reject config without required fields', () => {
      const config = {
        version: '1.0'
      }
      
      const result = validateConfig(config)
      expect(result.valid).toBe(false)
      expect(result.errors).toBeDefined()
    })
    
    it('should reject prizes without required fields', () => {
      const config = {
        version: '1.0',
        basic: {
          title: 'Test'
        },
        modules: {
          lottery: {
            enabled: true,
            config: {
              prizes: [
                { name: 'Missing ID and weight' }
              ]
            }
          }
        }
      }
      
      const result = validateConfig(config)
      expect(result.valid).toBe(false)
    })
  })
})
