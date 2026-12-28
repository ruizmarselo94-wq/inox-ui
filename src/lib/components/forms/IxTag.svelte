<script lang="ts">
  import type { Snippet } from 'svelte';
  import IxIcon from '../primitives/IxIcon.svelte';

  // Una ficha con algo ya elegido y su cruz para sacarlo: las opciones de una
  // parte, los destinatarios de un envío. No se prende ni se apaga —eso es
  // IxChip—: está, y la cruz la saca. La cruz va adentro y al final, como en
  // Bootstrap 5, Gmail o Carbon: suelta entre dos nombres, se leía como un
  // separador.

  interface Props {
    /** El nombre de la cruz para un lector de pantalla: «Quitar Fanta». */
    removeLabel: string;
    onremove: () => void;
    disabled?: boolean;
    class?: string;
    children: Snippet;
  }

  let { removeLabel, onremove, disabled = false, class: extraClass = '', children }: Props = $props();
</script>

<span class={['ix-tag', extraClass].filter(Boolean).join(' ')}>
  <span class="ix-tag__text">{@render children()}</span>
  <button type="button" class="ix-tag__remove" aria-label={removeLabel} {disabled} onclick={onremove}>
    <IxIcon name="x" size={12} ariaHidden />
  </button>
</span>
