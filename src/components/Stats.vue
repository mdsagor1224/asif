<script setup>
import { useCounter } from '../composables/useCounter.js';
import { stats } from '../data/content.js';

const counters = stats.map((s) => ({ ...s, ...useCounter(s.value) }));
</script>

<template>
  <section class="stats" aria-label="Key statistics">
    <div class="container stats__grid">
      <div v-for="s in counters" :key="s.label" class="stats__item" :ref="(el) => (s.el.value = el)">
        <span class="stats__value">{{ s.display }}{{ s.suffix }}</span>
        <span class="stats__label">{{ s.label }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.stats {
  padding-block: 56px;
  border-block: 1px solid var(--color-line);
  background: var(--color-surface);
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.stats__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  text-align: center;
  padding-inline: 12px;
  position: relative;
}
.stats__item:not(:last-child)::after {
  content: '';
  position: absolute;
  right: 0; top: 50%;
  transform: translateY(-50%);
  width: 1px; height: 34px;
  background: var(--color-line);
}

.stats__value {
  font-family: var(--font-display);
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 700;
  background: var(--gradient-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.stats__label {
  font-family: var(--font-mono);
  font-size: 12.5px;
  letter-spacing: 0.03em;
  color: var(--color-ink-soft);
}

@media (max-width: 720px) {
  .stats__grid { grid-template-columns: repeat(2, 1fr); row-gap: 32px; }
  .stats__item:nth-child(2)::after { display: none; }
}
</style>
