<script setup>
import { ref } from 'vue';
import Preloader from './components/Preloader.vue';
import Navbar from './components/Navbar.vue';
import Hero from './components/Hero.vue';
import Stats from './components/Stats.vue';
import About from './components/About.vue';
import Services from './components/Services.vue';
import Portfolio from './components/Portfolio.vue';
import CaseStudy from './components/CaseStudy.vue';
import Process from './components/Process.vue';
import Tools from './components/Tools.vue';
import Testimonials from './components/Testimonials.vue';
import CtaSection from './components/CtaSection.vue';
import Contact from './components/Contact.vue';
import Footer from './components/Footer.vue';

const loaded = ref(false);
</script>

<template>
  <Preloader v-if="!loaded" @done="loaded = true" />

  <div class="site" :class="{ 'is-ready': loaded }">
    <Navbar />
    <main id="main">
      <Hero />
      <Stats />
      <About />
      <Services />
      <Portfolio />
      <CaseStudy />
      <Process />
      <Tools />
      <Testimonials />
      <CtaSection />
      <Contact />
    </main>
    <Footer />
  </div>
</template>

<style scoped>
.site {
  opacity: 0;
  transition: opacity 0.6s ease;
}
.site.is-ready {
  opacity: 1;
}
</style>
