import type { Player, Arrow, Sword, Enemy, UpgradeItem, UpgradeOption } from '@/types/game'

export interface DamageText {
  x: number
  y: number
  text: string
  life: number
  color: string
}

export class CollisionManager {
  public damageTexts: DamageText[] = []

  public addDamageText(x: number, y: number, damage: number, color: string = '#ff4444'): void {
    this.damageTexts.push({ x, y, text: `-${damage}`, life: 0.8, color })
  }

  public updateDamageTexts(dt: number): void {
    this.damageTexts.forEach(t => {
      t.y -= 30 * dt
      t.life -= dt
    })
    this.damageTexts = this.damageTexts.filter(t => t.life > 0)
  }

  public checkArrowEnemyCollision(
    arrow: Arrow,
    enemy: Enemy,
    onHit: (damage: number) => void
  ): boolean {
    if (!arrow.active || !enemy.active) return false
    if (this.isColliding(arrow.x, arrow.y, 8, 20, enemy.x, enemy.y, enemy.width, enemy.height)) {
      enemy.hp = Math.max(0, enemy.hp - arrow.damage)
      arrow.active = false
      this.addDamageText(enemy.x, enemy.y - 20, arrow.damage)
      onHit(arrow.damage)
      return enemy.hp <= 0
    }
    return false
  }

  public checkArrowUpgradeItemCollision(
    arrow: Arrow,
    item: UpgradeItem,
    onAbsorb: (option: UpgradeOption) => void
  ): boolean {
    if (!arrow.active || !item.active) return false
    // 道具牌必须完全进入屏幕才能被击中
    if (item.y < item.height / 2 + 20) return false
    
    if (Math.abs(arrow.x - item.x) < item.width / 2 && Math.abs(arrow.y - item.y) < item.height / 2) {
      item.hp = Math.max(0, item.hp - arrow.damage)
      arrow.active = false
      this.addDamageText(item.x, item.y - 40, arrow.damage, '#4ade80')
      
      if (item.hp <= 0) {
        onAbsorb(item.option)
        item.active = false
        return true
      }
    }
    return false
  }

  public checkSwordEnemyCollision(
    sword: Sword,
    onHit: (damage: number) => void
  ): boolean {
    if (!sword.targetEnemy || !sword.targetEnemy.active) return false
    const enemy = sword.targetEnemy
    const dx = sword.x - enemy.x
    const dy = sword.y - enemy.y
    if (Math.abs(dx) < 25 && Math.abs(dy) < 25) {
      enemy.hp = Math.max(0, enemy.hp - sword.damage)
      sword.returnToPlayer = true
      sword.targetEnemy = null
      this.addDamageText(enemy.x, enemy.y - 20, sword.damage, '#9b59b6')
      onHit(sword.damage)
      return enemy.hp <= 0
    }
    return false
  }

  public checkPlayerEnemyCollision(player: Player, enemy: Enemy): boolean {
    if (!enemy.active) return false
    return this.isColliding(
      player.x, player.y, player.width, player.height,
      enemy.x, enemy.y, enemy.width, enemy.height
    )
  }

  public checkPlayerUpgradeItemCollision(player: Player, item: UpgradeItem): boolean {
    if (!item.active) return false
    return Math.abs(player.x - item.x) < (player.width + item.width) / 2 &&
           Math.abs(player.y - item.y) < (player.height + item.height) / 2
  }

  private isColliding(
    x1: number, y1: number, w1: number, h1: number,
    x2: number, y2: number, w2: number, h2: number
  ): boolean {
    return Math.abs(x1 - x2) < (w1 + w2) / 2 &&
           Math.abs(y1 - y2) < (h1 + h2) / 2
  }
}
