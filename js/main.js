/* =========================================================
   Cunha Consultoria — comportamento do site
   ========================================================= */

/* >>> CONFIGURAÇÃO: troque pelo seu número (formato internacional,
       só dígitos: 55 + DDD + número). Usado no formulário. <<< */
const WHATSAPP_NUMBER = "5521998613487";

document.addEventListener("DOMContentLoaded", () => {
  setCurrentYear();
  setupHeaderState();
  setupMobileMenu();
  setupScrollReveal();
  setupActiveNav();
  setupContactForm();
  setupScrollProgress();
  setupHeroMotion();
  setupCounters();
  setupTiltCards();
  setupMagneticButtons();
});

/* ---------- Ano no rodapé ---------- */
function setCurrentYear() {
  const el = document.getElementById("ano");
  if (el) el.textContent = String(new Date().getFullYear());
}

/* ---------- Sombra/borda do cabeçalho ao rolar ---------- */
function setupHeaderState() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- Menu mobile ---------- */
function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("menu");
  if (!toggle || !nav) return;

  const close = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    nav.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  const open = () => {
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fechar menu");
    nav.classList.add("is-open");
    document.body.style.overflow = "hidden";
  };

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    isOpen ? close() : open();
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", close);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      close();
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 760) close();
  });
}

/* ---------- Revelação de elementos ao rolar ---------- */
function setupScrollReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  items.forEach((item) => observer.observe(item));
}

/* ---------- Destaque do link ativo no menu ---------- */
function setupActiveNav() {
  const links = Array.from(document.querySelectorAll('.site-nav a[href^="#"]'))
    .filter((link) => link.getAttribute("href").length > 1);
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (!sections.length || !("IntersectionObserver" in window)) return;

  const setActive = (id) => {
    links.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ---------- Utilidades de movimento ---------- */
const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const hasFinePointer = () =>
  window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Barra de progresso da rolagem ---------- */
function setupScrollProgress() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;

  let frame = 0;
  const update = () => {
    frame = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
  };
  const request = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  update();
  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request, { passive: true });
}

/* ---------- Hero: palavras, brilho e paralaxe ---------- */
function setupHeroMotion() {
  const hero = document.querySelector(".hero");
  const title = document.getElementById("hero-title");
  const inner = document.querySelector(".hero-inner");
  if (!hero) return;

  const reduced = prefersReducedMotion();

  // Revelação palavra por palavra
  if (title && !reduced) {
    const splitNode = (node) => {
      Array.from(node.childNodes).forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const fragment = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) {
              fragment.appendChild(document.createTextNode(part));
              return;
            }
            const word = document.createElement("span");
            word.className = "word";
            const wordInner = document.createElement("span");
            wordInner.className = "word-inner";
            wordInner.textContent = part;
            word.appendChild(wordInner);
            fragment.appendChild(word);
          });
          child.replaceWith(fragment);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          splitNode(child);
        }
      });
    };

    splitNode(title);
    title.querySelectorAll(".word-inner").forEach((word, index) => {
      word.style.setProperty("--d", `${140 + index * 70}ms`);
    });
  }

  // Brilho que acompanha o mouse
  if (!reduced && hasFinePointer()) {
    let frame = 0;
    hero.addEventListener(
      "pointermove",
      (event) => {
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const rect = hero.getBoundingClientRect();
          const x = ((event.clientX - rect.left) / rect.width) * 100;
          const y = ((event.clientY - rect.top) / rect.height) * 100;
          hero.style.setProperty("--mx", `${x.toFixed(1)}%`);
          hero.style.setProperty("--my", `${y.toFixed(1)}%`);
        });
      },
      { passive: true }
    );
  }

  // Paralaxe suave do conteúdo ao rolar
  if (inner && !reduced) {
    let frame = 0;
    const update = () => {
      frame = 0;
      const height = hero.offsetHeight || 1;
      const progress = Math.min(Math.max(window.scrollY / height, 0), 1);
      inner.style.transform = `translate3d(0, ${(progress * 30).toFixed(1)}px, 0)`;
      inner.style.opacity = String(1 - progress * 0.5);
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!frame) frame = requestAnimationFrame(update);
      },
      { passive: true }
    );
    update();
  }
}

/* ---------- Contadores das estatísticas ---------- */
function setupCounters() {
  const values = document.querySelectorAll(".stat dd");
  if (!values.length) return;
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;

  const animate = (element) => {
    const match = element.textContent.trim().match(/^(\d+)(.*)$/);
    if (!match) return;
    const target = Number(match[1]);
    const suffix = match[2];
    const duration = 1200;
    const start = performance.now();

    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      element.textContent = `${Math.round(target * eased)}${suffix}`;
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.7 }
  );

  values.forEach((value) => observer.observe(value));
}

/* ---------- Tilt 3D nos cards de projeto ---------- */
function setupTiltCards() {
  if (prefersReducedMotion() || !hasFinePointer()) return;

  document.querySelectorAll(".project-card").forEach((card) => {
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    const apply = () => {
      frame = 0;
      const rect = card.getBoundingClientRect();
      const x = (pointerX - rect.left) / rect.width - 0.5;
      const y = (pointerY - rect.top) / rect.height - 0.5;
      card.style.transform =
        `perspective(950px) rotateX(${(-y * 3).toFixed(2)}deg) ` +
        `rotateY(${(x * 3).toFixed(2)}deg) translateY(-4px)`;
    };

    card.addEventListener(
      "pointermove",
      (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!frame) frame = requestAnimationFrame(apply);
      },
      { passive: true }
    );

    card.addEventListener("pointerleave", () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      card.style.transform = "";
    });
  });
}

/* ---------- Botões magnéticos ---------- */
function setupMagneticButtons() {
  if (prefersReducedMotion() || !hasFinePointer()) return;

  document.querySelectorAll(".btn, .nav-cta").forEach((button) => {
    button.addEventListener(
      "pointermove",
      (event) => {
        const rect = button.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        button.style.transform = `translate(${(x * 7).toFixed(1)}px, ${(y * 5).toFixed(1)}px)`;
      },
      { passive: true }
    );

    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}
function setupContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const status = document.getElementById("form-status");

  const markError = (field, hasError) => {
    field.closest(".field")?.classList.toggle("has-error", hasError);
    field.setAttribute("aria-invalid", hasError ? "true" : "false");
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (status) {
      status.textContent = "";
      status.classList.remove("is-error");
    }

    const nome = form.elements.nome;
    const email = form.elements.email;
    const assunto = form.elements.assunto;
    const mensagem = form.elements.mensagem;

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
    let firstInvalid = null;

    if (!nome.value.trim()) { markError(nome, true); firstInvalid ||= nome; } else markError(nome, false);
    if (!emailOk) { markError(email, true); firstInvalid ||= email; } else markError(email, false);
    if (!mensagem.value.trim() || mensagem.value.trim().length < 5) {
      markError(mensagem, true);
      firstInvalid ||= mensagem;
    } else markError(mensagem, false);

    if (firstInvalid) {
      firstInvalid.focus();
      if (status) {
        status.textContent = "Confira os campos destacados para continuar.";
        status.classList.add("is-error");
      }
      return;
    }

    const texto = [
      "Olá! Vim pelo site.",
      `Nome: ${nome.value.trim()}`,
      `E-mail: ${email.value.trim()}`,
      `Assunto: ${assunto.value}`,
      `Mensagem: ${mensagem.value.trim()}`,
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
    const win = window.open(url, "_blank", "noopener");

    if (!win) {
      if (status) {
        status.innerHTML =
          'Não foi possível abrir o WhatsApp automaticamente. ' +
          `<a href="${url}" target="_blank" rel="noopener"><u>Clique aqui para enviar</u></a>.`;
      }
      return;
    }

    if (status) status.textContent = "Abrindo o WhatsApp com a sua mensagem…";
    form.reset();
    form.querySelectorAll(".field").forEach((f) => f.classList.remove("has-error"));
  });

  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      if (field.closest(".field")?.classList.contains("has-error")) {
        markError(field, false);
      }
    });
  });
}
