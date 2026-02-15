export function validateConfig(config) {
  const errors = []
  
  if (!config.version) {
    errors.push('Missing required field: version')
  }
  
  if (!config.basic) {
    errors.push('Missing required field: basic')
  } else {
    if (!config.basic.title) {
      errors.push('Missing required field: basic.title')
    }
  }
  
  if (!config.modules) {
    errors.push('Missing required field: modules')
  }
  
  if (config.modules?.lottery?.enabled) {
    const prizes = config.modules.lottery.config?.prizes
    if (!Array.isArray(prizes) || prizes.length === 0) {
      errors.push('lottery.config.prizes must be a non-empty array')
    } else {
      prizes.forEach((prize, index) => {
        if (!prize.id) {
          errors.push(`prize[${index}] missing required field: id`)
        }
        if (!prize.name) {
          errors.push(`prize[${index}] missing required field: name`)
        }
        if (typeof prize.weight !== 'number') {
          errors.push(`prize[${index}] missing or invalid field: weight (must be number)`)
        }
      })
    }
  }
  
  return {
    valid: errors.length === 0,
    errors: errors.length > 0 ? errors : null
  }
}

export async function loadConfig() {
  try {
    const basePath = import.meta.env.BASE_URL || '/'
    const response = await fetch(`${basePath}config.json`)
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    const config = await response.json()
    const validation = validateConfig(config)
    
    if (!validation.valid) {
      console.error('Config validation errors:', validation.errors)
      throw new Error('Invalid config: ' + validation.errors.join(', '))
    }
    
    return config
  } catch (error) {
    console.error('Failed to load config:', error)
    throw error
  }
}
