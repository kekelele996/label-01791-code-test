<template>
  <div class="pause-menu">
    <div class="menu-content">
      <h2 class="menu-title">暂停</h2>
      
      <div class="menu-actions">
        <button class="btn btn--primary btn--block" @click="$emit('resume')">
          继续游戏
        </button>
        <button class="btn btn--secondary btn--block" @click="$emit('restart')">
          重新开始
        </button>
        <button class="btn btn--danger btn--block" @click="$emit('quit')">
          返回主菜单
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineEmits<{
  resume: []
  restart: []
  quit: []
}>()
</script>

<style lang="scss" scoped>
.pause-menu {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.8);
  padding: 24px;
}

.menu-content {
  width: 100%;
  max-width: 280px;
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  border-radius: 12px;
  padding: 32px 24px;
  border: 2px solid #4ecca3;
}

.menu-title {
  text-align: center;
  font-size: 28px;
  color: #4ecca3;
  margin-bottom: 32px;
}

.menu-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
