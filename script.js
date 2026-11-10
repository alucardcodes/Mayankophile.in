const preloader = document.querySelector(".preloader");

if (preloader) {
  const startedAt = performance.now();
  let dismissed = false;
  let fallbackTimeout;

  const dismiss = () => {
    if (dismissed) return;
    dismissed = true;
    window.clearTimeout(fallbackTimeout);
    const remainingTime = Math.max(0, 120 - (performance.now() - startedAt));
    window.setTimeout(() => {
      document.documentElement.classList.add("is-loaded");
    }, remainingTime);
  };

  if (document.readyState === "complete") {
    dismiss();
  } else {
    window.addEventListener("load", dismiss, { once: true });
    fallbackTimeout = window.setTimeout(dismiss, 330);
  }
}

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  const revealElements = document.querySelectorAll(
    ".section-heading, .project-card, .about-label, .about-copy, .about-stamp, .skills-grid li, .contact-section > div"
  );
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -32px 0px" }
  );

  document.querySelectorAll(".project-grid, .skills-grid").forEach((group) => {
    group.querySelectorAll(":scope > *").forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${index * 80}ms`);
    });
  });

  revealElements.forEach((element) => {
    element.classList.add("scroll-reveal");
    revealObserver.observe(element);
  });
}

const header = document.querySelector(".site-header");
const progress = document.querySelector(".scroll-progress span");
const hero = document.querySelector(".hero");
const parallaxElements = hero
  ? [
      { element: hero.querySelector(".portrait-card"), speed: -0.08 },
      { element: hero.querySelector(".spark-one"), speed: -0.14 },
      { element: hero.querySelector(".spark-two"), speed: 0.1 },
    ].filter(({ element }) => element)
  : [];

let previousScrollY = window.scrollY;
let scrollUpdatePending = false;

const updateScrollEffects = () => {
  const currentScrollY = window.scrollY;
  const scrollableHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progressRatio =
    scrollableHeight > 0
      ? Math.min(1, Math.max(0, currentScrollY / scrollableHeight))
      : 0;

  progress?.style.setProperty("transform", `scaleX(${progressRatio})`);
  header?.classList.toggle("is-scrolled", currentScrollY > 80);

  if (header) {
    if (
      prefersReducedMotion ||
      currentScrollY < 120 ||
      currentScrollY < previousScrollY
    ) {
      header.classList.remove("is-hidden");
    } else if (currentScrollY > previousScrollY) {
      header.classList.add("is-hidden");
    }
  }

  if (!prefersReducedMotion && hero && parallaxElements.length > 0) {
    const heroOffset = currentScrollY - hero.offsetTop;
    parallaxElements.forEach(({ element, speed }) => {
      const offset = Math.max(-28, Math.min(28, heroOffset * speed));
      element.style.setProperty("--parallax-y", `${offset}px`);
    });
  }

  previousScrollY = currentScrollY;
  scrollUpdatePending = false;
};

window.addEventListener(
  "scroll",
  () => {
    if (scrollUpdatePending) return;
    scrollUpdatePending = true;
    window.requestAnimationFrame(updateScrollEffects);
  },
  { passive: true }
);
updateScrollEffects();

if ("IntersectionObserver" in window) {
  const sectionLinks = new Map(
    [...document.querySelectorAll('nav a[href^="#"]')].map((link) => [
      link.getAttribute("href").slice(1),
      link,
    ])
  );
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        sectionLinks.forEach((link) => {
          link.removeAttribute("aria-current");
        });
        sectionLinks.get(entry.target.id)?.setAttribute("aria-current", "location");
      });
    },
    { rootMargin: "-30% 0px -35% 0px" }
  );

  document.querySelectorAll("main section[id]").forEach((section) => {
    sectionObserver.observe(section);
  });
}
