/* =============================================
   IRON CORE FITNESS – script.js
   Smooth Scroll Reveal + Navbar + UI Effects
   ============================================= */

document.addEventListener("DOMContentLoaded", () => {

  /* ===== NAVBAR SCROLL ===== */
  const navbar = document.getElementById("navbar");
  const scrollThreshold = 60;

  const handleNavScroll = () => {
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleNavScroll, { passive: true });

  /* ===== HAMBURGER MENU ===== */
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
    document.body.style.overflow = navLinks.classList.contains("open") ? "hidden" : "";
  });

  // Close menu on link click
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("open");
      navLinks.classList.remove("open");
      document.body.style.overflow = "";
    });
  });

  /* ===== SCROLL REVEAL ===== */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Staggered delay based on sibling index
          const siblings = [...entry.target.parentElement.querySelectorAll(".reveal")];
          const idx = siblings.indexOf(entry.target);
          const delay = Math.min(idx * 80, 400);
          setTimeout(() => {
            entry.target.classList.add("visible");
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  document.querySelectorAll(".reveal").forEach((el) => {
    revealObserver.observe(el);
  });

  /* ===== SMOOTH SCROLL FOR ANCHOR LINKS ===== */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (targetId === "#") return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navHeight = navbar.offsetHeight;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight - 10;
        window.scrollTo({ top: targetTop, behavior: "smooth" });
      }
    });
  });

  /* ===== STICKY CTA VISIBILITY ===== */
  const stickyCta = document.getElementById("stickyCta");
  const heroSection = document.getElementById("home");

  const stickyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (stickyCta) {
          if (!entry.isIntersecting) {
            stickyCta.style.display = "block";
          } else {
            stickyCta.style.display = "none";
          }
        }
      });
    },
    { threshold: 0.2 }
  );

  if (heroSection) stickyObserver.observe(heroSection);

  /* ===== PLAN CARD HOVER GLOW ===== */
  document.querySelectorAll(".plan-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty("--mouse-x", `${x}%`);
      card.style.setProperty("--mouse-y", `${y}%`);
    });
  });

  /* ===== WHY CARD TILT EFFECT ===== */
  document.querySelectorAll(".why-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `translateY(-5px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  /* ===== ACTIVE NAV HIGHLIGHT ===== */
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-links a");

  const activeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navItems.forEach((a) => {
            a.style.color = "";
            if (a.getAttribute("href") === `#${id}`) {
              a.style.color = "var(--neon)";
            }
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach((s) => activeObserver.observe(s));

  /* ===== COUNTER ANIMATION FOR HERO STATS ===== */
  function animateCounter(el, target, suffix = "") {
    const duration = 1800;
    const start = performance.now();
    const isPercent = suffix === "%";

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * ease);
      el.textContent = current + suffix;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const statNums = document.querySelectorAll(".stat-num");
  let countersStarted = false;

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersStarted) {
          countersStarted = true;
          const targets = [500, 5, 3, 100];
          const suffixes = ["+", "+", "", "%"];
          statNums.forEach((el, i) => {
            animateCounter(el, targets[i], suffixes[i]);
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  const heroStats = document.querySelector(".hero-stats");
  if (heroStats) counterObserver.observe(heroStats);

  /* ===== WHATSAPP FLOAT TOOLTIP ===== */
  const waFloat = document.querySelector(".whatsapp-float");
  if (waFloat) {
    const tooltip = document.createElement("div");
    tooltip.textContent = "Chat with us!";
    tooltip.style.cssText = `
      position: absolute;
      right: 70px;
      background: #25D366;
      color: #fff;
      font-family: 'Poppins', sans-serif;
      font-size: 0.78rem;
      font-weight: 600;
      padding: 0.4rem 0.9rem;
      border-radius: 30px;
      white-space: nowrap;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.3s;
    `;
    waFloat.style.position = "fixed";
    waFloat.appendChild(tooltip);

    setTimeout(() => {
      tooltip.style.opacity = "1";
      setTimeout(() => { tooltip.style.opacity = "0"; }, 3000);
    }, 2500);

    waFloat.addEventListener("mouseenter", () => { tooltip.style.opacity = "1"; });
    waFloat.addEventListener("mouseleave", () => { tooltip.style.opacity = "0"; });
  }

  /* ===== PAGE LOAD ANIMATION ===== */
  document.body.style.opacity = "0";
  document.body.style.transition = "opacity 0.5s ease";
  window.addEventListener("load", () => {
    document.body.style.opacity = "1";

    // Animate hero elements on load
    const heroEls = document.querySelectorAll(".hero-content .reveal");
    heroEls.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add("visible");
      }, 200 + i * 150);
    });
  });

  console.log("🏋️ Iron Core Fitness Website Loaded Successfully!");
});
