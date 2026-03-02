// GSAP Animations
document.addEventListener("DOMContentLoaded", () => {
  // Register ScrollTrigger plugin
  gsap.registerPlugin(ScrollTrigger);

  // Prevent flash of unstyled content before animation loads
  gsap.set('[text-split]', { opacity: 1 });

  // Split text into words and characters, wrapping them in span tags
  document.querySelectorAll('[text-split]').forEach((el) => {
    new SplitType(el, {
      types: 'words, chars',
      tagName: 'span',
    });
  });

  // Slide words up animation
  document.querySelectorAll('[words-slide-up]').forEach((el) => {
    let tl = gsap.timeline({ paused: true });
    tl.from(el.querySelectorAll('.word'), {
      opacity: 0,
      yPercent: 100,
      duration: 0.7,
      ease: 'back.out(2)',
      stagger: { amount: 0.5 },
    });
    createScrollTrigger(el, tl);
  });
  
  // Slide letters up animation
  document.querySelectorAll('[letters-slide-up]').forEach((el) => {
    let tl = gsap.timeline({ paused: true });
    tl.from(el.querySelectorAll('.char'), {
      yPercent: 100,
      duration: 0.2,
      ease: 'power1.out',
      stagger: { amount: 0.6 },
    });
    createScrollTrigger(el, tl);
  });

  // Fade in letters animation
  document.querySelectorAll('[letters-fade-in]').forEach((el) => {
    let tl = gsap.timeline({ paused: true });
    tl.from(el.querySelectorAll('.char'), {
      opacity: 0,
      duration: 0.2,
      ease: 'power1.out',
      stagger: { amount: 0.8 },
    });
    createScrollTrigger(el, tl);
  });
  
  // !important
  // Function to create scroll-triggered animations
  function createScrollTrigger(triggerElement, timeline) {
    ScrollTrigger.create({
      trigger: triggerElement,
      // When element enters viewport from bottom
      start: 'top bottom',
      onLeaveBack: () => {
        // Reset animation when scrolled past
        timeline.progress(0).pause();
      },
    });
    ScrollTrigger.create({
      trigger: triggerElement,
      // Start animation when element is 80% in viewport
      start: 'top bottom',
      onEnter: () => timeline.play(),
    });
  }
})


