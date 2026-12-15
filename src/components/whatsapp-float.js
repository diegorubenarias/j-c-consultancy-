class WhatsappFloat extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const phone = this.getAttribute('phone') || '5492657643404';
    const message = encodeURIComponent('Hola Carlos, me gustaría solicitar un diagnóstico inicial y asesoramiento financiero para mi empresa.');
    const whatsappUrl = `https://wa.me/${phone}?text=${message}`;

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          z-index: 999;
        }

        .whatsapp-float-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background-color: var(--color-whatsapp, #25D366);
          color: #ffffff;
          border-radius: 50%;
          box-shadow: 0 4px 14px rgba(37, 211, 102, 0.4);
          transition: var(--transition-base, all 0.25s ease);
          text-decoration: none;
        }

        .whatsapp-float-btn:hover {
          background-color: var(--color-whatsapp-hover, #1EBE5D);
          transform: scale(1.08);
          box-shadow: 0 6px 20px rgba(37, 211, 102, 0.6);
        }

        .whatsapp-icon {
          width: 34px;
          height: 34px;
          fill: currentColor;
        }
      </style>

      <a href="${whatsappUrl}" class="whatsapp-float-btn" target="_blank" rel="noopener noreferrer" aria-label="Chat de WhatsApp con Carlos Arias">
        <svg class="whatsapp-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.472 14.382c-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.406 0 0 5.405 0 12.05c0 2.125.556 4.202 1.613 6.02L0 24l6.096-1.59a11.939 11.939 0 005.954 1.595h.005c6.643 0 12.05-5.405 12.05-12.05 0-3.218-1.252-6.244-3.525-8.517z"/>
        </svg>
      </a>
    `;
  }
}

customElements.define('whatsapp-float', WhatsappFloat);
