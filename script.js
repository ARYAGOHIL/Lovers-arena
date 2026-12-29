document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav a").forEach(link => link.addEventListener("click", () => nav?.classList.remove("open")));
});

// Floating hearts and scroll reveal
document.addEventListener("DOMContentLoaded", () => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const hero = document.querySelector(".hero, .page-hero");
  if (hero) for (let i = 0; i < 10; i++) {
    const h = document.createElement("span");
    h.className = "heart";
    h.textContent = "♥";
    h.setAttribute("aria-hidden", "true");
    h.style.cssText = `left:${Math.random() * 95}%;font-size:${12 + Math.random() * 22}px;animation-delay:${Math.random() * 9}s`;
    hero.appendChild(h);
  }
  if (!("IntersectionObserver" in window)) return;
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("show"); seen.unobserve(e.target); }
  }));
  document.querySelectorAll(".feature-card, .event-row, .rule, .sticker-tile").forEach(el => {
    el.classList.add("reveal");
    seen.observe(el);
  });
});


// Background music button (needs music.mp3 next to this file)
document.addEventListener("DOMContentLoaded", () => {
  const music = new Audio("music.mp3");
  music.loop = true;
  music.volume = 0.35;
  music.preload = "metadata";
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "button primary";
  btn.style.cssText = "position:fixed;right:18px;bottom:18px;z-index:20;border:0;cursor:pointer";
  const store = (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} };
  const read = k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } };
  const label = () => btn.textContent = music.paused ? "♫ Play music" : "❚❚ Pause music";
  music.addEventListener("loadedmetadata", () => {
    music.currentTime = Number(read("musicTime")) || 0;
    label();
    document.body.appendChild(btn);
    if (read("musicOn") === "1") music.play().catch(() => {});
  }, { once: true });
  music.addEventListener("play", label);
  music.addEventListener("pause", label);
  btn.addEventListener("click", () => {
    if (music.paused) { store("musicOn", "1"); music.play().catch(() => {}); }
    else { store("musicOn", "0"); music.pause(); }
  });
  addEventListener("pagehide", () => store("musicTime", music.currentTime));
});
