import type { Player, Arrow, Sword, Pet, Enemy, UpgradeItem } from '@/types/game'
import { EnemyType } from '@/types/game'
import {
  CANVAS_WIDTH, CANVAS_HEIGHT, ROAD_LEFT, ROAD_RIGHT, ROAD_CENTER,
  PLAYER_CONFIG, ENEMY_CONFIGS, generateUpgradeOptions, getLevelConfig
} from '@/config/gameConfig'

export class EntityManager {
  public player: Player
  public arrows: Arrow[] = []
  public swords: Sword[] = []
  public pets: Pet[] = []
  public enemies: Enemy[] = []
  public upgradeItems: UpgradeItem[] = []

  constructor() {
    this.player = this.createPlayer()
  }

  public createPlayer(): Player {
    return {
      x: PLAYER_CONFIG.startX,
      y: PLAYER_CONFIG.startY,
      width: PLAYER_CONFIG.width,
      height: PLAYER_CONFIG.height,
      hp: PLAYER_CONFIG.hp,
      maxHp: PLAYER_CONFIG.hp,
      speed: PLAYER_CONFIG.speed,
      arrowCount: PLAYER_CONFIG.arrowCount,
      arrowDamage: PLAYER_CONFIG.arrowDamage,
      arrowSpeed: PLAYER_CONFIG.arrowSpeed,
      arrowFrequency: PLAYER_CONFIG.arrowFrequency,
      lastArrowTime: 0,
      swordCount: PLAYER_CONFIG.swordCount,
      swordDamage: PLAYER_CONFIG.swordDamage,
      swordRange: PLAYER_CONFIG.swordRange,
      dogCount: PLAYER_CONFIG.dogCount,
      dragonCount: PLAYER_CONFIG.dragonCount,
      lifesteal: PLAYER_CONFIG.lifesteal
    }
  }

  public reset(): void {
    this.player = this.createPlayer()
    this.arrows = []
    this.swords = []
    this.pets = []
    this.enemies = []
    this.upgradeItems = []
  }

  public fireArrows(): void {
    const spacing = 15
    const totalWidth = (this.player.arrowCount - 1) * spacing
    const startX = this.player.x - totalWidth / 2

    for (let i = 0; i < this.player.arrowCount; i++) {
      this.arrows.push({
        x: startX + i * spacing,
        y: this.player.y - this.player.height / 2,
        damage: this.player.arrowDamage,
        speed: this.player.arrowSpeed,
        active: true
      })
    }
  }

  public updateArrows(dt: number): void {
    this.arrows.forEach(arrow => {
      arrow.y -= arrow.speed * 60 * dt
      if (arrow.y < -20) arrow.active = false
    })
    this.arrows = this.arrows.filter(a => a.active)
  }

  public updateSwords(dt: number): void {
    while (this.swords.length < this.player.swordCount) {
      const angle = (this.swords.length / Math.max(this.player.swordCount, 1)) * Math.PI * 2
      this.swords.push({
        x: this.player.x,
        y: this.player.y,
        angle,
        damage: this.player.swordDamage,
        targetEnemy: null,
        returnToPlayer: false,
        active: true
      })
    }

    this.swords.forEach(sword => {
      // 命中后返回玩家身边
      if (sword.returnToPlayer) {
        const dx = this.player.x - sword.x
        const dy = this.player.y - sword.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const speed = 500 * dt
        if (dist > 30) {
          sword.x += (dx / dist) * speed
          sword.y += (dy / dist) * speed
          sword.angle = Math.atan2(dy, dx)
        } else {
          sword.returnToPlayer = false
          sword.targetEnemy = null
        }
        return
      }

      if (!sword.targetEnemy || !sword.targetEnemy.active) {
        sword.targetEnemy = this.findNearestEnemy(this.player.x, this.player.y, this.player.swordRange)
      }

      if (sword.targetEnemy && sword.targetEnemy.active) {
        const dx = sword.targetEnemy.x - sword.x
        const dy = sword.targetEnemy.y - sword.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        const speed = 400 * dt
        if (dist > 10) {
          sword.x += (dx / dist) * speed
          sword.y += (dy / dist) * speed
          sword.angle = Math.atan2(dy, dx)
        }
      } else {
        sword.angle += 3 * dt
        const radius = 50
        sword.x = this.player.x + Math.cos(sword.angle) * radius
        sword.y = this.player.y + Math.sin(sword.angle) * radius
      }
    })
  }

  public updatePets(dt: number, currentTime: number, onAttack: (enemy: Enemy, damage: number) => void): void {
    const totalPets = this.player.dogCount + this.player.dragonCount
    while (this.pets.length < totalPets) {
      const isDog = this.pets.filter(p => p.type === 'dog').length < this.player.dogCount
      this.pets.push({
        x: this.player.x + (Math.random() - 0.5) * 80,
        y: this.player.y + 20 + Math.random() * 30,
        type: isDog ? 'dog' : 'dragon',
        level: 1,
        damage: isDog ? 8 : 15,
        lastAttackTime: 0,
        targetEnemy: null,
        active: true
      })
    }

    this.pets.forEach(pet => {
      const targetX = this.player.x + (pet.type === 'dog' ? -30 : 30)
      const targetY = this.player.y + 40
      pet.x += (targetX - pet.x) * 3 * dt
      pet.y += (targetY - pet.y) * 3 * dt

      const attackInterval = pet.type === 'dog' ? 600 : 1000
      const range = pet.type === 'dog' ? 100 : 180
      if (currentTime - pet.lastAttackTime >= attackInterval) {
        const target = this.findNearestEnemy(pet.x, pet.y, range)
        if (target) {
          target.hp = Math.max(0, target.hp - pet.damage)
          pet.lastAttackTime = currentTime
          onAttack(target, pet.damage)
        }
      }
    })
  }

  public findNearestEnemy(x: number, y: number, range: number): Enemy | null {
    let nearest: Enemy | null = null
    let minDist = range

    this.enemies.forEach(enemy => {
      if (!enemy.active) return
      const dx = enemy.x - x
      const dy = enemy.y - y
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist < minDist) {
        minDist = dist
        nearest = enemy
      }
    })

    return nearest
  }

  public updateEnemies(dt: number, roadSpeed: number): number {
    let escaped = 0
    this.enemies.forEach(enemy => {
      enemy.y += (enemy.speed + roadSpeed * 0.5) * 60 * dt
      if (enemy.y > CANVAS_HEIGHT + 50) {
        enemy.active = false
        escaped++
      }
    })
    this.enemies = this.enemies.filter(e => e.active)
    return escaped
  }

  public spawnEnemy(type: EnemyType, side: 'left' | 'right' | 'center', levelConfig: ReturnType<typeof getLevelConfig>): void {
    const config = ENEMY_CONFIGS[type]

    let x: number
    if (side === 'left') {
      x = ROAD_LEFT + 50
    } else if (side === 'right') {
      x = ROAD_RIGHT - 50
    } else {
      x = ROAD_CENTER
    }

    const isBoss = type === EnemyType.BOSS || type === EnemyType.FINAL_BOSS

    this.enemies.push({
      x,
      y: -config.height,
      width: config.width,
      height: config.height,
      type,
      hp: Math.ceil(config.hp * levelConfig.hpMultiplier),
      maxHp: Math.ceil(config.hp * levelConfig.hpMultiplier),
      speed: config.speed * levelConfig.speedMultiplier,
      damage: config.damage,
      score: config.score,
      side,
      active: true,
      isBoss
    })
  }

  public spawnUpgradeItems(currentLevel: number): void {
    const options = generateUpgradeOptions()
    const itemWidth = 100
    const itemHeight = 120
    const gap = 40
    const totalWidth = itemWidth * 2 + gap
    const startX = (CANVAS_WIDTH - totalWidth) / 2
    
    const itemHp = 50 + currentLevel * 5

    this.upgradeItems.push({
      x: startX + itemWidth / 2,
      y: -itemHeight,
      width: itemWidth,
      height: itemHeight,
      speed: 0.8,
      hp: itemHp,
      maxHp: itemHp,
      option: options[0],
      active: true
    })

    this.upgradeItems.push({
      x: startX + itemWidth + gap + itemWidth / 2,
      y: -itemHeight,
      width: itemWidth,
      height: itemHeight,
      speed: 0.8,
      hp: itemHp,
      maxHp: itemHp,
      option: options[1],
      active: true
    })
  }

  public updateUpgradeItems(dt: number): void {
    this.upgradeItems.forEach(item => {
      if (!item.active) return
      item.y += item.speed * 60 * dt
      if (item.y > CANVAS_HEIGHT + item.height) {
        item.active = false
      }
    })
    this.upgradeItems = this.upgradeItems.filter(item => item.active)
  }

  public clearUpgradeItems(): void {
    this.upgradeItems = []
  }
}
