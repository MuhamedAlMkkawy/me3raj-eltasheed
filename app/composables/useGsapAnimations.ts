import { onMounted, onBeforeUnmount, nextTick } from "vue";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useGsapAnimations() {
  let ctx: gsap.Context | null = null;
  let timer: ReturnType<typeof setTimeout> | null = null;

  onMounted(async () => {
    if (!import.meta.client) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    await nextTick();
    gsap.registerPlugin(ScrollTrigger);

    timer = setTimeout(() => {
      ctx = gsap.context(() => {
        // 1. Hero section staggered timeline
        const heroTl = gsap.timeline({
          defaults: { ease: "power3.out", clearProps: "transform,opacity" },
        });
        const kicker = document.querySelector(".kicker");
        const heroTitle = document.querySelector("h1");
        const heroLead = document.querySelector(".hero-lead");
        const heroSvg = document.querySelector(".hero-blueprint-svg");

        if (kicker) heroTl.from(kicker, { y: 16, opacity: 0, duration: 0.45 });
        if (heroTitle) heroTl.from(heroTitle, { y: 22, opacity: 0, duration: 0.65 }, kicker ? "-=0.25" : 0);
        if (heroLead) heroTl.from(heroLead, { y: 16, opacity: 0, duration: 0.55 }, "-=0.35");
        if (heroSvg) heroTl.from(heroSvg, { scale: 0.93, y: 14, opacity: 0, duration: 0.75 }, "-=0.45");

        // 2. Per-section tailored animations (skip hero)
        const sections = Array.from(
          document.querySelectorAll("main section, .about-page section, .contact-page section")
        ).slice(1);

        sections.forEach((sec, index) => {
          const heading = sec.querySelector("h2");
          const cards = sec.querySelectorAll(".project-card, .service-sheet, .channel, .grid > div, .grid > article");

          if (heading) {
            gsap.fromTo(
              heading,
              { x: index % 2 === 0 ? 28 : -28, opacity: 0 },
              {
                x: 0,
                opacity: 1,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: sec,
                  start: "top 90%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }

          if (cards.length > 1) {
            const unownedCards = Array.from(cards).filter(
              (el) => !el.hasAttribute("data-process-step") && !el.classList.contains("reveal-item")
            );
            if (unownedCards.length) {
              gsap.fromTo(
                unownedCards,
                { y: 26, scale: 0.97, opacity: 0 },
                {
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  duration: 0.55,
                  stagger: 0.08,
                  ease: "power2.out",
                  clearProps: "transform",
                  scrollTrigger: {
                    trigger: sec,
                    start: "top 88%",
                    toggleActions: "play none none reverse",
                  },
                }
              );
            }
          } else {
            gsap.fromTo(
              sec,
              { y: 24, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: "power2.out",
                clearProps: "transform",
                scrollTrigger: {
                  trigger: sec,
                  start: "top 90%",
                  toggleActions: "play none none reverse",
                },
              }
            );
          }
        });

        ScrollTrigger.refresh();
      });
    }, 120);
  });

  onBeforeUnmount(() => {
    if (timer) clearTimeout(timer);
    ctx?.revert();
    ctx = null;
  });
}
