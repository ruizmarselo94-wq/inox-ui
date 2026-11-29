<script lang="ts">
  import IxToggle from './IxToggle.svelte';

  interface Props {
    label: string;
    description?: string;
    checked?: boolean;
    disabled?: boolean;
    id?: string;
    name?: string;
    class?: string;
    /** Por qué no se pudo cambiar: va debajo de la fila y se anuncia. */
    error?: string;
    onchange?: (checked: boolean) => void;
  }

  let {
    label,
    description,
    checked = $bindable(false),
    disabled = false,
    id,
    name,
    class: extraClass = '',
    error,
    onchange,
  }: Props = $props();

  const rowId = $derived(id ?? `ix-toggle-row-${Math.random().toString(36).slice(2, 7)}`);
</script>

<div class={['ix-toggle-row', extraClass].filter(Boolean).join(' ')}>
  <label class="ix-toggle-row__label" for={rowId}>
    <span class="ix-toggle-row__text">
      <span class="ix-toggle-row__title">{label}</span>
      {#if description}
        <span class="ix-toggle-row__desc" id="{rowId}-desc">{description}</span>
      {/if}
    </span>
    <IxToggle
      id={rowId}
      {name}
      {disabled}
      bind:checked
      {onchange}
      describedby={[description ? `${rowId}-desc` : '', error ? `${rowId}-error` : ''].filter(Boolean).join(' ') || undefined}
    />
  </label>
  {#if error}
    <span class="ix-field__error" id="{rowId}-error" role="alert">{error}</span>
  {/if}
</div>
