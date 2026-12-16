class AppServices extends HTMLElement {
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

        .category-container {
          margin-bottom: 5rem;
        }

        .category-container:last-of-type {
          margin-bottom: 4rem;
        }

        .category-title {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-primary-900);
          margin-bottom: 2rem;
          padding-bottom