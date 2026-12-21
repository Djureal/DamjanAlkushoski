/* =========================================================
   PORTFOLIO — main.js (Vanilla JavaScript)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Header: blur ефект при скролање ---------- */
  const header = document.getElementById("header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- 2. Мобилно мени ---------- */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("nav");

  const closeNav = () => {
    nav.classList.remove("open");
    navToggle.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    navToggle.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));

  /* ---------- 3. Reveal анимации со IntersectionObserver ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target); // анимирај само еднаш
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    // Мало поместување (stagger) за елементите во ист grid
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      observer.observe(el);
    });
  } else {
    revealEls.forEach((el) => el.classList.add("visible")); // fallback
  }

  /* ---------- 4. Видеа што се пуштаат само на hover ---------- */
  document.querySelectorAll(".hover-video").forEach((video) => {
    video.muted = true; // осигурај дека е muted (потребно за play без интеракција)

    const card = video.closest(".card") || video;

    card.addEventListener("mouseenter", () => {
      const p = video.play();
      if (p !== undefined) p.catch(() => {}); // игнорирај блокирани play() повици
    });

    card.addEventListener("mouseleave", () => {
      video.pause();
      // Опционално: врати на почеток -> откоментирај ја следнава линија
      // video.currentTime = 0;
    });
  });

  /* ---------- 5. Тековна година во footer ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});
