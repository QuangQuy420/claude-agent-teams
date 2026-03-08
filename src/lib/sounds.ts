"use client";

let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new AudioContext();
  }
  return audioContext;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = "sine",
  gainValue: number = 0.3,
  frequencyEnd?: number
) {
  try {
    const ctx = getAudioContext();
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    if (frequencyEnd !== undefined) {
      oscillator.frequency.linearRampToValueAtTime(
        frequencyEnd,
        ctx.currentTime + duration
      );
    }

    gainNode.gain.setValueAtTime(gainValue, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + duration);
  } catch {
    // Silently handle browsers that block autoplay or lack Web Audio API
  }
}

/** Short ascending chime - success sound */
export function playCorrect() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Two quick ascending notes
    const notes = [523.25, 659.25]; // C5, E5
    notes.forEach((freq, i) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(freq, now + i * 0.1);

      gainNode.gain.setValueAtTime(0.3, now + i * 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + i * 0.1 + 0.15);

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(now + i * 0.1);
      oscillator.stop(now + i * 0.1 + 0.15);
    });
  } catch {
    // Silently handle autoplay restrictions
  }
}

/** Short descending buzz - error sound */
export function playWrong() {
  playTone(330, 0.2, "square", 0.15, 200);
}

/** Triumphant fanfare - completion sound */
export function playComplete() {
  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    // Ascending fanfare: C5 -> E5 -> G5 -> C6
    const notes = [523.25, 659.25, 783.99, 1046.5];
    const durations = [0.12, 0.12, 0.12, 0.3];

    let offset = 0;
    notes.forEach((freq, i) => {
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(freq, now + offset);

      gainNode.gain.setValueAtTime(0.25, now + offset);
      gainNode.gain.exponentialRampToValueAtTime(
        0.01,
        now + offset + durations[i]
      );

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.start(now + offset);
      oscillator.stop(now + offset + durations[i]);

      offset += durations[i] * 0.8;
    });
  } catch {
    // Silently handle autoplay restrictions
  }
}

/** Subtle click sound */
export function playClick() {
  playTone(800, 0.05, "sine", 0.1);
}
