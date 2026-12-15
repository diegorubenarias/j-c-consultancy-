class AppHero extends HTMLElement {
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
          background-color: var(--color-primary-900, #0A192F);
          color: var(--color-bg-white, #FFFFFF);
          padding: 4rem 1.5rem;
        }

        .hero-container {
          max-width: var(--container-max, 1200px);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          align-items: center;
        }

        @media (min-width: 992px) {
          .hero-container {
            grid-template-columns: 1.2fr 0.8fr;
            padding: 2rem 0;
          }
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .hero-badge {
          align-self: flex-start;
          background-color: var(--color-accent-100, #F7F2E7);
          color: var(--color-accent-600, #A8843E);
          font-family: var(--font-body, 'Inter', sans-serif);
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.35rem 0.85rem;
          border-radius: var(--radius-sm, 6px);
          border: 1px solid rgba(197, 160, 89, 0.3);
          letter-spacing: 0.02em;
        }

        h1 {
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 4vw, 3.25rem);
          font-weight: 700;
          line-height: 1.15;
          color: var(--color-bg-white, #FFFFFF);
          margin: 0;
        }

        .subtitle {
          font-family: var(--font-body, 'Inter', sans-serif);
          font-size: clamp(1rem, 1.5vw, 1.125rem);
          font-weight: 400;
          line-height: 1.6;
          color: var(--color-border, #E2E8F0);
          opacity: 0.9;
          margin: 0;
        }

        .hero-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 0.5rem;
        }

        @media (min-width: 576px) {
          .hero-actions {
            flex-direction: row;
          }
        }

        .btn {
          font-family: var(--font-body, 'Inter', sans-serif);
          font-size: 1rem;
          font-weight: 600;
          padding: 0.875rem 1.75rem;
          border-radius: var(--radius-sm, 6px);
          text-decoration: none;
          text-align: center;
          cursor: pointer;
          transition: var(--transition-base, all 0.25s cubic-bezier(0.4, 0, 0.2, 1));
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .btn-primary {
          background-color: var(--color-accent-500, #C5A059);
          color: var(--color-primary-900, #0A192F);
          border: 1px solid var(--color-accent-500, #C5A059);
        }

        .btn-primary:hover {
          background-color: var(--color-accent-600, #A8843E);
          border-color: var(--color-accent-600, #A8843E);
          box-shadow: 0 4px 12px rgba(197, 160, 89, 0.3);
        }

        .btn-secondary {
          background-color: transparent;
          color: var(--color-bg-white, #FFFFFF);
          border: 1px solid rgba(226, 232, 240, 0.4);
        }

        .btn-secondary:hover {
          background-color: rgba(255, 255, 255, 0.05);
          border-color: var(--color-bg-white, #FFFFFF);
        }

        .hero-card {
          background-color: var(--color-primary-800, #112240);
          border: 1px solid rgba(197, 160, 89, 0.3);
          border-radius: var(--radius-lg, 16px);
          padding: 2.5rem 2rem;
          box-shadow: var(--shadow-card, 0 4px 20px -2px rgba(10, 25, 47, 0.06));
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .card-stat {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          border-bottom: 1px solid rgba(226, 232, 240, 0.1);
          padding-bottom: 1.5rem;
        }

        .card-stat:last-child {
          border-bottom: none;
          padding-bottom: 0;
        }

        .stat-title {
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-accent-500, #C5A059);
          margin: 0;
        }

        .stat-desc {
          font-family: var(--font-body, 'Inter', sans-serif);
          font-size: 0.95rem;
          color: var(--color-border, #E2E8F0);
          margin: 0;
          line-height: 1.5;
        }

        .segments-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .segment-tag {
          background-color: rgba(10, 25, 47, 0.6);
          color: var(--color-border, #E2E8F0);
          font-family: var(--font-body, 'Inter', sans-serif);
          font-size: 0.8125rem;
          font-weight: 500;
          padding: 0.3rem 0.75rem;
          border-radius: var(--radius-sm, 6px);
          border: 1px solid rgba(226, 232, 240, 0.1);
        }
      </style>

      <div class="hero-container">
        <div class="hero-content">
          <div class="hero-badge">Asesoramiento Financiero, Económico y Tecnológico</div>
          <h1>Impulsamos el crecimiento y la rentabilidad de tu empresa con soluciones simples y estratégicas.</h1>
          <p class="subtitle">Más de 40 años de experiencia bancaria liderando estrategias de financiamiento, optimización de costos y modernización de sistemas para PyMEs, el sector Agro y profesionales.</p>
          <div class="hero-actions">
            <a href="#contacto" class="btn btn-primary">Solicitar diagnóstico inicial</a>
            <a href="#servicios" class="btn btn-secondary">Conocer nuestros servicios</a>
          </div>
        </div>

        <div class="hero-card">
          <div class="card-stat">
            <h3 class="stat-title">+40 Años de Trayectoria Bancaria</h3>
            <p class="stat-desc">Liderazgo y respaldo comprobado en el sistema financiero nacional.</p>
          </div>
          <div class="card-stat">
            <h3 class="stat-title">Asesoramiento Integral</h3>
            <p class="stat-desc">Sinergia estratégica entre economía, finanzas corporativas y tecnología aplicadas a resultados.</p>
          </div>
          <div class="card-stat">
            <h3 class="stat-title">Segmentos Especializados</h3>
            <div class="segments-tags">
              <span class="segment-tag">PyMEs</span>
              <span class="segment-tag">Sector Agro</span>
              <span class="segment-tag">Profesionales</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  setupListeners() {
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
      }
    });
  }
}

customElements.get('app-hero') || customElements.define('app-hero', AppHero);
