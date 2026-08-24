<script setup>
import { Facebook, Dribbble, Twitter, Linkedin, Github, Mail, Phone } from 'lucide-vue-next';
import BehanceIcon from './icons/BehanceIcon.vue';
import { profile, nav, socials } from '../data/content.js';

const iconMap = { facebook: Facebook, dribbble: Dribbble, twitter: Twitter, linkedin: Linkedin, github: Github, behance: BehanceIcon };
const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <div class="container footer__top">
      <div class="footer__brand">
        <span class="footer__logo">{{ profile.name }}</span>
        <p class="footer__tag">Designing meaningful digital experiences for modern brands.</p>
        <div class="footer__socials">
          <a
            v-for="s in socials"
            :key="s.name"
            :href="s.href"
            target="_blank"
            rel="noopener"
            :aria-label="s.name"
            class="footer__social"
          >
            <component :is="iconMap[s.icon]" :size="16" />
          </a>
        </div>
      </div>

      <nav class="footer__nav" aria-label="Footer">
        <span class="footer__col-title">Navigate</span>
        <a v-for="item in nav" :key="item.href" :href="item.href">{{ item.label }}</a>
      </nav>

      <div class="footer__contact">
        <span class="footer__col-title">Contact</span>
        <a :href="`mailto:${profile.email}`"><Mail :size="15" /> {{ profile.email }}</a>
        <a :href="profile.whatsappHref" target="_blank" rel="noopener"><Phone :size="15" /> {{ profile.whatsapp }}</a>
      </div>
    </div>

    <div class="container footer__bottom">
      <p>&copy; {{ year >= 2026 ? year : 2026 }} {{ profile.name }}. All rights reserved.</p>
      <p class="footer__made">Built with Vue 3 &amp; Vite</p>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  background: var(--color-canvas);
  color: var(--color-muted-on-canvas);
  padding-top: 64px;
}

.footer__top {
  display: grid;
  grid-template-columns: 1.4fr 1fr 1fr;
  gap: 40px;
  padding-bottom: 48px;
  border-bottom: 1px solid var(--color-canvas-line);
}

.footer__logo {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 22px;
  color: var(--color-paper-on-canvas);
}
.footer__tag {
  margin-top: 14px;
  font-size: 14px;
  line-height: 1.6;
  max-width: 34ch;
}
.footer__socials { display: flex; gap: 10px; margin-top: 22px; }
.footer__social {
  width: 34px; height: 34px;
  display: flex; align-items: center; justify-content: center;
  border-radius: 50%;
  background: rgba(255,255,255,0.05);
  border: 1px solid var(--color-canvas-line);
  transition: all var(--dur-fast) var(--ease-out);
}
.footer__social:hover {
  background: var(--gradient-brand);
  color: #fff;
  transform: translateY(-3px);
}

.footer__nav, .footer__contact {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.footer__nav a, .footer__contact a {
  font-size: 14px;
  transition: color var(--dur-fast);
  display: inline-flex;
  align-items: center;
  gap: 8px;
}
.footer__nav a:hover, .footer__contact a:hover { color: var(--color-paper-on-canvas); }

.footer__col-title {
  font-family: var(--font-mono);
  font-size: 11.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-paper-on-canvas);
  margin-bottom: 4px;
}

.footer__bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-block: 26px;
  font-size: 13px;
}

@media (max-width: 760px) {
  .footer__top { grid-template-columns: 1fr; gap: 32px; }
  .footer__bottom { flex-direction: column; align-items: flex-start; }
}
</style>
