<script setup>
import { Quote } from 'lucide-vue-next';
import { testimonials } from '../data/content.js';
</script>

<template>
  <section class="testimonials section">
    <div class="container">
      <div class="section-head center reveal" v-reveal>
        <span class="eyebrow">Client Feedback</span>
        <h2 class="section-title">What Clients Say</h2>
      </div>

      <div class="testimonials__grid">
        <article
          v-for="(t, i) in testimonials"
          :key="t.name"
          class="testimonials__card reveal"
          :class="`reveal-delay-${i + 1}`"
          v-reveal
        >
          <Quote :size="26" class="testimonials__quote-icon" />
          <p class="testimonials__quote">&ldquo;{{ t.quote }}&rdquo;</p>
          <div class="testimonials__author">
            <img :src="t.avatar" :alt="`Portrait of ${t.name}`" loading="lazy" width="48" height="48" />
            <div>
              <span class="testimonials__name">{{ t.name }}</span>
              <span class="testimonials__role">{{ t.position }}, {{ t.company }}</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.testimonials__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.testimonials__card {
  padding: 30px 26px;
  border-radius: var(--radius-md);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  display: flex;
  flex-direction: column;
  transition: transform var(--dur-med) var(--ease-out), box-shadow var(--dur-med) var(--ease-out);
}
.testimonials__card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-card);
}

.testimonials__quote-icon {
  color: var(--grad-violet);
  opacity: 0.5;
  margin-bottom: 16px;
}

.testimonials__quote {
  font-size: 15px;
  line-height: 1.7;
  color: var(--color-ink);
  margin-bottom: 26px;
  flex: 1;
}

.testimonials__author {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-top: 18px;
  border-top: 1px solid var(--color-line);
}
.testimonials__author img {
  width: 46px; height: 46px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--color-paper-alt);
}
.testimonials__author div { display: flex; flex-direction: column; gap: 2px; }
.testimonials__name { font-size: 14px; font-weight: 600; color: var(--color-ink); }
.testimonials__role { font-size: 12.5px; color: var(--color-ink-soft); }

@media (max-width: 900px) {
  .testimonials__grid { grid-template-columns: 1fr; }
}
</style>
