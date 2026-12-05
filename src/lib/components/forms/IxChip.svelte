<script lang="ts">
  import type { Snippet } from 'svelte';
  import IxIcon from '../primitives/IxIcon.svelte';

  // Una ficha que se prende y se apaga: para elegir varias cosas de una lista
  // corta que se ve entera —los medios de pago que acepta un comercio—. Siete
  // interruptores en fila ocupan siete renglones; siete fichas, dos o tres.
  // Es un `<button>` con `aria-pressed`, y prendida lleva una tilde: el estado
  // no depende solo del color.

  interface Props {
    /** Prendida o apagada. Con `bind:pressed`, tocarla la cambia. */
    pressed?: boolean;
    disabled?: boolean;
    class?: string;
    /** El id de lo que la explica: una falta que va debajo del grupo. */
    describedby?: string;
    onchange?: (pressed: boolean) => void;
    children: Snippet;
  }

  let {
    pressed = $bindable(false),
    disabled = false,
    class: extraClass = '',
    describedby,
    onchange,
    children,
  }: Props = $props();

  function toggle() {
    pressed = !pressed;
    onchange?.(pressed);
  }
</script>

<button
  type="button"
  class={['ix-chip', pressed ? 'ix-chip--on' : '', extraClass].filter(Boolean).join(' ')}
  aria-pressed={pressed}
  aria-describedby={describedby}
  {disabled}
  onclick={toggle}
>
  {#if pressed}<IxIcon name="check" size={14} ariaHidden />{/if}
  {@render children()}
</button>
