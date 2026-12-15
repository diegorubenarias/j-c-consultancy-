class AppFooter extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
    this.setupListeners();
  }

  render() {
    const currentYear = new Date().getFullYear();
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          background-color: var(--color-primary-900);
          color: var(--color-bg-white);
          padding: 4rem 1.5rem 2rem 1.5rem;
          border-top: 1px solid rgba(197, 160, 89, 0.2);
        }

        .container {
          max-width: var(--container-max);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        @media (min-width: 768px) {
          .container {
            grid-template-columns: 2fr 1fr;
            align-items: center;
          }
        }

        .brand-col {
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
        }

        .monogram {
          width: 50px;
          height: 50px;
          background-color: rgba(197, 160, 89, 0.15);
          border: 1px solid var(--color-accent-500);
          color: var(--color-accent-500);
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-sm);
          flex-shrink: 0;
        }

        .brand-info h3 {
          font-family: var(--font-heading);
          font-size: 1.25rem;
          color: var(--color-bg-white);
          margin-bottom: 0.5rem;
          letter-spacing: 0.05em;
        }

        .brand-info p {
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.6;
          max-width: 500px;
        }

        .links-col {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .links-col h4 {
          font-family: var(--font-heading);
          font-size: 1rem;
          color: var(--color-accent-500);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .links-col a {
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          transition: var(--transition-base);
        }

        .links-col a:hover {
          color: var(--color-accent-500);
          padding-left: 4px;
        }

        .bottom-bar {
          max-width: var(--container-max);
          margin: 0 auto;
          padding-top: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          text-align: center;
          font-family: var(--font-body);
          font-size: 0.875rem;
          color: rgba(255, 255, 255, 0.5);
        }

        @media (min-width: 640px) {
          .bottom-bar {
            flex-direction: row;
            justify-content: space-between;
            text-align: left;
          }
        }
      </style>

      <footer>
        <div class="container">
          <div class="brand-col">
            <div class="monogram">J&C</div>
            <div class="brand-info">
              <h3>Consultora J&C</h3>
              <p>Asesoramiento financiero, económico y tecnológico con más de 40 años de trayectoria bancaria al servicio del crecimiento y rentabilidad de tu empresa.</p>
            </div>
          </div>
          <div class="links-col">
            <h4>Enlaces Rápidos</h4>
            <a href="#inicio">Inicio</a>
            <a href="#nosotros">Quiénes Somos</a>
            <a href="#servicios">Servicios</a>
            <a href="#contacto">Contacto</a>
          </div>
        </div>
        <div class="bottom-bar">
          <p>&copy; ${currentYear} Consultora J&C. Todos los derechos reservados.</p>
          <p>Liderado por Carlos Arias</p>
        </div>
      </footer>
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

customElements.define('app-footer', AppFooter);
