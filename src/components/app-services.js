class AppServices extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background-color: var(--color-bg-light);
          padding: 6rem 1.5rem;
          color: var(--color-slate-700);
        }

        .container {
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .section-header {
          text-align: center;
          max-width: 750px;
          margin: 0 auto 4rem auto;
        }

        .section-header h2 {
          font-family: var(--font-heading);
          font-size: 2.25rem;
          font-weight: 700;
          color: var(--color-slate-900);
          margin-bottom: 1rem;
          line-height: 1.2;
        }

        @media (min-width: 768px) {
          .section-header h2 {
            font-size: 2.5rem;
          }
        }

        .section-header p {
          font-size: 1.05rem;
          line-height: 1.6;
          color: var(--color-slate-700);
        }

        .services-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .services-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .service-card {
          background-color: var(--color-bg-white);
          border-radius: var(--radius-lg);
          padding: 2.5rem 2rem;
          box-shadow: var(--shadow-card);
          transition: var(--transition-base);
          border: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          position: relative;
          overflow: hidden;
        }

        .service-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-card-hover);
          border-color: var(--color-accent-500);
        }

        .service-card::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3px;
          background: transparent;
          transition: var(--transition-base);
        }

        .service-card:hover::after {
          background-color: var(--color-accent-500);
        }

        .service-icon {
          width: 50px;
          height: 50px;
          background-color: var(--color-accent-100);
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          color: var(--color-accent-600);
          border: 1px solid rgba(197, 160, 89, 0.2);
        }

        .service-icon svg {
          width: 24px;
          height: 24px;
          stroke: currentColor;
          stroke-width: 2;
          fill: none;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .service-title {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--color-slate-900);
          margin-bottom: 1rem;
        }

        .service-description {
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--color-slate-700);
        }
      </style>

      <section id="servicios" class="container">
        <div class="section-header">
          <h2>Soluciones integrales para potenciar tu negocio</h2>
          <p>Abordamos las finanzas y la tecnología de tu empresa de manera conjunta para maximizar la rentabilidad.</p>
        </div>

        <div class="services-grid">
          <!-- Servicio 1 -->
          <div class="service-card">
            <div class="service-icon">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
            <h3 class="service-title">Diagnóstico Económico y Financiero</h3>
            <p class="service-description">Realizamos un análisis preciso e integral de la situación actual de tu empresa para facilitar la toma de decisiones estratégicas con datos reales.</p>
          </div>

          <!-- Servicio 2 -->
          <div class="service-card">
            <div class="service-icon">
              <svg viewBox="0 0 24 24"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/></svg>
            </div>
            <h3 class="service-title">Gestión de Financiamiento Bancario y SGR</h3>
            <p class="service-description">Armamos y presentamos legajos integrales ante entidades bancarias y Sociedades de Garantía Recíproca (SGR). Gestionamos las mejores líneas crediticias en tasa y plazo, y te acompañamos hasta la instrumentación final.</p>
          </div>

          <!-- Servicio 3 -->
          <div class="service-card">
            <div class="service-icon">
              <svg viewBox="0 0 24 24"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>
            </div>
            <h3 class="service-title">Acceso al Mercado de Capitales</h3>
            <p class="service-description">Conectamos a tu empresa con herramientas del mercado de capitales para diversificar sus fuentes de fondeo y optimizar el costo financiero total.</p>
          </div>

          <!-- Servicio 4 -->
          <div class="service-card">
            <div class="service-icon">
              <svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
            </div>
            <h3 class="service-title">Reestructuración de Deuda</h3>
            <p class="service-description">Analizamos tus pasivos vigentes y gestionamos ante los canales correspondientes la mejora de condiciones, logrando plazos más convenientes y tasas competitivas.</p>
          </div>

          <!-- Servicio 5 -->
          <div class="service-card">
            <div class="service-icon">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
            </div>
            <h3 class="service-title">Optimización Operativa y Tecnológica</h3>
            <p class="service-description">Identificamos cuello de botella en tus procesos y recomendamos soluciones tecnológicas para eficientar la operación diaria de tu empresa.</p>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('app-services', AppServices);
