<script setup>
import { Layers, Monitor, Smartphone, Box, Component, SearchCheck, ArrowUpRight } from 'lucide-vue-next';
import { services } from '../data/content.js';

const iconMap = { layers: Layers, monitor: Monitor, smartphone: Smartphone, box: Box, component: Component, 'search-check': SearchCheck };
</script>

<template>
  <section id="services" class="services section">
    <div class="container">
      <div class="section-head center reveal" v-reveal>
        <span class="eyebrow">What I Do</span>
        <h2 class="section-title">Services Built Around Outcomes</h2>
        <p class="section-sub">
          From first sketch to shipped product &mdash; here's how I help teams design experiences
          people actually want to use.
        </p>
      </div>

      <div class="services__grid">
        <article
          v-for="(s, i) in services"
          :key="s.title"
          class="services__card reveal"
          :class="`reveal-delay-${(i % 4) + 1}`"
          v-reveal
        >
          <div class="services__icon">
            <component :is="iconMap[s.icon]" :size="22" />
          </div>
          <h3 class="services__title">{{ s.title }}</h3>
          <p class="services__desc">{{ s.desc }}</p>
          <span class="services__arrow"><ArrowUpRight :size="17" /></span>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.services__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.services__card {
  position: relative;
  padding: 32px 28px 34px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  transition: transform var(--dur-med) var(--ease-out), box-shadow var(--dur-med) var(--ease-out), border-color var(--dur-med) var(--ease-out);
  overflow: hidden;
}
.services__card::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: 1.5px;
  border-radius: inherit;
  background: var(--gradient-brand);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  opacity: 0;
  transition: opacity var(--dur-med) var(--ease-out);
  pointer-events: none;
}
.services__card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-lift);
  border-color: transparent;
}
.services__card:hover::before { opacity: 1; }

.services__icon {
  width: 50px; height: 50px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 14px;
  background: var(--gradient-brand-soft);
  color: var(--grad-violet);
  margin-bottom: 22px;
}

.services__title {
  font-size: 19px;
  margin-bottom: 10px;
  color: var(--color-ink);
}

.services__desc {
  font-size: 14.5px;
  color: var(--color-ink-soft);
  line-height: 1.65;
  padding-right: 6px;
}

.services__arrow {
  position: absolute;
  top: 30px; right: 26px;
  width: 34px; height: 34px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: var(--color-paper-alt);
  color: var(--color-ink-soft);
  opacity: 0;
  transform: translate(-6px, 6px);
  transition: all var(--dur-med) var(--ease-out);
}
.services__card:hover .services__arrow {
  opacity: 1;
  transform: translate(0, 0);
  background: var(--gradient-brand);
  color: #fff;
}

@media (max-width: 940px) {
  .services__grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 600px) {
  .services__grid { grid-template-columns: 1fr; }
}
</style>
