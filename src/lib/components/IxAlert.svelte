<script lang="ts">
  /**
   * El aviso de un formulario o de una pantalla: lo que salió mal y no es de
   * un campo —«No se pudo guardar», sin conexión—. Sin `message` no ocupa
   * lugar, así que va fijo arriba del formulario, sin `{#if}`. Se anuncia al
   * aparecer.
   *
   * Con `variant="ok"`, lo que salió bien dentro de un modal que sigue
   * abierto: ahí un toast queda detrás del velo.
   */
  interface Props {
    message?: string;
    variant?: 'err' | 'ok';
    class?: string;
  }

  let { message, variant = 'err', class: extraClass = '' }: Props = $props();
</script>

{#if message}
  <p class={['ix-alert', variant === 'ok' ? 'ix-alert--ok' : '', extraClass].filter(Boolean).join(' ')} role="alert">{message}</p>
{/if}
