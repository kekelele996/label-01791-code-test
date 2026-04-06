import { CANVAS_WIDTH } from '@/config/gameConfig'

export class InputManager {
  public keys = { left: false, right: false }
  public targetX: number = CANVAS_WIDTH / 2
  public useKeyboard: boolean = false
  public usePointer: boolean = false

  constructor(private canvas: HTMLCanvasElement) {
    this.setupInput()
  }

  private setupInput(): void {
    window.addEventListener('keydown', this.handleKeyDown)
    window.addEventListener('keyup', this.handleKeyUp)
    this.canvas.addEventListener('mousemove', this.handleMouseMove)
    this.canvas.addEventListener('touchmove', this.handleTouchMove)
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      this.keys.left = true
      this.useKeyboard = true
      this.usePointer = false
    }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      this.keys.right = true
      this.useKeyboard = true
      this.usePointer = false
    }
  }

  private handleKeyUp = (e: KeyboardEvent): void => {
    if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
      this.keys.left = false
    }
    if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
      this.keys.right = false
    }
  }

  private handleMouseMove = (e: MouseEvent): void => {
    const rect = this.canvas.getBoundingClientRect()
    this.targetX = (e.clientX - rect.left) * (CANVAS_WIDTH / rect.width)
    this.usePointer = true
    this.useKeyboard = false
  }

  private handleTouchMove = (e: TouchEvent): void => {
    e.preventDefault()
    const rect = this.canvas.getBoundingClientRect()
    this.targetX = (e.touches[0].clientX - rect.left) * (CANVAS_WIDTH / rect.width)
    this.usePointer = true
    this.useKeyboard = false
  }

  public destroy(): void {
    window.removeEventListener('keydown', this.handleKeyDown)
    window.removeEventListener('keyup', this.handleKeyUp)
    this.canvas.removeEventListener('mousemove', this.handleMouseMove)
    this.canvas.removeEventListener('touchmove', this.handleTouchMove)
  }
}
