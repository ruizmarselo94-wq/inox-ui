<script lang="ts">
  /**
   * El aviso de un formulario o de una pantalla: lo que salió mal y no es de
   * un campo —«No se pudo guardar», sin conexión—. Sin `message` no ocupa
   * lugar, así que va fijo arriba del formulario, sin `{#if}`.
   *
   * Con `variant="ok"`, lo que salió bien dentro de un modal que sigue
   * abierto: ahí un toast queda detrás del velo.
   *
   * Con `onclose` lleva su cruz: el aviso de una pantalla, que se va cuando
   * quien lo lee lo cierra. Lo que pasa con el foco después lo decide quien lo
   * usa, porque el botón que lo tenía desaparece.
   *
   * Lo que salió mal o pide atención se anuncia enseguida (`alert`); lo que
   * salió bien o informa, sin interrumpir (`status`).
   */
  interface Props {
    message?: string;
    variant?: 'err' | 'ok' | 'warn' | 'info';
    /** Con esto lleva su cruz, y se llama al tocarla. */
    onclose?: () => void;
    /** El nombre de la cruz para un lector de pantalla. */
    closeLabel?: string;
    class?: string;
  }

  let { message, variant = 'err', onclose, closeLabel = 'Cerrar aviso', class: extraClass = '' }: Props = $props();

  const role = $derived(variant === 'err' || variant === 'warn' ? 'alert' : 'status');
</script>

{#if message}
  <p
    class={['ix-alert', variant !== 'err' ? `ix-alert--${variant}` : '', onclose ? 'ix-alert--dismissible' : '', extraClass]
      .filter(Boolean)
      .join(' ')}
    {role}
  >
    {message}
    {#if onclose}
      <button type="button" class="ix-alert__close" aria-label={closeLabel} onclick={onclose}></button>
    {/if}
  </p>
{/if}
