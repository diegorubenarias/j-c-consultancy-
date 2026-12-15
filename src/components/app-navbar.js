class AppNavbar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.setupListeners();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: sticky;
          top: 0;
          z-index: 1000;
          background-color: var(--color-primary-950, #060E1A);
          border-bottom: 1px solid rgba(197, 160, 89, 0.2);
          backdrop-filter: blur(8px);
        }

        .navbar-container {
          max-width: var(--container-max, 1200px);
          margin: 0 auto;
          padding: 1rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
        }

        .monogram {
          width: 40px;
          height: 40px;
          background-color: rgba(197, 160, 89, 0.15);
          border: 1px solid var(--color-accent-500, #C5A059);
          color: var(--color-accent-500, #C5A059);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-weight: 800;
          font-size: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm, 6px);
        }

        .brand-text {
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-weight: 700;
          font-size: 1.125rem;
          color: var(--color-bg-white, #FFFFFF);
          letter-spacing: 0.02em;
        }

        .nav-links {
          display: none;
          gap: 2rem;
          align-items: center;
        }

        @media (min-width: 768px) {
          .nav-links {
            display: flex;
          }
        }

        .nav-links a {
          font-family: var(--font-body, 'Inter', sans-serif);
          font-size: 0.95rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: var(--transition-base, all 0.25s ease);
        }

        .nav-links a:hover {
          color: var(--color-accent-500, #C5A059);
        }

        .nav-cta {
          display: none;
        }

        @media (min-width: 768px) {
          .nav-cta {
            display: inline-flex;
            font-family: var(--font-body, 'Inter', sans-serif);
            font-size: 0.875rem;
            font-weight: 600;
            padding: 0.6rem 1.25rem;
            background-color: var(--color-accent-500, #C5A059);
            color: var(--color-primary-900, #0A192F);
            border-radius: var(--radius-sm, 6px);
            text-decoration: none;
            transition: var(--transition-base, all 0.25s ease);
          }

          .nav-cta:hover {
            background-color: var(--color-accent-600, #A8843E);
          }
        }

        .menu-toggle {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 6px;
          padding: 0.5rem;
        }

        @media (min-width: 768px) {
          .menu-toggle {
            display: none;
          }
        }

        .menu-toggle span {
          display: block;
          width: 24px;
          height: 2px;
          background-color: var(--color-bg-white, #FFFFFF);
          transition: var(--transition-base, all 0.25s ease);
        }

        .mobile-menu {
          display: none;
          position: absolute;
          top: 100%;
          left: 0;
          width: 100%;
          background-color: var(--color-primary-950, #060E1A);
          border-bottom: 1px solid rgba(197, 160, 89, 0.2);
          padding: 1.5rem;
          flex-direction: column;
          gap: 1rem;
          box-shadow: 0 10px 20px rgba(0,0,0,0.5);
        }

        .mobile-menu.open {
          display: flex;
        }

        .mobile-menu a {
          font-family: var(--font-body, 'Inter', sans-serif);
          font-size: 1rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          padding: 0.5rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .mobile-menu a:hover {
          color: var(--color-accent-500, #C5A059);
        }
      </style>

      <nav class="navbar-container">
        <a href="#inicio" class="brand">
          <div class="monogram">J&C</div>
          <div class="brand-text">Consultora J&C</div>
        </a>

        <div class="nav-links">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Quiénes Somos</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </div>

        <a href="#contacto" class="nav-cta">Contacto</a>

        <button class="menu-toggle" aria-label="Abrir menú">
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div class="mobile-menu">
          <a href="#inicio">Inicio</a>
          <a href="#nosotros">Quiénes Somos</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </div>
      </nav>
    `;
  }

  setupListeners() {
    const menuToggle = this.shadowRoot.querySelector('.menu-toggle');
    const mobileMenu = this.shadowRoot.querySelector('.mobile-menu');

    if (menuToggle && mobileMenu) {
      menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
      });
    }

    this.shadowRoot.addEventListener('click', (e) => {
      const link = e.target.closest('a');
      if (!link) return;

      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
        if (mobileMenu) {
          mobileMenu.classList.remove('open');
        }
      }
    });
  }
}

customElements.get('app-navbar') || customElements.define('app-navbar', AppNavbar);
