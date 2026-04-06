import { Logger } from './Logger'

export interface GameError {
  code: string
  message: string
  recoverable: boolean
}

export const ErrorCodes = {
  CANVAS_NOT_FOUND: 'CANVAS_NOT_FOUND',
  CANVAS_CONTEXT_FAILED: 'CANVAS_CONTEXT_FAILED',
  SPRITE_LOAD_FAILED: 'SPRITE_LOAD_FAILED',
  INVALID_GAME_STATE: 'INVALID_GAME_STATE',
  LEVEL_CONFIG_ERROR: 'LEVEL_CONFIG_ERROR'
} as const

type ErrorCallback = (error: GameError) => void

let errorCallback: ErrorCallback | null = null

export const ErrorHandler = {
  setErrorCallback(callback: ErrorCallback): void {
    errorCallback = callback
  },

  handleError(code: string, message: string, recoverable: boolean = false): void {
    const error: GameError = { code, message, recoverable }
    Logger.error(`${code}: ${message}`)
    
    if (errorCallback) {
      errorCallback(error)
    }
  },

  // Canvas 相关错误
  canvasNotFound(): never {
    this.handleError(
      ErrorCodes.CANVAS_NOT_FOUND,
      'Canvas element not found',
      false
    )
    throw new Error('Canvas element not found')
  },

  canvasContextFailed(): never {
    this.handleError(
      ErrorCodes.CANVAS_CONTEXT_FAILED,
      'Failed to get 2D rendering context',
      false
    )
    throw new Error('Failed to get 2D rendering context')
  },

  // 精灵加载错误（可恢复，使用降级方案）
  spriteLoadFailed(spriteName: string): void {
    this.handleError(
      ErrorCodes.SPRITE_LOAD_FAILED,
      `Failed to load sprite: ${spriteName}, using fallback`,
      true
    )
  },

  // 游戏状态错误
  invalidGameState(expected: string, actual: string): void {
    this.handleError(
      ErrorCodes.INVALID_GAME_STATE,
      `Invalid game state: expected ${expected}, got ${actual}`,
      true
    )
  },

  // 关卡配置错误
  levelConfigError(level: number): void {
    this.handleError(
      ErrorCodes.LEVEL_CONFIG_ERROR,
      `Failed to load config for level ${level}`,
      true
    )
  }
}
