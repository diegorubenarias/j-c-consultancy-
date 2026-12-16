class AppFaq extends HTMLElement {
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
          font-family: var(--font-body);
        }

        .container {
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-tag {
          display: inline-block;
          font-size: 0.875rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-accent-500);
          background-color: var(--color-accent-100);
          padding: 0.5rem 1rem;
          border-radius: var(--radius-sm);
          margin-bottom: 1rem;
        }

        h2 {
          font-family: var(--font-heading);
          font-size: clamp(2rem, 3vw, 2.5rem);
          color: var(--color-slate-900);
          margin-bottom: 1rem;
          font-weight: 700;
        }

        .subtitle {
          font-size: 1.125rem;
          color: var(--color-slate-500);
          max-width: 700px;
          margin: 0 auto;
        }

        .accordion-list {
          max-width: 800px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        details {
          background-color: var(--color-bg-white);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-card);
          transition: var(--transition-base);
          overflow: hidden;
        }

        details[open] {
          border-color: var(--color-accent-500);
          box-shadow: var(--shadow-card-hover);
        }

        summary {
          list-style: none;
          padding: 1.5rem;
          font-family: var(--font-heading);
          font-size: 1.125rem;
          font-weight: 600;
          color: var(--color-slate-900);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          transition: color 0.2s ease;
        }

        summary::-webkit-details-marker {
          display: none;
        }

        summary:hover {
          color: var(--color-accent-600);
        }

        .icon {
          width: 24px;
          height: 24px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-accent-500);
          transition: transform 0.3s ease;
        }

        details[open] .icon {
          transform: rotate(45deg);
        }

        .content {
          padding: 0 1.5rem 1.5rem 1.5rem;
          color: var(--color-slate-700);
          line-height: 1.7;
          font-size: 1rem;
        }
      </style>

      <div class="container">
        <div class="section-header">
          <span class="section-tag">Preguntas Frecuentes</span>
          <h2>Resolvemos tus dudas</h2>
          <p class="subtitle">Conocé las respuestas a las consultas más habituales sobre nuestros servicios de asesoramiento financiero y tecnológico.</p>
        </div>

        <div class="accordion-list">
          <details>
            <summary>
              <span>¿Trabajan únicamente con grandes empresas o también con PyMEs y profesionales?</span>
              <span class="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </span>
            </summary>
            <div class="content">
              Atendemos de forma personalizada a PyMEs comerciales e industriales, productores y empresas del sector Agro, y profesionales independientes, adaptando cada solución a la escala y realidad de cada cliente.
            </div>
          </details>

          <details>
            <summary>
              <span>¿Cómo ayudan a mejorar las condiciones de crédito en bancos o SGR?</span>
              <span class="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </span>
            </summary>
            <div class="content">
              Gracias a más de 40 años de experiencia gerencial en banca privada, sabemos exactamente cómo evalúan el riesgo las entidades. Armamos legajos sólidos, gestionamos avales ante SGR y comparamos opciones en el Mercado de Capitales para lograr la menor tasa y el plazo más conveniente.
            </div>
          </details>

          <details>
            <summary>
              <span>¿Podemos contratar solo el servicio de desarrollo de software o auditoría informática?</span>
              <span class="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </span>
            </summary>
            <div class="content">
              Sí. Nuestras áreas de Finanzas y Tecnología funcionan tanto de manera integrada como independiente. Podés contratarnos exclusivamente para desarrollar un sistema a medida, auditar tu infraestructura o reforzar la ciberseguridad de tu empresa.
            </div>
          </details>

          <details>
            <summary>
              <span>¿Qué incluye una auditoría de sistemas y ciberseguridad?</span>
              <span class="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </span>
            </summary>
            <div class="content">
              Revisamos el estado de tus aplicaciones, servidores, políticas de acceso y esquemas de respaldo (backups) para detectar vulnerabilidades críticas, prevenir pérdida de datos y asegurar la continuidad operativa del negocio.
            </div>
          </details>

          <details>
            <summary>
              <span>¿Cómo se garantiza la confidencialidad de la información financiera y técnica?</span>
              <span class="icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
              </span>
            </summary>
            <div class="content">
              Trabajamos bajo estrictos estándares de reserva profesional y acuerdos de confidencialidad (NDA) desde el primer contacto, resguardando toda documentación contable, bancaria y tecnológica de la firma.
            </div>
          </details>
        </div>
      </div>
    `;
  }
}

customElements.define('app-faq', AppFaq);
