<template>
  <div class="confirm-modal" v-if="visible">
    <div class="confirm-content">
      <p class="message">{{ message }}</p>
      <div class="buttons">
        <button class="btn btn-danger" @click="handleConfirm">确定</button>
        <button class="btn btn-secondary" @click="handleCancel">取消</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  visible: boolean
  message: string
}>()

const emit = defineEmits<{
  confirm: []
  cancel: []
}>()

function handleConfirm(): void {
  emit('confirm')
}

function handleCancel(): void {
  emit('cancel')
}
</script>

<style lang="scss" scoped>
.confirm-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}

.confirm-content {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 30px 40px;
  border-radius: 12px;
  border: 2px solid #e94560;
  text-align: center;
}

.message {
  font-size: 18px;
  color: #fff;
  margin-bottom: 25px;
}

.buttons {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.btn {
  padding: 12px 30px;
  font-size: 16px;
  font-weight: bold;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  
  &-danger {
    background: #e94560;
    color: #fff;
    
    &:hover {
      background: #d63850;
      transform: scale(1.05);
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
