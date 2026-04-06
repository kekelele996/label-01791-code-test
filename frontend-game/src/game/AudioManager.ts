import { Howl } from 'howler'

export type SfxType = 'arrow_shoot' | 'sword_hit' | 'enemy_die' | 'player_hit' | 'upgrade' | 'level_up' | 'pet_attack'

/**
 * 音频管理器 - 使用 Howler 合成音效
 */
export class AudioManager {
  private static instance: AudioManager | null = null
  private sfxVolume: number = 0.7
  private musicVolume: number = 0.5
  private bgm: Howl | null = null
  private sfxCache: Map<SfxType, Howl> = new Map()

  static getInstance(): AudioManager {
    if (!AudioManager.instance) {
      AudioManager.instance = new AudioManager()
    }
    return AudioManager.instance
  }

  private constructor() {
    this.initSfx()
  }

  private initSfx(): void {
    // 使用 Web Audio API 通过 Howler 生成合成音效
    const sfxDefs: Record<SfxType, () => Howl> = {
      arrow_shoot: () => this.createToneHowl(800, 0.08, 'sine', 600),
      sword_hit: () => this.createToneHowl(400, 0.12, 'sawtooth', 200),
      enemy_die: () => this.createToneHowl(300, 0.2, 'square', 100),
      player_hit: () => this.createToneHowl(200, 0.15, 'sawtooth', 150),
      upgrade: () => this.createToneHowl(600, 0.25, 'sine', 900),
      level_up: () => this.createToneHowl(500, 0.3, 'sine', 800),
      pet_attack: () => this.createToneHowl(550, 0.1, 'triangle', 350),
    }

    for (const [key, factory] of Object.entries(sfxDefs)) {
      this.sfxCache.set(key as SfxType, factory())
    }
  }

  private createToneHowl(freq: number, duration: number, type: OscillatorType, endFreq: number): Howl {
    const sampleRate = 44100
    const length = Math.ceil(sampleRate * duration)
    const audioCtx = new OfflineAudioContext(1, length, sampleRate)

    const osc = audioCtx.createOscillator()
    const gain = audioCtx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, 0)
    osc.frequency.linearRampToValueAtTime(endFreq, duration)
    gain.gain.setValueAtTime(0.5, 0)
    gain.gain.exponentialRampToValueAtTime(0.01, duration)
    osc.connect(gain)
    gain.connect(audioCtx.destination)
    osc.start(0)
    osc.stop(duration)

    // 渲染为 WAV data URI
    let howl: Howl | null = null
    const placeholder = new Howl({ src: ['data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA='], volume: 0 })

    audioCtx.startRendering().then(buffer => {
      const wav = this.encodeWAV(buffer)
      const blob = new Blob([wav], { type: 'audio/wav' })
      const url = URL.createObjectURL(blob)
      const newHowl = new Howl({ src: [url], format: ['wav'], volume: this.sfxVolume })
      // 替换缓存中的占位
      for (const [key, val] of this.sfxCache.entries()) {
        if (val === placeholder) {
          this.sfxCache.set(key, newHowl)
          break
        }
      }
      // 直接替换引用
      if (howl === placeholder) {
        howl = newHowl
      }
    })

    howl = placeholder
    return placeholder
  }

  private encodeWAV(buffer: AudioBuffer): ArrayBuffer {
    const numChannels = 1
    const sampleRate = buffer.sampleRate
    const samples = buffer.getChannelData(0)
    const byteRate = sampleRate * numChannels * 2
    const blockAlign = numChannels * 2
    const dataSize = samples.length * 2
    const bufferSize = 44 + dataSize
    const arrayBuffer = new ArrayBuffer(bufferSize)
    const view = new DataView(arrayBuffer)

    const writeString = (offset: number, str: string) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i))
    }

    writeString(0, 'RIFF')
    view.setUint32(4, bufferSize - 8, true)
    writeString(8, 'WAVE')
    writeString(12, 'fmt ')
    view.setUint32(16, 16, true)
    view.setUint16(20, 1, true)
    view.setUint16(22, numChannels, true)
    view.setUint32(24, sampleRate, true)
    view.setUint32(28, byteRate, true)
    view.setUint16(32, blockAlign, true)
    view.setUint16(34, 16, true)
    writeString(36, 'data')
    view.setUint32(40, dataSize, true)

    let offset = 44
    for (let i = 0; i < samples.length; i++) {
      const s = Math.max(-1, Math.min(1, samples[i]))
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7FFF, true)
      offset += 2
    }

    return arrayBuffer
  }

  public playSfx(type: SfxType): void {
    if (this.sfxVolume <= 0) return
    const howl = this.sfxCache.get(type)
    if (howl) {
      howl.volume(this.sfxVolume)
      howl.play()
    }
  }

  public setSfxVolume(vol: number): void {
    this.sfxVolume = Math.max(0, Math.min(1, vol))
  }

  public setMusicVolume(vol: number): void {
    this.musicVolume = Math.max(0, Math.min(1, vol))
    if (this.bgm) {
      this.bgm.volume(this.musicVolume)
    }
  }

  public destroy(): void {
    this.bgm?.unload()
    this.sfxCache.forEach(h => h.unload())
    this.sfxCache.clear()
    AudioManager.instance = null
  }
}
