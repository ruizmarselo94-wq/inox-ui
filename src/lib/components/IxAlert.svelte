<script lang="ts">
  /**
   * El aviso de un formulario o de una pantalla: lo que salió mal y no es de
   * un campo —«No se pudo guardar», sin conexión—. Sin `message` no ocupa
   * lugar, así que va fijo arriba del formulario, sin `{#if}`. Se anuncia al
   * aparecer.
   */
  interface Props {
    message?: string;
    class?: string;
  }

  let { message, class: extraClass = '' }: Props = $props();
</script>

{#if message}
  <p class={['ix-alert', extraClass].filter(Boolean).join(' ')} role="alert">{message}</p>
{/if}
