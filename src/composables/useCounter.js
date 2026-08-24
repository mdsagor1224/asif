import { ref, onMounted, onUnmounted } from 'vue';

/**
 * Animates a numeric ref from 0 to `target` once the bound element
 * enters the viewport. Returns { el, display } — attach `el` as a
 * template ref on the element you want to observe.
 */
export function useCounter(target, duration = 1400) {
  const el = ref(null);
  const display = ref(0);
  let observer;
  let hasRun = false;

  function animate() {
    if (hasRun) return;
    hasRun = true;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out-cubic
      display.value = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  onMounted(() => {
    if (!el.value || typeof IntersectionObserver === 'undefined') {
      animate();
      return;
    }
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) animate();
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el.value);
  });

  onUnmounted(() => observer?.disconnect());

  return { el, display };
}
