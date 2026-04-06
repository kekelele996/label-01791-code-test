<template>
  <div class="settings">
    <div class="settings-content">
      <h2 class="settings-title">设置</h2>
      
      <div class="settings-group">
        <label class="setting-item">
          <span class="setting-label">音乐音量</span>
          <input 
            type="range" 
            min="0" 
            max="100" 
            :value="musicVolume * 100"
            @input="updateMusic"
            class="setting-slider"
          />
          <span class="setting-value">{{ Math.round(musicVolume * 100) }}%</span>
        </label>
        
        <label class="setting-item">
          <span class="setting-label">音效音量</span>
          <input 
            type="range" 
            min="0" 
            max="100" 
            :value="sfxVolume * 100"
            @input="updateSfx"
            class="setting-slider"
          />
          <span class="setting-value">{{ Math.round(sfxVolume * 100) }}%</span>
        </label>
        
        <label class="setting-item toggle">
          <span class="setting-label">显示伤害数字</span>
          <button 
            class="toggle-btn"
            :class="{ active: showDamage }"
            @click="toggleDamage"
          >
            {{ showDamage ? '开' : '关' }}
          </button>
        </label>
      </div>
      
      <div class="settings-actions">
        <button class="btn btn--danger btn--block" @click="showResetConfirm = true">
          重置进度
        </button>
        <button class="btn btn--secondary btn--block" @click="$emit('back')">
          返回
        </button>
      </div>
    </div>
    
    <ConfirmModal 
      :visible="showResetConfirm"
      message="确定要重置所有进度吗？"
      @confirm="confirmReset"
      @cancel="showResetConfirm = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import ConfirmModal from './ConfirmModal.vue'

const store = useGameStore()

defineEmits<{
  back: []
}>()

const showResetConfirm = ref(false)

const musicVolume = computed(() => store.settings.musicVolume)
const sfxVolume = computed(() => store.settings.sfxVolume)
const showDamage = computed(() => store.settings.showDamage)

function updateMusic(e: Event): void {
  const value = (e.target as HTMLInputElement).valueAsNumber / 100
  store.updateSettings({ musicVolume: value })
}

function updateSfx(e: Event): void {
  const value = (e.target as HTMLInputElement).valueAsNumber / 100
  store.updateSettings({ sfxVolume: value })
}

function toggleDamage(): void {
  store.updateSettings({ showDamage: !store.settings.showDamage })
}

function confirmReset(): void {
  store.resetProgress()
  showResetConfirm.value = false
}
</script>

<style lang="scss" scoped>
.settings {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
  padding: 24px;
}

.settings-content {
  width: 100%;
  max-width: 320px;
}

.settings-title {
  text-align: center;
  font-size: 28px;
  color: #4ecca3;
  margin-bottom: 32px;
}

.settings-group {
  background: rgba(22, 33, 62, 0.8);
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 24px;
  border: 1px solid rgba(233, 69, 96, 0.3);
}

.setting-item {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  &.toggle {
    justify-content: space-between;
  }
}

.setting-label {
  flex: 1;
  font-size: 14px;
  color: #eaeaea;
}

.setting-slider {
  width: 100px;
  accent-color: #e94560;
}

.setting-value {
  width: 45px;
  text-align: right;
  font-size: 12px;
  color: #888;
}

.toggle-btn {
  padding: 6px 16px;
  border-radius: 4px;
  border: none;
  background: #333;
  color: #888;
  cursor: pointer;
  transition: all 0.2s;
  
  &.active {
    background: #4ecca3;
    color: #fff;
  }
}

.settings-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
</style>
