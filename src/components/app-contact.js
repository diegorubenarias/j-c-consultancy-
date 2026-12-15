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

        .info-col {
          background-color: var(--color-bg-white);