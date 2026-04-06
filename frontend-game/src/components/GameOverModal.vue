<template>
  <div class="game-over-modal">
    <div class="modal-content">
      <h2 class="modal-title">游戏结束</h2>
      
      <div class="stats">
        <div class="stat-row">
          <span class="stat-label">最终分数</span>
          <span class="stat-value highlight">{{ score }}</span>
        </div>
        <div class="stat-row">
          <span class="stat-label">到达关卡</span>
          <span class="stat-value">第 {{ level }} 关</span>
        </div>
      </div>
      
      <div class="modal-actions">
        <button class="btn btn--primary btn--block" @click="$emit('retry')">
          再来一次
        </button>
        <button class="btn btn--secondary btn--block" @click="$emit('quit')">
          返回主菜单
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  score: number
  level: number
}>()

defineEmits<{
  retry: []
  quit: []
}>()
</script>

<style lang="scss" scoped>
.game-over-modal {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.85);
  padding: 24px;
}

.modal-content {
  width: 100%;
  max-width: 300px;
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  border-radius: 12px;
  padding: 32px 24px;
  border: 2px solid #e94560;
}

.modal-title {
  text-align: center;
  font-size: 28px;
  color: #e94560;
  margin-bottom: 24px;
}

.stats {
  background: rgba(0, 0, 0, 0.3);
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 24px;
}

.stat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  
  &:not(:last-child) {
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }
}

.stat-label {
  font-size: 14px;
  color: #888;
}

.stat-value {
  font-size: 18px;
  color: #eaeaea;
  font-weight: bold;
  
  &.highlight {
    color: #ffc107;
    font-size: 24px;
  }
}

.modal-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
