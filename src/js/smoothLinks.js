gsap.registerPlugin(ScrollTrigger, ScrollToOptions);

document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      // Prevent default jump
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        gsap.to(window, {
          duration: 1,
          scrollTo: {
            y: target,
            offsetY: 80,  // adjust for fixed header height if any
          },
          ease: "power2.inOut"
        });
      }
    });
  });

  // Other scroll-triggered animations below...
});