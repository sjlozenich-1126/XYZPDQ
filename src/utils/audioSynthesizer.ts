/**
 * Web Audio Synthesizer for Policy of Truth Resonant Frequencies
 * Generates true 822 Hz (Clarion Drone), 70 Hz (Hummingbird Shimmer), and 7.83 Hz (Schumann Pulse)
 */

class AudioSynthesizer {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private currentFrequency = 822; // 822 Hz primary default
  private masterGain: GainNode | null = null;
  private oscPrimary: OscillatorNode | null = null;
  private oscSub: OscillatorNode | null = null;
  private oscShimmer: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;

  public init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
  }

  public toggleSound(freq?: number): boolean {
    this.init();
    if (!this.ctx) return false;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.isPlaying) {
      if (freq && freq !== this.currentFrequency) {
        this.setFrequency(freq);
        return true;
      }
      this.stop();
      return false;
    } else {
      this.start(freq || this.currentFrequency);
      return true;
    }
  }

  public start(frequency: number = 822) {
    this.init();
    if (!this.ctx) return;
    this.stop();

    this.currentFrequency = frequency;
    const now = this.ctx.currentTime;

    // Master Gain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.0001, now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.08, now + 1.2); // Gentle volume
    this.masterGain.connect(this.ctx.destination);

    // Primary Tone
    this.oscPrimary = this.ctx.createOscillator();
    this.oscPrimary.type = 'sine';
    this.oscPrimary.frequency.setValueAtTime(frequency, now);

    // Subtle Sub Harmonic
    this.oscSub = this.ctx.createOscillator();
    this.oscSub.type = 'triangle';
    this.oscSub.frequency.setValueAtTime(frequency / 2, now);

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.03;
    this.oscSub.connect(subGain);
    subGain.connect(this.masterGain);

    // Shimmering LFO for 7.83Hz Schumann resonance modulation
    this.lfo = this.ctx.createOscillator();
    this.lfo.frequency.setValueAtTime(7.83, now); // Earth Schumann Pulse
    this.lfoGain = this.ctx.createGain();
    this.lfoGain.gain.setValueAtTime(4.0, now); // Subtle pitch vibrato
    this.lfo.connect(this.lfoGain);
    this.lfoGain.connect(this.oscPrimary.frequency);

    // Connect primary
    this.oscPrimary.connect(this.masterGain);

    this.oscPrimary.start(now);
    this.oscSub.start(now);
    this.lfo.start(now);

    this.isPlaying = true;
  }

  public setFrequency(freq: number) {
    if (!this.ctx || !this.isPlaying || !this.oscPrimary || !this.oscSub) return;
    this.currentFrequency = freq;
    const now = this.ctx.currentTime;
    this.oscPrimary.frequency.exponentialRampToValueAtTime(Math.max(20, freq), now + 0.3);
    this.oscSub.frequency.exponentialRampToValueAtTime(Math.max(10, freq / 2), now + 0.3);
  }

  public stop() {
    if (!this.ctx || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    if (this.masterGain) {
      this.masterGain.gain.exponentialRampToValueAtTime(0.00001, now + 0.5);
    }
    setTimeout(() => {
      try {
        this.oscPrimary?.stop();
        this.oscSub?.stop();
        this.lfo?.stop();
        this.oscPrimary?.disconnect();
        this.oscSub?.disconnect();
        this.lfo?.disconnect();
      } catch {
        // already stopped
      }
      this.isPlaying = false;
    }, 550);
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getCurrentFrequency(): number {
    return this.currentFrequency;
  }
}

export const audioSynth = new AudioSynthesizer();
