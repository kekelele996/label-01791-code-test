import { CANVAS_WIDTH, CANVAS_HEIGHT, ROAD_WIDTH, ROAD_LEFT, ROAD_RIGHT, ROAD_CENTER } from '@/config/gameConfig'

export class BackgroundRenderer {
  private bgCache: HTMLCanvasElement | null = null
  private roadStaticCache: HTMLCanvasElement | null = null

  constructor(private ctx: CanvasRenderingContext2D) {}

  public render(): void {
    if (!this.bgCache) {
      this.bgCache = document.createElement('canvas')
      this.bgCache.width = CANVAS_WIDTH
      this.bgCache.height = CANVAS_HEIGHT
      const offCtx = this.bgCache.getContext('2d')!
      this.renderBackgroundToCtx(offCtx)
    }
    this.ctx.drawImage(this.bgCache, 0, 0)
  }

  public renderRoad(roadOffset: number): void {
    // 缓存道路静态部分（渐变 + 边缘）
    if (!this.roadStaticCache) {
      this.roadStaticCache = document.createElement('canvas')
      this.roadStaticCache.width = CANVAS_WIDTH
      this.roadStaticCache.height = CANVAS_HEIGHT
      const offCtx = this.roadStaticCache.getContext('2d')!
      this.renderRoadStaticToCtx(offCtx)
    }
    this.ctx.drawImage(this.roadStaticCache, 0, 0)

    // 动态部分：石头纹理
    this.ctx.fillStyle = '#6d5e47'
    for (let y = roadOffset % 30; y < CANVAS_HEIGHT; y += 30) {
      this.ctx.fillRect(ROAD_LEFT - 8, y, 10, 12)
      this.ctx.fillRect(ROAD_RIGHT - 2, y + 15, 10, 12)
    }

    // 中线
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'
    this.ctx.lineWidth = 4
    this.ctx.setLineDash([35, 25])
    this.ctx.beginPath()
    for (let y = -60 + roadOffset; y < CANVAS_HEIGHT + 60; y += 60) {
      this.ctx.moveTo(ROAD_CENTER, y)
      this.ctx.lineTo(ROAD_CENTER, y + 35)
    }
    this.ctx.stroke()
    this.ctx.setLineDash([])

    // 草丛
    for (let i = 0; i < 10; i++) {
      const y = ((i * 75 + roadOffset * 1.2) % (CANVAS_HEIGHT + 40)) - 20
      this.renderGrass(this.ctx, ROAD_LEFT - 22, y)
      this.renderGrass(this.ctx, ROAD_RIGHT + 8, y)
    }
  }

  private renderBackgroundToCtx(ctx: CanvasRenderingContext2D): void {
    const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT)
    gradient.addColorStop(0, '#5b9bd5')
    gradient.addColorStop(0.3, '#7ec8e3')
    gradient.addColorStop(0.6, '#98d8aa')
    gradient.addColorStop(1, '#4a7c59')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT)

    ctx.fillStyle = '#2d5a3d'
    ctx.beginPath()
    ctx.moveTo(0, 100)
    ctx.bezierCurveTo(60, 50, 120, 80, 180, 60)
    ctx.bezierCurveTo(240, 40, 320, 70, 400, 90)
    ctx.lineTo(400, 160)
    ctx.lineTo(0, 160)
    ctx.fill()

    ctx.fillStyle = '#3d6b4f'
    ctx.beginPath()
    ctx.moveTo(0, 130)
    ctx.bezierCurveTo(100, 90, 180, 120, 250, 100)
    ctx.bezierCurveTo(320, 80, 360, 110, 400, 125)
    ctx.lineTo(400, 200)
    ctx.lineTo(0, 200)
    ctx.fill()

    this.renderTree(ctx, 15, 170, 0.8)
    this.renderTree(ctx, 365, 165, 0.9)
    this.renderTree(ctx, 45, 195, 0.7)
    this.renderTree(ctx, 345, 190, 0.75)
  }

  private renderRoadStaticToCtx(ctx: CanvasRenderingContext2D): void {
    const roadGradient = ctx.createLinearGradient(ROAD_LEFT, 0, ROAD_RIGHT, 0)
    roadGradient.addColorStop(0, '#4a6a3a')
    roadGradient.addColorStop(0.05, '#5a7a4a')
    roadGradient.addColorStop(0.5, '#6a8a5a')
    roadGradient.addColorStop(0.95, '#5a7a4a')
    roadGradient.addColorStop(1, '#4a6a3a')
    ctx.fillStyle = roadGradient
    ctx.fillRect(ROAD_LEFT, 0, ROAD_WIDTH, CANVAS_HEIGHT)

    ctx.fillStyle = '#5d4e37'
    ctx.fillRect(ROAD_LEFT - 10, 0, 14, CANVAS_HEIGHT)
    ctx.fillRect(ROAD_RIGHT - 4, 0, 14, CANVAS_HEIGHT)
  }

  private renderTree(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number): void {
    ctx.save()
    ctx.translate(x, y)
    ctx.scale(scale, scale)

    ctx.fillStyle = '#5d4037'
    ctx.fillRect(-4, 0, 8, 20)

    ctx.fillStyle = '#2e7d32'
    ctx.beginPath()
    ctx.moveTo(0, -35)
    ctx.lineTo(-18, 0)
    ctx.lineTo(18, 0)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#388e3c'
    ctx.beginPath()
    ctx.moveTo(0, -25)
    ctx.lineTo(-14, 5)
    ctx.lineTo(14, 5)
    ctx.closePath()
    ctx.fill()

    ctx.fillStyle = '#43a047'
    ctx.beginPath()
    ctx.moveTo(0, -15)
    ctx.lineTo(-10, 10)
    ctx.lineTo(10, 10)
    ctx.closePath()
    ctx.fill()

    ctx.restore()
  }

  private renderGrass(ctx: CanvasRenderingContext2D, x: number, y: number): void {
    ctx.fillStyle = '#4a7c59'
    ctx.beginPath()
    ctx.moveTo(x, y + 12)
    ctx.lineTo(x + 3, y)
    ctx.lineTo(x + 6, y + 12)
    ctx.fill()
    ctx.beginPath()
    ctx.moveTo(x + 4, y + 12)
    ctx.lineTo(x + 8, y + 2)
    ctx.lineTo(x + 12, y + 12)
    ctx.fill()
  }
}
