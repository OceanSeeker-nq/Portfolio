import { ref, onMounted, onUnmounted } from 'vue';

export function useScroll(threshold = 0) {
  const isScrolled = ref(false);

  let raf = 0;
  function onScroll() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      isScrolled.value = window.scrollY > threshold;
    });
  }

  onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }));
  onUnmounted(() => {
    window.removeEventListener('scroll', onScroll);
    cancelAnimationFrame(raf);
  });

  return { isScrolled };
}
