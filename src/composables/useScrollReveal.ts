import { ref, onMounted, onUnmounted, type Ref } from 'vue';

export function useScrollReveal(
  threshold = 0.2,
  rootMargin = '0px 0px -40px 0px',
): { targetRef: Ref<HTMLElement | null>; revealed: Ref<boolean> } {
  const targetRef = ref<HTMLElement | null>(null);
  const revealed = ref(false);

  let observer: IntersectionObserver | null = null;

  onMounted(() => {
    if (!targetRef.value) return;
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealed.value = true;
            observer?.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(targetRef.value);
  });

  onUnmounted(() => observer?.disconnect());

  return { targetRef, revealed };
}
