/* ============================================================
   PT PURNA KARYA ABADI — interactions
   ============================================================ */

(function () {
  "use strict";

  const root = document.documentElement;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.getElementById("siteHeader");
  const progress = document.getElementById("scrollProgress");
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const year = document.getElementById("year");
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const heroSection = document.getElementById("beranda");
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  function clearActiveNav() {
    navLinks.forEach(function (link) {
      link.classList.remove("is-active");
      link.removeAttribute("aria-current");
    });
  }

  /* ---------- scroll: header + progress ---------- */
  let scrollTicking = false;

  function updateScrollUI() {
    const y = window.scrollY || window.pageYOffset;
    header.classList.toggle("is-scrolled", y > 20);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(y / max, 1) : 0;
      progress.style.width = (ratio * 100).toFixed(2) + "%";
    }

    if (heroSection && y < heroSection.offsetHeight * 0.72) {
      clearActiveNav();
    }

    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (!scrollTicking) {
        window.requestAnimationFrame(updateScrollUI);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  updateScrollUI();

  /* ---------- mobile menu ---------- */
  let menuOpen = false;
  let lastFocused = null;

  function getFocusable() {
    if (!mobileMenu) return [];
    return [
      menuToggle,
      ...Array.from(mobileMenu.querySelectorAll("a[href], button:not([disabled])"))
    ].filter((el) => el && el.offsetParent !== null);
  }

  function openMenu() {
    if (!mobileMenu || !menuToggle) return;
    menuOpen = true;
    lastFocused = document.activeElement;
    mobileMenu.inert = false;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Tutup menu");
    document.body.classList.add("menu-open");

    const first = mobileMenu.querySelector("a[href]");
    if (first) {
      window.setTimeout(function () {
        first.focus({ preventScroll: true });
      }, 80);
    }
  }

  function closeMenu(restoreFocus) {
    if (!mobileMenu || !menuToggle) return;
    menuOpen = false;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    mobileMenu.inert = true;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Buka menu");
    document.body.classList.remove("menu-open");

    if (restoreFocus !== false) {
      const target = lastFocused && lastFocused.focus ? lastFocused : menuToggle;
      target.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      if (menuOpen) closeMenu();
      else openMenu();
    });

    mobileMenu.querySelectorAll("a[href]").forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (!menuOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 1100 && menuOpen) closeMenu(false);
    });
  }

  /* ---------- active navigation ---------- */
  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      const active = link.dataset.nav === id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActiveNav(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -54% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      navObserver.observe(section);
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setActiveNav(link.dataset.nav);
    });
  });

  /* ---------- reveal on scroll ---------- */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -7% 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  /* ---------- contact form (mailto, no backend) ---------- */
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get("nama") || "").trim();
      const company = String(data.get("perusahaan") || "").trim();
      const email = String(data.get("email") || "").trim();
      const need = String(data.get("kebutuhan") || "").trim();
      const message = String(data.get("pesan") || "").trim();

      const subject = "Permintaan " + need + " — " + (company || name);
      const body = [
        "Halo PT Purna Karya Abadi,",
        "",
        "Saya " + name + (company ? " dari " + company : "") + ".",
        "Email: " + email,
        "Kebutuhan: " + need,
        "",
        message,
        "",
        "Mohon ditindaklanjuti. Terima kasih."
      ].join("\n");

      if (formStatus) formStatus.textContent = "Membuka aplikasi email…";

      window.location.href =
        "mailto:ptpurnakaryaabadi@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

      window.setTimeout(function () {
        if (formStatus) {
          formStatus.textContent =
            "Jika aplikasi email tidak terbuka, kirim langsung ke ptpurnakaryaabadi@gmail.com.";
        }
      }, 1000);
    });
  }

  /* ---------- year ---------- */
  if (year) year.textContent = String(new Date().getFullYear());
})();
