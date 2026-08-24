<script setup>
import { ref, onMounted } from 'vue';

const emit = defineEmits(['done']);
const progress = ref(0);
const hidden = ref(false);
const wrapEl = ref(null);

onMounted(() => {
  const start = performance.now();
  const target = 900; // ms — keep the preloader brief

  function tick(now) {
    const elapsed = now - start;
    progress.value = Math.min(100, Math.round((elapsed / target) * 100));
    if (elapsed < target) {
      requestAnimationFrame(tick);
    } else {
      setTimeout(() => {
        hidden.value = true;
        setTimeout(() => emit('done'), 550);
      }, 120);
    }
  }
  requestAnimationFrame(tick);
});
</script>

<template>
  <div ref="wrapEl" class="preloader" :class="{ 'is-hidden': hidden }" aria-hidden="true">
    <div class="preloader__mark">MD ASIF</div>
    <div class="preloader__bar">
      <div class="preloader__fill" :style="{ width: progress + '%' }" />
    </div>
    <div class="preloader__pct">{{ progress }}%</div>
  </div>
</template>

<style scoped lang="scss">
.preloader {
  position: fixed;
  inset: 0;
  z-index: 999;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 22px;
  background: var(--color-canvas);
  transition: opacity 0.55s var(--ease-out), visibility 0.55s var(--ease-out);
}
.preloader.is-hidden {
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.preloader__mark {
  font-family: var(--font-display);
  font-size: clamp(28px, 6vw, 42px);
  font-weight: 700;
  letter-spacing: 0.16em;
  background: var(--gradient-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.preloader__bar {
  width: min(220px, 60vw);
  height: 3px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.1);
  overflow: hidden;
}

.preloader__fill {
  height: 100%;
  background: var(--gradient-brand);
  transition: width 0.15s linear;
}

.preloader__pct {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  color: var(--color-muted-on-canvas);
}
</style>
