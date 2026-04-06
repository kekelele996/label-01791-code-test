<template>
  <div class="victory-modal">
    <div class="victory-content">
      <div class="trophy">🏆</div>
      <h1 class="title">恭喜通关！</h1>
      <p class="subtitle">你成功击败了所有100关的敌人！</p>
      
      <div class="stats">
        <div class="stat">
          <span class="label">最终得分</span>
          <span class="value">{{ score }}</span>
        </div>
        <div class="stat">
          <span class="label">通关关卡</span>
          <span class="value">{{ level }}</span>
        </div>
      </div>
      
      <div class="buttons">
        <button class="btn btn-primary" @click="$emit('restart')">再玩一次</button>
        <button class="btn btn-secondary" @click="$emit('quit')">返回主菜单</button>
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
  restart: []
  quit: []
}>()
</script>

<style lang="scss" scoped>
.victory-modal {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.victory-content {
  text-align: center;
  padding: 40px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  border-radius: 20px;
  border: 3px solid #ffc107;
  box-shadow: 0 0 40px rgba(255, 193, 7, 0.5);
}

.trophy {
  font-size: 80px;
  margin-bottom: 20px;
  animation: bounce 1s ease infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-15px); }
}

.title {
  font-size: 36px;
  color: #ffc107;
  margin-bottom: 10px;
  text-shadow: 0 0 20px rgba(255, 193, 7, 0.5);
}

.subtitle {
  font-size: 16px;
  color: #aaa;
  margin-bottom: 30px;
}

.stats {
  display: flex;
  gap: 40px;
  justify-content: center;
  margin-bottom: 30px;
}

.stat {
  display: flex;
  flex-direction: column;
  gap: 5px;
  
  .label {
    font-size: 14px;
    color: #888;
  }
  
  .value {
    font-size: 32px;
    font-weight: bold;
    color: #4ecca3;
  }
}

.buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.btn {
  padding: 14px 40px;
  font-size: 18px;
  font-weight: bold;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  
  &-primary {
    background: linear-gradient(135deg, #ffc107, #ff9800);
    color: #1a1a2e;
    
    &:hover {
      transform: scale(1.05);
      box-shadow: 0 0 20px rgba(255, 193, 7, 0.5);
    }
  }
  
  &-secondary {
    background: transparent;
    color: #aaa;
    border: 2px solid #444;
    
    &:hover {
      border-color: #666;
      color: #fff;
    }
  }
}
</style>
