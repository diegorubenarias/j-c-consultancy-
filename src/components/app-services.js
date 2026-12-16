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