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
          font-size: 1.25rem