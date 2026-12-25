import { setContext, getContext } from 'svelte';
import type { ToastKind } from './types.js';

const TOAST_KEY = Symbol('ix-toast');

interface ToastEntry {
  id: number;
  kind: ToastKind;
  message: string;
}

/** Cuánto queda a la vista un aviso que nadie mira de cerca. Lo que pide hacer
 *  algo —un error, una advertencia— dice más y se lee entero, así que dura el
 *  doble que una confirmación, que se entiende de un vistazo. */
const LIFETIME_MS: Record<ToastKind, number> = { ok: 4000, info: 4000, warn: 8000, err: 8000 };

function createToastContext() {
  let toasts = $state<ToastEntry[]>([]);
  let nextId = 0;
  let held = false;
  const timers = new Map<number, ReturnType<typeof setTimeout>>();

  function stop(id: number) {
    clearTimeout(timers.get(id));
    timers.delete(id);
  }

  function start(id: number, kind: ToastKind) {
    stop(id);
    timers.set(id, setTimeout(() => dismiss(id), LIFETIME_MS[kind]));
  }

  function dismiss(id: number) {
    stop(id);
    toasts = toasts.filter((t) => t.id !== id);
    // El que tenía encima el mouse o el foco ya no está para soltarlos.
    if (held) release();
  }

  /** Mientras alguien los lee —el mouse encima, el foco adentro— no se van. */
  function hold() {
    held = true;
    for (const id of [...timers.keys()]) stop(id);
  }

  function release() {
    held = false;
    for (const { id, kind } of toasts) start(id, kind);
  }

  function push(kind: ToastKind, message: string) {
    const id = nextId++;
    toasts = [...toasts, { id, kind, message }];
    if (!held) start(id, kind);
  }

  return {
    get toasts() { return toasts; },
    ok:      (msg: string) => push('ok', msg),
    err:     (msg: string) => push('err', msg),
    warn:    (msg: string) => push('warn', msg),
    info:    (msg: string) => push('info', msg),
    dismiss,
    hold,
    release,
  };
}

export type ToastContext = ReturnType<typeof createToastContext>;

export function provideToast(): ToastContext {
  const ctx = createToastContext();
  setContext(TOAST_KEY, ctx);
  return ctx;
}

export function useToast(): ToastContext {
  const ctx = getContext<ToastContext>(TOAST_KEY);
  if (!ctx) throw new Error('useToast: envolvé tu app en <IxToastProvider>');
  return ctx;
}
