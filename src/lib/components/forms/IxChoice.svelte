<script lang="ts">
  // Elegir una de pocas opciones que se ven todas —el medio de pago, el tipo
  // de un movimiento—: botones del mismo ancho en una grilla, dos en mitades,
  // tres en tercios, y las que no entran en filas parejas. Cada botón tomaba
  // el ancho de su texto, y una fila llevaba dos y la siguiente una.
  //
  // Es un grupo de radios (WAI-ARIA): Tab entra a la elegida y las flechas
  // cambian la elección; la elegida va rellena, no solo de otro tono.

  interface ChoiceOption {
    value: string;
    label: string;
  }

  interface Props {
    options: ChoiceOption[];
    /** La elegida. Con `bind:value`, tocar otra la cambia. */
    value?: string;
    /** Qué se elige, para un lector de pantalla: «Medio de pago». */
    label: string;
    /** El id de lo que la explica: una falta que va debajo del grupo. */
    describedby?: string;
    /** Falta elegir —o lo elegido no vale—: el grupo se marca como un campo
     *  con error, y `useForm` le pasa el foco como a cualquier campo. */
    invalid?: boolean;
    class?: string;
    onchange?: (value: string) => void;
  }

  let {
    options,
    value = $bindable(),
    label,
    describedby,
    invalid = false,
    class: extraClass = '',
    onchange,
  }: Props = $props();

  let group = $state<HTMLDivElement>();
  /// El ancho del botón más angosto que entra sin cortar una palabra: la más
  /// larga de todas, con su aire. Con menos, «Transferencia» se salía del
  /// borde en un tercio de celular; con este piso, la grilla baja a menos
  /// columnas antes que cortarla.
  let fit = $state(0);
  let width = $state(0);
  let gap = $state(0);
  let least = $state(88);

  /// Cuántas columnas, para que las filas queden parejas: las mismas filas que
  /// llenando cada una, pero repartidas por igual. Cuatro que no entran en una
  /// fila van dos y dos; llenando, iban tres y una suelta debajo. En 0, antes
  /// de medir, la grilla llena cada fila sola (`auto-fit`).
  const columns = $derived.by(() => {
    const n = options.length;
    if (n === 0 || width === 0 || fit === 0) return 0;
    const most = Math.max(1, Math.floor((width + gap) / (Math.max(least, fit) + gap)));
    return n <= most ? n : Math.ceil(n / Math.ceil(n / most));
  });

  const current = $derived(options.findIndex((o) => o.value === value));

  $effect(() => {
    void options.length;
    const el = group;
    if (!el) return;
    let frame = 0;
    void document.fonts.ready.then(() => {
      frame = requestAnimationFrame(() => {
        const style = getComputedStyle(el);
        gap = Number.parseFloat(style.columnGap) || 0;
        least = Number.parseFloat(style.getPropertyValue('--ix-choice-min')) || 88;
        const widths = [...el.children].map((b) => {
          const button = b as HTMLElement;
          button.style.width = 'min-content';
          const w = button.getBoundingClientRect().width;
          button.style.width = '';
          return w;
        });
        fit = Math.ceil(Math.max(0, ...widths));
      });
    });
    return () => cancelAnimationFrame(frame);
  });

  function pick(i: number) {
    const o = options[i];
    if (!o) return;
    if (o.value !== value) {
      value = o.value;
      onchange?.(o.value);
    }
  }

  function onkeydown(e: KeyboardEvent, i: number) {
    const last = options.length - 1;
    const to = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? (i === last ? 0 : i + 1)
      : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? (i === 0 ? last : i - 1)
      : e.key === 'Home' ? 0
      : e.key === 'End' ? last
      : null;
    if (to === null) return;
    e.preventDefault();
    pick(to);
    group?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[to]?.focus();
  }
</script>

<div
  bind:this={group}
  bind:clientWidth={width}
  class={['ix-choice', extraClass].filter(Boolean).join(' ')}
  style:--ix-choice-fit={fit > 0 ? `${fit}px` : undefined}
  style:--ix-choice-cols={columns > 0 ? columns : undefined}
  role="radiogroup"
  aria-label={label}
  aria-describedby={describedby}
  aria-invalid={invalid ? 'true' : undefined}
>
  {#each options as o, i (o.value)}
    <button
      type="button"
      role="radio"
      class="ix-choice__option"
      aria-checked={i === current}
      tabindex={i === current || (current < 0 && i === 0) ? 0 : -1}
      onclick={() => pick(i)}
      onkeydown={(e) => onkeydown(e, i)}
    >{o.label}</button>
  {/each}
</div>
