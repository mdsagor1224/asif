<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
import { Menu, X, ArrowUpRight } from 'lucide-vue-next';
import { nav, profile } from '../data/content.js';

const scrolled = ref(false);
const menuOpen = ref(false);
const activeSection = ref('home');

function handleScroll() {
  scrolled.value = window.scrollY > 24;
}

function closeMenu() {
  menuOpen.value = false;
}

let observer;
onMounted(() => {
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  const sections = nav
    .map((item) => document.querySelector(item.href))
    .filter(Boolean);

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activeSection.value = `#${entry.target.id}`;
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
  );
  sections.forEach((s) => observer.observe(s));
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  observer?.disconnect();
});
</script>

<template>
  <header class="navbar" :class="{ 'is-scrolled': scrolled }">
    <div class="navbar__inner container">
      <a href="#home" class="navbar__logo" @click="closeMenu">{{ profile.name }}</a>

      <nav class="navbar__links" aria-label="Primary">
        <a
          v-for="item in nav"
          :key="item.href"
          :href="item.href"
          class="navbar__link"
          :class="{ 'is-active': activeSection === item.href }"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="navbar__actions">
        <a href="#contact" class="btn btn-primary btn-sm navbar__cta">
          Let's Talk <ArrowUpRight :size="15" />
        </a>
        <button
          class="navbar__burger"
          :aria-expanded="menuOpen"
          aria-label="Toggle menu"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="22" />
          <Menu v-else :size="22" />
        </button>
      </div>
    </div>

    <transition name="menu-fade">
      <div v-if="menuOpen" class="navbar__mobile">
        <a
          v-for="item in nav"
          :key="item.href"
          :href="item.href"
          class="navbar__mobile-link"
          @click="closeMenu"
        >
          {{ item.label }}
        </a>
        <a href="#contact" class="btn btn-primary navbar__mobile-cta" @click="closeMenu">
          Let's Talk <ArrowUpRight :size="16" />
        </a>
      </div>
    </transition>
  </header>
</template>

<style scoped lang="scss">
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: var(--nav-h);
  display: flex;
  align-items: center;
  background: transparent;
  border-bottom: 1px solid transparent;
  transition: background var(--dur-med) var(--ease-out), border-color var(--dur-med) var(--ease-out), box-shadow var(--dur-med) var(--ease-out);
}

.navbar.is-scrolled {
  background: rgba(250, 249, 252, 0.72);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom-color: var(--color-line);
  box-shadow: 0 8px 30px rgba(20, 12, 48, 0.05);
}

.navbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.navbar__logo {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 19px;
  letter-spacing: -0.01em;
  color: var(--color-ink);
}

.navbar__links {
  display: flex;
  align-items: center;
  gap: 34px;
}

.navbar__link {
  position: relative;
  font-size: 14.5px;
  font-weight: 500;
  color: var(--color-ink-soft);
  padding-block: 6px;
  transition: color var(--dur-fast);
}
.navbar__link::after {
  content: '';
  position: absolute;
  left: 0; right: 100%;
  bottom: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--gradient-brand);
  transition: right var(--dur-fast) var(--ease-out);
}
.navbar__link:hover,
.navbar__link.is-active {
  color: var(--color-ink);
}
.navbar__link:hover::after,
.navbar__link.is-active::after {
  right: 0;
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 14px;
}

.navbar__burger {
  display: none;
  color: var(--color-ink);
}

.navbar__mobile {
  display: none;
}

@media (max-width: 920px) {
  .navbar__links { display: none; }
  .navbar__cta { display: none; }
  .navbar__burger { display: flex; }

  .navbar__mobile {
    position: fixed;
    top: var(--nav-h);
    left: 0; right: 0;
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding: 18px 20px 26px;
    background: rgba(250, 249, 252, 0.98);
    backdrop-filter: blur(16px);
    border-bottom: 1px solid var(--color-line);
    box-shadow: 0 20px 40px rgba(20,12,48,0.08);
  }
  .navbar__mobile-link {
    font-size: 16px;
    font-weight: 500;
    padding: 12px 6px;
    border-bottom: 1px solid var(--color-line);
    color: var(--color-ink);
  }
  .navbar__mobile-cta {
    margin-top: 14px;
    width: 100%;
  }
}

.menu-fade-enter-active, .menu-fade-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}
.menu-fade-enter-from, .menu-fade-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>
