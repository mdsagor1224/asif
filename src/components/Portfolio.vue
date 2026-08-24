<script setup>
import { ArrowUpRight } from 'lucide-vue-next';
import { portfolioProjects } from '../data/content.js';
</script>

<template>
  <section id="portfolio" class="portfolio section">
    <div class="container">
      <div class="section-head reveal" v-reveal>
        <span class="eyebrow">Selected Work</span>
        <h2 class="section-title">Featured Portfolio</h2>
        <p class="section-sub">
          A handful of projects across fintech, SaaS, healthcare and travel &mdash; each one
          solving a real usability or conversion problem.
        </p>
      </div>

      <div class="portfolio__grid">
        <article
          v-for="(p, i) in portfolioProjects"
          :key="p.id"
          class="portfolio__card reveal"
          :class="[`portfolio__card--${p.size}`, `reveal-delay-${(i % 4) + 1}`]"
          v-reveal
        >
          <a :href="`#portfolio`" class="portfolio__link" :aria-label="`View case study: ${p.title}`">
            <img :src="p.image" :alt="`${p.title} — ${p.category} project`" loading="lazy" width="800" height="600" />
            <div class="portfolio__overlay">
              <div class="portfolio__overlay-top">
                <span class="portfolio__category">{{ p.category }}</span>
                <span class="portfolio__go"><ArrowUpRight :size="18" /></span>
              </div>
              <div class="portfolio__overlay-bottom">
                <h3>{{ p.title }}</h3>
                <p>{{ p.desc }}</p>
                <span class="portfolio__cta">View Case Study <ArrowUpRight :size="14" /></span>
              </div>
            </div>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.portfolio__grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  grid-auto-rows: 260px;
  gap: 20px;
}

.portfolio__card { border-radius: var(--radius-lg); overflow: hidden; }
.portfolio__card--lg { grid-column: span 4; grid-row: span 2; }
.portfolio__card--sm { grid-column: span 2; grid-row: span 1; }

.portfolio__link {
  position: relative;
  display: block;
  width: 100%; height: 100%;
  border-radius: inherit;
  overflow: hidden;
}
.portfolio__link img {
  width: 100%; height: 100%;
  object-fit: cover;
  transition: transform 0.7s var(--ease-out);
}
.portfolio__link:hover img { transform: scale(1.08); }

.portfolio__overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  background: linear-gradient(180deg, rgba(10,9,18,0.55) 0%, rgba(10,9,18,0) 30%, rgba(10,9,18,0.05) 55%, rgba(10,9,18,0.88) 100%);
  opacity: 0.92;
  transition: opacity var(--dur-med) var(--ease-out);
}
.portfolio__link:hover .portfolio__overlay { opacity: 1; }

.portfolio__overlay-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.portfolio__category {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #fff;
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  background: rgba(255,255,255,0.14);
  backdrop-filter: blur(8px);
}

.portfolio__go {
  width: 38px; height: 38px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: rgba(255,255,255,0.14);
  color: #fff;
  backdrop-filter: blur(8px);
  transform: translate(-8px, 8px) rotate(-8deg);
  opacity: 0;
  transition: all var(--dur-med) var(--ease-out);
}
.portfolio__link:hover .portfolio__go {
  transform: translate(0,0) rotate(0);
  opacity: 1;
  background: var(--gradient-brand);
}

.portfolio__overlay-bottom h3 {
  font-family: var(--font-display);
  font-size: 21px;
  color: #fff;
  margin-bottom: 6px;
}
.portfolio__overlay-bottom p {
  font-size: 13.5px;
  color: rgba(255,255,255,0.75);
  max-width: 34ch;
  margin-bottom: 12px;
  transform: translateY(6px);
  opacity: 0;
  transition: all var(--dur-med) var(--ease-out);
}
.portfolio__link:hover .portfolio__overlay-bottom p {
  transform: translateY(0);
  opacity: 1;
}

.portfolio__cta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12.5px;
  font-weight: 600;
  color: #fff;
}

@media (max-width: 860px) {
  .portfolio__grid { grid-template-columns: repeat(2, 1fr); grid-auto-rows: 240px; }
  .portfolio__card--lg, .portfolio__card--sm { grid-column: span 2; grid-row: span 1; }
}
@media (max-width: 520px) {
  .portfolio__grid { grid-template-columns: 1fr; }
  .portfolio__card--lg, .portfolio__card--sm { grid-column: span 1; }
  .portfolio__overlay-bottom p { opacity: 1; transform: none; }
}
</style>
