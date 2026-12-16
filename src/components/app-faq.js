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
          font