<script setup>
import { Figma, PenTool, Image, PenLine, Palette, Notebook, LayoutGrid, Globe } from 'lucide-vue-next';
import { tools } from '../data/content.js';

const iconMap = { figma: Figma, 'pen-tool': PenTool, image: Image, 'pen-line': PenLine, palette: Palette, notebook: Notebook, 'layout-grid': LayoutGrid, globe: Globe };
</script>

<template>
  <section class="tools section">
    <div class="container">
      <div class="section-head center reveal" v-reveal>
        <span class="eyebrow">Toolbox</span>
        <h2 class="section-title">Tools I Design With</h2>
      </div>

      <div class="tools__grid reveal" v-reveal>
        <div v-for="t in tools" :key="t.name" class="tools__item">
          <component :is="iconMap[t.icon]" :size="24" />
          <span>{{ t.name }}</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.tools__grid {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 16px;
}

.tools__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px 12px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  color: var(--color-ink-soft);
  font-size: 12.5px;
  font-weight: 500;
  transition: transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out), color var(--dur-fast);
}
.tools__item:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card);
  color: var(--grad-violet);
}
.tools__item svg { color: var(--grad-blue); transition: color var(--dur-fast); }
.tools__item:hover svg { color: var(--grad-violet); }

@media (max-width: 940px) {
  .tools__grid { grid-template-columns: repeat(4, 1fr); }
}
@media (max-width: 520px) {
  .tools__grid { grid-template-columns: repeat(2, 1fr); gap: 12px; }
  .tools__item { padding: 18px 10px; }
}
</style>
