window.addEventListener("scroll", function () {
  const parallax = document.querySelector(".parallax");
  let scrollY = window.scrollY;
  parallax.style.backgroundPositionY = -(scrollY * 1) + "px"; 
});

const parallaxHeader = document.getElementById("parallaxHeader");
window.addEventListener("scroll", () => {
let offset = window.scrollY * 1 ; 
parallaxHeader.style.transform = `translateY(${offset}px)`;
});

document.addEventListener('DOMContentLoaded', function () {

  const animatedEls = Array.from(document.querySelectorAll('.animate'));

  if (!animatedEls.length) return;
  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -16% 0px', 
    threshold: 0.12
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const el = entry.target;

      if (entry.isIntersecting) {
        el.classList.add('in-view');
        const staggerParent = el.querySelector && el.querySelector('.stagger');
        if (staggerParent) {
          const children = Array.from(staggerParent.children);
          children.forEach((c, idx) => {
            if (!c.style.getPropertyValue('--i')) c.style.setProperty('--i', idx);
            if (!c.classList.contains('animate')) c.classList.add('animate');
          });
        }

      } else {
        el.classList.remove('in-view');
        const staggerParent = el.querySelector && el.querySelector('.stagger');
        if (staggerParent) {
          Array.from(staggerParent.children).forEach(c => {
            c.classList.remove('in-view');
          });
        }
      }
    });
  }, observerOptions);
  animatedEls.forEach(el => observer.observe(el));
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
    }, 120);
  }, { passive: true });
});

