import type { Action } from 'svelte/action';

/**
 * Un globo con el nombre de un botón, arriba de él, al pasar el mouse o al
 * llegar con el teclado. Es para los botones que son solo un ícono: el
 * `title` del navegador tarda, sale gris y no se puede diseñar.
 *
 * ```svelte
 * <button aria-label="Editar a Sofía" use:tooltip={'Editar'}>…</button>
 * <button aria-label="Borrar a Sofía" use:tooltip={{ text: 'Borrar', tone: 'danger' }}>…</button>
 * ```
 *
 * **El botón lleva su propio nombre** (`aria-label`): el globo lo repite para
 * el ojo y el lector de pantalla no lo anuncia, porque diría lo mismo dos
 * veces. Con el dedo no aparece —no hay mouse que se pose— y el toque hace lo
 * suyo.
 *
 * Hay un solo globo en la página, en la capa superior (`popover`): ningún
 * `overflow` lo recorta, y una tabla que se corre de costado no lo esconde.
 * Se ubica con JavaScript y no con `anchor-name`, que Firefox todavía no
 * tiene. Como vive en el `body`, lejos del botón, toma del botón los tokens
 * `--ix-tooltip-*`: se ve como el lugar donde está el botón. La letra también
 * sale de un token y no del botón, porque un `<button>` no hereda la de la
 * página: el globo de un botón salía en Arial y el de un enlace, al lado, no.
 *
 * Esc lo cierra, el puntero puede pasar del botón al globo sin que se vaya
 * (WCAG 1.4.13), y se va al tocar el botón, al hacer scroll o al cambiar el
 * tamaño de la ventana.
 */

export interface TooltipOptions {
  text: string;
  /** `danger` toma el color de peligro, como el botón que explica. */
  tone?: 'default' | 'danger';
}

type Param = string | TooltipOptions | null | undefined;

/** Los tokens que el globo lee del lugar del botón. Ninguno está declarado en
 *  `tokens.scss`: cada uno tiene su respaldo en `_tooltip.scss`. */
const TOKENS = [
  '--ix-tooltip-bg',
  '--ix-tooltip-fg',
  '--ix-tooltip-danger-bg',
  '--ix-tooltip-danger-fg',
  '--ix-tooltip-font-family',
  '--ix-tooltip-font-size',
  '--ix-tooltip-radius',
  '--ix-tooltip-opacity',
  '--ix-tooltip-max-width',
];

/** Entre el globo y el botón: la flecha, que llega a tocarlo. */
const GAP = 6;
/** Lo mínimo hasta el borde de la ventana. */
const EDGE = 8;
/** Lo que espera al salir del botón, para cruzar al globo sin que se vaya. */
const LEAVE_MS = 100;

let tip: HTMLElement | null = null;
let inner: HTMLElement | null = null;
let owner: HTMLElement | null = null;
let leaveTimer: ReturnType<typeof setTimeout> | undefined;

function normalize(param: Param): TooltipOptions | null {
  if (!param) return null;
  const options = typeof param === 'string' ? { text: param } : param;
  return options.text ? options : null;
}

function element(): HTMLElement {
  if (tip?.isConnected && inner) return tip;
  tip = document.createElement('div');
  tip.className = 'ix-tooltip';
  tip.setAttribute('popover', 'manual');
  tip.setAttribute('aria-hidden', 'true');
  inner = document.createElement('span');
  inner.className = 'ix-tooltip-inner';
  tip.append(inner);
  tip.addEventListener('pointerenter', () => clearTimeout(leaveTimer));
  tip.addEventListener('pointerleave', () => hide());
  document.body.append(tip);
  return tip;
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') hide();
}

function onMove() {
  hide();
}

function show(node: HTMLElement, options: TooltipOptions) {
  clearTimeout(leaveTimer);
  const el = element();
  if (!inner) return;
  inner.textContent = options.text;
  el.classList.toggle('ix-tooltip--danger', options.tone === 'danger');

  const from = getComputedStyle(node);
  for (const name of TOKENS) {
    const value = from.getPropertyValue(name).trim();
    if (value) el.style.setProperty(name, value);
    else el.style.removeProperty(name);
  }

  if (!el.matches(':popover-open')) el.showPopover();
  if (owner !== node) {
    owner = node;
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onMove, { capture: true, passive: true });
    window.addEventListener('resize', onMove, { passive: true });
  }
  place(node, el);
}

/** Arriba y al centro del botón; abajo si arriba no entra, y corrido hacia
 *  adentro si se sale por un costado. La flecha sigue apuntando al botón. */
function place(node: HTMLElement, el: HTMLElement) {
  const at = node.getBoundingClientRect();
  const width = el.offsetWidth;
  const height = el.offsetHeight;
  let top = at.top - height - GAP;
  const below = top < EDGE;
  if (below) top = at.bottom + GAP;
  const center = at.left + at.width / 2;
  const left = Math.min(Math.max(center - width / 2, EDGE), window.innerWidth - width - EDGE);
  el.classList.toggle('ix-tooltip--below', below);
  el.style.top = `${top}px`;
  el.style.left = `${left}px`;
  el.style.setProperty('--ix-tooltip-arrow-x', `${center - left}px`);
}

function hide() {
  clearTimeout(leaveTimer);
  if (!owner) return;
  owner = null;
  document.removeEventListener('keydown', onKey);
  window.removeEventListener('scroll', onMove, { capture: true });
  window.removeEventListener('resize', onMove);
  if (tip?.matches(':popover-open')) tip.hidePopover();
}

export const tooltip: Action<HTMLElement, Param> = (node, param) => {
  let options = normalize(param);

  const enter = (e: PointerEvent) => {
    if (e.pointerType === 'mouse' && options) show(node, options);
  };
  const leave = () => {
    if (owner !== node) return;
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(hide, LEAVE_MS);
  };
  // Solo con el teclado: el foco que deja un clic no es para leer el nombre.
  const focus = () => {
    if (options && node.matches(':focus-visible')) show(node, options);
  };
  const close = () => {
    if (owner === node) hide();
  };

  node.addEventListener('pointerenter', enter);
  node.addEventListener('pointerleave', leave);
  node.addEventListener('focus', focus);
  node.addEventListener('blur', close);
  node.addEventListener('click', close);

  return {
    update(next) {
      options = normalize(next);
      if (owner !== node) return;
      if (options) show(node, options);
      else hide();
    },
    destroy() {
      node.removeEventListener('pointerenter', enter);
      node.removeEventListener('pointerleave', leave);
      node.removeEventListener('focus', focus);
      node.removeEventListener('blur', close);
      node.removeEventListener('click', close);
      close();
    },
  };
};
