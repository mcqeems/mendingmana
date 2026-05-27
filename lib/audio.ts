/**
 * Web Audio API Synth Helper for MendingMana.ai
 * Generates retro 8-bit arcade style sound effects dynamically in-browser.
 * Avoids latency and broken assets since it doesn't download physical .mp3 files.
 */
export const playRetroSound = (type: 'buzz' | 'coin' | 'success' | 'click' | 'powerup') => {
  if (typeof window === 'undefined') return;

  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;

    const audioCtx = new AudioContextClass();
    const destination = audioCtx.destination;

    if (type === 'buzz') {
      // Disappointing low buzz for alerts, errors, or financial slap
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(120, audioCtx.currentTime);
      osc.frequency.linearRampToValueAtTime(60, audioCtx.currentTime + 0.35);
      
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.35);
      
      osc.connect(gain);
      gain.connect(destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.35);
    } else if (type === 'coin') {
      // satisfying coin cash-register sound
      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      const gain2 = audioCtx.createGain();
      
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(950, audioCtx.currentTime); // High pitch B5
      gain1.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gain1.gain.linearRampToValueAtTime(0.005, audioCtx.currentTime + 0.08);
      osc1.connect(gain1);
      gain1.connect(destination);
      osc1.start();
      osc1.stop(audioCtx.currentTime + 0.08);
      
      // Secondary tone
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(1300, audioCtx.currentTime + 0.06); // E6
      gain2.gain.setValueAtTime(0.12, audioCtx.currentTime + 0.06);
      gain2.gain.linearRampToValueAtTime(0.005, audioCtx.currentTime + 0.22);
      osc2.connect(gain2);
      gain2.connect(destination);
      osc2.start(audioCtx.currentTime + 0.06);
      osc2.stop(audioCtx.currentTime + 0.22);
    } else if (type === 'click') {
      // Tactile neo-brutalist pop/click sound
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, audioCtx.currentTime + 0.06);
      
      gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.06);
      
      osc.connect(gain);
      gain.connect(destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.06);
    } else if (type === 'success') {
      // Arpeggio success melody
      const freqs = [330, 440, 554, 660]; // A3, A4, C#5, E5
      freqs.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime + idx * 0.06);
        
        gain.gain.setValueAtTime(0.12, audioCtx.currentTime + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.005, audioCtx.currentTime + idx * 0.06 + 0.12);
        
        osc.connect(gain);
        gain.connect(destination);
        
        osc.start(audioCtx.currentTime + idx * 0.06);
        osc.stop(audioCtx.currentTime + idx * 0.06 + 0.12);
      });
    } else if (type === 'powerup') {
      // Power-up tone for massive financial failure or high score
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'square';
      osc.frequency.setValueAtTime(220, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.45);
      
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);
      
      osc.connect(gain);
      gain.connect(destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + 0.45);
    }
  } catch (e) {
    // Gracefully handle browser autoplay policies
    console.warn("Audio feedback block by browser: playRetroSound failed.", e);
  }
};
