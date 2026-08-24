<script setup>
import { CheckCircle2, MousePointer2, Layers3, Ruler } from 'lucide-vue-next';
import { aboutSkills } from '../data/content.js';
</script>

<template>
  <section id="about" class="about section">
    <div class="container about__grid">
      <div class="about__copy reveal" v-reveal>
        <span class="eyebrow">About Me</span>
        <h2 class="section-title">
          Designing With Purpose, <span class="text-gradient">Not Just Pixels.</span>
        </h2>
        <p class="about__lead">
          I'm a UI/UX designer who treats every screen as a small argument for how something
          should work. My process stays close to the user &mdash; their goals, their friction,
          the moment they almost give up &mdash; while never losing sight of the business behind
          the product.
        </p>
        <p class="about__body">
          That means research before assumptions, hierarchy before decoration, and accessibility
          as a default rather than an afterthought. Whether it's a fintech dashboard or a
          five-screen landing flow, the questions are the same: is it clear, is it usable, and
          does it move the metric that matters.
        </p>

        <ul class="about__skills">
          <li v-for="skill in aboutSkills" :key="skill">
            <CheckCircle2 :size="17" />
            {{ skill }}
          </li>
        </ul>
      </div>

      <div class="about__visual reveal reveal-delay-2" v-reveal>
        <div class="about__card">
          <div class="about__card-head">
            <span class="about__dot about__dot--r" />
            <span class="about__dot about__dot--y" />
            <span class="about__dot about__dot--g" />
            <span class="about__card-title">design-file.fig</span>
          </div>

          <div class="about__canvas">
            <div class="about__layer about__layer--1">
              <Layers3 :size="14" /> Wireframe / Home
            </div>
            <div class="about__layer about__layer--2">
              <Ruler :size="14" /> Grid — 8pt system
            </div>
            <div class="about__frame">
              <div class="about__frame-bar" />
              <div class="about__frame-block" style="width: 70%" />
              <div class="about__frame-block" style="width: 45%" />
              <div class="about__frame-row">
                <div class="about__frame-chip" />
                <div class="about__frame-chip" />
              </div>
            </div>
            <MousePointer2 :size="18" class="about__cursor" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.about__grid {
  display: grid;
  grid-template-columns: 1fr 0.95fr;
  gap: clamp(40px, 6vw, 80px);
  align-items: center;
}

.about__lead {
  font-size: 18px;
  color: var(--color-ink);
  line-height: 1.7;
  margin-bottom: 18px;
}

.about__body {
  font-size: 15.5px;
  color: var(--color-ink-soft);
  line-height: 1.75;
  margin-bottom: 30px;
}

.about__skills {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px 20px;
}
.about__skills li {
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 14.5px;
  font-weight: 500;
  color: var(--color-ink);
}
.about__skills svg { color: var(--grad-violet); flex-shrink: 0; }

// ---- Card -----------------------------------------------
.about__visual {
  display: flex;
  justify-content: center;
}
.about__card {
  width: 100%;
  max-width: 420px;
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  border: 1px solid var(--color-line);
  box-shadow: var(--shadow-lift);
  overflow: hidden;
}
.about__card-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 14px 18px;
  border-bottom: 1px solid var(--color-line);
}
.about__dot { width: 9px; height: 9px; border-radius: 50%; }
.about__dot--r { background: #f47272; }
.about__dot--y { background: #f4c452; }
.about__dot--g { background: #4bd08b; }
.about__card-title {
  margin-left: 8px;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--color-ink-soft);
}

.about__canvas {
  position: relative;
  padding: 26px 22px 34px;
  background:
    radial-gradient(circle, rgba(124, 58, 237, 0.06) 1px, transparent 1px) 0 0 / 16px 16px,
    var(--color-paper-alt);
  min-height: 300px;
}

.about__layer {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 10.5px;
  padding: 6px 10px;
  border-radius: 8px;
  background: #fff;
  border: 1px solid var(--color-line);
  color: var(--color-ink-soft);
  box-shadow: var(--shadow-soft);
}
.about__layer--1 { top: 14px; left: 14px; }
.about__layer--2 { top: 14px; right: 14px; }
.about__layer svg { color: var(--grad-blue); }

.about__frame {
  margin-top: 46px;
  background: #fff;
  border-radius: 14px;
  border: 1.5px solid rgba(124, 58, 237, 0.35);
  padding: 18px;
  box-shadow: var(--shadow-card);
}
.about__frame-bar {
  width: 34%;
  height: 10px;
  border-radius: 5px;
  background: var(--gradient-brand);
  margin-bottom: 16px;
}
.about__frame-block {
  height: 9px;
  border-radius: 5px;
  background: var(--color-line);
  margin-bottom: 10px;
}
.about__frame-row {
  display: flex;
  gap: 10px;
  margin-top: 14px;
}
.about__frame-chip {
  flex: 1;
  height: 44px;
  border-radius: 10px;
  background: var(--gradient-brand-soft);
  border: 1px dashed rgba(124, 58, 237, 0.3);
}

.about__cursor {
  position: absolute;
  bottom: 24px;
  right: 30%;
  color: var(--grad-pink);
  filter: drop-shadow(0 3px 6px rgba(0,0,0,0.15));
  animation: cursorMove 5s ease-in-out infinite;
}
@keyframes cursorMove {
  0%, 100% { transform: translate(0, 0); }
  50% { transform: translate(-18px, -14px); }
}

@media (max-width: 900px) {
  .about__grid { grid-template-columns: 1fr; }
  .about__visual { order: -1; }
}
@media (max-width: 520px) {
  .about__skills { grid-template-columns: 1fr; }
}
</style>
