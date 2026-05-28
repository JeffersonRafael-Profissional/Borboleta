const profile = {
  brand: {
    title: "Perfil",
    subtitle: "Verificado"
  },
  title: "Primeira vez na cidade",
  location: "Mesquita, RJ - atende com local e deslocamento",
  priceLabel: "A partir de",
  price: "R$ 200",
  badges: [
    { label: "Verificado", type: "verified" },
    { label: "Online agora", type: "online" }
  ],
  gallery: [
    { label: "Foto principal", className: "photo-large" },
    { label: "Foto", className: "photo-small" },
    { label: "Foto", className: "photo-small alt" },
    { label: "+8", className: "photo-small deep" }
  ],
  summary:
    "Perfil discreto, fotos destacadas, informacoes objetivas e chamadas de contato sempre visiveis. A composicao usa bastante branco, preto, rosa intenso e pequenos indicadores de confianca.",
  details: [
    { label: "Idade", value: "24" },
    { label: "Local", value: "Sim" },
    { label: "Desloca", value: "Sim" },
    { label: "PIX", value: "Aceita" }
  ],
  preferences: ["Discricao", "Hotel", "Residencia", "Atendimento rapido", "Fotos reais"],
  mapLabel: "Mesquita - Rio de Janeiro",
  actions: [
    { label: "WhatsApp", kind: "primary", href: "#" },
    { label: "Ligar", kind: "secondary", href: "#" }
  ],
  nav: ["Inicio", "Busca", "Favoritos", "Conta"]
};

const state = {
  activePhoto: 0,
  activeNav: 0,
  favorite: false,
  contactClicks: 0
};

const app = document.querySelector("#app");

function render() {
  app.innerHTML = `
    <header class="topbar">
      <button class="icon-button" data-action="back" aria-label="Voltar">
        <span aria-hidden="true">&lt;</span>
      </button>
      <div class="brand">
        <strong>${profile.brand.title}</strong>
        <span>${profile.brand.subtitle}</span>
      </div>
      <button class="icon-button favorite-button ${state.favorite ? "is-active" : ""}" data-action="favorite" aria-label="Favoritar">
        <span aria-hidden="true">${state.favorite ? "F" : "+"}</span>
      </button>
    </header>

    <main class="page">
      ${renderGallery()}
      ${renderProfileHead()}
      ${renderActions()}
      ${renderSummary()}
      ${renderDetails()}
      ${renderPreferences()}
      ${renderLocation()}
    </main>

    ${renderBottomNav()}
    <div class="toast" role="status" aria-live="polite"></div>
  `;

  bindEvents();
}

function renderGallery() {
  const active = profile.gallery[state.activePhoto];
  const activeTheme = active.className.includes("alt")
    ? "alt"
    : active.className.includes("deep")
      ? "deep"
      : "";
  const thumbs = profile.gallery
    .slice(1)
    .map((photo, index) => {
      const photoIndex = index + 1;
      return `
        <button class="photo ${photo.className} ${state.activePhoto === photoIndex ? "is-selected" : ""}" data-photo="${photoIndex}" aria-label="Selecionar ${photo.label}">
          <span>${photo.label}</span>
        </button>
      `;
    })
    .join("");

  return `
    <section class="gallery" aria-label="Galeria de fotos">
      <button class="photo photo-large ${activeTheme} main-photo" data-photo="0" aria-label="Foto em destaque">
        <div class="photo-shine"></div>
        <span>${active.label}</span>
      </button>
      <div class="photo-strip">${thumbs}</div>
    </section>
  `;
}

function renderProfileHead() {
  const badges = profile.badges
    .map((badge) => `<span class="badge ${badge.type}">${badge.label}</span>`)
    .join("");

  return `
    <section class="profile-head">
      <div>
        <div class="status-row">${badges}</div>
        <h1>${profile.title}</h1>
        <p class="location">${profile.location}</p>
      </div>
      <div class="price-card">
        <span>${profile.priceLabel}</span>
        <strong>${profile.price}</strong>
      </div>
    </section>
  `;
}

function renderActions() {
  return `
    <section class="actions" aria-label="Contatos">
      ${profile.actions
        .map(
          (action) => `
            <a class="${action.kind}-action" data-action="contact" data-contact="${action.label}" href="${action.href}">
              ${action.label}
            </a>
          `
        )
        .join("")}
    </section>
  `;
}

function renderSummary() {
  return `
    <section class="card">
      <h2>Resumo</h2>
      <p>${profile.summary}</p>
    </section>
  `;
}

function renderDetails() {
  return `
    <section class="info-grid" aria-label="Detalhes do perfil">
      ${profile.details
        .map(
          (item) => `
            <article class="info-item">
              <span>${item.label}</span>
              <strong>${item.value}</strong>
            </article>
          `
        )
        .join("")}
    </section>
  `;
}

function renderPreferences() {
  return `
    <section class="card">
      <h2>Preferencias</h2>
      <div class="chips">
        ${profile.preferences.map((preference) => `<span>${preference}</span>`).join("")}
      </div>
    </section>
  `;
}

function renderLocation() {
  return `
    <section class="card">
      <h2>Localizacao</h2>
      <div class="map-preview">
        <span>${profile.mapLabel}</span>
      </div>
    </section>
  `;
}

function renderBottomNav() {
  return `
    <nav class="bottom-nav" aria-label="Navegacao principal">
      ${profile.nav
        .map(
          (item, index) => `
            <a href="#" data-nav="${index}" class="${state.activeNav === index ? "active" : ""}">
              ${item}
            </a>
          `
        )
        .join("")}
    </nav>
  `;
}

function bindEvents() {
  document.querySelectorAll("[data-photo]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activePhoto = Number(button.dataset.photo);
      render();
    });
  });

  document.querySelector("[data-action='favorite']").addEventListener("click", () => {
    state.favorite = !state.favorite;
    render();
    showToast(state.favorite ? "Perfil adicionado aos favoritos." : "Perfil removido dos favoritos.");
  });

  document.querySelector("[data-action='back']").addEventListener("click", () => {
    showToast("Voltar acionado.");
  });

  document.querySelectorAll("[data-action='contact']").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      state.contactClicks += 1;
      showToast(`${link.dataset.contact} selecionado. Total de contatos: ${state.contactClicks}.`);
    });
  });

  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      state.activeNav = Number(link.dataset.nav);
      render();
    });
  });
}

function showToast(message) {
  const toast = document.querySelector(".toast");
  toast.textContent = message;
  toast.classList.add("is-visible");

  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

render();
