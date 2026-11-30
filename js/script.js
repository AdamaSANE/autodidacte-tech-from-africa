document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("applicationForm");
  const modal = document.getElementById("successModal");
  const closeBtn = document.querySelector(".close-btn");
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-navigation");
  const heroQuote = document.querySelector(".hero-quote");
  const heroQuoteWindow = document.querySelector(".hero-quote-window");
  const heroQuoteText = document.querySelector(".hero-quote-text");

  if (
    heroQuote instanceof HTMLElement &&
    heroQuoteWindow instanceof HTMLElement &&
    heroQuoteText instanceof HTMLElement
  ) {
    const proverbs = [
      "« Seul, on va plus vite ; ensemble, on va plus loin. »",
      "« L'arbre qui tombe fait plus de bruit que la forêt qui pousse. »",
      "« Un seul doigt ne peut pas laver le visage. »",
      "« La pluie ne tombe pas sur un seul toit. »",
      "« Quand les racines sont profondes, il n'y a pas de raison de craindre le vent. »",
    ];
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );

    if (!reducedMotion.matches) {
      let proverbIndex = 0;
      let animation;

      const startScrolling = function () {
        if (shouldPause()) {
          return;
        }

        const viewportWidth = heroQuoteWindow.clientWidth;
        const entryDuration = 1000;
        const readingDuration = 10000;
        const exitDuration = 1000;
        const totalDuration =
          entryDuration + readingDuration + exitDuration;
        const readingStarts = entryDuration / totalDuration;
        const readingEnds =
          (entryDuration + readingDuration) / totalDuration;
        const startX = -viewportWidth;
        const endX = viewportWidth;

        heroQuoteText.style.transform = `translate(${startX}px, -50%)`;

        animation = heroQuoteText.animate(
          [
            {
              transform: `translate(${startX}px, -50%)`,
              opacity: 0,
              offset: 0,
              easing: "ease-out",
            },
            {
              transform: "translate(0, -50%)",
              opacity: 1,
              offset: readingStarts,
            },
            {
              transform: "translate(0, -50%)",
              opacity: 1,
              offset: readingEnds,
              easing: "ease-in",
            },
            {
              transform: `translate(${endX}px, -50%)`,
              opacity: 0,
              offset: 1,
            },
          ],
          {
            duration: totalDuration,
            fill: "forwards",
          },
        );

        animation.onfinish = function () {
          animation.cancel();
          animation = undefined;
          proverbIndex = (proverbIndex + 1) % proverbs.length;
          heroQuoteText.textContent = proverbs[proverbIndex];
          startScrolling();
        };
      };

      const shouldPause = function () {
        return (
          document.hidden ||
          heroQuote.matches(":hover") ||
          heroQuote.contains(document.activeElement)
        );
      };

      const updateScrolling = function () {
        if (shouldPause()) {
          if (animation && animation.playState === "running") {
            animation.pause();
          }
          return;
        }

        if (animation && animation.playState === "paused") {
          animation.play();
        } else if (!animation) {
          startScrolling();
        }
      };

      heroQuote.addEventListener("mouseenter", updateScrolling);
      heroQuote.addEventListener("mouseleave", updateScrolling);
      heroQuote.addEventListener("focusin", updateScrolling);
      heroQuote.addEventListener("focusout", updateScrolling);
      document.addEventListener("visibilitychange", updateScrolling);
      updateScrolling();
    }
  }

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navigation.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen
          ? "Fermer le menu de navigation"
          : "Ouvrir le menu de navigation",
      );
      menuToggle.innerHTML = `<i class="fas fa-${isOpen ? "xmark" : "bars"}" aria-hidden="true"></i>`;
    });

    navigation.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navigation.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Ouvrir le menu de navigation");
        menuToggle.innerHTML =
          '<i class="fas fa-bars" aria-hidden="true"></i>';
      });
    });
  }

  // Écoute de la soumission du formulaire
  if (!(form instanceof HTMLFormElement) || !modal || !closeBtn) {
    return;
  }

  const applicationForm = form;
  const commitment = document.getElementById("commitment");

  applicationForm.addEventListener("submit", function (event) {
    event.preventDefault(); // Empêche le rechargement de la page

    // Vérification basique supplémentaire si besoin (le HTML5 'required' fait le gros du travail)
    if (commitment instanceof HTMLInputElement && commitment.checked) {
      // Affichage de la modale de confirmation
      modal.style.display = "block";
      modal.setAttribute("aria-hidden", "false");

      // Réinitialisation du formulaire
      applicationForm.reset();
    }
  });

  // Fermeture de la modale au clic sur la croix
  closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
  });

  // Fermeture de la modale au clic en dehors de celle-ci
  window.addEventListener("click", function (event) {
    if (event.target == modal) {
      modal.style.display = "none";
      modal.setAttribute("aria-hidden", "true");
    }
  });

  window.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal.style.display === "block") {
      modal.style.display = "none";
      modal.setAttribute("aria-hidden", "true");
    }
  });
});
