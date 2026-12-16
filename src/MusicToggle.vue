<script setup>
import { onUnmounted, ref } from "vue";
import { Music2, Music4 } from "lucide-vue-next";

// An eight-bar music box loop. Each step lasts one eighth note.
const melody = [
  76, 0, 71, 0, 74, 0, 0, 71, 69, 0, 0, 0, 0, 0, 67, 0,
  69, 0, 71, 0, 74, 0, 0, 76, 71, 0, 0, 0, 0, 0, 0, 0,
  79, 0, 78, 0, 76, 0, 0, 71, 74, 0, 0, 0, 0, 0, 69, 0,
  67, 0, 69, 0, 71, 0, 0, 74, 69, 0, 0, 0, 0, 0, 0, 0,
];
const chords = [[48, 55, 64], [43, 50, 59], [45, 52, 60], [47, 54, 62],
  [48, 55, 64], [47, 55, 62], [45, 52, 60], [50, 57, 64]];
const playing = ref(false);
const supported = typeof AudioContext !== "undefined";
let context;
let timer;

function note(key, time, duration, level) {
  const wave = context.createOscillator();
  const gain = context.createGain();
  wave.frequency.value = 440 * 2 ** ((key - 69) / 12);
  gain.gain.setValueAtTime(0, time);
  gain.gain.linearRampToValueAtTime(level, time + 0.04);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
  wave.connect(gain).connect(context.destination);
  wave.start(time);
  wave.stop(time + duration);
}

function scheduleLoop(start) {
  const step = 0.38;
  melody.forEach((key, index) => {
    if (key) note(key, start + index * step, 2.6, 0.075);
  });
  chords.forEach((chord, bar) => {
    chord.forEach((key, i) => note(key, start + (bar * 8 + i) * step, 4, 0.047));
  });
  const next = start + melody.length * step;
  timer = setTimeout(() => scheduleLoop(Math.max(context.currentTime, next)),
    (next - context.currentTime - 1) * 1000);
}

function toggle() {
  if (playing.value) {
    stop();
    return;
  }
  context = new AudioContext();
  context.resume();
  scheduleLoop(context.currentTime + 0.05);
  playing.value = true;
}

function stop() {
  clearTimeout(timer);
  context?.close();
  context = undefined;
  playing.value = false;
}

onUnmounted(stop);
</script>

<template>
  <button v-if="supported" type="button" class="music" :aria-pressed="playing"
    aria-label="背景音乐" :data-tooltip="playing ? '关闭音乐' : '播放音乐'" @click="toggle">
    <Music4 v-if="playing" :size="18" />
    <Music2 v-else :size="18" />
    <span class="levels" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
  </button>
</template>

<style scoped>
.music {
  padding: 10px 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: none;
  border: 0;
  color: inherit;
}
.levels { display: flex; gap: 2px; align-items: center; height: 16px; }
.levels i { width: 2px; height: 4px; background: currentColor; }
.levels i:nth-child(even) { height: 8px; animation-delay: -0.32s; }
.levels i:nth-child(3) { height: 13px; animation-delay: -0.76s; }
.levels i:nth-child(4) { animation-delay: -0.58s; }
.music[aria-pressed=true] { color: #ffda8c; }
.music[aria-pressed=true] i { animation-name: pulse; animation-duration: .55s; animation-iteration-count: infinite; animation-direction: alternate; }
@keyframes pulse { to { height: 16px; } }
</style>
