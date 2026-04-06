/**
 * 精灵渲染器 - 绘制精美像素风格的游戏角色
 * 如果有外部图片资源则优先使用，否则使用程序生成的精灵
 */
import { AssetManager } from './AssetManager'

export class SpriteRenderer {
  private static cache: Map<string, HTMLCanvasElement> = new Map()

  // 创建离屏canvas缓存精灵
  private static createSprite(key: string, width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void): HTMLCanvasElement {
    if (this.cache.has(key)) {
      return this.cache.get(key)!
    }
    
    // 优先使用外部图片
    const img = AssetManager.getImage(key)
    if (img) {
      const canvas = document.createElement('canvas')
      canvas.width = img.width
      canvas.height = img.height
      const ctx = canvas.getContext('2d')!
      ctx.drawImage(img, 0, 0)
      this.cache.set(key, canvas)
      return canvas
    }
    
    // 使用程序生成
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')!
    ctx.imageSmoothingEnabled = false
    draw(ctx)
    this.cache.set(key, canvas)
    return canvas
  }

  // 玩家角色 - 蓝衣弓箭手（精美版）
  static getPlayer(): HTMLCanvasElement {
    return this.createSprite('player', 64, 72, (ctx) => {
      // 披风
      ctx.fillStyle = '#1e40af'
      ctx.beginPath()
      ctx.moveTo(20, 28)
      ctx.lineTo(12, 68)
      ctx.lineTo(52, 68)
      ctx.lineTo(44, 28)
      ctx.closePath()
      ctx.fill()
      
      // 披风内侧
      ctx.fillStyle = '#1e3a8a'
      ctx.beginPath()
      ctx.moveTo(24, 32)
      ctx.lineTo(18, 64)
      ctx.lineTo(46, 64)
      ctx.lineTo(40, 32)
      ctx.closePath()
      ctx.fill()
      
      // 身体
      ctx.fillStyle = '#2563eb'
      ctx.fillRect(22, 26, 20, 32)
      
      // 衣服细节
      ctx.fillStyle = '#3b82f6'
      ctx.fillRect(24, 28, 6, 28)
      ctx.fillRect(34, 28, 6, 28)
      
      // 腰带
      ctx.fillStyle = '#92400e'
      ctx.fillRect(20, 42, 24, 5)
      ctx.fillStyle = '#fbbf24'
      ctx.fillRect(29, 41, 6, 7)
      
      // 头部
      ctx.fillStyle = '#fcd9b6'
      ctx.fillRect(24, 8, 16, 18)
      
      // 脸部阴影
      ctx.fillStyle = '#e8c9a0'
      ctx.fillRect(24, 18, 16, 8)
      
      // 头发
      ctx.fillStyle = '#5c3d2e'
      ctx.fillRect(22, 4, 20, 10)
      ctx.fillRect(20, 8, 6, 14)
      ctx.fillRect(38, 8, 6, 14)
      ctx.fillStyle = '#4a3020'
      ctx.fillRect(24, 6, 16, 4)
      
      // 眼睛
      ctx.fillStyle = '#1e3a5f'
      ctx.fillRect(27, 14, 4, 5)
      ctx.fillRect(35, 14, 4, 5)
      ctx.fillStyle = '#fff'
      ctx.fillRect(28, 15, 2, 2)
      ctx.fillRect(36, 15, 2, 2)
      
      // 嘴
      ctx.fillStyle = '#c9a080'
      ctx.fillRect(30, 22, 4, 2)
      
      // 弓
      ctx.strokeStyle = '#78350f'
      ctx.lineWidth = 4
      ctx.beginPath()
      ctx.arc(52, 32, 18, -1.2, 1.2)
      ctx.stroke()
      
      // 弓内侧
      ctx.strokeStyle = '#92400e'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(52, 32, 16, -1.1, 1.1)
      ctx.stroke()
      
      // 弓弦
      ctx.strokeStyle = '#d1d5db'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(52, 14)
      ctx.lineTo(52, 50)
      ctx.stroke()
      
      // 手臂
      ctx.fillStyle = '#fcd9b6'
      ctx.fillRect(42, 30, 8, 6)
      ctx.fillRect(14, 30, 8, 6)
      
      // 腿
      ctx.fillStyle = '#1e40af'
      ctx.fillRect(24, 56, 8, 14)
      ctx.fillRect(32, 56, 8, 14)
      
      // 靴子
      ctx.fillStyle = '#451a03'
      ctx.fillRect(22, 66, 10, 6)
      ctx.fillRect(32, 66, 10, 6)
      ctx.fillStyle = '#5c3d2e'
      ctx.fillRect(24, 66, 6, 4)
      ctx.fillRect(34, 66, 6, 4)
    })
  }

  // 箭矢（精美版）
  static getArrow(): HTMLCanvasElement {
    return this.createSprite('arrow', 12, 32, (ctx) => {
      // 箭头金属部分
      ctx.fillStyle = '#6b7280'
      ctx.beginPath()
      ctx.moveTo(6, 0)
      ctx.lineTo(1, 10)
      ctx.lineTo(4, 8)
      ctx.lineTo(6, 10)
      ctx.lineTo(8, 8)
      ctx.lineTo(11, 10)
      ctx.closePath()
      ctx.fill()
      
      // 箭头高光
      ctx.fillStyle = '#9ca3af'
      ctx.beginPath()
      ctx.moveTo(6, 2)
      ctx.lineTo(4, 8)
      ctx.lineTo(6, 7)
      ctx.closePath()
      ctx.fill()
      
      // 箭杆
      ctx.fillStyle = '#78350f'
      ctx.fillRect(5, 8, 2, 18)
      ctx.fillStyle = '#92400e'
      ctx.fillRect(5, 10, 1, 14)
      
      // 箭羽
      ctx.fillStyle = '#dc2626'
      ctx.fillRect(2, 24, 3, 8)
      ctx.fillRect(7, 24, 3, 8)
      ctx.fillStyle = '#ef4444'
      ctx.fillRect(3, 25, 2, 6)
      ctx.fillRect(7, 25, 2, 6)
    })
  }

  // 史莱姆（精美版）
  static getSlime(): HTMLCanvasElement {
    return this.createSprite('slime', 48, 40, (ctx) => {
      // 身体阴影
      ctx.fillStyle = '#15803d'
      ctx.beginPath()
      ctx.ellipse(24, 28, 22, 14, 0, 0, Math.PI * 2)
      ctx.fill()
      
      // 身体主体
      const gradient = ctx.createRadialGradient(20, 20, 2, 24, 26, 20)
      gradient.addColorStop(0, '#86efac')
      gradient.addColorStop(0.5, '#4ade80')
      gradient.addColorStop(0.8, '#22c55e')
      gradient.addColorStop(1, '#16a34a')
      ctx.fillStyle = gradient
      ctx.beginPath()
      ctx.ellipse(24, 24, 20, 16, 0, 0, Math.PI * 2)
      ctx.fill()
      
      // 高光
      ctx.fillStyle = 'rgba(255,255,255,0.6)'
      ctx.beginPath()
      ctx.ellipse(16, 16, 8, 5, -0.4, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = 'rgba(255,255,255,0.3)'
      ctx.beginPath()
      ctx.ellipse(30, 20, 4, 3, 0.3, 0, Math.PI * 2)
      ctx.fill()
      
      // 眼睛
      ctx.fillStyle = '#000'
      ctx.beginPath()
      ctx.ellipse(16, 24, 4, 5, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(32, 24, 4, 5, 0, 0, Math.PI * 2)
      ctx.fill()
      
      // 眼睛高光
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.ellipse(17, 22, 2, 2, 0, 0, Math.PI * 2)
      ctx.fill()
      ctx.beginPath()
      ctx.ellipse(33, 22, 2, 2, 0, 0, Math.PI * 2)
      ctx.fill()
      
      // 嘴巴
      ctx.strokeStyle = '#15803d'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.arc(24, 28, 4, 0.2, Math.PI - 0.2)
      ctx.stroke()
    })
  }

  // 骷髅（精美版）
  static getSkeleton(): HTMLCanvasElement {
    return this.createSprite('skeleton', 48, 64, (ctx) => {
      // 头骨
      ctx.fillStyle = '#f5f5f4'
      ctx.fillRect(14, 2, 20, 20)
      ctx.fillRect(12, 6, 24, 14)
      
      // 头骨阴影
      ctx.fillStyle = '#e7e5e4'
      ctx.fillRect(14, 14, 20, 8)
      
      // 眼眶
      ctx.fillStyle = '#1c1917'
      ctx.fillRect(15, 8, 7, 8)
      ctx.fillRect(26, 8, 7, 8)
      
      // 眼睛发光
      ctx.fillStyle = '#ef4444'
      ctx.fillRect(17, 10, 4, 4)
      ctx.fillRect(28, 10, 4, 4)
      ctx.fillStyle = '#fca5a5'
      ctx.fillRect(18, 11, 2, 2)
      ctx.fillRect(29, 11, 2, 2)
      
      // 鼻子
      ctx.fillStyle = '#1c1917'
      ctx.beginPath()
      ctx.moveTo(24, 16)
      ctx.lineTo(21, 20)
      ctx.lineTo(27, 20)
      ctx.closePath()
      ctx.fill()
      
      // 牙齿
      ctx.fillStyle = '#f5f5f4'
      ctx.fillRect(14, 20, 20, 5)
      ctx.fillStyle = '#1c1917'
      for (let i = 0; i < 5; i++) {
        ctx.fillRect(16 + i * 4, 20, 1, 5)
      }
      
      // 脊椎
      ctx.fillStyle = '#e7e5e4'
      ctx.fillRect(21, 26, 6, 24)
      ctx.fillStyle = '#d6d3d1'
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(21, 28 + i * 6, 6, 2)
      }
      
      // 肋骨
      ctx.fillStyle = '#f5f5f4'
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(10, 28 + i * 6, 28, 4)
        ctx.fillStyle = '#e7e5e4'
        ctx.fillRect(12, 29 + i * 6, 24, 2)
        ctx.fillStyle = '#f5f5f4'
      }
      
      // 手臂骨
      ctx.fillStyle = '#f5f5f4'
      ctx.fillRect(4, 28, 8, 4)
      ctx.fillRect(36, 28, 8, 4)
      ctx.fillRect(2, 30, 4, 18)
      ctx.fillRect(42, 30, 4, 18)
      
      // 手骨
      ctx.fillRect(0, 46, 8, 4)
      ctx.fillRect(40, 46, 8, 4)
      
      // 腿骨
      ctx.fillRect(14, 48, 6, 16)
      ctx.fillRect(28, 48, 6, 16)
      
      // 脚骨
      ctx.fillRect(12, 60, 10, 4)
      ctx.fillRect(26, 60, 10, 4)
    })
  }


  // 兽人（精美版）
  static getOrc(): HTMLCanvasElement {
    return this.createSprite('orc', 64, 72, (ctx) => {
      // 身体
      ctx.fillStyle = '#365314'
      ctx.fillRect(18, 28, 28, 34)
      
      // 肌肉纹理
      ctx.fillStyle = '#3f6212'
      ctx.fillRect(20, 30, 10, 14)
      ctx.fillRect(34, 30, 10, 14)
      
      // 胸甲
      ctx.fillStyle = '#78350f'
      ctx.fillRect(20, 32, 24, 16)
      ctx.fillStyle = '#92400e'
      ctx.fillRect(22, 34, 20, 12)
      
      // 头
      ctx.fillStyle = '#4d7c0f'
      ctx.fillRect(14, 4, 36, 26)
      ctx.fillStyle = '#3f6212'
      ctx.fillRect(16, 20, 32, 10)
      
      // 眉骨
      ctx.fillStyle = '#365314'
      ctx.fillRect(16, 10, 32, 6)
      
      // 眼睛
      ctx.fillStyle = '#fef08a'
      ctx.fillRect(20, 14, 8, 6)
      ctx.fillRect(36, 14, 8, 6)
      ctx.fillStyle = '#dc2626'
      ctx.fillRect(23, 15, 4, 4)
      ctx.fillRect(39, 15, 4, 4)
      ctx.fillStyle = '#000'
      ctx.fillRect(24, 16, 2, 2)
      ctx.fillRect(40, 16, 2, 2)
      
      // 獠牙
      ctx.fillStyle = '#fafaf9'
      ctx.fillRect(20, 24, 5, 8)
      ctx.fillRect(39, 24, 5, 8)
      ctx.fillStyle = '#e7e5e4'
      ctx.fillRect(21, 26, 3, 5)
      ctx.fillRect(40, 26, 3, 5)
      
      // 手臂
      ctx.fillStyle = '#4d7c0f'
      ctx.fillRect(4, 30, 14, 28)
      ctx.fillRect(46, 30, 14, 28)
      
      // 护腕
      ctx.fillStyle = '#78350f'
      ctx.fillRect(4, 48, 14, 6)
      ctx.fillRect(46, 48, 14, 6)
      ctx.fillStyle = '#fbbf24'
      ctx.fillRect(8, 49, 6, 4)
      ctx.fillRect(50, 49, 6, 4)
      
      // 拳头
      ctx.fillStyle = '#365314'
      ctx.fillRect(2, 54, 16, 12)
      ctx.fillRect(46, 54, 16, 12)
      
      // 腿
      ctx.fillStyle = '#3f6212'
      ctx.fillRect(20, 58, 10, 14)
      ctx.fillRect(34, 58, 10, 14)
      
      // 靴子
      ctx.fillStyle = '#451a03'
      ctx.fillRect(18, 66, 14, 6)
      ctx.fillRect(32, 66, 14, 6)
    })
  }

  // 法师（精美版）
  static getMage(): HTMLCanvasElement {
    return this.createSprite('mage', 56, 68, (ctx) => {
      // 长袍
      ctx.fillStyle = '#581c87'
      ctx.fillRect(16, 24, 24, 38)
      ctx.fillRect(10, 56, 36, 12)
      
      // 袍子边缘
      ctx.fillStyle = '#7e22ce'
      ctx.fillRect(14, 26, 6, 34)
      ctx.fillRect(36, 26, 6, 34)
      
      // 金色装饰
      ctx.fillStyle = '#fbbf24'
      ctx.fillRect(16, 36, 24, 4)
      ctx.fillRect(26, 24, 4, 38)
      ctx.fillStyle = '#f59e0b'
      ctx.fillRect(18, 37, 20, 2)
      
      // 头
      ctx.fillStyle = '#fcd9b6'
      ctx.fillRect(20, 10, 16, 14)
      
      // 帽子
      ctx.fillStyle = '#581c87'
      ctx.beginPath()
      ctx.moveTo(28, 0)
      ctx.lineTo(10, 14)
      ctx.lineTo(46, 14)
      ctx.closePath()
      ctx.fill()
      ctx.fillRect(8, 12, 40, 6)
      
      // 帽子装饰
      ctx.fillStyle = '#fbbf24'
      ctx.beginPath()
      ctx.moveTo(28, 4)
      ctx.lineTo(24, 10)
      ctx.lineTo(28, 8)
      ctx.lineTo(32, 10)
      ctx.closePath()
      ctx.fill()
      ctx.fillRect(12, 14, 32, 2)
      
      // 眼睛
      ctx.fillStyle = '#a855f7'
      ctx.fillRect(22, 14, 4, 4)
      ctx.fillRect(30, 14, 4, 4)
      ctx.fillStyle = '#e9d5ff'
      ctx.fillRect(23, 15, 2, 2)
      ctx.fillRect(31, 15, 2, 2)
      
      // 胡子
      ctx.fillStyle = '#e5e7eb'
      ctx.fillRect(22, 20, 12, 10)
      ctx.fillRect(20, 24, 16, 8)
      ctx.fillStyle = '#d1d5db'
      ctx.fillRect(24, 22, 8, 6)
      
      // 法杖
      ctx.fillStyle = '#78350f'
      ctx.fillRect(48, 14, 4, 50)
      ctx.fillStyle = '#92400e'
      ctx.fillRect(49, 16, 2, 46)
      
      // 法杖宝珠
      const orbGradient = ctx.createRadialGradient(50, 10, 0, 50, 10, 8)
      orbGradient.addColorStop(0, '#e9d5ff')
      orbGradient.addColorStop(0.5, '#a855f7')
      orbGradient.addColorStop(1, '#7c3aed')
      ctx.fillStyle = orbGradient
      ctx.beginPath()
      ctx.arc(50, 10, 8, 0, Math.PI * 2)
      ctx.fill()
      
      // 宝珠高光
      ctx.fillStyle = 'rgba(255,255,255,0.6)'
      ctx.beginPath()
      ctx.arc(47, 7, 3, 0, Math.PI * 2)
      ctx.fill()
    })
  }

  // 小龙（精美版）
  static getDragonSmall(): HTMLCanvasElement {
    return this.createSprite('dragon_small', 72, 56, (ctx) => {
      // 翅膀
      ctx.fillStyle = '#f87171'
      ctx.beginPath()
      ctx.moveTo(28, 20)
      ctx.lineTo(8, 4)
      ctx.lineTo(4, 16)
      ctx.lineTo(20, 24)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(36, 18)
      ctx.lineTo(24, 0)
      ctx.lineTo(20, 12)
      ctx.lineTo(32, 22)
      ctx.closePath()
      ctx.fill()
      
      // 翅膀纹理
      ctx.strokeStyle = '#ef4444'
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(12, 8)
      ctx.lineTo(18, 20)
      ctx.moveTo(24, 4)
      ctx.lineTo(28, 18)
      ctx.stroke()
      
      // 身体
      ctx.fillStyle = '#dc2626'
      ctx.fillRect(20, 20, 32, 24)
      
      // 鳞片
      ctx.fillStyle = '#b91c1c'
      for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 2; j++) {
          ctx.fillRect(22 + i * 10, 22 + j * 10, 8, 6)
        }
      }
      
      // 头
      ctx.fillStyle = '#ef4444'
      ctx.fillRect(48, 14, 20, 20)
      ctx.fillRect(52, 10, 16, 8)
      
      // 角
      ctx.fillStyle = '#fbbf24'
      ctx.beginPath()
      ctx.moveTo(58, 10)
      ctx.lineTo(56, 2)
      ctx.lineTo(62, 8)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(66, 12)
      ctx.lineTo(68, 4)
      ctx.lineTo(70, 10)
      ctx.closePath()
      ctx.fill()
      
      // 眼睛
      ctx.fillStyle = '#fef08a'
      ctx.fillRect(54, 18, 6, 6)
      ctx.fillStyle = '#000'
      ctx.fillRect(56, 20, 3, 3)
      ctx.fillStyle = '#fff'
      ctx.fillRect(56, 19, 2, 2)
      
      // 嘴
      ctx.fillStyle = '#991b1b'
      ctx.fillRect(64, 26, 10, 6)
      
      // 火焰
      ctx.fillStyle = '#f97316'
      ctx.fillRect(70, 22, 6, 4)
      ctx.fillRect(72, 26, 4, 4)
      ctx.fillStyle = '#fbbf24'
      ctx.fillRect(72, 24, 4, 3)
      ctx.fillStyle = '#fef08a'
      ctx.fillRect(74, 25, 2, 2)
      
      // 尾巴
      ctx.fillStyle = '#ef4444'
      ctx.fillRect(4, 28, 18, 8)
      ctx.fillRect(0, 26, 8, 6)
      ctx.fillStyle = '#fbbf24'
      ctx.beginPath()
      ctx.moveTo(0, 26)
      ctx.lineTo(-4, 28)
      ctx.lineTo(0, 32)
      ctx.closePath()
      ctx.fill()
      
      // 腿
      ctx.fillStyle = '#dc2626'
      ctx.fillRect(24, 42, 8, 14)
      ctx.fillRect(40, 42, 8, 14)
      
      // 爪子
      ctx.fillStyle = '#fbbf24'
      ctx.fillRect(22, 52, 12, 4)
      ctx.fillRect(38, 52, 12, 4)
    })
  }


  // Boss（精美版）
  static getBoss(): HTMLCanvasElement {
    return this.createSprite('boss', 120, 110, (ctx) => {
      // 翅膀
      ctx.fillStyle = '#450a0a'
      ctx.beginPath()
      ctx.moveTo(30, 50)
      ctx.lineTo(0, 20)
      ctx.lineTo(0, 80)
      ctx.lineTo(25, 65)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(90, 50)
      ctx.lineTo(120, 20)
      ctx.lineTo(120, 80)
      ctx.lineTo(95, 65)
      ctx.closePath()
      ctx.fill()
      
      // 翅膀纹理
      ctx.fillStyle = '#7f1d1d'
      ctx.beginPath()
      ctx.moveTo(25, 55)
      ctx.lineTo(8, 35)
      ctx.lineTo(8, 70)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(95, 55)
      ctx.lineTo(112, 35)
      ctx.lineTo(112, 70)
      ctx.closePath()
      ctx.fill()
      
      // 身体
      ctx.fillStyle = '#7f1d1d'
      ctx.fillRect(35, 35, 50, 60)
      
      // 肌肉
      ctx.fillStyle = '#991b1b'
      ctx.fillRect(40, 40, 16, 24)
      ctx.fillRect(64, 40, 16, 24)
      
      // 胸甲
      ctx.fillStyle = '#1c1917'
      ctx.fillRect(42, 45, 36, 20)
      ctx.fillStyle = '#dc2626'
      ctx.fillRect(56, 48, 8, 14)
      
      // 头
      ctx.fillStyle = '#991b1b'
      ctx.fillRect(32, 8, 56, 34)
      
      // 角
      ctx.fillStyle = '#1c1917'
      ctx.beginPath()
      ctx.moveTo(32, 14)
      ctx.lineTo(16, 0)
      ctx.lineTo(28, 22)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(88, 14)
      ctx.lineTo(104, 0)
      ctx.lineTo(92, 22)
      ctx.closePath()
      ctx.fill()
      
      // 角纹理
      ctx.fillStyle = '#374151'
      ctx.beginPath()
      ctx.moveTo(30, 16)
      ctx.lineTo(20, 6)
      ctx.lineTo(28, 20)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(90, 16)
      ctx.lineTo(100, 6)
      ctx.lineTo(92, 20)
      ctx.closePath()
      ctx.fill()
      
      // 眼睛
      ctx.fillStyle = '#fef08a'
      ctx.fillRect(40, 20, 12, 10)
      ctx.fillRect(68, 20, 12, 10)
      ctx.fillStyle = '#dc2626'
      ctx.fillRect(44, 22, 6, 6)
      ctx.fillRect(72, 22, 6, 6)
      ctx.fillStyle = '#000'
      ctx.fillRect(46, 24, 3, 3)
      ctx.fillRect(74, 24, 3, 3)
      
      // 嘴
      ctx.fillStyle = '#000'
      ctx.fillRect(42, 34, 36, 8)
      ctx.fillStyle = '#fafaf9'
      for (let i = 0; i < 6; i++) {
        ctx.fillRect(44 + i * 6, 32, 4, 5)
        ctx.fillRect(46 + i * 6, 39, 4, 5)
      }
      
      // 手臂
      ctx.fillStyle = '#7f1d1d'
      ctx.fillRect(15, 40, 20, 40)
      ctx.fillRect(85, 40, 20, 40)
      
      // 护腕
      ctx.fillStyle = '#1c1917'
      ctx.fillRect(15, 65, 20, 8)
      ctx.fillRect(85, 65, 20, 8)
      
      // 爪子
      ctx.fillStyle = '#1c1917'
      ctx.fillRect(12, 78, 10, 16)
      ctx.fillRect(22, 78, 10, 18)
      ctx.fillRect(88, 78, 10, 18)
      ctx.fillRect(98, 78, 10, 16)
      
      // 腿
      ctx.fillStyle = '#991b1b'
      ctx.fillRect(42, 90, 14, 20)
      ctx.fillRect(64, 90, 14, 20)
      
      // 蹄子
      ctx.fillStyle = '#1c1917'
      ctx.fillRect(38, 104, 20, 6)
      ctx.fillRect(62, 104, 20, 6)
    })
  }

  // 最终Boss（精美版）
  static getFinalBoss(): HTMLCanvasElement {
    return this.createSprite('final_boss', 140, 130, (ctx) => {
      // 披风
      ctx.fillStyle = '#4c1d95'
      ctx.fillRect(20, 45, 20, 70)
      ctx.fillRect(100, 45, 20, 70)
      ctx.fillRect(15, 105, 110, 20)
      
      // 披风内侧
      ctx.fillStyle = '#581c87'
      ctx.fillRect(25, 50, 12, 60)
      ctx.fillRect(103, 50, 12, 60)
      
      // 身体
      ctx.fillStyle = '#312e81'
      ctx.fillRect(40, 45, 60, 70)
      
      // 盔甲
      ctx.fillStyle = '#1e1b4b'
      ctx.fillRect(45, 50, 50, 35)
      ctx.fillStyle = '#6366f1'
      ctx.fillRect(65, 55, 10, 25)
      ctx.fillStyle = '#818cf8'
      ctx.fillRect(67, 57, 6, 20)
      
      // 肩甲
      ctx.fillStyle = '#1e1b4b'
      ctx.fillRect(35, 45, 18, 15)
      ctx.fillRect(87, 45, 18, 15)
      ctx.fillStyle = '#6366f1'
      ctx.fillRect(38, 48, 12, 9)
      ctx.fillRect(90, 48, 12, 9)
      
      // 头盔
      ctx.fillStyle = '#1e1b4b'
      ctx.fillRect(40, 10, 60, 40)
      
      // 头盔装饰
      ctx.fillStyle = '#6366f1'
      ctx.fillRect(50, 15, 40, 6)
      ctx.fillRect(65, 10, 10, 12)
      ctx.fillStyle = '#818cf8'
      ctx.fillRect(52, 16, 36, 4)
      
      // 角
      ctx.fillStyle = '#4c1d95'
      ctx.beginPath()
      ctx.moveTo(40, 18)
      ctx.lineTo(18, 0)
      ctx.lineTo(35, 28)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(100, 18)
      ctx.lineTo(122, 0)
      ctx.lineTo(105, 28)
      ctx.closePath()
      ctx.fill()
      
      // 角装饰
      ctx.fillStyle = '#7c3aed'
      ctx.beginPath()
      ctx.moveTo(38, 20)
      ctx.lineTo(24, 6)
      ctx.lineTo(36, 26)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(102, 20)
      ctx.lineTo(116, 6)
      ctx.lineTo(104, 26)
      ctx.closePath()
      ctx.fill()
      
      // 眼睛 - 发光
      ctx.fillStyle = '#a855f7'
      ctx.fillRect(50, 28, 14, 10)
      ctx.fillRect(76, 28, 14, 10)
      ctx.fillStyle = '#e9d5ff'
      ctx.fillRect(54, 30, 6, 6)
      ctx.fillRect(80, 30, 6, 6)
      ctx.fillStyle = '#fff'
      ctx.fillRect(55, 31, 3, 3)
      ctx.fillRect(81, 31, 3, 3)
      
      // 手臂
      ctx.fillStyle = '#312e81'
      ctx.fillRect(18, 50, 22, 45)
      ctx.fillRect(100, 50, 22, 45)
      
      // 护手
      ctx.fillStyle = '#1e1b4b'
      ctx.fillRect(18, 80, 22, 10)
      ctx.fillRect(100, 80, 22, 10)
      
      // 大剑
      ctx.fillStyle = '#4b5563'
      ctx.fillRect(2, 35, 12, 75)
      ctx.fillStyle = '#6b7280'
      ctx.fillRect(4, 38, 8, 70)
      ctx.fillStyle = '#9ca3af'
      ctx.fillRect(6, 40, 4, 65)
      
      // 剑柄
      ctx.fillStyle = '#1e1b4b'
      ctx.fillRect(0, 30, 16, 10)
      ctx.fillStyle = '#6366f1'
      ctx.fillRect(4, 32, 8, 6)
      
      // 盾牌
      ctx.fillStyle = '#1e1b4b'
      ctx.fillRect(118, 50, 20, 45)
      ctx.fillStyle = '#6366f1'
      ctx.fillRect(122, 55, 12, 35)
      ctx.fillStyle = '#a855f7'
      ctx.fillRect(126, 65, 4, 18)
      
      // 腿
      ctx.fillStyle = '#1e1b4b'
      ctx.fillRect(50, 110, 16, 20)
      ctx.fillRect(74, 110, 16, 20)
      
      // 靴子
      ctx.fillStyle = '#312e81'
      ctx.fillRect(46, 124, 24, 6)
      ctx.fillRect(70, 124, 24, 6)
    })
  }

  // 飞剑（精美版）
  static getSword(): HTMLCanvasElement {
    return this.createSprite('sword', 40, 40, (ctx) => {
      ctx.save()
      ctx.translate(20, 20)
      ctx.rotate(Math.PI / 4)
      
      // 剑身
      ctx.fillStyle = '#6b7280'
      ctx.fillRect(-3, -18, 6, 26)
      ctx.fillStyle = '#9ca3af'
      ctx.fillRect(-2, -16, 4, 22)
      ctx.fillStyle = '#d1d5db'
      ctx.fillRect(-1, -14, 2, 18)
      
      // 剑尖
      ctx.fillStyle = '#9ca3af'
      ctx.beginPath()
      ctx.moveTo(0, -20)
      ctx.lineTo(-3, -16)
      ctx.lineTo(3, -16)
      ctx.closePath()
      ctx.fill()
      
      // 剑柄
      ctx.fillStyle = '#78350f'
      ctx.fillRect(-4, 8, 8, 12)
      ctx.fillStyle = '#92400e'
      ctx.fillRect(-3, 10, 6, 8)
      
      // 护手
      ctx.fillStyle = '#fbbf24'
      ctx.fillRect(-8, 6, 16, 4)
      ctx.fillStyle = '#f59e0b'
      ctx.fillRect(-6, 7, 12, 2)
      
      ctx.restore()
    })
  }

  // 宠物狗（精美版）
  static getDog(): HTMLCanvasElement {
    return this.createSprite('dog', 48, 40, (ctx) => {
      // 身体
      ctx.fillStyle = '#d4a574'
      ctx.fillRect(10, 14, 28, 18)
      
      // 身体纹理
      ctx.fillStyle = '#c4956a'
      ctx.fillRect(12, 16, 8, 14)
      ctx.fillRect(28, 16, 8, 14)
      
      // 头
      ctx.fillStyle = '#c4956a'
      ctx.fillRect(32, 8, 16, 18)
      
      // 耳朵
      ctx.fillStyle = '#a87c5a'
      ctx.fillRect(34, 2, 6, 10)
      ctx.fillRect(42, 4, 6, 8)
      ctx.fillStyle = '#fcd9b6'
      ctx.fillRect(35, 4, 4, 6)
      ctx.fillRect(43, 6, 4, 4)
      
      // 眼睛
      ctx.fillStyle = '#000'
      ctx.fillRect(38, 12, 4, 4)
      ctx.fillStyle = '#fff'
      ctx.fillRect(39, 13, 2, 2)
      
      // 鼻子
      ctx.fillStyle = '#1c1917'
      ctx.fillRect(44, 18, 5, 4)
      ctx.fillStyle = '#374151'
      ctx.fillRect(45, 19, 3, 2)
      
      // 嘴
      ctx.fillStyle = '#fca5a5'
      ctx.fillRect(44, 22, 4, 2)
      
      // 腿
      ctx.fillStyle = '#c4956a'
      ctx.fillRect(12, 30, 6, 10)
      ctx.fillRect(20, 30, 6, 10)
      ctx.fillRect(30, 30, 6, 10)
      
      // 爪子
      ctx.fillStyle = '#a87c5a'
      ctx.fillRect(11, 36, 8, 4)
      ctx.fillRect(19, 36, 8, 4)
      ctx.fillRect(29, 36, 8, 4)
      
      // 尾巴
      ctx.fillStyle = '#d4a574'
      ctx.fillRect(2, 12, 10, 5)
      ctx.fillRect(0, 8, 5, 6)
      ctx.fillStyle = '#c4956a'
      ctx.fillRect(1, 10, 3, 4)
    })
  }

  // 宠物龙（精美版）
  static getDragon(): HTMLCanvasElement {
    return this.createSprite('pet_dragon', 56, 48, (ctx) => {
      // 翅膀
      ctx.fillStyle = '#fdba74'
      ctx.beginPath()
      ctx.moveTo(20, 16)
      ctx.lineTo(6, 4)
      ctx.lineTo(4, 14)
      ctx.lineTo(16, 20)
      ctx.closePath()
      ctx.fill()
      
      // 身体
      ctx.fillStyle = '#f97316'
      ctx.fillRect(14, 18, 26, 20)
      
      // 鳞片
      ctx.fillStyle = '#ea580c'
      ctx.fillRect(16, 20, 8, 6)
      ctx.fillRect(26, 20, 8, 6)
      ctx.fillRect(20, 28, 8, 6)
      
      // 头
      ctx.fillStyle = '#fb923c'
      ctx.fillRect(36, 12, 16, 18)
      
      // 角
      ctx.fillStyle = '#fbbf24'
      ctx.beginPath()
      ctx.moveTo(44, 12)
      ctx.lineTo(42, 4)
      ctx.lineTo(48, 10)
      ctx.closePath()
      ctx.fill()
      ctx.beginPath()
      ctx.moveTo(50, 14)
      ctx.lineTo(52, 6)
      ctx.lineTo(54, 12)
      ctx.closePath()
      ctx.fill()
      
      // 眼睛
      ctx.fillStyle = '#fef08a'
      ctx.fillRect(40, 16, 6, 6)
      ctx.fillStyle = '#000'
      ctx.fillRect(42, 18, 3, 3)
      ctx.fillStyle = '#fff'
      ctx.fillRect(42, 17, 2, 2)
      
      // 火焰
      ctx.fillStyle = '#fbbf24'
      ctx.fillRect(50, 22, 6, 4)
      ctx.fillStyle = '#fef08a'
      ctx.fillRect(52, 23, 4, 2)
      
      // 腿
      ctx.fillStyle = '#f97316'
      ctx.fillRect(18, 36, 6, 12)
      ctx.fillRect(32, 36, 6, 12)
      
      // 爪子
      ctx.fillStyle = '#fbbf24'
      ctx.fillRect(16, 44, 10, 4)
      ctx.fillRect(30, 44, 10, 4)
      
      // 尾巴
      ctx.fillStyle = '#ea580c'
      ctx.fillRect(2, 26, 14, 6)
      ctx.fillRect(0, 24, 6, 5)
      ctx.fillStyle = '#fbbf24'
      ctx.beginPath()
      ctx.moveTo(0, 24)
      ctx.lineTo(-4, 26)
      ctx.lineTo(0, 30)
      ctx.closePath()
      ctx.fill()
    })
  }
}
