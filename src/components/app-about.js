class AppAbout extends HTMLElement {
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
          background-color: var(--color-bg-white);
          padding: 6rem 1.5rem;
          color: var(--color-slate-700);
        }

        .container {
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          align-items: center;
        }

        @media (min-width: 992px) {
          .about-grid {
            grid-template-columns: 4fr 6fr;
            gap: 4rem;
          }
        }

        /* Columna Izquierda: Tarjeta Institucional */
        .founder-card {
          background-color: var(--color-primary-900);
          color: var(--color-bg-white);
          border-radius: var(--radius-lg);
          padding: 2.5rem 2rem;
          box-shadow: var(--shadow-card);
          border: 1px solid rgba(197, 160, 89, 0.3);
          position: relative;
          overflow: hidden;
        }

        .founder-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background-color: var(--color-accent-500);
        }

        .founder-role {
          font-family: var(--font-body);
          font-size: 0.875rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-accent-500);
          margin-bottom: 0.5rem;
          font-weight: 600;
        }

        .founder-name {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-bg-white);
          margin-bottom: 1.5rem;
        }

        .stats-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.75rem;
          background-color: rgba(197, 160, 89, 0.15);
          border: 1px solid var(--color-accent-500);
          padding: 0.75rem 1.25rem;
          border-radius: var(--radius-md);
          color: var(--color-accent-500);
          font-family: var(--font-heading);
          font-weight: 700;
          font-size: 1.1rem;
          margin-top: 1rem;
        }

        /* Columna Derecha: Contenido y Propuesta */
        .content-column h2 {
          font-family: var(--font-heading);
          font-size: 2.25rem;
          font-weight: 700;
          color: var(--color-slate-900);
          line-height: 1.2;
          margin-bottom: 1.5rem;
        }

        @media (min-width: 768px) {
          .content-column h2 {
            font-size: 2.5rem;
          }
        }

        .founder-message {
          font-size: 1.05rem;
          line-height: 1.7;
          color: var(--color-slate-700);
          margin-bottom: 1.5rem;
          position: relative;
          padding-left: 1.25rem;
          border-left: 3px solid var(--color-accent-500);
          font-style: italic;
        }

        .team-proposal {
          font-size: 1rem;
          line-height: 1.7;
          color: var(--color-slate-700);
          margin-bottom: 2rem;
        }

        /* Segmentos Badges */
        .segments-title {
          font-family: var(--font-heading);
          font-size: 0.95rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-slate-900);
          margin-bottom: 1rem;
        }

        .segments-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .segment-badge {
          background-color: var(--color-accent-100);
          color: var(--color-primary-900);
          font-family: var(--font-body);
          font-weight: 600;
          font-size: 0.9rem;
          padding: 0.5rem 1rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(197, 160, 89, 0.3);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .segment-badge svg {
          width: 16px;
          height: 16px;
          fill: var(--color-accent-600);
        }
      </style>

      <section id="nosotros" class="container">
        <div class="about-grid">
          <!-- Columna Izquierda: Tarjeta Institucional -->
          <div class="founder-card">
            <div class="founder-role">Ex Gerente de Banco Privado Nacional Líder</div>
            <div class="founder-name">Carlos Arias</div>
            <div class="stats-badge">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              +40 Años de Experiencia
            </div>
          </div>

          <!-- Columna Derecha -->
          <div class="content-column">
            <h2>Trayectoria bancaria al servicio de tus resultados</h2>
            
            <div class="founder-message">
              "Soy <strong>Carlos Arias</strong>, ex Gerente de un Banco Privado Nacional líder en el sistema financiero, con más de <strong>40 años de trayectoria</strong> en el sector. Hoy lidero el equipo de <strong>Consultora J&C</strong>, donde brindamos asesoramiento técnico, económico y financiero diseñado para que empresas y profesionales puedan optimizar su gestión y escalar sus resultados."
            </div>

            <p class="team-proposal">
              Contamos con un equipo multidisciplinario altamente capacitado en el <strong>Sistema Financiero</strong>, el <strong>Mercado de Capitales</strong> y <strong>Sistemas Informáticos</strong>. Trabajamos codo a codo con cada cliente para abrir puertas al crédito en las mejores condiciones de tasa, plazo y Costo Financiero Total (CFT).
            </p>

            <div>
              <div class="segments-title">Segmentos que atendemos</div>
              <div class="segments-grid">
                <span class="segment-badge">
                  <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                  PyMEs comerciales e industriales
                </span>
                <span class="segment-badge">
                  <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                  Empresas y productores del sector Agro
                </span>
                <span class="segment-badge">
                  <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
                  Profesionales independientes
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('app-about', AppAbout);
