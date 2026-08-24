<script setup>
import { ArrowUpRight, MessageCircle } from 'lucide-vue-next';
import { profile } from '../data/content.js';
</script>

<template>
  <section class="cta">
    <div class="cta__glow" aria-hidden="true" />
    <div class="container cta__inner reveal" v-reveal>
      <h2 class="cta__title">
        Have an Idea? <br />
        Let's Turn It Into <span class="text-gradient">Something Amazing.</span>
      </h2>
      <p class="cta__desc">
        Whether you're launching a startup, redesigning a product or building a new digital
        experience, let's create something people will love.
      </p>
      <div class="cta__actions">
        <a href="#contact" class="btn btn-primary">Start a Project <ArrowUpRight :size="17" /></a>
        <a :href="profile.whatsappHref" target="_blank" rel="noopener" class="btn btn-ghost-dark">
          <MessageCircle :size="17" /> WhatsApp Me
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.cta {
  position: relative;
  overflow: hidden;
  padding-block: var(--section-pad);
  background: var(--color-canvas);
  text-align: center;
}

.cta__glow {
  position: absolute;
  inset: -20%;
  background:
    radial-gradient(480px circle at 20% 30%, rgba(124,58,237,0.28), transparent 60%),
    radial-gradient(480px circle at 80% 70%, rgba(233,79,161,0.22), transparent 60%),
    radial-gradient(420px circle at 50% 50%, rgba(47,107,255,0.16), transparent 60%);
  animation: ctaShift 12s ease-in-out infinite alternate;
}
@keyframes ctaShift {
  from { transform: translate(-3%, -2%) scale(1); }
  to { transform: translate(3%, 2%) scale(1.08); }
}

.cta__inner { position: relative; z-index: 1; }

.cta__title {
  font-size: clamp(30px, 5vw, 52px);
  color: var(--color-paper-on-canvas);
  margin-bottom: 22px;
}

.cta__desc {
  max-width: 56ch;
  margin: 0 auto 38px;
  font-size: 16.5px;
  color: var(--color-muted-on-canvas);
  line-height: 1.7;
}

.cta__actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 16px;
}
</style>
