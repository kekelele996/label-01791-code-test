import type { Player, Arrow, Sword, Pet, Enemy, UpgradeItem } from '@/types/game'
import type { DamageText } from './CollisionManager'
import { BackgroundRenderer, EntityRenderer, UIRenderer } from './renderers'
import { Logger } from './Logger'

/**
 * 游戏渲染器 - 协调各子渲染器
 */
export class GameRenderer {
  private backgroundRenderer: BackgroundRenderer
  private entityRenderer: EntityRenderer
  private uiRenderer: UIRenderer

  constructor(ctx: CanvasRenderingContext2D) {
    Logger.info('Initializing GameRenderer')
    
    this.backgroundRenderer = new BackgroundRenderer(ctx)
    this.entityRenderer = new EntityRenderer(ctx)
    this.uiRenderer = new UIRenderer(ctx)
    
    Logger.debug('All sub-renderers initialized')
  }

  public renderBackground(): void {
    this.backgroundRenderer.render()
  }

  public renderRoad(roadOffset: number): void {
    this.backgroundRenderer.renderRoad(roadOffset)
  }

  public renderPlayer(player: Player): void {
    this.entityRenderer.renderPlayer(player)
  }

  public renderArrows(arrows: Arrow[]): void {
    this.entityRenderer.renderArrows(arrows)
  }

  public renderSwords(swords: Sword[]): void {
    this.entityRenderer.renderSwords(swords)
  }

  public renderPets(pets: Pet[]): void {
    this.entityRenderer.renderPets(pets)
  }

  public renderEnemies(enemies: Enemy[]): void {
    this.entityRenderer.renderEnemies(enemies)
  }

  public renderUpgradeItems(items: UpgradeItem[]): void {
    this.entityRenderer.renderUpgradeItems(items)
  }

  public renderDamageTexts(damageTexts: DamageText[]): void {
    this.uiRenderer.renderDamageTexts(damageTexts)
  }

  public renderHUD(player: Player, score: number, level: number): void {
    this.uiRenderer.renderHUD(player, score, level)
  }
}
