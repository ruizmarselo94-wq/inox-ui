<script lang="ts">
  import { tick } from 'svelte';
  import IxModal from './primitives/IxModal.svelte';

  /**
   * La pregunta antes de algo que no se hace sin querer —dar de baja, anular—:
   * el título y una línea al centro, y abajo dos botones de texto que se
   * reparten el ancho, el que hace primero. Con `danger`, el título y ese
   * botón van en el color de peligro.
   *
   * El foco empieza en el que no hace nada. El título va también al
   * encabezado del modal, que no se ve: es el nombre del diálogo para un
   * lector de pantalla.
   */
  interface Props {
    open?: boolean;
    title: string;
    message: string;
    /** El botón que hace: verbo y objeto, «Sí, dar de baja». */
    confirm: string;
    /** El que no hace nada. */
    cancel?: string;
    danger?: boolean;
    /** Mientras lo hace: el botón no responde dos veces. */
    busy?: boolean;
    onConfirm: () => void | Promise<void>;
  }

  let {
    open = $bindable(false),
    title,
    message,
    confirm,
    cancel = 'Cancelar',
    danger = false,
    busy = false,
    onConfirm,
  }: Props = $props();

  let no = $state<HTMLButtonElement>();

  // Después del `tick` y del cuadro siguiente: recién abierto, el `<dialog>`
  // deja el foco en su primer botón.
  $effect(() => {
    if (!open) return;
    void tick().then(() => requestAnimationFrame(() => no?.focus()));
  });
</script>

<IxModal bind:open {title} class={danger ? 'ix-confirm ix-confirm--danger' : 'ix-confirm'}>
  {#if open}
    <p class="ix-confirm__title" aria-hidden="true">{title}</p>
    <p class="ix-confirm__message">{message}</p>
  {/if}
  {#snippet footer()}
    <button type="button" class="ix-confirm__yes" disabled={busy} onclick={() => void onConfirm()}>{confirm}</button>
    <button bind:this={no} type="button" class="ix-confirm__no" onclick={() => (open = false)}>{cancel}</button>
  {/snippet}
</IxModal>
