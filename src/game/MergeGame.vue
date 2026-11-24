<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, triggerRef } from "vue";
import { ArrowLeft, CircleHelp, Crosshair, RotateCcw, Trophy } from "lucide-vue-next";
import { HEIGHT, LIMIT, WIDTH, DROP_Y, aimAt, createBoard, drop, step } from "./board";
import { levels } from "./levels";
import Token from "./Token.vue";
import "./game.css";

const state = shallowRef(createBoard());
const field = ref(null);
const modal = ref(null);
const panel = ref("");
const best = ref(0);
const recordKey = "inner-office.zhuzhu.best";
const points = value => String(value).padStart(4, "0");
const risk = computed(() => state.value.danger > 0.15);
let frame, lastTime, remainder = 0, pointer = null;

function position(level, x, y) {
  return {
    width: (levels[level].radius * 200 / WIDTH) + "%",
    left: (x * 100 / WIDTH) + "%", top: (y * 100 / HEIGHT) + "%",
  };
}
function record(score) {
  if (score <= best.value) return;
  best.value = score;
  try { localStorage.setItem(recordKey, String(score)); } catch { /* private browsing */ }
}
function animate(now) {
  const board = state.value;
  if (!panel.value && !document.hidden && board.balls.length && !board.ended) {
    remainder += Math.min((now - (lastTime ?? now)) / 1000, 0.06);
    while (remainder >= 1 / 120) {
      step(board, 1 / 120);
      remainder -= 1 / 120;
    }
    record(board.score);
    triggerRef(state);
    if (board.ended) openPanel("end");
  }
  lastTime = now;
  frame = requestAnimationFrame(animate);
}
function setAim(event) {
  const bounds = field.value.getBoundingClientRect();
  aimAt(state.value, (event.clientX - bounds.left) * WIDTH / bounds.width);
  triggerRef(state);
}
function startPointer(event) {
  if (event.button !== 0 || pointer !== null || panel.value) return;
  pointer = event.pointerId;
  field.value.setPointerCapture(pointer);
  field.value.focus({ preventScroll: true });
  setAim(event);
}
function movePointer(event) {
  if (event.pointerId === pointer || (pointer === null && event.pointerType === "mouse")) setAim(event);
}
function release(event) {
  if (pointer !== event.pointerId) return;
  pointer = null;
  setAim(event);
  drop(state.value);
  triggerRef(state);
}
function key(event) {
  if (panel.value) return;
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    aimAt(state.value, state.value.aim + (event.key === "ArrowLeft" ? -12 : 12));
  } else if (event.key === " " || event.key === "Enter") {
    if (!event.repeat) drop(state.value);
  } else return;
  event.preventDefault();
  triggerRef(state);
}
function openPanel(kind) {
  pointer = null;
  panel.value = kind;
  modal.value.showModal();
}
function closePanel() {
  modal.value.close();
  panel.value = "";
  lastTime = undefined;
  remainder = 0;
  nextTick(() => field.value?.focus({ preventScroll: true }));
}
function restart() {
  state.value = createBoard();
  closePanel();
}
onMounted(() => {
  try { best.value = Math.max(0, parseInt(localStorage.getItem(recordKey), 10) || 0); } catch {}
  frame = requestAnimationFrame(animate);
});
onBeforeUnmount(() => cancelAnimationFrame(frame));
</script>

<template>
  <section class="z-game" aria-labelledby="z-title">
    <nav class="z-nav">
      <a href="#/"><ArrowLeft :size="16" /> 返回门户</a>
      <button @click="openPanel('help')"><CircleHelp :size="16" /> 玩法</button>
    </nav>
    <div class="z-console">
      <div class="z-left">
        <div class="z-heading">
          <div class="z-lights" aria-hidden="true"><i></i><i></i><i></i></div>
          <h1 id="z-title">合成<span>小诸诸</span></h1>
        </div>
        <div class="z-scoreboard">
          <div><span>本局得分</span><strong class="z-score" aria-live="polite">{{ points(state.score) }}</strong></div>
          <div class="z-best"><span><Trophy :size="14" /> 最高纪录</span><b>{{ points(best) }}</b></div>
        </div>
        <section class="z-evolution" aria-label="合成顺序">
          <h2>合成顺序 <span aria-hidden="true">↗</span></h2>
          <ol><li v-for="(_, i) in levels" :key="i"><Token :level="i" /></li></ol>
        </section>
        <div class="z-vents" aria-hidden="true"><i v-for="i in 7" :key="i"></i></div>
      </div>
      <div class="z-right">
        <div class="z-bezel">
          <div class="z-strip">
            <span class="z-status"><i></i>{{ risk ? '注意限高' : '投放区' }}</span>
            <span class="z-next">下一颗 <Token :level="state.next" /></span>
          </div>
          <div ref="field" class="z-field" :class="{ 'z-danger': risk }"
            tabindex="0" role="group" aria-label="投放区，左右方向键瞄准，空格或回车投放"
            @pointerdown="startPointer" @pointermove="movePointer" @pointerup="release"
            @pointercancel="pointer = null" @lostpointercapture="pointer = null" @keydown="key">
            <div class="z-limit" :style="{ top: LIMIT * 100 / HEIGHT + '%' }"><span>限高</span></div>
            <div class="z-floor" aria-hidden="true"></div>
            <div v-if="!state.ended" class="z-guide" :style="{ left: state.aim * 100 / WIDTH + '%' }"></div>
            <Token v-for="b in state.balls" :key="b.id" class="z-ball" :class="{ 'z-merged': b.flash > 0 }"
              :level="b.level" :style="position(b.level, b.x, b.y)" />
            <Token v-if="!state.ended" class="z-ball z-ready" :class="{ 'z-wait': state.cooldown > 0 }"
              :level="state.current" :style="position(state.current, state.aim, DROP_Y)" />
          </div>
        </div>
        <div class="z-controls">
          <span><Crosshair :size="16" /> 点击或拖动，松手投放</span>
          <button @click="openPanel('restart')"><RotateCcw :size="15" /> 重新开始</button>
        </div>
      </div>
    </div>
    <dialog ref="modal" class="z-dialog" aria-labelledby="z-dialog-title"
      @cancel.prevent="panel !== 'end' && closePanel()">
      <h2 id="z-dialog-title">{{ panel === 'help' ? '怎么玩' : panel === 'end' ? '本局结束' : '重新开始？' }}</h2>
      <template v-if="panel === 'help'">
        <p>点击想投放的位置，或按住小球左右拖动，松手投放。两颗同级小球相碰会合成高一级的小球，并获得分数。</p>
        <p>最高可以合到 10 级。球堆碰到限高线后，还有两秒可以靠合成把高度降下来。</p>
        <p>键盘操作：选中投放区，用 ← → 瞄准，空格或回车投放。</p>
        <button class="z-primary" @click="closePanel">回到游戏</button>
      </template>
      <template v-else>
        <p>{{ panel === 'end' ? `球堆超过了限高线。本局得分 ${state.score}，最高合成 ${state.highest + 1} 级。` : '本局进度将清空，最高纪录会保留。' }}</p>
        <div class="z-dialog-actions">
          <button v-if="panel !== 'end'" @click="closePanel">继续游戏</button>
          <button class="z-primary" @click="restart">{{ panel === 'end' ? '再玩一局' : '重新开始' }}</button>
        </div>
      </template>
    </dialog>
  </section>
</template>
