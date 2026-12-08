const PALETTE_KEY = "ciscsr-palette";
const paletteCopy = {
  pt: { label: "Cores", hint: "Trocar as cores do hero e do mapa" },
  en: { label: "Colors", hint: "Swap the hero and map colors" },
  fr: { label: "Couleurs", hint: "Inverser les couleurs du bandeau et de la carte" },
  ar: { label: "الألوان", hint: "تبديل لوني الترويسة والخريطة" },
};

function paletteLocale() {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl && paletteCopy[fromUrl]) {
    return fromUrl;
  }
  try {
    const stored = localStorage.getItem("ciscsr-lang");
    if (stored && paletteCopy[stored]) {
      return stored;
    }
  } catch (err) {
    /* ignore */
  }
  return document.documentElement.lang || "pt";
}

function paletteText(locale) {
  return paletteCopy[locale] || paletteCopy.pt;
}

function setPalette(swapped) {
  if (swapped) {
    document.documentElement.setAttribute("data-palette", "swapped");
  } else {
    document.documentElement.removeAttribute("data-palette");
  }
  try {
    if (swapped) {
      localStorage.setItem(PALETTE_KEY, "swapped");
    } else {
      localStorage.removeItem(PALETTE_KEY);
    }
  } catch (err) {
    /* ignore */
  }
  const toggle = document.querySelector(".palette-toggle");
  if (toggle) {
    toggle.setAttribute("aria-pressed", String(swapped));
  }
}

function buildPaletteToggle() {
  const toggle = document.createElement("button");
  toggle.type = "button";
  toggle.className = "palette-toggle";
  const swapped = document.documentElement.getAttribute("data-palette") === "swapped";
  toggle.setAttribute("aria-pressed", String(swapped));
  toggle.innerHTML = '<span class="palette-swatches" aria-hidden="true"><span></span><span></span></span><span class="palette-toggle-label"></span>';

  function paintLabel(locale) {
    const copy = paletteText(locale);
    toggle.setAttribute("aria-label", copy.hint);
    toggle.title = copy.hint;
    toggle.querySelector(".palette-toggle-label").textContent = copy.label;
  }

  paintLabel(paletteLocale());
  toggle.addEventListener("click", () => {
    setPalette(document.documentElement.getAttribute("data-palette") !== "swapped");
  });
  document.body.appendChild(toggle);
  document.addEventListener("localechange", (event) => {
    paintLabel(event.detail && event.detail.locale);
  });
}

buildPaletteToggle();

const button = document.querySelector(".menu-button");
const nav = document.querySelector(".main-nav");

function setMenuOpen(open) {
  if (!button || !nav) {
    return;
  }
  nav.classList.toggle("open", open);
  button.setAttribute("aria-expanded", String(open));
}

if (button && nav) {
  button.addEventListener("click", () => {
    setMenuOpen(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenuOpen(false);
    }
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("open")) {
      return;
    }
    if (nav.contains(event.target) || button.contains(event.target)) {
      return;
    }
    setMenuOpen(false);
  });
}
