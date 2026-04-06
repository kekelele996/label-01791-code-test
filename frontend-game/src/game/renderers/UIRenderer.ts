import type { Player } from '@/types/game'
import { CANVAS_WIDTH } from '@/config/gameConfig'
import type { DamageText } from '../CollisionManager'

export class UIRenderer {
  constructor(private ctx: CanvasRenderingContext2D) {}

  public renderHUD(player: Player, score: number, level: number): void {
    this.renderHealthBar(player)
    this.renderScoreBox(score)
    this.renderLevelText(level)
    this.renderEquipmentBar(player)
  }

  public renderDamageTexts(damageTexts: DamageText[]): void {
    damageTexts.forEach(t => {
      this.ctx.font = 'bold 16px Arial'
      this.ctx.textAlign = 'center'
      this.ctx.fillStyle = t.color
      this.ctx.globalAlpha = Math.min(1, t.life * 2)
      this.ctx.fillText(t.text, t.x, t.y)
      this.ctx.globalAlpha = 1
    })
  }

  private renderHealthBar(player: Player): void {
    const hpBarWidth = 160
    const hpBarHeight = 20
    const hpBarX = 15
    const hpBarY = 15

    // 外框
    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.6)'
    this.ctx.beginPath()
    this.ctx.roundRect(hpBarX - 4, hpBarY - 4, hpBarWidth + 8, hpBarHeight + 8, 6)
    this.ctx.fill()

    // 底色
    this.ctx.fillStyle = '#333'
    this.ctx.fillRect(hpBarX, hpBarY, hpBarWidth, hpBarHeight)

    // 血条
    const hpPercent = Math.max(0, player.hp / player.maxHp)
    const hpGradient = this.ctx.createLinearGradient(hpBarX, 0, hpBarX + hpBarWidth, 0)
    if (hpPercent > 0.5) {
      hpGradient.addColorStop(0, '#e94560')
      hpGradient.addColorStop(1, '#ff6b6b')
    } else if (hpPercent > 0.25) {
      hpGradient.addColorStop(0, '#ffc107')
      hpGradient.addColorStop(1, '#ffdb4d')
    } else {
      hpGradient.addColorStop(0, '#ff0000')
      hpGradient.addColorStop(1, '#ff4444')
    }
    this.ctx.fillStyle = hpGradient
    this.ctx.fillRect(hpBarX, hpBarY, hpBarWidth * hpPercent, hpBarHeight)

    // 文字
    this.ctx.fillStyle = '#fff'
    this.ctx.font = 'bold 12px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.textBaseline = 'middle'
    this.ctx.fillText(`${Math.ceil(player.hp)}/${player.maxHp}`, hpBarX + hpBarWidth / 2, hpBarY + hpBarHeight / 2 + 1)
  }

  private renderScoreBox(score: number): void {
    const scoreBoxX = CANVAS_WIDTH - 115
    const scoreBoxY = 10
    const scoreBoxW = 105
    const scoreBoxH = 35

    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.6)'
    this.ctx.beginPath()
    this.ctx.roundRect(scoreBoxX, scoreBoxY, scoreBoxW, scoreBoxH, 6)
    this.ctx.fill()

    this.ctx.fillStyle = '#ffc107'
    this.ctx.font = 'bold 22px Arial'
    this.ctx.textAlign = 'center'
    this.ctx.textBaseline = 'middle'
    this.ctx.fillText(`${score}`, scoreBoxX + scoreBoxW / 2, scoreBoxY + scoreBoxH / 2 + 2)
  }

  private renderLevelText(level: number): void {
    this.ctx.fillStyle = '#4ecca3'
    this.ctx.font = 'bold 12px Arial'
    this.ctx.textAlign = 'right'
    this.ctx.textBaseline = 'alphabetic'
    this.ctx.fillText(`第 ${level} 关`, CANVAS_WIDTH - 20, 58)
  }

  private renderEquipmentBar(player: Player): void {
    const startY = 55
    let y = startY

    this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)'
    this.ctx.beginPath()
    this.ctx.roundRect(10, startY - 5, 70, 120, 6)
    this.ctx.fill()

    this.ctx.font = '14px Arial'
    this.ctx.textAlign = 'left'
    this.ctx.fillStyle = '#fff'

    this.ctx.fillText(`🏹 x${player.arrowCount}`, 18, y + 15)
    y += 22

    this.ctx.fillText(`⚔️ ${player.arrowDamage}`, 18, y + 15)
    y += 22

    if (player.swordCount > 0) {
      this.ctx.fillText(`🗡️ x${player.swordCount}`, 18, y + 15)
      y += 22
    }

    if (player.dogCount > 0) {
      this.ctx.fillText(`🐕 x${player.dogCount}`, 18, y + 15)
      y += 22
    }

    if (player.dragonCount > 0) {
      this.ctx.fillText(`🐉 x${player.dragonCount}`, 18, y + 15)
    }
  }
}
