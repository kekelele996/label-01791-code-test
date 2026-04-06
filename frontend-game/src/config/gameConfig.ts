import { UpgradeType, EnemyType } from '@/types/game'
import type { UpgradeOption } from '@/types/game'

// 画布尺寸 (竖版)
export const CANVAS_WIDTH = 400
export const CANVAS_HEIGHT = 700

// 道路配置
export const ROAD_WIDTH = 280
export const ROAD_LEFT = (CANVAS_WIDTH - ROAD_WIDTH) / 2
export const ROAD_RIGHT = ROAD_LEFT + ROAD_WIDTH
export const ROAD_CENTER = CANVAS_WIDTH / 2

// 玩家初始配置
export const PLAYER_CONFIG = {
  width: 40,
  height: 50,
  startX: CANVAS_WIDTH / 2,
  startY: CANVAS_HEIGHT - 120,
  hp: 100,
  speed: 6,
  arrowCount: 1,
  arrowDamage: 10,        // 提高初始伤害
  arrowSpeed: 14,         // 箭矢更快
  arrowFrequency: 300,    // 射击更频繁
  swordCount: 0,
  swordDamage: 15,
  swordRange: 180,
  dogCount: 0,
  dragonCount: 0,
  lifesteal: 0
}

// 敌人配置 - 基础数值，会随关卡递增
export const ENEMY_CONFIGS: Record<EnemyType, {
  width: number
  height: number
  hp: number
  speed: number
  damage: number
  score: number
  color: string
}> = {
  [EnemyType.SLIME]: {
    width: 40, height: 32, hp: 15, speed: 0.6, damage: 5, score: 10, color: '#4ecca3'
  },
  [EnemyType.SKELETON]: {
    width: 40, height: 52, hp: 25, speed: 0.8, damage: 10, score: 20, color: '#e0e0e0'
  },
  [EnemyType.ORC]: {
    width: 52, height: 56, hp: 50, speed: 0.5, damage: 20, score: 40, color: '#2d5a27'
  },
  [EnemyType.MAGE]: {
    width: 44, height: 52, hp: 30, speed: 0.9, damage: 15, score: 35, color: '#9b59b6'
  },
  [EnemyType.DRAGON_SMALL]: {
    width: 56, height: 44, hp: 70, speed: 1.0, damage: 30, score: 60, color: '#e74c3c'
  },
  [EnemyType.BOSS]: {
    width: 100, height: 90, hp: 200, speed: 0.3, damage: 40, score: 200, color: '#8b0000'
  },
  [EnemyType.FINAL_BOSS]: {
    width: 120, height: 110, hp: 800, speed: 0.25, damage: 60, score: 1000, color: '#4a0080'
  }
}

// 升级选项配置 - 提高升级数值
export const UPGRADE_CONFIGS: Record<UpgradeType, {
  name: string
  description: string
  getValue: () => number
  color: string
  icon: string
}> = {
  [UpgradeType.ARROW_COUNT]: {
    name: '箭矢+1',
    description: '同时发射更多箭矢',
    getValue: () => 1,
    color: '#e94560',
    icon: '🏹'
  },
  [UpgradeType.ARROW_DAMAGE]: {
    name: '箭伤害+',
    description: '提升箭矢伤害',
    getValue: () => 5 + Math.floor(Math.random() * 5),
    color: '#ff6b6b',
    icon: '⚔️'
  },
  [UpgradeType.ARROW_SPEED]: {
    name: '箭速度+',
    description: '箭矢飞行更快',
    getValue: () => 3,
    color: '#feca57',
    icon: '💨'
  },
  [UpgradeType.ARROW_FREQUENCY]: {
    name: '攻速+',
    description: '射击更频繁',
    getValue: () => 40,
    color: '#ff9f43',
    icon: '⚡'
  },
  [UpgradeType.SWORD_COUNT]: {
    name: '飞剑+1',
    description: '获得自动攻击的飞剑',
    getValue: () => 1,
    color: '#9b59b6',
    icon: '🗡️'
  },
  [UpgradeType.SWORD_DAMAGE]: {
    name: '剑伤害+',
    description: '提升飞剑伤害',
    getValue: () => 8 + Math.floor(Math.random() * 5),
    color: '#8e44ad',
    icon: '💥'
  },
  [UpgradeType.SWORD_RANGE]: {
    name: '剑范围+',
    description: '飞剑攻击范围更大',
    getValue: () => 40,
    color: '#a55eea',
    icon: '🎯'
  },
  [UpgradeType.PET_DOG]: {
    name: '宠物狗',
    description: '获得攻击敌人的宠物狗',
    getValue: () => 1,
    color: '#d4a574',
    icon: '🐕'
  },
  [UpgradeType.PET_DRAGON]: {
    name: '火龙',
    description: '获得强力火龙宠物',
    getValue: () => 1,
    color: '#e74c3c',
    icon: '🐉'
  },
  [UpgradeType.MOVE_SPEED]: {
    name: '移速+',
    description: '移动更快',
    getValue: () => 1,
    color: '#00d2d3',
    icon: '👟'
  },
  [UpgradeType.HP_UP]: {
    name: '生命+',
    description: '提升最大生命值',
    getValue: () => 30 + Math.floor(Math.random() * 20),
    color: '#ff6b6b',
    icon: '❤️'
  },
  [UpgradeType.LIFESTEAL]: {
    name: '吸血+',
    description: '攻击回复生命',
    getValue: () => 3,
    color: '#c0392b',
    icon: '🩸'
  }
}

// 生成随机升级选项
export function generateUpgradeOptions(): [UpgradeOption, UpgradeOption] {
  const types = Object.values(UpgradeType)
  const idx1 = Math.floor(Math.random() * types.length)
  let idx2 = Math.floor(Math.random() * types.length)
  while (idx2 === idx1) {
    idx2 = Math.floor(Math.random() * types.length)
  }
  
  const type1 = types[idx1]
  const type2 = types[idx2]
  const cfg1 = UPGRADE_CONFIGS[type1]
  const cfg2 = UPGRADE_CONFIGS[type2]
  
  return [
    { type: type1, name: cfg1.name, description: cfg1.description, value: cfg1.getValue(), color: cfg1.color, icon: cfg1.icon },
    { type: type2, name: cfg2.name, description: cfg2.description, value: cfg2.getValue(), color: cfg2.color, icon: cfg2.icon }
  ]
}

// 关卡配置 - 渐进式难度递增
export function getLevelConfig(level: number) {
  const isBossLevel = level % 5 === 0
  const isFinalBoss = level === 100
  
  // 可用敌人类型 - 逐步解锁更强敌人
  const enemyTypes: EnemyType[] = [EnemyType.SLIME]
  if (level >= 3) enemyTypes.push(EnemyType.SKELETON)
  if (level >= 8) enemyTypes.push(EnemyType.ORC)
  if (level >= 15) enemyTypes.push(EnemyType.MAGE)
  if (level >= 25) enemyTypes.push(EnemyType.DRAGON_SMALL)
  
  // 敌人数量：逐步增加
  let enemyCount: number
  if (isBossLevel) {
    enemyCount = 1
  } else if (level <= 5) {
    enemyCount = 2 + Math.floor(level / 2)  // 2-4
  } else if (level <= 15) {
    enemyCount = 4 + Math.floor((level - 5) / 3)  // 4-7
  } else {
    enemyCount = Math.min(7 + Math.floor((level - 15) / 5), 12)  // 7-12
  }
  
  // 生成间隔：逐渐加快
  let spawnInterval: number
  if (level <= 5) {
    spawnInterval = 1500 - level * 50  // 1450-1250ms
  } else if (level <= 15) {
    spawnInterval = 1250 - (level - 5) * 40  // 1210-850ms
  } else {
    spawnInterval = Math.max(850 - (level - 15) * 15, 500)  // 850-500ms
  }
  
  // 血量倍率：平滑递增
  let hpMultiplier: number
  if (level <= 5) {
    hpMultiplier = 1 + (level - 1) * 0.05  // 1.0-1.2
  } else if (level <= 15) {
    hpMultiplier = 1.2 + (level - 5) * 0.08  // 1.2-2.0
  } else if (level <= 30) {
    hpMultiplier = 2.0 + (level - 15) * 0.1  // 2.0-3.5
  } else {
    hpMultiplier = 3.5 + (level - 30) * 0.05  // 3.5+
  }
  
  // 速度倍率：缓慢增加
  let speedMultiplier: number
  if (level <= 10) {
    speedMultiplier = 1 + (level - 1) * 0.02  // 1.0-1.18
  } else {
    speedMultiplier = 1.18 + (level - 10) * 0.01  // 1.18+
  }
  speedMultiplier = Math.min(speedMultiplier, 1.5)  // 上限1.5
  
  return {
    level,
    isBossLevel,
    isFinalBoss,
    enemyTypes,
    enemyCount,
    spawnInterval,
    hpMultiplier,
    speedMultiplier
  }
}
