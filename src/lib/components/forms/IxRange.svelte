<script lang="ts">
  // Un rango en un solo control: «[desde] a [hasta]», de fechas o de horas.
  // Dos campos nativos —el teléfono abre su propio selector— bajo una sola
  // etiqueta, en vez de cuatro campos sueltos para dos rangos. Cada extremo
  // lleva su `name` y su falta, para que un formulario marque el que está
  // mal; debajo se muestra una sola: la del primero que la tenga.

  interface Props {
    label: string;
    type?: 'date' | 'time';
    /** Los extremos, como los da el campo nativo: `2027-02-01`, `18:00`. */
    from?: string;
    to?: string;
    nameFrom?: string;
    nameTo?: string;
    /** Lo que oye un lector de pantalla en cada campo: «Desde el día». */
    labelFrom: string;
    labelTo: string;
    /** La palabra entre los dos. */
    joiner?: string;
    hint?: string;
    errorFrom?: string;
    errorTo?: string;
    disabled?: boolean;
    class?: string;
  }

  let {
    label,
    type = 'date',
    from = $bindable(''),
    to = $bindable(''),
    nameFrom,
    nameTo,
    labelFrom,
    labelTo,
    joiner = 'a',
    hint,
    errorFrom,
    errorTo,
    disabled = false,
    class: extraClass = '',
  }: Props = $props();

  const uid = $props.id();
  const error = $derived(errorFrom || errorTo || '');
  const described = $derived(error ? `ix-range-${uid}-error` : hint ? `ix-range-${uid}-hint` : undefined);
  const wrapperCls = $derived(
    ['ix-field', error ? 'ix-field--error' : '', extraClass].filter(Boolean).join(' '),
  );
</script>

<div class={wrapperCls}>
  <span class="ix-label" id="ix-range-{uid}-label">{label}</span>
  <div class="ix-range" role="group" aria-labelledby="ix-range-{uid}-label">
    <input
      class="ix-input"
      {type}
      name={nameFrom}
      aria-label={labelFrom}
      {disabled}
      bind:value={from}
      aria-invalid={errorFrom ? 'true' : undefined}
      aria-describedby={described}
    />
    <span class="ix-range__joiner" aria-hidden="true">{joiner}</span>
    <input
      class="ix-input"
      {type}
      name={nameTo}
      aria-label={labelTo}
      {disabled}
      bind:value={to}
      aria-invalid={errorTo ? 'true' : undefined}
      aria-describedby={described}
    />
  </div>
  {#if error}
    <span class="ix-field__error" id="ix-range-{uid}-error" role="alert">{error}</span>
  {:else if hint}
    <span class="ix-field__hint" id="ix-range-{uid}-hint">{hint}</span>
  {/if}
</div>
