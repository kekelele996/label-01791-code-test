<template>
  <div class="game-wrapper">
    <div class="game-container">
      <MainMenu 
        v-if="gameState === GameState.MENU" 
        @start="handleStart"
        @settings="handleSettings"
      />
      
      <Settings 
        v-if="gameState === GameState.SETTINGS"
        @back="handleBack"
      />
      
      <GameCanvas 
        v-if="showGame"
        ref="gameCanvasRef"
        @state-change="handleGameStateChange"
        @score-change="handleScoreChange"
        @game-over="handleGameOver"
        @victory="handleVictory"
        @kills-change="handleKillsChange"
      />
      
      <PauseMenu 
        v-if="gameState === GameState.PAUSED"
        @resume="handleResume"
        @restart="handleRestart"
        @quit="handleQuit"
      />
      
      <GameOverModal 
        v-if="gameState === GameState.GAME_OVER"
        :score="currentScore"
        :level="currentLevel"
        @retry="handleRetry"
        @quit="handleQuit"
      />
      
      <VictoryModal 
        v-if="gameState === GameState.VICTORY"
        :score="currentScore"
        :level="currentLevel"
        @restart="handleRetry"
        @quit="handleQuit"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick } from 'vue'
import { GameState } from '@/types/game'
import { useGameStore } from '@/stores/gameStore'
import MainMenu from '@/components/MainMenu.vue'
import Settings from '@/components/Settings.vue'
import GameCanvas from '@/components/GameCanvas.vue'
import PauseMenu from '@/components/PauseMenu.vue'
import GameOverModal from '@/components/GameOverModal.vue'
import VictoryModal from '@/components/VictoryModal.vue'

const store = useGameStore()
const gameCanvasRef = ref<InstanceType<typeof GameCanvas> | null>(null)

const gameState = ref<GameState>(GameState.MENU)
const currentScore = ref(0)
const currentLevel = ref(1)

const showGame = computed(() => {
  return [GameState.PLAYING, GameState.PAUSED, GameState.UPGRADE_SELECT, GameState.GAME_OVER, GameState.VICTORY].includes(gameState.value)
})

function handleStart(): void {
  gameState.value = GameState.PLAYING
  nextTick(() => {
    gameCanvasRef.value?.startGame()
  })
}

function handleSettings(): void {
  gameState.value = GameState.SETTINGS
}

function handleBack(): void {
  gameState.value = GameState.MENU
}

function handleGameStateChange(state: GameState): void {
  gameState.value = state
}

function handleScoreChange(score: number): void {
  currentScore.value = score
}

function handleGameOver(score: number, level: number): void {
  currentScore.value = score
  currentLevel.value = level
  store.updateHighScore(score)
  gameState.value = GameState.GAME_OVER
}

function handleVictory(score: number, level: number): void {
  currentScore.value = score
  currentLevel.value = level
  store.updateHighScore(score)
  gameState.value = GameState.VICTORY
}

function handleKillsChange(_kills: number): void {
  store.addKills(1)
}

function handleResume(): void {
  gameCanvasRef.value?.resume()
}

function handleRestart(): void {
  gameState.value = GameState.PLAYING
  nextTick(() => {
    gameCanvasRef.value?.startGame()
  })
}

function handleRetry(): void {
  gameState.value = GameState.PLAYING
  nextTick(() => {
    gameCanvasRef.value?.startGame()
  })
}

function handleQuit(): void {
  gameCanvasRef.value?.stop()
  gameState.value = GameState.MENU
}
</script>

<style lang="scss" scoped>
.game-wrapper {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  padding: 20px;
}

.game-container {
  position: relative;
  width: 400px;
  height: 700px;
  background: #1a1a2e;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 0 40px rgba(233, 69, 96, 0.3);
}
</style>
