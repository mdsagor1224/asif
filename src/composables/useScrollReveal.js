// v-reveal: adds `is-visible` once an element enters the viewport.
// Usage: <div class="reveal" v-reveal>...</div>

const observer =
  typeof window !== 'undefined'
    ? new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
      )
    : null;

export const revealDirective = {
  mounted(el) {
    if (!observer) {
      el.classList.add('is-visible');
      return;
    }
    observer.observe(el);
  },
  unmounted(el) {
    observer?.unobserve(el);
  },
};
