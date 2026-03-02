gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll(".project-gallery__image-item");

  ScrollTrigger.create({
    // Sticky heading
    trigger: ".project-gallery__heading-wrapper", // the wrapper around your heading
    start: "top center",  // when the top of wrapper hits top of viewport
    end: "+=150vh",     // how long it stays pinned (scroll distance)
    pin: true,         // this pins the element
    // pinSpacing: true,  // adds extra space below while pinned
    scrub: 1,       // set true if you want animations synced with scroll
    onUpdate: (self) => {
      gsap.to('.project-gallery__images-grid', {
        y: `${-150 * self.progress}vh`, // This line can adjust the parallax image speed
        duration: 3.5,
        ease: 'power1.out',
      });
    },
  });
  
  // Parallax effect
  cards.forEach((card) => {
    ScrollTrigger.create({
      trigger: card,
      start: 'top bottom', // when the top of the card hits bottom of viewport
      end: 'bottom top',   // when bottom hits top
      scrub: true,
      onUpdate: (self) => {
        gsap.to(card, {
          y: `${-20 * self.progress}vh`, // adjust as needed for effect
          ease: 'power3.out',
        });
      },
    });
  });
});


// gsap.registerPlugin(ScrollTrigger);

// document.addEventListener('DOMContentLoaded', () => {
//   const cards = document.querySelectorAll(".project-gallery__image-item");
//   const headingWrapper = document.querySelector('.project-gallery__heading-wrapper');

//   // ScrollTrigger.create({
//   //   trigger: '.project-gallery__images-grid',
//   //   start: 'top top',
//   //   end: 'bottom bottom',
//   //   scrub: true,
//   // });

//   // Pin the heading in the middle of the viewport
//   ScrollTrigger.create({
//     trigger: headingWrapper,
//     start: 'top center', // when top of wrapper hits center of viewport
//     end: '+=200vh',      // scroll distance for the pin
//     pin: true,
//     pinSpacing: false,   // no extra space added
//     scrub: false,
//   });

//   // Parallax for images
//   cards.forEach((card) => {
//     ScrollTrigger.create({
//       trigger: card,
//       start: 'top bottom', // when the top of the card hits bottom of viewport
//       end: 'bottom top',   // when bottom hits top
//       scrub: true,
//       onUpdate: (self) => {
//         gsap.to(card, {
//           y: `${-3500 * self.progress}px`, // adjust as needed for effect
//           ease: 'power3.out',
//         });
//       },
//     });
//   });
// });