import type { Player, Arrow, Sword, Pet, Enemy, UpgradeItem } from '@/types/game'
import { EnemyType } from '@/types/game'
import { SpriteRenderer } from '../SpriteRenderer'

export class EntityRenderer {
  constructor(private ctx: CanvasRenderingContext2D) {}

  public renderPlayer(player: Player): void {
    const { x, y } = player

    // 阴影
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.3)'
    this.ctx.beginPath()
    this.ctx.ellipse(x, y + 28, 22, 8, 0, 0, Math.PI * 2)
    this.ctx.fill()

    const sprite = SpriteRenderer.getPlayer()
    this.ctx.drawImage(sprite, x - sprite.width / 2, y - sprite.height / 2)
  }

  public renderArrows(arrows: Arrow[]): void {
    const arrowSprite = SpriteRenderer.getArrow()
    
    this.ctx.shadowColor = '#ff6b6b'
    this.ctx.shadowBlur = 6
    arrows.forEach(arrow => {
      this.ctx.drawImage(arrowSprite, arrow.x - 4, arrow.y - 12)
    })
    this.ctx.shadowBlur = 0
  }

  public renderSwords(swords: Sword[]): void {
    const swordSprite = SpriteRenderer.getSword()
    
    this.ctx.shadowColor = '#9b59b6'
    this.ctx.shadowBlur = 10
    swords.forEach(sword => {
      this.ctx.save()
      this.ctx.translate(sword.x, sword.y)
      this.ctx.rotate(sword.angle)
      this.ctx.drawImage(swordSprite, -16, -16)
      this.ctx.restore()
    })
    this.ctx.shadowBlur = 0
  }

  public renderPets(pets: Pet[]): void {
    const dogSprite = SpriteRenderer.getDog()
    const dragonSprite = SpriteRenderer.getDragon()
    
    pets.forEach(pet => {
      if (pet.type === 'dog') {
        this.ctx.drawImage(dogSprite, pet.x - 20, pet.y - 16)
      } else {
        this.ctx.drawImage(dragonSprite, pet.x - 22, pet.y - 18)
      }
    })
  }

  public renderEnemies(enemies: Enemy[]): void {
    enemies.forEach(enemy => {
      const { x, y, type, hp, maxHp, isBoss } = enemy

      // 阴影
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.35)'
      this.ctx.beginPath()
      this.ctx.ellipse(x, y + (isBoss ? 45 : 18), isBoss ? 45 : 20, isBoss ? 14 : 7, 0, 0, Math.PI * 2)
      this.ctx.fill()

      // 精灵
      const sprite = this.getEnemySprite(type)
      if (isBoss) {
        this.ctx.shadowColor = '#ff0000'
        this.ctx.shadowBlur = 15
      }
      this.ctx.drawImage(sprite, x - sprite.width / 2, y - sprite.height / 2)
      this.ctx.shadowBlur = 0

      // 血条
      this.renderHealthBar(x, y, hp, maxHp, isBoss)
    })
  }

  public renderUpgradeItems(items: UpgradeItem[]): void {
    items.forEach(item => {
      if (!item.active) return
      
      const { x, y, width, height, option } = item
      
      // 木质底板
      this.ctx.fillStyle = '#8B4513'
      this.ctx.beginPath()
      this.ctx.roundRect(x - width / 2 - 4, y - height / 2 - 4, width + 8, height + 8, 8)
      this.ctx.fill()
      
      // 卡片背景
      const gradient = this.ctx.createLinearGradient(x - width / 2, y - height / 2, x - width / 2, y + height / 2)
      gradient.addColorStop(0, '#fef3c7')
      gradient.addColorStop(1, '#fde68a')
      this.ctx.fillStyle = gradient
      this.ctx.beginPath()
      this.ctx.roundRect(x - width / 2, y - height / 2, width, height, 6)
      this.ctx.fill()
      
      // 边框
      this.ctx.strokeStyle = '#92400e'
      this.ctx.lineWidth = 3
      this.ctx.stroke()
      
      // 柱子
      this.ctx.fillStyle = '#d97706'
      this.ctx.fillRect(x - width / 2 - 6, y - height / 2 + 10, 8, height - 20)
      this.ctx.fillRect(x + width / 2 - 2, y - height / 2 + 10, 8, height - 20)
      
      // 柱子顶部
      this.ctx.fillStyle = '#f59e0b'
      this.ctx.beginPath()
      this.ctx.arc(x - width / 2 - 2, y - height / 2 + 10, 6, 0, Math.PI * 2)
      this.ctx.fill()
      this.ctx.beginPath()
      this.ctx.arc(x + width / 2 + 2, y - height / 2 + 10, 6, 0, Math.PI * 2)
      this.ctx.fill()
      
      // 内容 — 垂直居中（血条在卡片外，卡片内区域全部用于内容）
      const contentTop = y - height / 2
      const contentBottom = y + height / 2
      const contentCenterY = (contentTop + contentBottom) / 2

      this.ctx.font = '28px Arial'
      this.ctx.textAlign = 'center'
      this.ctx.textBaseline = 'middle'
      this.ctx.fillText(option.icon, x, contentCenterY - 18)
      
      this.ctx.fillStyle = option.color
      this.ctx.font = 'bold 13px Arial'
      this.ctx.fillText(option.name, x, contentCenterY + 10)
      
      this.ctx.fillStyle = '#16a34a'
      this.ctx.font = 'bold 18px Arial'
      this.ctx.fillText(`+${option.value}`, x, contentCenterY + 30)
      
      // 道具血条
      this.renderItemHealthBar(x, y, width, height, item.hp, item.maxHp)
    })
  }

  private getEnemySprite(type: EnemyType): HTMLCanvasElement {
    switch (type) {
      case EnemyType.SLIME: return SpriteRenderer.getSlime()
      case EnemyType.SKELETON: return SpriteRenderer.getSkeleton()
      case EnemyType.ORC: return SpriteRenderer.getOrc()
      case EnemyType.MAGE: return SpriteRenderer.getMage()
      case EnemyType.DRAGON_SMALL: return SpriteRenderer.getDragonSmall()
      case EnemyType.BOSS: return SpriteRenderer.getBoss()
      case EnemyType.FINAL_BOSS: return SpriteRenderer.getFinalBoss()
      default: return SpriteRenderer.getSlime()
    }
  }

  private renderHealthBar(x: number, y: number, hp: number, maxHp: number, isBoss: boolean): void {
    const barWidth = isBoss ? 100 : 50
    const barHeight = 6
    const barY = y - (isBoss ? 55 : 28)

    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
    this.ctx.fillRect(x - barWidth / 2 - 2, barY - 2, barWidth + 4, barHeight + 4)

    this.ctx.fillStyle = '#333'
    this.ctx.fillRect(x - barWidth / 2, barY, barWidth, barHeight)

    const hpPercent = hp / maxHp
    const hpGradient = this.ctx.createLinearGradient(x - barWidth / 2, 0, x + barWidth / 2, 0)
    if (hpPercent > 0.5) {
      hpGradient.addColorStop(0, '#22c55e')
      hpGradient.addColorStop(1, '#4ade80')
    } else if (hpPercent > 0.25) {
      hpGradient.addColorStop(0, '#eab308')
      hpGradient.addColorStop(1, '#facc15')
    } else {
      hpGradient.addColorStop(0, '#dc2626')
      hpGradient.addColorStop(1, '#ef4444')
    }
    this.ctx.fillStyle = hpGradient
    this.ctx.fillRect(x - barWidth / 2, barY, barWidth * hpPercent, barHeight)

    this.ctx.fillStyle = '#fff'
    this.ctx.font = 'bold 10px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.fillText(`${Math.ceil(hp)}`, x, barY - 6)
  }

  private renderItemHealthBar(x: number, y: number, width: number, height: number, hp: number, maxHp: number): void {
    const barWidth = width - 6
    const barHeight = 8
    const barX = x - barWidth / 2
    const barY = y + height / 2 + 8
    
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
    this.ctx.beginPath()
    this.ctx.roundRect(barX - 2, barY - 2, barWidth + 4, barHeight + 4, 4)
    this.ctx.fill()
    
    this.ctx.fillStyle = '#333'
    this.ctx.fillRect(barX, barY, barWidth, barHeight)
    
    const hpPercent = hp / maxHp
    const hpGradient = this.ctx.createLinearGradient(barX, 0, barX + barWidth, 0)
    hpGradient.addColorStop(0, '#4ade80')
    hpGradient.addColorStop(1, '#22c55e')
    this.ctx.fillStyle = hpGradient
    this.ctx.fillRect(barX, barY, barWidth * hpPercent, barHeight)
    
    this.ctx.fillStyle = '#fff'
    this.ctx.font = 'bold 10px Arial'
    this.ctx.textBaseline = 'middle'
    this.ctx.shadowColor = '#000'
    this.ctx.shadowBlur = 3
    this.ctx.fillText(`${Math.ceil(hp)}/${maxHp}`, x, barY + barHeight / 2)
    this.ctx.shadowBlur = 0
  }
}
