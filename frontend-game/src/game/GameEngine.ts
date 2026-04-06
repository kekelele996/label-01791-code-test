import { GameState, UpgradeType, EnemyType } from '@/types/game'
import type { Player, Enemy, UpgradeOption } from '@/types/game'
import { CANVAS_WIDTH, CANVAS_HEIGHT, ROAD_LEFT, ROAD_RIGHT, getLevelConfig } from '@/config/gameConfig'
import { InputManager } from './InputManager'
import { EntityManager } from './EntityManager'
import { CollisionManager } from './CollisionManager'
import { GameRenderer } from './GameRenderer'
import { Logger } from './Logger'
import { ErrorHandler } from './ErrorHandler'
import { AudioManager } from './AudioManager'

export class GameEngine {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private animationId: number = 0
  private lastTime: number = 0

  // 管理器
  private inputManager: InputManager
  private entityManager: EntityManager
  private collisionManager: CollisionManager
  private renderer: GameRenderer
  private audio: AudioManager

  // 游戏状态
  public state: GameState = GameState.MENU
  public currentLevel: number = 1
  public score: number = 0
  public totalKills: number = 0
  public isPaused: boolean = false

  // 道路滚动
  private roadOffset: number = 0
  private roadSpeed: number = 3

  // 关卡进度
  private enemiesKilledInLevel: number = 0
  private levelEnemyCount: number = 0
  private lastSpawnTime: number = 0
  private spawnInterval: number = 1000
  private levelConfig: ReturnType<typeof getLevelConfig> | null = null
  private upgradeSpawned: boolean = false
  private spawnIndex: number = 0

  // 回调
  public onStateChange?: (state: GameState) => void
  public onScoreChange?: (score: number) => void
  public onGameOver?: (score: number, level: number) => void
  public onVictory?: (score: number, level: number) => void
  public onKillsChange?: (kills: number) => void

  // 快捷访问
  public get player(): Player { return this.entityManager.player }

  constructor(canvas: HTMLCanvasElement) {
    Logger.info('Initializing GameEngine')
    
    this.canvas = canvas
    const ctx = canvas.getContext('2d')
    
    if (!ctx) {
      ErrorHandler.canvasContextFailed()
    }
    
    this.ctx = ctx!
    this.canvas.width = CANVAS_WIDTH
    this.canvas.height = CANVAS_HEIGHT

    // 初始化管理器
    try {
      this.inputManager = new InputManager(canvas)
      this.entityManager = new EntityManager()
      this.collisionManager = new CollisionManager()
      this.renderer = new GameRenderer(this.ctx)
      this.audio = AudioManager.getInstance()
      Logger.info('All managers initialized successfully')
    } catch (error) {
      Logger.error('Failed to initialize managers', error)
      throw error
    }

    // 设置ESC暂停
    this.setupPauseHandler()
  }

  private setupPauseHandler(): void {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.state === GameState.PLAYING) {
        this.pause()
      }
    })
  }

  public startGame(): void {
    Logger.info('Starting new game')
    this.currentLevel = 1
    this.score = 0
    this.totalKills = 0
    this.roadOffset = 0
    this.entityManager.reset()
    this.collisionManager.damageTexts = []
    this.startLevel(1, true)
  }

  private startLevel(level: number, startLoop: boolean = false): void {
    Logger.info(`Starting level ${level}`, { 
      isBossLevel: level % 5 === 0,
      isFinalLevel: level === 100 
    })
    
    this.currentLevel = level
    this.levelConfig = getLevelConfig(level)
    this.enemiesKilledInLevel = 0
    this.entityManager.upgradeItems = []
    this.entityManager.enemies = []
    this.levelEnemyCount = this.levelConfig.enemyCount
    this.spawnInterval = this.levelConfig.spawnInterval
    this.lastSpawnTime = 0
    this.upgradeSpawned = false
    this.spawnIndex = 0

    this.state = GameState.PLAYING
    this.onStateChange?.(this.state)

    if (startLoop) {
      this.lastTime = performance.now()
      this.gameLoop(this.lastTime)
    }
  }

  private nextLevel(): void {
    this.audio.playSfx('level_up')
    if (this.currentLevel >= 100) {
      this.victory()
      return
    }
    this.startLevel(this.currentLevel + 1)
  }

  private victory(): void {
    Logger.info('Game victory!', { score: this.score, level: this.currentLevel })
    cancelAnimationFrame(this.animationId)
    this.state = GameState.VICTORY
    this.onStateChange?.(this.state)
    this.onVictory?.(this.score, this.currentLevel)
  }

  public pause(): void {
    if (this.state === GameState.PLAYING) {
      Logger.debug('Game paused')
      this.state = GameState.PAUSED
      this.isPaused = true
      this.onStateChange?.(this.state)
      cancelAnimationFrame(this.animationId)
    }
  }

  public resume(): void {
    if (this.state === GameState.PAUSED) {
      Logger.debug('Game resumed')
      this.state = GameState.PLAYING
      this.isPaused = false
      this.onStateChange?.(this.state)
      this.lastTime = performance.now()
      this.gameLoop(this.lastTime)
    }
  }

  public stop(): void {
    Logger.debug('Game stopped')
    cancelAnimationFrame(this.animationId)
    this.state = GameState.MENU
    this.onStateChange?.(this.state)
  }

  public destroy(): void {
    Logger.info('GameEngine destroyed')
    cancelAnimationFrame(this.animationId)
    this.inputManager.destroy()
    this.audio.destroy()
  }

  public updateAudioSettings(sfxVolume: number, musicVolume: number): void {
    this.audio.setSfxVolume(sfxVolume)
    this.audio.setMusicVolume(musicVolume)
  }

  private gameLoop = (currentTime: number): void => {
    if (this.state !== GameState.PLAYING) return

    const deltaTime = Math.min((currentTime - this.lastTime) / 1000, 0.1)
    this.lastTime = currentTime

    this.update(deltaTime, currentTime)
    this.render()

    this.animationId = requestAnimationFrame(this.gameLoop)
  }

  private update(dt: number, currentTime: number): void {
    this.roadOffset = (this.roadOffset + this.roadSpeed) % 60
    
    // 更新玩家位置
    this.updatePlayer(dt)

    // 发射箭矢
    if (currentTime - this.player.lastArrowTime >= this.player.arrowFrequency) {
      this.entityManager.fireArrows()
      this.entityManager.player.lastArrowTime = currentTime
      this.audio.playSfx('arrow_shoot')
    }

    // 更新实体
    this.entityManager.updateArrows(dt)
    this.entityManager.updateSwords(dt)
    this.entityManager.updatePets(dt, currentTime, (enemy, damage) => {
      this.collisionManager.addDamageText(enemy.x, enemy.y - 20, damage, '#ff9500')
      this.audio.playSfx('pet_attack')
      if (this.player.lifesteal > 0) {
        this.entityManager.player.hp = Math.min(
          this.player.hp + this.player.lifesteal * 0.5,
          this.player.maxHp
        )
      }
      if (enemy.hp <= 0) {
        this.killEnemy(enemy)
      }
    })
    const escaped = this.entityManager.updateEnemies(dt, this.roadSpeed)
    this.enemiesKilledInLevel += escaped
    this.entityManager.updateUpgradeItems(dt)
    this.collisionManager.updateDamageTexts(dt)

    // 生成敌人
    this.spawnEnemies(currentTime)

    // 碰撞检测
    this.checkCollisions()
    this.checkUpgradeItemCollisions()
    this.checkLevelComplete()
  }

  private updatePlayer(dt: number): void {
    const player = this.entityManager.player
    const input = this.inputManager

    if (input.useKeyboard) {
      // 键盘控制
      if (input.keys.left) {
        player.x -= player.speed * 60 * dt
      }
      if (input.keys.right) {
        player.x += player.speed * 60 * dt
      }
    } else if (input.usePointer) {
      // 鼠标/触摸跟随
      const dx = input.targetX - player.x
      if (Math.abs(dx) > 2) {
        player.x += dx * Math.min(10 * dt, 0.5)
      }
    }

    const minX = ROAD_LEFT + player.width / 2 + 5
    const maxX = ROAD_RIGHT - player.width / 2 - 5
    player.x = Math.max(minX, Math.min(maxX, player.x))
  }

  private spawnEnemies(currentTime: number): void {
    if (!this.levelConfig) return

    const totalToSpawn = this.levelEnemyCount
    if (this.spawnIndex >= totalToSpawn) return

    if (currentTime - this.lastSpawnTime >= this.spawnInterval) {
      this.lastSpawnTime = currentTime

      // 在波次中间插入道具（约半程时生成）
      const upgradeAt = Math.floor(totalToSpawn / 2)
      if (this.spawnIndex === upgradeAt && !this.upgradeSpawned) {
        this.entityManager.spawnUpgradeItems(this.currentLevel)
        this.upgradeSpawned = true
        // 道具不占敌人名额，同一tick不再生成敌人
        return
      }

      if (this.levelConfig.isBossLevel) {
        const bossType = this.levelConfig.isFinalBoss ? EnemyType.FINAL_BOSS : EnemyType.BOSS
        this.entityManager.spawnEnemy(bossType, 'center', this.levelConfig)
      } else {
        const type = this.levelConfig.enemyTypes[
          Math.floor(Math.random() * this.levelConfig.enemyTypes.length)
        ]
        const side = Math.random() < 0.5 ? 'left' : 'right'
        this.entityManager.spawnEnemy(type, side, this.levelConfig)
      }
      this.spawnIndex++
    }
  }

  private checkCollisions(): void {
    const em = this.entityManager
    const cm = this.collisionManager

    // 箭矢 vs 道具牌
    em.arrows.forEach(arrow => {
      if (!arrow.active) return
      
      em.upgradeItems.forEach(item => {
        const absorbed = cm.checkArrowUpgradeItemCollision(arrow, item, (option) => {
          this.applyUpgrade(option)
          em.clearUpgradeItems()
        })
        if (absorbed) return
      })

      // 箭矢 vs 敌人
      em.enemies.forEach(enemy => {
        const killed = cm.checkArrowEnemyCollision(arrow, enemy, () => {
          if (this.player.lifesteal > 0) {
            em.player.hp = Math.min(em.player.hp + this.player.lifesteal, em.player.maxHp)
          }
        })
        if (killed) {
          this.killEnemy(enemy)
        }
      })
    })

    // 飞剑 vs 敌人
    em.swords.forEach(sword => {
      const target = sword.targetEnemy
      const killed = cm.checkSwordEnemyCollision(sword, () => {
        this.audio.playSfx('sword_hit')
        if (this.player.lifesteal > 0) {
          em.player.hp = Math.min(em.player.hp + this.player.lifesteal, em.player.maxHp)
        }
      })
      if (killed && target) {
        this.killEnemy(target)
      }
    })

    // 敌人 vs 玩家
    em.enemies.forEach(enemy => {
      if (cm.checkPlayerEnemyCollision(em.player, enemy)) {
        this.gameOver()
      }
    })
  }

  private checkUpgradeItemCollisions(): void {
    const em = this.entityManager
    const cm = this.collisionManager

    // 道具碰到玩家 = 游戏结束（必须射击吸收，不能直接触碰）
    em.upgradeItems.forEach(item => {
      if (cm.checkPlayerUpgradeItemCollision(em.player, item)) {
        this.gameOver()
      }
    })
  }

  private killEnemy(enemy: Enemy): void {
    enemy.active = false
    this.score += enemy.score
    this.enemiesKilledInLevel++
    this.totalKills++
    this.audio.playSfx('enemy_die')
    this.onScoreChange?.(this.score)
    this.onKillsChange?.(this.totalKills)
  }

  private checkLevelComplete(): void {
    if (!this.levelConfig) return
    const em = this.entityManager

    // 所有敌人已击杀，且场上无存活敌人和道具 → 进入下一关
    if (this.enemiesKilledInLevel >= this.levelEnemyCount && 
        em.enemies.length === 0 && 
        em.upgradeItems.length === 0 &&
        this.spawnIndex >= this.levelEnemyCount) {
      this.nextLevel()
    }
  }

  private applyUpgrade(option: UpgradeOption): void {
    this.audio.playSfx('upgrade')
    const player = this.entityManager.player
    switch (option.type) {
      case UpgradeType.ARROW_COUNT:
        player.arrowCount = Math.min(player.arrowCount + option.value, 15)
        break
      case UpgradeType.ARROW_DAMAGE:
        player.arrowDamage += option.value
        break
      case UpgradeType.ARROW_SPEED:
        player.arrowSpeed += option.value
        break
      case UpgradeType.ARROW_FREQUENCY:
        player.arrowFrequency = Math.max(80, player.arrowFrequency - option.value)
        break
      case UpgradeType.SWORD_COUNT:
        player.swordCount = Math.min(player.swordCount + option.value, 40)
        break
      case UpgradeType.SWORD_DAMAGE:
        player.swordDamage += option.value
        break
      case UpgradeType.SWORD_RANGE:
        player.swordRange += option.value
        break
      case UpgradeType.PET_DOG:
        player.dogCount = Math.min(player.dogCount + option.value, 5)
        break
      case UpgradeType.PET_DRAGON:
        player.dragonCount = Math.min(player.dragonCount + option.value, 3)
        break
      case UpgradeType.MOVE_SPEED:
        player.speed += option.value
        break
      case UpgradeType.HP_UP:
        player.maxHp += option.value
        player.hp += option.value
        break
      case UpgradeType.LIFESTEAL:
        player.lifesteal += option.value
        break
    }
  }

  private gameOver(): void {
    Logger.info('Game over', { score: this.score, level: this.currentLevel, kills: this.totalKills })
    cancelAnimationFrame(this.animationId)
    this.audio.playSfx('player_hit')
    this.state = GameState.GAME_OVER
    this.onStateChange?.(this.state)
    this.onGameOver?.(this.score, this.currentLevel)
  }

  private render(): void {
    const em = this.entityManager
    const cm = this.collisionManager

    this.renderer.renderBackground()
    this.renderer.renderRoad(this.roadOffset)
    this.renderer.renderUpgradeItems(em.upgradeItems)
    this.renderer.renderEnemies(em.enemies)
    this.renderer.renderArrows(em.arrows)
    this.renderer.renderSwords(em.swords)
    this.renderer.renderPets(em.pets)
    this.renderer.renderPlayer(em.player)
    this.renderer.renderDamageTexts(cm.damageTexts)
    this.renderer.renderHUD(em.player, this.score, this.currentLevel)
  }
}
