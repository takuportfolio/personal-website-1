const menu = document.getElementById('fullscreenMenu');
const links = menu.querySelectorAll('.fullscreen-menu__links li');
const toggleButton = document.getElementById('menu-toggle');
const body = document.querySelector('body');

// Use a single variable to manage the animation state.
let isAnimating = false;

function openFullscreenMenu() {
  if (isAnimating || menu.classList.contains('active')) return;
  isAnimating = true;

  // Add the active class to show the menu
  menu.classList.add('active');
  openMenu();


  // Animate the menu fading in and sliding up
  gsap.to(menu, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: 'power4.out',
    onStart: () => {
      gsap.set(menu, { y: 50 }); // start offset
    },
    onComplete: () => {
      // Animate links in with stagger
      gsap.to(links, {
        opacity: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.5,
        ease: 'power2.out',
        onComplete: () => {
          isAnimating = false;
        }
      });
    }
  });
}

function closeFullscreenMenu() {
  if (isAnimating || !menu.classList.contains('active')) return;
  isAnimating = true;

  closeMenu();

  // Animate links out
  gsap.to(links, {
    opacity: 0,
    y: 20,
    stagger: 0.1,
    duration: 0.4,
    ease: 'power2.in'
  });

  // Animate menu fading out and sliding down after links
  gsap.to(menu, {
    opacity: 0,
    y: 50,
    duration: 0.8,
    delay: 0.2,
    ease: 'power4.in',
    onComplete: () => {
      menu.classList.remove('active');
      isAnimating = false;
    }
  });
}

// Event listeners
toggleButton.addEventListener('click', () => {
  if (menu.classList.contains('active')) {
    closeFullscreenMenu();
    // closeMenu()
  } else {
    openFullscreenMenu();
    // openMenu();
  }
});

// Close Full screen menu when you click on link
const navLinks = menu.querySelectorAll('.fullscreen-menu__links a');
navLinks.forEach(link => {
  link.addEventListener('click', closeFullscreenMenu);
});

// Close Full screen menu when clicking on the body
body.addEventListener('click', closeFullscreenMenu);


// Add toggle transform
const menuToggle = document.getElementById("menu-toggle");
const ctaWrapper = document.querySelector(".cta-wrapper");

function openMenu() {
  menuToggle.classList.add("active");
  ctaWrapper.classList.add("active");
}

function closeMenu() {
  menuToggle.classList.remove("active");
  ctaWrapper.classList.remove("active");
}

// menuToggle.addEventListener("click", () => {
//   if (menuToggle.classList.contains("active")) {
//     closeMenu();
//   } else {
//     openMenu();
//   }
// });


