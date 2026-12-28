<script lang="ts">
  // Una calificación de solo lectura: cuántas de cinco estrellas, llenas las
  // que tiene y apagadas las demás. No se toca —quien califica es el sistema o
  // quien la dio, no quien la mira—, así que no es un control: es una imagen
  // con su número en palabras, para el lector de pantalla y para el globo.

  interface Props {
    /** De 0 a `max`. Se redondea al entero: no hay media estrella. */
    value: number;
    max?: number;
    /** Lo que dice en palabras. Por omisión, «4 de 5 estrellas». */
    label?: string;
    /** El lado de cada estrella, en px. */
    size?: number;
    class?: string;
  }

  let { value, max = 5, label, size = 16, class: extraClass = '' }: Props = $props();

  const filled = $derived(Math.max(0, Math.min(max, Math.round(value))));
  const said = $derived(label ?? `${filled} de ${max} estrellas`);
</script>

<span class={['ix-stars', extraClass].filter(Boolean).join(' ')} role="img" aria-label={said} title={said}>
  {#each Array.from({ length: max }) as _, i (i)}
    <svg
      class={['ix-stars__star', i < filled && 'ix-stars__star--on']}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  {/each}
</span>
