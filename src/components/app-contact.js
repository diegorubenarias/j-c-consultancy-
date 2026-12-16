class AppContact extends HTMLElement {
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
          background-color: var(--color-bg-light);
          padding: 5rem 1.5rem;
          color: var(--color-slate-700);
        }

        .container {
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .header {
          text-align: center;
          margin-bottom: 3.5rem;
        }

        .header h2 {
          font-family: var(--font-heading);
          font-size: 2.25rem;
          color: var(--color-slate-900);
          margin-bottom: 1rem;
        }

        .header p {
          font-family: var(--font-body);
          font-size: 1.125rem;
          color: var(--color-slate-500);
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3rem;
        }

        @media (min-width: 968px) {
          .grid {
            grid-template-columns: 1fr 1.2fr;
            gap: 4rem;
            align-items: start;
          }
        }

        .info-card {
          background-color: var(--color-bg-white);
          padding: 2.5rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-card);
          border: 1px solid var(--color-border);
        }

        .info-card h3 {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--color-slate-900);
          margin-bottom: 1rem;
        }

        .info-card > p {
          font-family: var(--font-body);
          color: var(--color-slate-600);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .contact-icon {
          background-color: var(--color-accent-100);
          color: var(--color-accent-600);
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .contact-icon svg {
          width: 22px;
          height: 22px;
          fill: currentColor;
        }

        .contact-details h4 {
          font-family: var(--font-heading);
          font-size: 0.875rem;
          color: var(--color-slate-500);
          margin-bottom: 0.25rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .contact-details a, .contact-details p {
          font-family: var(--font-body);
          font-size: 1.125rem;
          color: var(--color-slate-900);
          text-decoration: none;
          font-weight: 600;
          transition: var(--transition-base);
        }

        .contact-details a:hover {
          color: var(--color-accent-600);
        }

        .form-card {
          background-color: var(--color-bg-white);
          padding: 2.5rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-card);
          border: 1px solid var(--color-border);
          position: relative;
        }

        .form-group {
          margin-bottom: 1.25rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
        }

        @media (min-width: 640px) {
          .form-row {
            grid-template-columns: 1fr 1fr;
          }
        }

        label {
          display: block;
          font-family: var(--font-heading);
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--color-slate-900);
          margin-bottom: 0.5rem;
        }

        input, select, textarea {
          width: 100%;
          padding: 0.875rem 1rem;
          font-family: var(--font-body);
          font-size: 1rem;
          color: var(--color-slate-900);
          background-color: var(--color-bg-light);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-sm);
          transition: var(--transition-base);
          box-sizing: border-box;
        }

        input:focus, select:focus, textarea:focus {
          outline: none;
          border-color: var(--color-accent-500);
          background-color: var(--color-bg-white);
          box-shadow: 0 0 0 3px rgba(197, 160, 89, 0.15);
        }

        textarea {
          resize: vertical;
          min-height: 120px;
        }

        .btn-submit {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          background-color: var(--color-accent-500);
          color: var(--color-primary-900);
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 700;
          padding: 1rem;
          border: none;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: var(--transition-base);
          margin-top: 0.5rem;
          box-shadow: 0 4px 12px rgba(197, 160, 89, 0.25);
        }

        .btn-submit:hover:not(:disabled) {
          background-color: var(--color-accent-600);
          transform: translateY(-1px);
        }

        .btn-submit:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .btn-whatsapp {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          background-color: var(--color-whatsapp);
          color: white;
          font-family: var(--font-heading);
          font-size: 1rem;
          font-weight: 700;
          padding: 1rem;
          border: none;
          border-radius: var(--radius-sm);
          cursor: pointer;
          transition: var(--transition-base);
          margin-top: 0.75rem;
          text-decoration: none;
          box-sizing: border-box;
        }

        .btn-whatsapp:hover {
          background-color: var(--color-whatsapp-hover);
        }

        .success-message {
          display: none;
          text-align: center;
          padding: 3rem 1rem;
        }

        .success-message.active {
          display: block;
        }

        .success-icon {
          width: 64px;
          height: 64px;
          background-color: rgba(37, 211, 102, 0.15);
          color: var(--color-whatsapp);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.5rem auto;
        }

        .success-icon svg {
          width: 32px;
          height: 32px;
          fill: currentColor;
        }

        .success-message h3 {
          font-family: var(--font-heading);
          font-size: 1.5rem;
          color: var(--color-slate-900);
          margin-bottom: 0.75rem;
        }

        .success-message p {
          font-family: var(--font-body);
          color: var(--color-slate-600