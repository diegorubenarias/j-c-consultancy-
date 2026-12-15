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
          background-color: var(--color-primary-900, #0A192F);
          border-bottom: 1px solid rgba(197, 160, 89, 0.2);
          font-family: var(--font-body, sans-serif);
        }

        .navbar-container {
          max-width: var(--container-max, 1200px);
          margin: 0 auto;
          padding: 0 1.5rem;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          text-decoration: none;
          color: #ffffff;
        }

        .monogram-box {
          width: 42px;
          height: 42px;
          border: 1px solid var(--color-accent-500, #C5A059);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm, 6px);
          background-color: rgba(197, 160, 89, 0.05);
        }

        .monogram-svg {
          width: 28px;
          height: 28px;
        }

        .brand-title {
          font-family: var(--font-heading, sans-serif);
          font-size: 1.125rem;
          font-weight: 700;
          letter-spacing: -0.01em;
          color: #ffffff;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-links a {
          text-decoration: none;
          color: #E2E8F0;
          font-size: 0.95rem;
          font-weight: 500;
          transition: var(--transition-base, all 0.25s ease);
        }

        .nav-links a:hover {
          color: var(--color-accent-500, #C5A059);
        }

        .cta-button {
          background-color: var(--color-accent-500, #C5A059);
          color: var(--color-primary-900, #0A192F);
          border: none;
          padding: 0.65rem 1.25rem;
          font-family: var(--font-heading, sans-serif);
          font-size: 0.9rem;
          font-weight: 600;
          border-radius: var(--radius-sm, 6px);
          cursor: pointer;
          text-decoration: none;
          transition: var(--transition-base, all 0.25s ease);
        }

        .cta-button:hover {
          background-color: var(--color-accent-600, #A8843E);
        }

        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
        }

        .hamburger {
          display: block;
          width: 24px;
          height: 2px;
          background-color: #ffffff;
          position: relative;
          transition: var(--transition-base, all 0.25s ease);
        }

        .hamburger::before,
        .hamburger::after {
          content: '';
          position: absolute;
          width: 24px;
          height: 2px;
          background-color: #ffffff;
          left: 0;
          transition: var(--transition-base, all 0.25s ease);
        }

        .hamburger::before { top: -7px; }
        .hamburger::after { top: 7px; }

        @media (max-width: 768px) {
          .mobile-toggle {
            display: block;
          }

          .nav-links {
            position: absolute;
            top: 80px;
            left: 0;
            width: 100%;
            background-color: var(--color-primary-800, #112240);
            flex-direction: column;
            align-items: center;
            padding: 2rem 0;
            gap: 1.5rem;
            max-height: 0;
            overflow: hidden;
            opacity: 0;
            transition: all 0.3s ease;
            border-bottom: 1px solid rgba(197, 160, 89, 0.2);
          }

          .nav-links.active {
            max-height: 350px;
            opacity: 1;
          }
        }
      </style>

      <header class="navbar-container">
        <a href="#" class="brand">
          <div class="monogram-box">
            <svg class="monogram-svg" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M10 8V20C10 22.2091 11.7909 24 14 24H16C18.2091 24 20 22.2091 20 20V16" stroke="var(--color-accent-500, #C5A059)" stroke-width="2" stroke-linecap="round"/>
              <path d="M22 8H16V20" stroke="var(--color-accent-500, #C5A059)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <span class="brand-title">Consultora J&C</span>
        </a>

        <button class="mobile-toggle" aria-label="Abrir menú">
          <span class="hamburger"></span>
        </button>

        <ul class="nav-links">
          <li><a href="#nosotros">Quiénes Somos</a></li>
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#contacto">Contacto</a></li>
          <li><a href="#contacto" class="cta-button">Diagnóstico Inicial</a></li>
        </ul>
      </header>
    `;
  }

  setupListeners() {
    const toggleBtn = this.shadowRoot.querySelector('.mobile-toggle');
    const navLinks = this.shadowRoot.querySelector('.nav-links');

    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });

    const links = this.shadowRoot.querySelectorAll('.nav-links a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
      });
    });
  }
}

customElements.define('app-navbar', AppNavbar);
