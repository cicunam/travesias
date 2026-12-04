// Travesías
// Funciones de apoyo
// Iconos

/**
 * Aplica un color (hex, nombre o variable CSS) a un SVG en texto crudo.
* @param {string} svg
 * @param {string} color
 * @returns {string}
 */
export function applyColor(svg, color) {

  let resolvedColor = color;

  // Si empieza con '--' o 'var(', extrae el valor real en el navegador
  if (typeof window !== 'undefined' && (color.startsWith('--') || color.startsWith('var('))) {
    const varName = color.replace(/^var\(|\)$/g, '').trim();
    resolvedColor = getComputedStyle(document.documentElement)
      .getPropertyValue(varName)
      .trim() || color;
  }

  const coloredSvg = svg
    .replace(/stroke="[^"]*"/g, '')
    .replace('<svg', `<svg stroke="${resolvedColor}"`);

  return `url("data:image/svg+xml,${encodeURIComponent(coloredSvg)}")`;

}
