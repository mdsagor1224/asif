<script setup>
import { process } from '../data/content.js';
</script>

<template>
  <section id="process" class="process section">
    <div class="container">
      <div class="section-head center reveal" v-reveal>
        <span class="eyebrow">How I Work</span>
        <h2 class="section-title">A Process Built for Clarity</h2>
        <p class="section-sub">
          Eight steps, one direction &mdash; from first conversation to a launched, measurable
          product.
        </p>
      </div>

      <ol class="process__timeline">
        <li
          v-for="(p, i) in process"
          :key="p.step"
          class="process__item reveal"
          :class="`reveal-delay-${(i % 4) + 1}`"
          v-reveal
        >
          <span class="process__num">{{ p.step }}</span>
          <div class="process__body">
            <h3>{{ p.title }}</h3>
            <p>{{ p.desc }}</p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped lang="scss">
.process__timeline {
  position: relative;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 28px 24px;
}

.process__item {
  position: relative;
  padding: 26px 22px 24px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  transition: transform var(--dur-med) var(--ease-out), box-shadow var(--dur-med) var(--ease-out);
}
.process__item:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-card);
}

.process__num {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 600;
  color: transparent;
  background: var(--gradient-text);
  -webkit-background-clip: text;
  background-clip: text;
  margin-bottom: 16px;
}

.process__body h3 {
  font-size: 18px;
  margin-bottom: 8px;
  color: var(--color-ink);
}
.process__body p {
  font-size: 13.5px;
  color: var(--color-ink-soft);
  line-height: 1.6;
}

@media (max-width: 940px) {
  .process__timeline { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 560px) {
  .process__timeline { grid-template-columns: 1fr; }
}
</style>
