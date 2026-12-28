<script lang="ts">
  import { onMount, type Snippet } from 'svelte';
  import IxIcon from '../primitives/IxIcon.svelte';

  interface Props {
    label?: string;
    placeholder?: string;
    value?: string;
    /** `date` y `time` son los nativos: el teléfono abre su propio selector, y
     * el valor viaja como `aaaa-mm-dd` o `hh:mm`. */
    type?: 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url' | 'date' | 'time';
    /** Sólo `type="number"`: límites y paso del control nativo. Sin ellos el
     * input acepta cualquier número (negativos incluidos). */
    min?: number;
    max?: number;
    step?: number;
    /** Teclado virtual sugerido en mobile — útil en `type="number"`. */
    inputmode?: 'numeric' | 'decimal' | 'text' | 'tel';
    /** Sólo `type="number"`: reemplaza las flechas nativas por botones −/+
     * consistentes (respeta `min`/`max`/`step`). El input sigue aceptando
     * las flechas del teclado para el usuario que teclea. */
    stepper?: boolean;
    disabled?: boolean;
    readonly?: boolean;
    required?: boolean;
    error?: string;
    hint?: string;
    id?: string;
    name?: string;
    autocomplete?: AutoFill;
    /** La mayúscula que pone sola el teclado del celular. En un usuario, un
     * documento o un código, `none`. Una contraseña la lleva siempre apagada. */
    autocapitalize?: 'none' | 'sentences' | 'words' | 'characters';
    /** El corrector, que en el celular además cambia lo que se escribió. En un
     * nombre de usuario o un código, `false`. En una contraseña está siempre
     * apagado: al mostrarla es un campo de texto más, y hay correctores que
     * mandan lo escrito a un servidor. */
    spellcheck?: boolean;
    /** Foco automático al montar — solo en desktop/puntero fino. En touch
     * (`hover: none` + `pointer: coarse`) no hace nada, para no disparar el
     * teclado virtual apenas carga la página. Válido en el campo primario
     * de una página de propósito único (ej. login). */
    autofocus?: boolean;
    /** En campos `password`, agrega un botón mostrar/ocultar. */
    revealable?: boolean;
    /** Lo que va pegado al campo, el «input group» de Bootstrap: la moneda
     * antes del número (`prefix="₲"`), la unidad después (`suffix="kg"`). Se
     * ve como parte de lo que se escribe, y la etiqueta queda sin ella; para
     * un lector de pantalla sigue en el nombre del campo. */
    prefix?: string;
    suffix?: string;
    /** Lo que va pegado al final y se toca, como el «Search» de un buscador
     * de Bootstrap: un `IxBtn`, con los bordes unidos al campo. */
    append?: Snippet;
    class?: string;
    oninput?: (e: Event & { currentTarget: HTMLInputElement }) => void;
    onchange?: (e: Event & { currentTarget: HTMLInputElement }) => void;
    onblur?: (e: FocusEvent) => void;
  }

  let {
    label,
    placeholder,
    value = $bindable(''),
    type = 'text',
    min,
    max,
    step,
    inputmode,
    stepper = false,
    disabled = false,
    readonly: readonlyProp = false,
    required = false,
    error,
    hint,
    id,
    name,
    autocomplete,
    autocapitalize,
    spellcheck,
    autofocus = false,
    revealable = false,
    prefix,
    suffix,
    append,
    class: extraClass = '',
    oninput,
    onchange,
    onblur,
  }: Props = $props();

  const uid = $props.id();

  let revealed = $state(false);
  const showReveal  = $derived(revealable && type === 'password');
  const currentType = $derived(showReveal && revealed ? 'text' : type);

  // Stepper numérico: botones −/+ que reemplazan las flechas nativas.
  const showStepper = $derived(stepper && type === 'number');
  // Vacío, un `<input type="number">` no entrega '' sino `null`, que como número
  // es 0: con un mínimo de 1, el «−» quedaba trabado.
  const numValue = $derived(value === '' || value == null ? Number.NaN : Number(value));
  const atMin = $derived(min !== undefined && !Number.isNaN(numValue) && numValue <= min);
  const atMax = $derived(max !== undefined && !Number.isNaN(numValue) && numValue >= max);

  // Suma/resta `step` (o 1) partiendo del valor actual (o `min`/0 si está
  // vacío), clampeando a `min`/`max`. Escribe en el campo y avisa con los mismos
  // eventos que si se hubiera tecleado: de ahí sale el binding, y quien escucha
  // `oninput` —`useForm` quita así la falta del servidor— se entera.
  function nudge(dir: 1 | -1) {
    if (!inputEl) return;
    const s = step ?? 1;
    const base = Number.isNaN(numValue) ? (min ?? 0) : numValue;
    // 0,1 + 0,2 da 0,30000000000000004: se queda con los decimales que había.
    const decimals = (n: number) => String(n).split('.')[1]?.length ?? 0;
    let next = Number((base + dir * s).toFixed(Math.max(decimals(s), decimals(base))));
    if (min !== undefined && next < min) next = min;
    if (max !== undefined && next > max) next = max;
    inputEl.value = String(next);
    inputEl.dispatchEvent(new Event('input', { bubbles: true }));
    inputEl.dispatchEvent(new Event('change', { bubbles: true }));
  }

  const inputId = $derived(id ?? `ix-input-${uid}`);
  const unit = $derived([prefix, suffix].filter(Boolean).join(' '));
  const wrapperCls = $derived(
    ['ix-field', error ? 'ix-field--error' : '', extraClass].filter(Boolean).join(' '),
  );

  let inputEl: HTMLInputElement | undefined = $state();

  // `autofocus` is handled in JS, not the native HTML attribute: on touch
  // devices it pops the virtual keyboard the instant the page loads, before
  // the user has done anything — invasive rather than helpful. Desktop
  // (no coarse pointer) keeps the expected "land on the page ready to
  // type" behavior.
  //
  // It never takes the focus from another field of the same form. A server
  // rendered page is there before its JS, so on a slow network this runs while
  // the person is already typing — and the rest of a password ended up in the
  // username field, in plain sight.
  onMount(() => {
    if (!autofocus || !inputEl) return;
    const isTouch = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    if (isTouch) return;
    const active = document.activeElement;
    const typing =
      (active instanceof HTMLInputElement ||
        active instanceof HTMLTextAreaElement ||
        active instanceof HTMLSelectElement) &&
      active.form !== null &&
      active.form === inputEl.form;
    if (!typing) inputEl.focus();
  });
</script>

<div class={wrapperCls}>
  {#if label}
    <label class="ix-label" for={inputId}>
      {label}{#if unit}<span class="ix-sr-only">{` (${unit})`}</span>{/if}{#if required}<span class="ix-req" aria-hidden="true">*</span>{/if}
    </label>
  {/if}

  {#snippet control()}
    <input
      bind:this={inputEl}
      class="ix-input"
      type={currentType}
      id={inputId}
      {name}
      {placeholder}
      {disabled}
      readonly={readonlyProp}
      {required}
      {autocomplete}
      {min}
      {max}
      {step}
      {inputmode}
      autocapitalize={type === 'password' ? 'none' : autocapitalize}
      spellcheck={type === 'password' ? false : spellcheck}
      autocorrect={type === 'password' || spellcheck === false ? 'off' : undefined}
      bind:value
      {oninput}
      {onchange}
      {onblur}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
    />
  {/snippet}

  {#if showReveal}
    <div class="ix-input-reveal">
      {@render control()}
      <button
        type="button"
        class="ix-input-reveal__toggle"
        onclick={() => (revealed = !revealed)}
        {disabled}
        aria-label={revealed ? 'Ocultar contraseña' : 'Mostrar contraseña'}
      >
        <IxIcon name={revealed ? 'eye-off' : 'eye'} size={16} ariaHidden />
      </button>
    </div>
  {:else if showStepper}
    <!-- Botones −/+ para puntero/touch; el input queda operable por teclado
         (flechas nativas), por eso los botones son tabindex="-1". -->
    <div class="ix-stepper">
      <button
        type="button"
        class="ix-stepper__btn"
        onclick={() => nudge(-1)}
        disabled={disabled || atMin}
        aria-label="Disminuir"
        tabindex="-1"
      >−</button>
      {@render control()}
      <button
        type="button"
        class="ix-stepper__btn"
        onclick={() => nudge(1)}
        disabled={disabled || atMax}
        aria-label="Aumentar"
        tabindex="-1"
      >+</button>
    </div>
  {:else if unit || append}
    <div class="ix-input-group">
      {#if prefix}<span class="ix-input-group__text" aria-hidden="true">{prefix}</span>{/if}
      {@render control()}
      {#if suffix}<span class="ix-input-group__text" aria-hidden="true">{suffix}</span>{/if}
      {@render append?.()}
    </div>
  {:else}
    {@render control()}
  {/if}

  {#if error}
    <span class="ix-field__error" id="{inputId}-error" role="alert">{error}</span>
  {:else if hint}
    <span class="ix-field__hint" id="{inputId}-hint">{hint}</span>
  {/if}
</div>
