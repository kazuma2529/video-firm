document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;

      event.preventDefault();
      const offset = header.offsetHeight - 1;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  if (!window.gsap || !window.ScrollTrigger) {
    document.querySelectorAll(".reveal").forEach((el) => {
      el.style.opacity = "1";
      el.style.transform = "none";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".hero-lens", {
    scale: 0.38,
    opacity: 0,
    filter: "blur(18px)",
    duration: 1.45,
    ease: "power4.out",
  });

  gsap.from(".hero-copy > *", {
    y: 34,
    opacity: 0,
    duration: 0.9,
    stagger: 0.11,
    ease: "power3.out",
    delay: 0.18,
  });

  gsap.to(".lens-halo", {
    rotation: 360,
    duration: 36,
    ease: "none",
    repeat: -1,
  });

  gsap.to(".gear-left", {
    rotation: 260,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.1,
    },
  });

  gsap.to(".gear-right", {
    rotation: -300,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 1.1,
    },
  });

  gsap.to(".float-object", {
    y: () => -window.innerHeight * 1.5,
    ease: "none",
    scrollTrigger: {
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.75,
      invalidateOnRefresh: true,
    },
  });

  gsap.utils.toArray(".reveal").forEach((element) => {
    if (element.closest(".hero-copy")) return;

    gsap.from(element, {
      y: 50,
      opacity: 0,
      duration: 0.92,
      ease: "power3.out",
      scrollTrigger: {
        trigger: element,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
    });
  });

  gsap.utils.toArray(".film-divider img").forEach((ribbon, index) => {
    gsap.fromTo(
      ribbon,
      { xPercent: index % 2 === 0 ? -7 : 7 },
      {
        xPercent: index % 2 === 0 ? 7 : -7,
        ease: "none",
        scrollTrigger: {
          trigger: ribbon.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.9,
        },
      }
    );
  });
});
