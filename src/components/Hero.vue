<script setup>
import { ref } from 'vue';
import {
  ArrowUpRight, MessageCircle, Mail, Phone,
  Facebook, Dribbble, Twitter, Linkedin, Github,
  LayoutTemplate, Box, Monitor, Figma,
} from 'lucide-vue-next';
import BehanceIcon from './icons/BehanceIcon.vue';
import { profile, heroFloatingCards, socials } from '../data/content.js';

const iconMap = { facebook: Facebook, dribbble: Dribbble, twitter: Twitter, linkedin: Linkedin, github: Github, behance: BehanceIcon };
const cardIconMap = { 'layout-template': LayoutTemplate, box: Box, monitor: Monitor, figma: Figma };

const canvasEl = ref(null);
const glowStyle = ref({});

function handleMove(e) {
  const rect = canvasEl.value?.getBoundingClientRect();
  if (!rect) return;
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;
  glowStyle.value = { background: `radial-gradient(560px circle at ${x}% ${y}%, rgba(124,58,237,0.16), transparent 70%)` };
}
</script>

<template>
  <section id="home" class="hero" ref="canvasEl" @mousemove="handleMove">
    <div class="hero__grid" aria-hidden="true" />
    <div class="hero__glow" :style="glowStyle" aria-hidden="true" />
    <div class="hero__blob hero__blob--1" aria-hidden="true" />
    <div class="hero__blob hero__blob--2" aria-hidden="true" />

    <div class="container hero__inner">
      <div class="hero__copy">
        <span class="hero__badge">
          <span class="hero__badge-dot" /> Available for freelance projects
        </span>

        <h1 class="hero__title">
          I Design Digital <span class="text-gradient">Experiences</span>
          That People <span class="text-gradient">Love</span> to Use.
        </h1>

        <p class="hero__desc">
          UI/UX Designer with 3+ years of experience creating intuitive, conversion-focused
          digital products, websites and mobile experiences for ambitious brands and startups.
        </p>

        <div class="hero__ctas">
          <a href="#portfolio" class="btn btn-primary">View My Work <ArrowUpRight :size="17" /></a>
          <a href="#contact" class="btn btn-ghost-dark">Let's Work Together</a>
        </div>

        <div class="hero__contact">
          <a :href="`mailto:${profile.email}`" class="hero__contact-link">
            <Mail :size="16" /> {{ profile.email }}
          </a>
          <a :href="profile.whatsappHref" target="_blank" rel="noopener" class="hero__contact-link">
            <Phone :size="16" /> {{ profile.whatsapp }}
          </a>
        </div>

        <div class="hero__socials" aria-label="Social profiles">
          <a
            v-for="s in socials"
            :key="s.name"
            :href="s.href"
            target="_blank"
            rel="noopener"
            class="hero__social"
            :aria-label="s.name"
          >
            <component :is="iconMap[s.icon]" :size="16" />
          </a>
        </div>

        <p class="hero__trust">3+ Years Experience &middot; 50+ Projects &middot; Global Clients</p>
      </div>

      <div class="hero__visual">
        <div class="hero__portrait-glow" aria-hidden="true" />
        <div class="hero__portrait-frame">
          <img
            :src="profile.portrait"
            :alt="`Portrait of ${profile.name}, ${profile.role}`"
            width="560"
            height="680"
            fetchpriority="high"
          />
        </div>

        <div
          v-for="(card, i) in heroFloatingCards"
          :key="card.label"
          class="hero__chip glass-dark"
          :class="`hero__chip--${i}`"
        >
          <component :is="cardIconMap[card.icon]" :size="15" />
          <span>{{ card.label }}</span>
        </div>
      </div>
    </div>

    <a href="#about" class="hero__scroll" aria-label="Scroll to About section">
      <span class="hero__scroll-line" />
    </a>
  </section>
</template>

<style scoped lang="scss">
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding-top: calc(var(--nav-h) + 24px);
  padding-bottom: 64px;
  background: var(--color-canvas);
  overflow: hidden;
  isolation: isolate;
}

.hero__grid {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(rgba(255, 255, 255, 0.09) 1px, transparent 1px);
  background-size: 30px 30px;
  mask-image: radial-gradient(ellipse 80% 60% at 50% 30%, black 30%, transparent 85%);
  z-index: 0;
}

.hero__glow {
  position: absolute;
  inset: 0;
  z-index: 0;
  transition: background 0.15s ease-out;
}

.hero__blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(90px);
  opacity: 0.55;
  z-index: 0;
  animation: drift 14s ease-in-out infinite alternate;
}
.hero__blob--1 {
  width: 420px; height: 420px;
  background: radial-gradient(circle, rgba(124, 58, 237, 0.5), transparent 70%);
  top: -10%; left: -8%;
}
.hero__blob--2 {
  width: 460px; height: 460px;
  background: radial-gradient(circle, rgba(233, 79, 161, 0.35), transparent 70%);
  bottom: -14%; right: -6%;
  animation-delay: -6s;
}
@keyframes drift {
  from { transform: translate(0, 0) scale(1); }
  to { transform: translate(30px, -20px) scale(1.08); }
}

.hero__inner {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: clamp(32px, 6vw, 64px);
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-paper-on-canvas);
  padding: 9px 16px;
  border-radius: var(--radius-pill);
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid var(--color-canvas-line);
  backdrop-filter: blur(10px);
  margin-bottom: 26px;
}
.hero__badge-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 0 4px rgba(52, 211, 153, 0.18);
  animation: pulse 2s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; } 50% { opacity: 0.4; }
}

.hero__title {
  font-size: clamp(38px, 5.4vw, 66px);
  color: var(--color-paper-on-canvas);
  margin-bottom: 24px;
  max-width: 15ch;
}

.hero__desc {
  font-size: clamp(16px, 1.6vw, 18.5px);
  color: var(--color-muted-on-canvas);
  max-width: 46ch;
  line-height: 1.7;
  margin-bottom: 34px;
}

.hero__ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-bottom: 30px;
}

.hero__contact {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 26px;
  margin-bottom: 20px;
}
.hero__contact-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: var(--color-muted-on-canvas);
  transition: color var(--dur-fast);
}
.hero__contact-link:hover { color: var(--color-paper-on-canvas); }

.hero__socials {
  display: flex;
  gap: 10px;
  margin-bottom: 30px;
}
.hero__social {
  width: 36px; height: 36px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: rgba(255,255,255,0.05);
  border: 1px solid var(--color-canvas-line);
  color: var(--color-muted-on-canvas);
  transition: all var(--dur-fast) var(--ease-out);
}
.hero__social:hover {
  color: #fff;
  border-color: transparent;
  background: var(--gradient-brand);
  transform: translateY(-3px);
}

.hero__trust {
  font-family: var(--font-mono);
  font-size: 12.5px;
  letter-spacing: 0.03em;
  color: var(--color-muted-on-canvas);
  padding-top: 22px;
  border-top: 1px solid var(--color-canvas-line);
  max-width: 420px;
}

// ---- Visual side ------------------------------------------------
.hero__visual {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 480px;
}

.hero__portrait-glow {
  position: absolute;
  width: 78%;
  aspect-ratio: 1;
  background: var(--gradient-glow);
  filter: blur(50px);
  opacity: 0.7;
}

.hero__portrait-frame {
  position: relative;
  width: min(360px, 78%);
  aspect-ratio: 4 / 4.9;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.14);
  box-shadow: var(--shadow-glass);
  animation: floaty 6s ease-in-out infinite;
}
.hero__portrait-frame img {
  width: 100%; height: 100%;
  object-fit: cover;
}

@keyframes floaty {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-14px); }
}

.hero__chip {
  position: absolute;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: var(--radius-pill);
  font-size: 13px;
  font-weight: 500;
  color: var(--color-paper-on-canvas);
  box-shadow: var(--shadow-glass);
  animation: floaty 7s ease-in-out infinite;
}
.hero__chip svg { color: #b39dfa; flex-shrink: 0; }

.hero__chip--0 { top: 6%; left: -4%; animation-delay: -1s; }
.hero__chip--1 { top: 20%; right: -8%; animation-delay: -3s; }
.hero__chip--2 { bottom: 22%; left: -10%; animation-delay: -5s; }
.hero__chip--3 { bottom: 6%; right: -4%; animation-delay: -2s; }

.hero__scroll {
  position: absolute;
  bottom: 28px;
  left: 50%;
  transform: translateX(-50%);
  width: 22px; height: 34px;
  border: 1.5px solid var(--color-canvas-line);
  border-radius: 12px;
  display: flex;
  justify-content: center;
  padding-top: 6px;
  z-index: 1;
}
.hero__scroll-line {
  width: 2px; height: 7px;
  border-radius: 2px;
  background: var(--color-muted-on-canvas);
  animation: scrollDown 1.8s ease-in-out infinite;
}
@keyframes scrollDown {
  0% { transform: translateY(0); opacity: 1; }
  100% { transform: translateY(10px); opacity: 0; }
}

@media (max-width: 980px) {
  .hero__inner { grid-template-columns: 1fr; }
  .hero__copy { order: 2; text-align: left; }
  .hero__visual { order: 1; min-height: 380px; margin-bottom: 12px; }
  .hero__chip { display: none; }
  .hero__chip--0, .hero__chip--1 { display: inline-flex; }
  .hero__chip--0 { top: 0; left: 0; }
  .hero__chip--1 { top: auto; bottom: 8%; right: 2%; }
}

@media (max-width: 560px) {
  .hero { padding-top: calc(var(--nav-h) + 16px); }
  .hero__chip { display: none !important; }
  .hero__scroll { display: none; }
}
</style>
