<script lang="ts">
  import type { Snippet } from 'svelte';
  import { capture, enter, follow, leave } from '../../modal-motion.js';

  interface Props {
    /** Abre/cierra el modal. Bindable: `bind:open`. */
    open?: boolean;
    /** Título del header. Si se omite, no se renderiza el header. */
    title?: string;
    /** Ancho del modal. */
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /** Se llama al cerrar (Esc, backdrop, botón o `.close()`). */
    onclose?: () => void;
    class?: string;
    children: Snippet;
    /** Contenido del footer (acciones). Si se omite, no se renderiza. */
    footer?: Snippet;
  }

  let {
    open = $bindable(false),
    title,
    size = 'md',
    onclose,
    class: extraClass = '',
    children,
    footer,
  }: Props = $props();

  const uid = $props.id();
  let dialog = $state<HTMLDialogElement>();

  // <dialog> nativo: showModal() da top-layer, focus-trap, Esc y ::backdrop
  // gratis. Sincronizamos el elemento con el prop `open`; cómo se ve entrar,
  // irse y acomodarse está en `modal-motion.ts`.
  $effect.pre(() => {
    if (!open && dialog?.open) capture(dialog);
  });
  $effect(() => {
    const el = dialog;
    if (!el) return;
    if (!open) {
      if (el.open) leave(el);
      return;
    }
    if (!el.open) enter(el);
    return follow(el);
  });

  // Esc cierra por el mismo camino que todo lo demás. Sin esto lo cerraba el
  // navegador antes de avisar, y se iba de golpe.
  function handleCancel(e: Event) {
    if (e.target !== dialog) return;
    e.preventDefault();
    open = false;
  }

  // El evento `close` del <dialog> llega siempre, se cierre como se cierre.
  function handleClose() {
    open = false;
    onclose?.();
  }

  // Cerrar al clic en el backdrop: un clic sobre ::backdrop tiene el propio
  // <dialog> como target (el contenido interno no). Tiene que haber empezado
  // ahí: el `click` llega a lo que tienen en común donde se apretó y donde se
  // soltó, así que elegir el texto de un campo y soltar afuera también llegaba
  // al <dialog>, y cerraba el formulario con todo lo escrito.
  let pressedOutside = false;
  function handlePointerDown(e: PointerEvent) {
    pressedOutside = e.target === dialog;
  }
  function handleClick(e: MouseEvent) {
    if (pressedOutside && e.target === dialog) open = false;
  }

  const cls = $derived(
    ['ix-modal', size !== 'md' ? `ix-modal--${size}` : '', extraClass]
      .filter(Boolean)
      .join(' '),
  );
</script>

<dialog
  bind:this={dialog}
  class={cls}
  aria-labelledby={title ? `${uid}-title` : undefined}
  oncancel={handleCancel}
  onclose={handleClose}
  onpointerdown={handlePointerDown}
  onclick={handleClick}
>
  {#if title}
    <div class="ix-modal__header">
      <h2 class="ix-modal__title" id="{uid}-title">{title}</h2>
      <button
        type="button"
        class="ix-modal__close"
        aria-label="Cerrar"
        onclick={() => (open = false)}
      >×</button>
    </div>
  {/if}

  <div class="ix-modal__body">
    {@render children()}
  </div>

  {#if footer}
    <div class="ix-modal__footer">
      {@render footer()}
    </div>
  {/if}
</dialog>
