// Lee los tokens de color del CSS en el momento de dibujar: así el modo oscuro llega a los gráficos sin duplicar valores.
const nombres = ['papel', 'tinta', 'tinta-suave', 'cuadricula', 'plantilla', 'violeta', 'resaltador', 'ok', 'error', 'linea'];

export function paleta(el = document.documentElement) {
  const cs = getComputedStyle(el);
  return Object.fromEntries(nombres.map((n) => [n.replace(/-(\w)/g, (_, c) => c.toUpperCase()), cs.getPropertyValue(`--${n}`).trim() || '#888']));
}
