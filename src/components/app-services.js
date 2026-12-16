class AppServices extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.setupListeners();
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

  render() {
    const financialServices = [
      {
        title: "Diagnóstico Económico y Financiero",
        description: "Análisis integral de balances, flujo de fondos y estructura de costos para respaldar cada decisión estratégica con datos precisos."
      },
      {
        title: "Gestión de Financiamiento Bancario y SGR",
        description: "Armado y presentación de legajos integrales ante bancos y Sociedades de Garantía Recíproca (SGR), negociando las mejores líneas en tasa y plazo hasta su instrumentación final."
      },
      {
        title: "Acceso al Mercado de Capitales",
        description: "Estructuración de alternativas de financiamiento e inversión bursátil (descuento de cheques, pagarés, obligaciones negociables) para reducir el Costo Financiero Total (CFT)."
      },
      {
        title: "Reestructuración de Deuda",
        description: "Análisis de pasivos vigentes y negociación ante entidades financieras para readecuar plazos, mejorar tasas y aliviar el flujo operativo."
      },
      {
        title: "Optimización de Costos y Rentabilidad",
        description: "Detección de ineficiencias operativas y estructurales para maximizar el margen neto de la empresa."
      }
    ];

    const techServices = [
      {
        title: "Desarrollo de Software a Medida & Integraciones",
        description: "Creación de aplicaciones web, tableros de control financiero/comercial, automatización de procesos administrativos e integración mediante APIs con sistemas existentes."
      },
      {
        title: "Auditoría de Sistemas e Infraestructura",
        description: "Evaluación técnica exhaustiva de sistemas, bases de datos y arquitectura IT para detectar cuellos de botella, riesgos operativos y optimizar costos tecnológicos."
      },
      {
        title: "Ciberseguridad & Protección de Datos",
        description: "Análisis de vulnerabilidades en aplicaciones y redes, diseño de esquemas de resguardo (backups) ante ransomware, control de accesos y resguardo de información confidencial."
      },
      {
        title: "Consultoría IT & Transformación Digital",
        description: "Acompañamiento estratégico para modernizar la operativa diaria, reemplazar planillas manuales dispersas y seleccionar las herramientas digitales adecuadas para cada etapa."
      }
    ];

    const workSteps = [
      {
        number: "01",
        title: "Diagnóstico Inicial",
        description: "Relevamos la situación financiera y/o tecnológica de tu empresa en una reunión confidencial para identificar oportunidades concretas de mejora."
      },
      {
        number: "02",
        title: "Plan de Acción a Medida",
        description: "Diseñamos una hoja de ruta clara con alternativas de financiamiento, reducción de costos o arquitectura de software, detallando plazos y retorno esperado."
      },
      {
        number: "03",
        title: "Ejecución e Instrumentación",
        description: "Te acompañamos en cada paso: desde la presentación de legajos ante bancos y SGR hasta el desarrollo, auditoría y puesta en marcha de tus sistemas."
      }
    ];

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
          max-width: 800px;
          margin: 0 auto 4rem auto;
        }

        .section-header h2 {
          font-family: var(--font-heading);
          font-size: clamp(2rem, 3vw, 2.75rem);
          color: var(--color-slate-900);
          margin-bottom: 1rem;
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        .section-header p {
          font-size: 1.125rem;
          color: var(--color-slate-500);
          line-height: 1.6;
        }

        .unit-section {
          margin-bottom: 5rem;
        }

        .unit-title {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--color-primary-900);
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border-bottom: 2px solid var(--color-border);
          padding-bottom: 0.75rem;
        }

        .unit-title span {
          color: var(--color-accent-500);
          font-size: 1.25rem;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1.5rem;
        }

        .card {
          background-color: var(--color-bg-white);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-lg);
          padding: 2rem;
          box-shadow: var(--shadow-card);
          transition: var(--transition-base);
          display: flex;
          flex-direction: column;
        }

        .card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-card-hover);
          border-color: rgba(197, 160, 89, 0.4);
        }

        .card h3 {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          color: var(--color-slate-900);
          margin-bottom: 1rem;
          font-weight: 700;
          line-height: 1.4;
        }

        .card p {
          font-size: 0.95rem;
          color: var(--color-slate-700);
          line-height: 1.6;
          margin: 0;
        }

        /* Method Section */
        .method-section {
          margin-top: 6rem;
          background-color: var(--color-primary-900);
          color: var(--color-bg-white);
          padding: 5rem 2rem;
          border-radius: var(--radius-lg);
        }

        .method-header {
          text-align: center;
          max-width: 700px;
          margin: 0 auto 3rem auto;
        }

        .method-header h2 {
          font-family: var(--font-heading);
          font-size: clamp(2rem, 3vw, 2.5rem);
          color: var(--color-bg-white);
          margin-bottom: 1rem;
          font-weight: 800;
        }

        .method-header p {
          color: #94A3B8;
          font-size: 1.125rem;
          line-height: 1.6;
        }

        .method-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        .method-card {
          background-color: var(--color-primary-800);
          border: 1px solid rgba(197, 160, 89, 0.2);
          border-radius: var(--radius-md);
          padding: 2.5rem 2rem;
          position: relative;
        }

        .method-number {
          font-family: var(--font-heading);
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--color-accent-500);
          margin-bottom: 1rem;
          line-height: 1;
        }

        .method-card h3 {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          color: var(--color-bg-white);
          margin-bottom: 0.75rem;
          font-weight: 700;
        }

        .method-card p {
          font-size: 0.95rem;
          color: #94A3B8;
          line-height: 1.6;
          margin: 0;
        }

        /* CTA Banner */
        .cta-banner {
          margin-top: 5rem;
          background: linear-gradient(135deg, var(--color-primary-800) 0%, var(--color-primary-900) 100%);
          border: 1px solid var(--color-accent-500);
          border-radius: var(--radius-lg);
          padding: 3rem 2rem;
          text-align: center;
          box-shadow: var(--shadow-card-hover);
        }

        .cta-banner h3 {
          font-family: var(--font-heading);
          font-size: clamp(1.5rem, 2.5vw, 2rem);
          color: var(--color-bg-white);
          margin-bottom: 1rem;
          font-weight: 800;
        }

        .cta-banner p {
          color: #94A3B8;
          font-size: 1.125rem;
          max-width: 600px;
          margin: 0 auto 2rem auto;
          line-height: 1.6;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          background-color: var(--color-accent-500);
          color: var(--color-primary-900);
          font-family: var(--font-heading);
          font-weight: 700;
          padding: 1rem 2rem;
          border-radius: var(--radius-sm);
          text-decoration: none;
          transition: var(--transition-base);
          box-shadow: 0 4px 14px rgba(197, 160, 89, 0.3);
        }

        .btn-primary:hover {
          background-color: var(--color-accent-600);
          transform: translateY(-2px);
        }

        @media (max-width: 768px) {
          :host {
            padding: 4rem 1rem;
          }
          .method-section {
            padding: 3rem 1rem;
          }
        }
      </style>

      <div class="container">
        <div class="section-header">
          <h2>Soluciones integrales para escalar tu negocio</h2>
          <p>Abordamos la salud financiera y la infraestructura tecnológica de tu empresa de forma estratégica y coordinada.</p>
        </div>

        <div class="unit-section">
          <h3 class="unit-title"><span>■</span> Unidad A: Asesoramiento Económico y Financiero</h3>
          <div class="cards-grid">
            ${financialServices.map(service => `
              <div class="card">
                <h3>${service.title}</h3>
                <p>${service.description}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="unit-section">
          <h3 class="unit-title"><span>■</span> Unidad B: Tecnología, Software y Seguridad Informática</h3>
          <div class="cards-grid">
            ${techServices.map(service => `
              <div class="card">
                <h3>${service.title}</h3>
                <p>${service.description}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="method-section">
          <div class="method-header">
            <h2>¿Cómo trabajamos?</h2>
            <p>Un proceso claro, confidencial y enfocado en resultados medibles desde el primer encuentro.</p>
          </div>
          <div class="method-grid">
            ${workSteps.map(step => `
              <div class="method-card">
                <div class="method-number">${step.number}</div>
                <h3>${step.title}</h3>
                <p>${step.description}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="cta-banner">
          <h3>¿Listo para potenciar tu empresa?</h3>
          <p>Contactanos hoy mismo para coordinar un diagnóstico inicial y dar el siguiente paso hacia el crecimiento seguro.</p>
          <a href="#contacto" class="btn-primary">Solicitar diagnóstico inicial</a>
        </div>
      </div>
    `;
  }
}

customElements.define('app-services', AppServices);
