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

        .btn-submit:hover {
          background-color: var(--color-accent-600);
          transform: translateY(-1px);
        }

        .btn-whatsapp {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5Rem;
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
          color: var(--color-slate-600);
          line-height: 1.6;
        }
      </style>

      <div class="container" id="contacto">
        <div class="header">
          <h2>Hablemos sobre el futuro de tu empresa</h2>
          <p>Contactanos para recibir un asesoramiento detallado sobre la solución que mejor se ajusta a tu realidad.</p>
        </div>

        <div class="grid">
          <div class="info-card">
            <h3>Datos de Contacto Directo</h3>
            <p>Atención personalizada directa con nuestro referente para evaluar las necesidades específicas de tu organización.</p>
            
            <div class="contact-item">
              <div class="contact-icon">
                <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>
              </div>
              <div class="contact-details">
                <h4>Referente</h4>
                <p>Carlos Arias</p>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">
                <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              </div>
              <div class="contact-details">
                <h4>Teléfono / WhatsApp</h4>
                <a href="https://wa.me/5492657643404" target="_blank" rel="noopener">+54 9 2657-643404</a>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">
                <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
              </div>
              <div class="contact-details">
                <h4>Correo Electrónico</h4>
                <a href="mailto:carlosruarias@gmail.com">carlosruarias@gmail.com</a>
              </div>
            </div>
          </div>

          <div class="form-card">
            <form id="contactForm">
              <div class="form-group">
                <label for="name">Nombre y Apellido *</label>
                <input type="text" id="name" name="name" required placeholder="Ej. Juan Pérez">
              </div>

              <div class="form-row">
                <div class="form-group">
                  <label for="segment">Empresa / Rubro *</label>
                  <select id="segment" name="segment" required>
                    <option value="" disabled selected>Seleccioná una opción</option>
                    <option value="PyME">PyME</option>
                    <option value="Agro">Agro</option>
                    <option value="Profesional">Profesional</option>
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                <div class="form-group">
                  <label for="phone">Teléfono *</label>
                  <input type="tel" id="phone" name="phone" required placeholder="Ej. 2657643404">
                </div>
              </div>

              <div class="form-group">
                <label for="email">Email *</label>
                <input type="email" id="email" name="email" required placeholder="juan@tuempresa.com">
              </div>

              <div class="form-group">
                <label for="message">Consulta / Servicio de interés *</label>
                <textarea id="message" name="message" required placeholder="Describí brevemente tu necesidad..."></textarea>
              </div>

              <button type="submit" class="btn-submit">Enviar Consulta</button>
              <a id="whatsappBtn" href="#" target="_blank" rel="noopener" class="btn-whatsapp" style="display: none;">
                <svg style="width:20px;height:20px;fill:currentColor;" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                Enviar directo por WhatsApp
              </a>
            </form>

            <div id="successMessage" class="success-message">
              <div class="success-icon">
                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>
              </div>
              <h3>¡Consulta enviada con éxito!</h3>
              <p>Gracias por contactarnos. Carlos Arias se comunicará con usted a la brevedad para coordinar el diagnóstico inicial.</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  setupListeners() {
    const form = this.shadowRoot.getElementById('contactForm');
    const successMsg = this.shadowRoot.getElementById('successMessage');
    const whatsappBtn = this.shadowRoot.getElementById('whatsappBtn');

    form.addEventListener('input', () => {
      const name = this.shadowRoot.getElementById('name').value;
      const segment = this.shadowRoot.getElementById('segment').value;
      const phone = this.shadowRoot.getElementById('phone').value;
      const email = this.shadowRoot.getElementById('email').value;
      const message = this.shadowRoot.getElementById('message').value;

      if (name && segment && phone && email && message) {
        const text = `Hola Carlos, mi nombre es ${name} (${segment}). Tel: ${phone}. Email: ${email}. Consulta: ${message}`;
        whatsappBtn.href = `https://wa.me/5492657643404?text=${encodeURIComponent(text)}`;
        whatsappBtn.style.display = 'inline-flex';
      } else {
        whatsappBtn.style.display = 'none';
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (form.checkValidity()) {
        form.style.display = 'none';
        successMsg.classList.add('active');
      }
    });
  }
}

customElements.define('app-contact', AppContact);
