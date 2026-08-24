<script setup>
import { ArrowUpRight } from 'lucide-vue-next';
import { caseStudy } from '../data/content.js';
</script>

<template>
  <section class="case section">
    <div class="container">
      <div class="case__panel reveal" v-reveal>
        <div class="case__media">
          <img :src="caseStudy.image" :alt="`${caseStudy.title} interface preview`" loading="lazy" width="700" height="560" />
        </div>

        <div class="case__content">
          <span class="eyebrow">{{ caseStudy.tag }}</span>
          <h2 class="case__title">{{ caseStudy.title }}</h2>

          <dl class="case__breakdown">
            <div>
              <dt>Problem</dt>
              <dd>{{ caseStudy.problem }}</dd>
            </div>
            <div>
              <dt>Solution</dt>
              <dd>{{ caseStudy.solution }}</dd>
            </div>
            <div>
              <dt>Result</dt>
              <dd>{{ caseStudy.result }}</dd>
            </div>
          </dl>

          <div class="case__metrics">
            <div v-for="m in caseStudy.metrics" :key="m.label" class="case__metric">
              <span class="case__metric-value">{{ m.value }}</span>
              <span class="case__metric-label">{{ m.label }}</span>
            </div>
          </div>

          <a href="#contact" class="btn btn-primary">
            Discuss a Similar Project <ArrowUpRight :size="17" />
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.case__panel {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 0;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  box-shadow: var(--shadow-lift);
}

.case__media { position: relative; min-height: 380px; }
.case__media img { width: 100%; height: 100%; object-fit: cover; }

.case__content {
  padding: clamp(32px, 4vw, 56px);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.case__title {
  font-size: clamp(24px, 3vw, 32px);
  margin-bottom: 26px;
  color: var(--color-ink);
}

.case__breakdown {
  display: grid;
  gap: 18px;
  margin-bottom: 30px;
}
.case__breakdown dt {
  font-family: var(--font-mono);
  font-size: 11.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--grad-violet);
  font-weight: 600;
  margin-bottom: 5px;
}
.case__breakdown dd {
  font-size: 14.5px;
  color: var(--color-ink-soft);
  line-height: 1.65;
}

.case__metrics {
  display: flex;
  gap: 28px;
  margin-bottom: 32px;
  padding-top: 24px;
  border-top: 1px solid var(--color-line);
}
.case__metric { display: flex; flex-direction: column; gap: 4px; }
.case__metric-value {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  background: var(--gradient-text);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.case__metric-label {
  font-size: 12px;
  color: var(--color-ink-soft);
}

@media (max-width: 860px) {
  .case__panel { grid-template-columns: 1fr; }
  .case__media { min-height: 260px; }
  .case__metrics { gap: 20px; flex-wrap: wrap; }
}
</style>
