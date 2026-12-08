// Travesías
// Acciones

/** Acción de Svelte para inyectar un icono SVG como variable CSS `--icon`.
 * @param {HTMLElement} node Elemento HTML al que se aplica la acción.
 * @param {Object} params Parámetros de configuración del icono.
 * @param {string} params.svg Cadena SVG en texto crudo.
 * @param {string} [params.color='--color-muted-light'] Color en hexadecimal, nombre o variable CSS.
 * @param {number} [params.size=16] Tamaño en píxeles (ancho y alto).
 */
export function icon(node, { svg, color = '--color-muted-light', size = 16 }) {

  const varName = color.replace(/^var\(|\)$/g, '').trim();
  const resolved = color.startsWith('--') || color.startsWith('var(')
    ? getComputedStyle(document.documentElement).getPropertyValue(varName).trim() || color
    : color;

  const clean = svg
    .replace(/\s(stroke|width|height)="[^"]*"/g, '')
    .replace('<svg', `<svg width="${size}" height="${size}" stroke="${resolved}"`);

  node.style.setProperty('--icon', `url("data:image/svg+xml,${encodeURIComponent(clean)}")`);
  
}