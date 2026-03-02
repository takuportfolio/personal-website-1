// This is the best for this website
// Services section
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", () => {
  const items = gsap.utils.toArray(".services-and-processes__list-item");

  items.forEach((item) => {
    gsap.fromTo(item,
      { autoAlpha: 0, y: 50 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: item,
          start: "top 80%", // when the item enters the viewport
          end: "top 50%",   // stop animation midway
          toggleActions: "play none none reverse",
        }
      }
    );
  });

  // Footer animation
  const hugeText = gsap.utils.toArray(".huge-text-container");

  hugeText.forEach((item) => {
    gsap.fromTo(item,
      { autoAlpha: 0, y: 50 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: item,
          start: "top 80%", // when the item enters the viewport
          end: "top 50%",   // stop animation midway
          toggleActions: "play none none reverse",
        }
      }
    );
  });
});
