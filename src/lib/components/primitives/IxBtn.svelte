<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { BtnVariant, BtnSize } from '../../types.js';
  import IxSpinner from './IxSpinner.svelte';

  interface Props {
    variant?: BtnVariant;
    size?: BtnSize;
    full?: boolean;
    disabled?: boolean;
    /**
     * Lo que hace está en curso: muestra un spinner y no responde. No se
     * deshabilita a propósito —un botón deshabilitado pierde el foco, y quien
     * usa el teclado queda al principio de la página—. Solo el `<button>`.
     */
    loading?: boolean;
    /** Solo aplica al `<button>`; con `href` no tiene sentido. */
    type?: 'button' | 'submit' | 'reset';
    /**
     * El `id` del formulario que envía, cuando el botón no está adentro: el
     * pie de un `IxModal` queda fuera del `<form>` del cuerpo. Con `form`,
     * Enter en un campo sigue enviando, cosa que un `onclick` con
     * `requestSubmit()` pierde en cuanto el formulario tiene dos campos.
     */
    form?: string;
    /**
     * Destino. Presente → el componente renderiza un `<a>` en vez de un
     * `<button>`.
     *
     * No es azúcar: **el elemento tiene que seguir a la semántica, no al
     * aspecto**. Un control que lleva a otra URL es un enlace, y serlo de
     * verdad es lo que le da gratis abrir en pestaña nueva (mantener
     * presionado, clic derecho, clic del medio, Ctrl+clic), copiar la
     * dirección, la vista previa del destino y —lo que más pesa— que un lector
     * de pantalla lo anuncie como enlace y lo liste entre los enlaces de la
     * página. Un `<button>` con un `goto()` adentro pierde todo eso sin avisar,
     * y se ve idéntico: por eso es un error fácil de cometer y difícil de ver.
     *
     * Al revés también importa: lo que ejecuta una acción (enviar, aceptar,
     * rendirse) es un `<button>` y no debe recibir `href`.
     */
    href?: string;
    class?: string;
    onclick?: (e: MouseEvent) => void;
    children: Snippet;
  }

  let {
    variant = 'primary',
    size = 'md',
    full = false,
    disabled = false,
    loading = false,
    type = 'button',
    form,
    href,
    class: extraClass = '',
    onclick,
    children,
  }: Props = $props();

  function handleClick(e: MouseEvent) {
    if (loading) e.preventDefault();
    else onclick?.(e);
  }

  const cls = $derived(
    ['ix-btn', `ix-btn--${variant}`, `ix-btn--${size}`, full ? 'ix-btn--full' : '', extraClass]
      .filter(Boolean)
      .join(' '),
  );
</script>

{#if href && !disabled}
  <a class={cls} {href} {onclick}>
    {@render children()}
  </a>
{:else if href}
  <!-- Enlace deshabilitado: se renderiza inerte en vez de como `<a>` sin
       `href`, mismo criterio que IxBtnOauth. Un `<a>` sin destino sigue
       siendo enfocable y anunciable como enlace, y sería un enlace que no
       lleva a ningún lado. `aria-disabled` lo dice, `tabindex="-1"` lo saca
       del recorrido del teclado. -->
  <span class={cls} aria-disabled="true" tabindex="-1">
    {@render children()}
  </span>
{:else}
  <button class={cls} {type} {form} {disabled} aria-busy={loading ? 'true' : undefined} onclick={handleClick}>
    {#if loading}<span aria-hidden="true"><IxSpinner size={14} /></span>{/if}
    {@render children()}
  </button>
{/if}
