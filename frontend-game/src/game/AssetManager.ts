/**
 * 资源管理器 - 加载和管理游戏图片资源
 */
export class AssetManager {
  private static images: Map<string, HTMLImageElement> = new Map()
  private static loaded: boolean = false
  private static loadPromise: Promise<void> | null = null

  // 资源路径配置
  static readonly ASSETS = {
    player: '/assets/sprites/player.png',
    arrow: '/assets/sprites/arrow.png',
    sword: '/assets/sprites/sword.png',
    slime: '/assets/sprites/slime.png',
    skeleton: '/assets/sprites/skeleton.png',
    orc: '/assets/sprites/orc.png',
    mage: '/assets/sprites/mage.png',
    dragon_small: '/assets/sprites/dragon_small.png',
    boss: '/assets/sprites/boss.png',
    final_boss: '/assets/sprites/final_boss.png',
    dog: '/assets/sprites/dog.png',
    pet_dragon: '/assets/sprites/pet_dragon.png',
    background: '/assets/sprites/background.png',
  }

  // 预加载所有资源
  static async preload(): Promise<void> {
    if (this.loaded) return
    if (this.loadPromise) return this.loadPromise

    this.loadPromise = this.loadAllAssets()
    await this.loadPromise
    this.loaded = true
  }

  private static async loadAllAssets(): Promise<void> {
    const entries = Object.entries(this.ASSETS)
    const promises = entries.map(([key, path]) => this.loadImage(key, path))
    await Promise.allSettled(promises)
  }

  private static loadImage(key: string, path: string): Promise<void> {
    return new Promise((resolve) => {
      const img = new Image()
      img.onload = () => {
        this.images.set(key, img)
        resolve()
      }
      img.onerror = () => {
        // 图片加载失败，使用备用渲染
        console.log(`Asset ${key} not found, using fallback renderer`)
        resolve()
      }
      img.src = path
    })
  }

  // 获取图片，如果不存在返回null
  static getImage(key: string): HTMLImageElement | null {
    return this.images.get(key) || null
  }

  // 检查图片是否已加载
  static hasImage(key: string): boolean {
    return this.images.has(key)
  }

  static isLoaded(): boolean {
    return this.loaded
  }
}
