/**
 * El movimiento de los modales, en un solo lugar: cómo se va uno, cómo lo
 * reemplaza otro y cómo se acomoda cuando cambia lo que muestra. Lo usa
 * `IxModal`; quien consume la librería no llama nada de acá.
 *
 * Todo es imagen y nada es comportamiento. El `<dialog>` se abre y se cierra
 * en el mismo instante que sin esto —el foco vuelve, lo de atrás ya se puede
 * tocar—, y lo que se ve irse es una copia que no recibe nada.
 *
 * Con «menos movimiento» en el sistema, no hay nada: aparece y desaparece.
 */

interface Size {
  width: number;
  height: number;
}

/** Un modal que se está yendo: su tamaño y la copia que se desvanece. */
interface Leaving extends Size {
  at: number;
  copy: HTMLElement | null;
  scrolled: { part: Element; top: number; left: number }[];
}

/** El último que se fue. Si otro se abre enseguida, lo está reemplazando. */
let leaving: Leaving | null = null;

/** Cuánto puede tardar el otro en abrirse para seguir siendo un reemplazo. */
const REPLACING_MS = 100;

const resizing = new WeakMap<HTMLElement, Animation>();
const settled = new WeakMap<HTMLElement, Size>();

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Entre una pantalla y otra, el navegador ya está fundiendo todo lo que se ve.
 * Un modal que además entra por su cuenta aclaraba el fondo a mitad de camino.
 */
function betweenScreens(): boolean {
  try {
    return document.documentElement.matches(':active-view-transition');
  } catch {
    return false;
  }
}

// ── Cerrar ───────────────────────────────────────────────────────────────────

/**
 * Copia el modal **antes** de que cambie el contenido: quien lo usa suele
 * vaciarlo en el mismo momento en que lo cierra, y sin la copia se veía irse
 * una caja vacía y encogida. Por eso se llama desde un `$effect.pre`.
 */
export function capture(dialog: HTMLDialogElement) {
  const { width, height, top, left } = dialog.getBoundingClientRect();
  leaving?.copy?.remove();
  leaving = { width, height, at: performance.now(), copy: null, scrolled: [] };
  if (calm() || !('popover' in HTMLElement.prototype)) return;

  const copy = document.createElement('div');
  copy.className = `${dialog.className} ix-modal-leaving`;
  copy.append(...dialog.cloneNode(true).childNodes);

  const parts = copy.querySelectorAll('*');
  dialog.querySelectorAll('*').forEach((original, i) => {
    const part = parts[i];
    // Lo que `cloneNode` no trae: lo elegido en un `<select>` y hasta dónde
    // estaba desplazada cada parte.
    if (original instanceof HTMLSelectElement) {
      (part as HTMLSelectElement).selectedIndex = original.selectedIndex;
    }
    if (original.scrollTop > 0 || original.scrollLeft > 0) {
      leaving?.scrolled.push({ part, top: original.scrollTop, left: original.scrollLeft });
    }
    // Y lo que no tiene que traer: un `name` repetido le saca la marca al
    // radio de verdad, y `autofocus` se lleva el foco.
    for (const name of ['id', 'name', 'for', 'form', 'autofocus']) part.removeAttribute(name);
  });

  copy.inert = true;
  copy.popover = 'manual';
  copy.setAttribute('aria-hidden', 'true');
  copy.style.cssText = `top:${top}px;left:${left}px;width:${width}px;height:${height}px`;
  copy.addEventListener('animationend', (e) => {
    if (e.target === copy) copy.remove();
  });
  leaving.copy = copy;
}

/** Cierra el modal y deja la copia yéndose, encima de lo que esté abierto. */
export function leave(dialog: HTMLDialogElement) {
  dialog.close();
  if (!leaving?.copy) return;
  // Al lado del original, para heredar lo mismo que heredaba él.
  dialog.after(leaving.copy);
  raise(leaving);
}

function raise({ copy, scrolled }: Leaving) {
  if (!copy?.isConnected) return;
  if (copy.matches(':popover-open')) copy.hidePopover();
  copy.showPopover();
  for (const { part, top, left } of scrolled) part.scrollTo({ top, left, behavior: 'instant' });
}

// ── Abrir ────────────────────────────────────────────────────────────────────

/**
 * Abre el modal. Si reemplaza a otro —un menú que abre un formulario, una
 * ficha que pide el motivo de una anulación—, el fondo ya estaba oscuro y
 * sigue igual, y la caja nace del tamaño de la anterior y se acomoda: se ve
 * una caja que cambia de contenido, y no una que se va y otra que llega.
 */
export function enter(dialog: HTMLDialogElement) {
  const previous = leaving && performance.now() - leaving.at < REPLACING_MS ? leaving : null;
  dialog.toggleAttribute('data-replacing', previous !== null || betweenScreens());
  dialog.showModal();
  if (!previous) return;
  previous.copy?.setAttribute('data-replaced', '');
  raise(previous);
  resize(dialog, previous);
}

// ── Acomodarse ───────────────────────────────────────────────────────────────

const measure = (el: HTMLElement): Size => ({ width: el.offsetWidth, height: el.offsetHeight });

/** Lleva el modal de un tamaño al que le toca por su contenido. */
function resize(dialog: HTMLElement, from: Size) {
  const to = measure(dialog);
  settled.set(dialog, to);
  if (calm() || (Math.abs(from.width - to.width) < 1 && Math.abs(from.height - to.height) < 1)) return;

  const style = getComputedStyle(dialog);
  const time = style.getPropertyValue('--ix-t-normal').trim();
  const frame = ({ width, height }: Size) => ({
    width: `${width}px`,
    height: `${height}px`,
    maxWidth: 'none',
    maxHeight: 'none',
  });
  const animation = dialog.animate([frame(from), frame(to)], {
    duration: Number.parseFloat(time) * (time.endsWith('ms') ? 1 : 1000) || 0,
    easing: style.getPropertyValue('--ix-ease').trim() || 'ease',
  });
  animation.onfinish = () => stop(dialog);
  resizing.set(dialog, animation);
  dialog.toggleAttribute('data-resizing', true);
}

function stop(dialog: HTMLElement) {
  resizing.get(dialog)?.cancel();
  resizing.delete(dialog);
  dialog.removeAttribute('data-resizing');
}

/**
 * Mientras está abierto, un cambio en lo que muestra —llegan los datos,
 * aparece un error, se pasa a otra vista— lo lleva a su tamaño nuevo en vez de
 * saltar. Lo dispara el contenido y no el tamaño: girar el celular o achicar
 * la ventana también cambian el tamaño, y ahí tiene que acompañar al momento.
 */
export function follow(dialog: HTMLDialogElement): () => void {
  if (!resizing.has(dialog)) settled.set(dialog, measure(dialog));

  const sizes = new ResizeObserver(() => {
    if (!resizing.has(dialog)) settled.set(dialog, measure(dialog));
  });
  const content = new MutationObserver(() => {
    const from = resizing.has(dialog) ? measure(dialog) : settled.get(dialog);
    stop(dialog);
    if (from && dialog.open) resize(dialog, from);
  });
  sizes.observe(dialog);
  content.observe(dialog, { childList: true, characterData: true, subtree: true });

  return () => {
    sizes.disconnect();
    content.disconnect();
    stop(dialog);
  };
}
