# Convenciones del Proyecto - Portal Corporativo

- **Stack:** HTML5 semántico, CSS3 moderno (Variables CSS, Flexbox/Grid), JavaScript ES6+ y Web Components nativos.
- **Estilo Visual:** Sobrio, institucional, confiable (paleta azul marino, gris pizarra, blanco y acentos sutiles).
- **Web Components:** 
  - Nombrar archivos en kebab-case (ej. `app-navbar.js`, `service-card.js`).
  - Registrar etiquetas con prefijo `app-` (ej. `customElements.define('app-navbar', AppNavbar)`).
  - Usar Shadow DOM (`this.attachShadow({ mode: 'open' })`) para encapsular estilos.
- **Idioma:** Todo el contenido visible para el usuario debe estar en español formal.
