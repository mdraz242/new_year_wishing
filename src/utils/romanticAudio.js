/**
 * Gentle Web Audio API romantic music box + warm pad synthesizer.
 * Requires explicit user interaction to start (never autoplays).
 */

const CHORD_PROGRESSION = [
  // Fmaj7 -> Dm9 -> Bbmaj7 -> C6 (warm, dreamy, romantic)
  [349.23, 440.0, 523.25, 659.25],
  [293.66, 349.23, 440.0, 659.25],
  [233.08, 293.66, 349.23, 440.0],
  [261.63, 329.63, 392.0, 440.0],
]

class RomanticAudioPlayer {
  constructor() {
    this.ctx = null
    this.masterGain = null
    this.playing = false
    this.timerId = null
    this.step = 0
  }

  _ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext
      if (!AudioCtx) return false
      this.ctx = new AudioCtx()
      this.masterGain = this.ctx.createGain()
      this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime)

      // Gentle lowpass filter for warmth
      const filter = this.ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(1600, this.ctx.currentTime)
      filter.Q.setValueAtTime(0.7, this.ctx.currentTime)

      this.masterGain.connect(filter)
      filter.connect(this.ctx.destination)
    }
    return true
  }

  _playNote(freq, duration = 2.4, volume = 0.08, type = 'sine') {
    if (!this.ctx || !this.masterGain) return
    const now = this.ctx.currentTime

    const osc = this.ctx.createOscillator()
    const noteGain = this.ctx.createGain()

    osc.type = type
    osc.frequency.setValueAtTime(freq, now)

    noteGain.gain.setValueAtTime(0.0001, now)
    noteGain.gain.exponentialRampToValueAtTime(volume, now + 0.14)
    noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(noteGain)
    noteGain.connect(this.masterGain)

    osc.start(now)
    osc.stop(now + duration + 0.05)
  }

  _tick() {
    if (!this.playing) return

    const chordIndex = Math.floor(this.step / 4) % CHORD_PROGRESSION.length
    const noteInChord = this.step % 4
    const chord = CHORD_PROGRESSION[chordIndex]

    // Soft arpeggio note
    this._playNote(chord[noteInChord], 2.6, 0.075, 'sine')

    // Subtle warm pad root on beat 0 of each chord
    if (noteInChord === 0) {
      this._playNote(chord[0] / 2, 4.2, 0.045, 'triangle')
    }

    this.step += 1
    this.timerId = window.setTimeout(() => this._tick(), 820)
  }

  async play() {
    if (!this._ensureContext()) return false
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume()
    }
    if (this.playing) return true

    this.playing = true
    const now = this.ctx.currentTime
    this.masterGain.gain.cancelScheduledValues(now)
    this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now)
    this.masterGain.gain.exponentialRampToValueAtTime(0.65, now + 0.6)

    this._tick()
    return true
  }

  pause() {
    this.playing = false
    if (this.timerId) {
      window.clearTimeout(this.timerId)
      this.timerId = null
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime
      this.masterGain.gain.cancelScheduledValues(now)
      this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now)
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35)
    }
  }

  async toggle() {
    if (this.playing) {
      this.pause()
      return false
    }
    return await this.play()
  }
}

export const romanticAudio = new RomanticAudioPlayer()
