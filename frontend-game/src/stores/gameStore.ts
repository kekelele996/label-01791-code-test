import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { GameSave, GameSettings } from '@/types/game'

const STORAGE_KEY = 'arrow_sword_save'

const defaultSettings: GameSettings = {
  musicVolume: 0.5,
  sfxVolume: 0.7,
  showDamage: true
}

const defaultSave: GameSave = {
  highScore: 0,
  totalKills: 0,
  totalGold: 0,
  permanentUpgrades: {
    maxHp: 0,
    damage: 0,
    speed: 0
  },
  settings: defaultSettings
}

export const useGameStore = defineStore('game', () => {
  const save = ref<GameSave>(loadSave())

  const highScore = computed(() => save.value.highScore)
  const totalKills = computed(() => save.value.totalKills)
  const settings = computed(() => save.value.settings)

  function loadSave(): GameSave {
    try {
      const data = localStorage.getItem(STORAGE_KEY)
      if (data) {
        return { ...defaultSave, ...JSON.parse(data) }
      }
    } catch (e) {
      console.error('Failed to load save:', e)
    }
    return { ...defaultSave }
  }

  function saveToDisk(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(save.value))
    } catch (e) {
      console.error('Failed to save:', e)
    }
  }

  function updateHighScore(score: number): void {
    if (score > save.value.highScore) {
      save.value.highScore = score
      saveToDisk()
    }
  }

  function addKills(count: number): void {
    save.value.totalKills += count
    saveToDisk()
  }

  function updateSettings(newSettings: Partial<GameSettings>): void {
    save.value.settings = { ...save.value.settings, ...newSettings }
    saveToDisk()
  }

  function resetProgress(): void {
    save.value = { ...defaultSave, settings: save.value.settings }
    saveToDisk()
  }

  return {
    save,
    highScore,
    totalKills,
    settings,
    updateHighScore,
    addKills,
    updateSettings,
    resetProgress
  }
})
