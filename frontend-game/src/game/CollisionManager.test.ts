import { describe, it, expect, vi, beforeEach } from 'vitest'
import { CollisionManager } from './CollisionManager'
import type { Player, Arrow, Sword, Enemy, UpgradeItem, UpgradeOption } from '@/types/game'
import { EnemyType, UpgradeType } from '@/types/game'

describe('CollisionManager 碰撞检测和伤害计算', () => {
  let collisionManager: CollisionManager

  beforeEach(() => {
    collisionManager = new CollisionManager()
  })

  const createMockEnemy = (overrides: Partial<Enemy> = {}): Enemy => ({
    x: 200,
    y: 300,
    width: 40,
    height: 32,
    type: EnemyType.SLIME,
    hp: 15,
    maxHp: 15,
    speed: 0.6,
    damage: 5,
    score: 10,
    side: 'center',
    active: true,
    isBoss: false,
    ...overrides
  })

  const createMockArrow = (overrides: Partial<Arrow> = {}): Arrow => ({
    x: 200,
    y: 300,
    damage: 10,
    speed: 14,
    active: true,
    ...overrides
  })

  const createMockPlayer = (overrides: Partial<Player> = {}): Player => ({
    x: 200,
    y: 580,
    width: 40,
    height: 50,
    hp: 100,
    maxHp: 100,
    speed: 6,
    arrowCount: 1,
    arrowDamage: 10,
    arrowSpeed: 14,
    arrowFrequency: 300,
    lastArrowTime: 0,
    swordCount: 0,
    swordDamage: 15,
    swordRange: 180,
    dogCount: 0,
    dragonCount: 0,
    lifesteal: 0,
    ...overrides
  })

  const createMockUpgradeOption = (): UpgradeOption => ({
    type: UpgradeType.ARROW_DAMAGE,
    name: '箭伤害+',
    description: '提升箭矢伤害',
    value: 5,
    color: '#ff6b6b',
    icon: '⚔️'
  })

  const createMockUpgradeItem = (overrides: Partial<UpgradeItem> = {}): UpgradeItem => ({
    x: 200,
    y: 300,
    width: 100,
    height: 120,
    speed: 0.8,
    hp: 50,
    maxHp: 50,
    option: createMockUpgradeOption(),
    active: true,
    ...overrides
  })

  describe('箭矢命中敌人判定', () => {
    it('箭矢与敌人位置重叠时应该命中并造成伤害', () => {
      const arrow = createMockArrow({ x: 200, y: 300, damage: 10 })
      const enemy = createMockEnemy({ x: 200, y: 300, hp: 15 })
      const onHit = vi.fn()

      const result = collisionManager.checkArrowEnemyCollision(arrow, enemy, onHit)

      expect(enemy.hp).toBe(5)
      expect(arrow.active).toBe(false)
      expect(onHit).toHaveBeenCalledWith(10)
      expect(result).toBe(false)
    })

    it('箭矢伤害足够击杀敌人时应该返回 true', () => {
      const arrow = createMockArrow({ x: 200, y: 300, damage: 20 })
      const enemy = createMockEnemy({ x: 200, y: 300, hp: 15 })
      const onHit = vi.fn()

      const result = collisionManager.checkArrowEnemyCollision(arrow, enemy, onHit)

      expect(enemy.hp).toBe(0)
      expect(result).toBe(true)
    })

    it('箭矢与敌人位置不重叠时应该未命中', () => {
      const arrow = createMockArrow({ x: 100, y: 100 })
      const enemy = createMockEnemy({ x: 300, y: 300, hp: 15 })
      const onHit = vi.fn()

      const result = collisionManager.checkArrowEnemyCollision(arrow, enemy, onHit)

      expect(enemy.hp).toBe(15)
      expect(arrow.active).toBe(true)
      expect(onHit).not.toHaveBeenCalled()
      expect(result).toBe(false)
    })

    it('箭矢非活跃状态时应该未命中', () => {
      const arrow = createMockArrow({ x: 200, y: 300, active: false })
      const enemy = createMockEnemy({ x: 200, y: 300, hp: 15 })
      const onHit = vi.fn()

      const result = collisionManager.checkArrowEnemyCollision(arrow, enemy, onHit)

      expect(enemy.hp).toBe(15)
      expect(onHit).not.toHaveBeenCalled()
      expect(result).toBe(false)
    })

    it('敌人非活跃状态时应该未命中', () => {
      const arrow = createMockArrow({ x: 200, y: 300 })
      const enemy = createMockEnemy({ x: 200, y: 300, active: false, hp: 15 })
      const onHit = vi.fn()

      const result = collisionManager.checkArrowEnemyCollision(arrow, enemy, onHit)

      expect(enemy.hp).toBe(15)
      expect(arrow.active).toBe(true)
      expect(onHit).not.toHaveBeenCalled()
      expect(result).toBe(false)
    })

    it('命中后应该添加伤害文字', () => {
      const arrow = createMockArrow({ x: 200, y: 300, damage: 10 })
      const enemy = createMockEnemy({ x: 200, y: 300 })
      const onHit = vi.fn()

      collisionManager.checkArrowEnemyCollision(arrow, enemy, onHit)

      expect(collisionManager.damageTexts.length).toBe(1)
      expect(collisionManager.damageTexts[0].text).toBe('-10')
    })
  })

  describe('飞剑追踪命中判定', () => {
    it('飞剑距离目标敌人足够近时应该命中并造成伤害', () => {
      const enemy = createMockEnemy({ x: 200, y: 300, hp: 30 })
      const sword: Sword = {
        x: 200,
        y: 300,
        angle: 0,
        damage: 15,
        targetEnemy: enemy,
        returnToPlayer: false,
        active: true
      }
      const onHit = vi.fn()

      const result = collisionManager.checkSwordEnemyCollision(sword, onHit)

      expect(enemy.hp).toBe(15)
      expect(sword.returnToPlayer).toBe(true)
      expect(sword.targetEnemy).toBeNull()
      expect(onHit).toHaveBeenCalledWith(15)
      expect(result).toBe(false)
    })

    it('飞剑伤害足够击杀敌人时应该返回 true', () => {
      const enemy = createMockEnemy({ x: 200, y: 300, hp: 10 })
      const sword: Sword = {
        x: 200,
        y: 300,
        angle: 0,
        damage: 15,
        targetEnemy: enemy,
        returnToPlayer: false,
        active: true
      }
      const onHit = vi.fn()

      const result = collisionManager.checkSwordEnemyCollision(sword, onHit)

      expect(enemy.hp).toBe(0)
      expect(result).toBe(true)
    })

    it('飞剑距离目标敌人较远时应该未命中', () => {
      const enemy = createMockEnemy({ x: 200, y: 300, hp: 30 })
      const sword: Sword = {
        x: 100,
        y: 100,
        angle: 0,
        damage: 15,
        targetEnemy: enemy,
        returnToPlayer: false,
        active: true
      }
      const onHit = vi.fn()

      const result = collisionManager.checkSwordEnemyCollision(sword, onHit)

      expect(enemy.hp).toBe(30)
      expect(sword.returnToPlayer).toBe(false)
      expect(onHit).not.toHaveBeenCalled()
      expect(result).toBe(false)
    })

    it('飞剑没有目标敌人时应该未命中', () => {
      const sword: Sword = {
        x: 200,
        y: 300,
        angle: 0,
        damage: 15,
        targetEnemy: null,
        returnToPlayer: false,
        active: true
      }
      const onHit = vi.fn()

      const result = collisionManager.checkSwordEnemyCollision(sword, onHit)

      expect(onHit).not.toHaveBeenCalled()
      expect(result).toBe(false)
    })

    it('目标敌人非活跃状态时应该未命中', () => {
      const enemy = createMockEnemy({ x: 200, y: 300, active: false, hp: 30 })
      const sword: Sword = {
        x: 200,
        y: 300,
        angle: 0,
        damage: 15,
        targetEnemy: enemy,
        returnToPlayer: false,
        active: true
      }
      const onHit = vi.fn()

      const result = collisionManager.checkSwordEnemyCollision(sword, onHit)

      expect(enemy.hp).toBe(30)
      expect(onHit).not.toHaveBeenCalled()
      expect(result).toBe(false)
    })

    it('命中后应该添加紫色伤害文字', () => {
      const enemy = createMockEnemy({ x: 200, y: 300 })
      const sword: Sword = {
        x: 200,
        y: 300,
        angle: 0,
        damage: 15,
        targetEnemy: enemy,
        returnToPlayer: false,
        active: true
      }
      const onHit = vi.fn()

      collisionManager.checkSwordEnemyCollision(sword, onHit)

      expect(collisionManager.damageTexts.length).toBe(1)
      expect(collisionManager.damageTexts[0].color).toBe('#9b59b6')
    })
  })

  describe('玩家被敌人触碰判定', () => {
    it('玩家与敌人位置重叠时应该返回 true', () => {
      const player = createMockPlayer({ x: 200, y: 300 })
      const enemy = createMockEnemy({ x: 200, y: 300 })

      const result = collisionManager.checkPlayerEnemyCollision(player, enemy)

      expect(result).toBe(true)
    })

    it('玩家与敌人位置不重叠时应该返回 false', () => {
      const player = createMockPlayer({ x: 100, y: 100 })
      const enemy = createMockEnemy({ x: 300, y: 300 })

      const result = collisionManager.checkPlayerEnemyCollision(player, enemy)

      expect(result).toBe(false)
    })

    it('敌人非活跃状态时应该返回 false', () => {
      const player = createMockPlayer({ x: 200, y: 300 })
      const enemy = createMockEnemy({ x: 200, y: 300, active: false })

      const result = collisionManager.checkPlayerEnemyCollision(player, enemy)

      expect(result).toBe(false)
    })

    it('玩家与敌人部分重叠时应该返回 true', () => {
      const player = createMockPlayer({ x: 200, y: 300, width: 40, height: 50 })
      const enemy = createMockEnemy({ x: 220, y: 310, width: 40, height: 32 })

      const result = collisionManager.checkPlayerEnemyCollision(player, enemy)

      expect(result).toBe(true)
    })

    it('玩家与敌人刚好接触时应该返回 false（碰撞检测使用严格小于）', () => {
      const player = createMockPlayer({ x: 200, y: 300, width: 40, height: 50 })
      const enemy = createMockEnemy({ x: 240, y: 300, width: 40, height: 32 })

      const result = collisionManager.checkPlayerEnemyCollision(player, enemy)

      expect(result).toBe(false)
    })
  })

  describe('箭矢命中升级道具判定', () => {
    it('箭矢与道具位置重叠且道具已进入屏幕时应该命中并造成伤害', () => {
      const arrow = createMockArrow({ x: 200, y: 300, damage: 10 })
      const item = createMockUpgradeItem({ x: 200, y: 300, hp: 50 })
      const onAbsorb = vi.fn()

      const result = collisionManager.checkArrowUpgradeItemCollision(arrow, item, onAbsorb)

      expect(item.hp).toBe(40)
      expect(arrow.active).toBe(false)
      expect(onAbsorb).not.toHaveBeenCalled()
      expect(result).toBe(false)
    })

    it('箭矢伤害足够击破道具时应该触发吸收回调', () => {
      const arrow = createMockArrow({ x: 200, y: 300, damage: 60 })
      const item = createMockUpgradeItem({ x: 200, y: 300, hp: 50 })
      const onAbsorb = vi.fn()

      const result = collisionManager.checkArrowUpgradeItemCollision(arrow, item, onAbsorb)

      expect(item.hp).toBe(0)
      expect(item.active).toBe(false)
      expect(onAbsorb).toHaveBeenCalledWith(item.option)
      expect(result).toBe(true)
    })

    it('道具未完全进入屏幕时应该未命中', () => {
      const arrow = createMockArrow({ x: 200, y: 50, damage: 10 })
      const item = createMockUpgradeItem({ x: 200, y: 50, hp: 50, height: 120 })
      const onAbsorb = vi.fn()

      const result = collisionManager.checkArrowUpgradeItemCollision(arrow, item, onAbsorb)

      expect(item.hp).toBe(50)
      expect(arrow.active).toBe(true)
      expect(onAbsorb).not.toHaveBeenCalled()
      expect(result).toBe(false)
    })

    it('箭矢与道具位置不重叠时应该未命中', () => {
      const arrow = createMockArrow({ x: 100, y: 100 })
      const item = createMockUpgradeItem({ x: 300, y: 300, hp: 50 })
      const onAbsorb = vi.fn()

      const result = collisionManager.checkArrowUpgradeItemCollision(arrow, item, onAbsorb)

      expect(item.hp).toBe(50)
      expect(onAbsorb).not.toHaveBeenCalled()
      expect(result).toBe(false)
    })

    it('命中后应该添加绿色伤害文字', () => {
      const arrow = createMockArrow({ x: 200, y: 300, damage: 10 })
      const item = createMockUpgradeItem({ x: 200, y: 300 })
      const onAbsorb = vi.fn()

      collisionManager.checkArrowUpgradeItemCollision(arrow, item, onAbsorb)

      expect(collisionManager.damageTexts.length).toBe(1)
      expect(collisionManager.damageTexts[0].color).toBe('#4ade80')
    })
  })

  describe('玩家触碰升级道具判定', () => {
    it('玩家与道具位置重叠时应该返回 true', () => {
      const player = createMockPlayer({ x: 200, y: 300 })
      const item = createMockUpgradeItem({ x: 200, y: 300 })

      const result = collisionManager.checkPlayerUpgradeItemCollision(player, item)

      expect(result).toBe(true)
    })

    it('玩家与道具位置不重叠时应该返回 false', () => {
      const player = createMockPlayer({ x: 100, y: 100 })
      const item = createMockUpgradeItem({ x: 300, y: 300 })

      const result = collisionManager.checkPlayerUpgradeItemCollision(player, item)

      expect(result).toBe(false)
    })

    it('道具非活跃状态时应该返回 false', () => {
      const player = createMockPlayer({ x: 200, y: 300 })
      const item = createMockUpgradeItem({ x: 200, y: 300, active: false })

      const result = collisionManager.checkPlayerUpgradeItemCollision(player, item)

      expect(result).toBe(false)
    })
  })

  describe('伤害文字更新', () => {
    it('添加伤害文字后应该正确更新位置和生命周期', () => {
      collisionManager.addDamageText(200, 300, 10)

      expect(collisionManager.damageTexts.length).toBe(1)
      expect(collisionManager.damageTexts[0].life).toBeCloseTo(0.8)

      collisionManager.updateDamageTexts(0.1)

      expect(collisionManager.damageTexts[0].life).toBeCloseTo(0.7)
      expect(collisionManager.damageTexts[0].y).toBeLessThan(300)
    })

    it('生命周期结束后应该移除伤害文字', () => {
      collisionManager.addDamageText(200, 300, 10)

      collisionManager.updateDamageTexts(1.0)

      expect(collisionManager.damageTexts.length).toBe(0)
    })
  })
})
