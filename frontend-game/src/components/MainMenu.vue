<template>
  <div class="main-menu">
    <div class="menu-content">
      <h1 class="game-title">
        <span class="title-char">箭</span>
        <span class="title-char">箭</span>
        <span class="title-char accent">剑</span>
      </h1>
      <p class="subtitle">ARROW ARROW SWORD</p>
      
      <div class="menu-buttons">
        <button class="btn btn--primary btn--block" @click="$emit('start')">
          开始游戏
        </button>
        <button class="btn btn--secondary btn--block" @click="$emit('settings')">
          设置
        </button>
      </div>
      
      <div class="stats-card">
        <div class="stat-item">
          <span class="stat-label">最高分</span>
          <span class="stat-value">{{ store.highScore }}</span>
        </div>
        <div class="stat-item">
          <span class="stat-label">总击杀</span>
          <span class="stat-value">{{ store.totalKills }}</span>
        </div>
      </div>
      
      <div class="controls-hint">
        <p>← → 或 A D 左右移动</p>
        <p>🖱️ 鼠标移动 / 触屏滑动 控制方向</p>
        <p>自动射箭 | 射击道具吸收增益</p>
        <p>⚠️ 触碰怪物或道具 = 游戏结束</p>
        <p>ESC 暂停游戏</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore'

const store = useGameStore()

defineEmits<{
  start: []
  settings: []
}>()
</script>

<style lang="scss" scoped>
.main-menu {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  padding: 24px;
}

.menu-content {
  text-align: center;
  width: 100%;
  max-width: 320px;
}

.game-title {
  font-size: 48px;
  margin-bottom: 8px;
  display: flex;
  justify-content: center;
  gap: 8px;
  
  .title-char {
    color: #e94560;
    text-shadow: 3px 3px 0 rgba(0, 0, 0, 0.5);
    animation: bounce 1s ease-in-out infinite;
    
    &:nth-child(2) {
      animation-delay: 0.1s;
    }
    
    &.accent {
      color: #4ecca3;
      animation-delay: 0.2s;
    }
  }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}

.subtitle {
  font-size: 12px;
  color: #888;
  margin-bottom: 40px;
  letter-spacing: 3px;
}

.menu-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 32px;
}

.stats-card {
  background: rgba(22, 33, 62, 0.8);
  border-radius: 8px;
  padding: 16px;
  display: flex;
  justify-content: space-around;
  margin-bottom: 24px;
  border: 1px solid rgba(233, 69, 96, 0.3);
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.stat-label {
  font-size: 12px;
  color: #888;
}

.stat-value {
  font-size: 20px;
  color: #ffc107;
  font-weight: bold;
}

.controls-hint {
  font-size: 12px;
  color: #666;
  line-height: 1.8;
  
  p {
    margin: 4px 0;
  }
}
</style>
