// 游戏状态
export enum GameState {
  MENU = 'menu',
  PLAYING = 'playing',
  PAUSED = 'paused',
  UPGRADE_SELECT = 'upgrade_select',
  GAME_OVER = 'game_over',
  VICTORY = 'victory',  // 通关100关胜利
  SETTINGS = 'settings'
}

// 升级类型
export enum UpgradeType {
  // 弓箭升级
  ARROW_COUNT = 'arrow_count',
  ARROW_DAMAGE = 'arrow_damage',
  ARROW_SPEED = 'arrow_speed',
  ARROW_FREQUENCY = 'arrow_frequency',
  // 飞剑升级
  SWORD_COUNT = 'sword_count',
  SWORD_DAMAGE = 'sword_damage',
  SWORD_RANGE = 'sword_range',
  // 宠物升级
  PET_DOG = 'pet_dog',
  PET_DRAGON = 'pet_dragon',
  // 角色升级
  MOVE_SPEED = 'move_speed',
  HP_UP = 'hp_up',
  LIFESTEAL = 'lifesteal'
}

// 敌人类型
export enum EnemyType {
  SLIME = 'slime',
  SKELETON = 'skeleton',
  ORC = 'orc',
  MAGE = 'mage',
  DRAGON_SMALL = 'dragon_small',
  BOSS = 'boss',
  FINAL_BOSS = 'final_boss'
}

// 玩家
export interface Player {
  x: number
  y: number
  width: number
  height: number
  hp: number
  maxHp: number
  speed: number
  // 弓箭属性
  arrowCount: number
  arrowDamage: number
  arrowSpeed: number
  arrowFrequency: number
  lastArrowTime: number
  // 飞剑属性
  swordCount: number
  swordDamage: number
  swordRange: number
  // 宠物
  dogCount: number
  dragonCount: number
  // 特殊效果
  lifesteal: number
}

// 箭矢
export interface Arrow {
  x: number
  y: number
  damage: number
  speed: number
  active: boolean
}

// 飞剑
export interface Sword {
  x: number
  y: number
  angle: number
  damage: number
  targetEnemy: Enemy | null
  returnToPlayer: boolean
  active: boolean
}

// 宠物
export interface Pet {
  x: number
  y: number
  type: 'dog' | 'dragon'
  level: number
  damage: number
  lastAttackTime: number
  targetEnemy: Enemy | null
  active: boolean
}

// 敌人
export interface Enemy {
  x: number
  y: number
  width: number
  height: number
  type: EnemyType
  hp: number
  maxHp: number
  speed: number
  damage: number
  score: number
  side: 'left' | 'right' | 'center'
  active: boolean
  isBoss: boolean
}

// 升级选项
export interface UpgradeOption {
  type: UpgradeType
  name: string
  description: string
  value: number
  color: string
  icon: string
}

// 道具牌（升级选择）
export interface UpgradeItem {
  x: number
  y: number
  width: number
  height: number
  speed: number
  hp: number      // 道具生命值
  maxHp: number   // 道具最大生命值
  option: UpgradeOption
  active: boolean
}

// 游戏设置
export interface GameSettings {
  musicVolume: number
  sfxVolume: number
  showDamage: boolean
}

// 游戏存档
export interface GameSave {
  highScore: number
  totalKills: number
  totalGold: number
  // 永久升级
  permanentUpgrades: {
    maxHp: number
    damage: number
    speed: number
  }
  settings: GameSettings
}
