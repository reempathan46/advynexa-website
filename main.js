
document.addEventListener("DOMContentLoaded", () => {

  /* =========================================
     01. MOBILE NAVIGATION
  ========================================= */

  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (toggle && nav) {

    const closeMenu = () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    };

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
      if (
        nav.classList.contains("open") &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 760) closeMenu();
    });

  }


  /* =========================================
     02. SERVICES DROPDOWN
  ========================================= */

  const dropdown = document.querySelector(".nav-dropdown");
  const trigger = document.querySelector(".dropdown-trigger");

  if (dropdown && trigger) {

    trigger.addEventListener("click", event => {
      event.stopPropagation();

      const isOpen = dropdown.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", event => {
      if (!dropdown.contains(event.target)) {
        dropdown.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        dropdown.classList.remove("open");
        trigger.setAttribute("aria-expanded", "false");
      }
    });

  }


  /* =========================================
     03. AUTOMATIC COPYRIGHT YEAR
  ========================================= */

  document.querySelectorAll("#year").forEach(element => {
    element.textContent = new Date().getFullYear();
  });


  /* =========================================
     04. SCROLL REVEAL ANIMATIONS
  ========================================= */

  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -30px 0px"
      }
    );

    revealElements.forEach(element => observer.observe(element));

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }

  /* =========================================
     05. CONTACT FORM
     FormSubmit handles form submission.
     No mailto handler is required.
  ========================================= */

});
