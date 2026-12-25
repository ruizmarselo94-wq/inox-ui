<script lang="ts">
  import type { ToastContext } from '../toast.svelte.js';
  import IxIcon from './primitives/IxIcon.svelte';

  interface Props {
    toast: ToastContext;
  }

  let { toast }: Props = $props();

  const kindCls: Record<string, string> = {
    ok:   'ix-toast--ok',
    err:  'ix-toast--err',
    warn: 'ix-toast--warn',
    info: 'ix-toast--info',
  };
</script>

<!-- El contenedor anuncia lo que entra, sin cortar lo que el lector esté
     diciendo; solo un error interrumpe. Mientras se lo apunta o tiene el foco,
     un aviso no se va: cuatro u ocho segundos no le alcanzan a todo el mundo. -->
<div
  class="ix-toast-container"
  role="region"
  aria-label="Avisos"
  aria-live="polite"
  aria-atomic="false"
  onpointerenter={toast.hold}
  onpointerleave={toast.release}
  onfocusin={toast.hold}
  onfocusout={toast.release}
>
  {#each toast.toasts as entry (entry.id)}
    <div class="ix-toast {kindCls[entry.kind] ?? ''}" role={entry.kind === 'err' ? 'alert' : undefined}>
      <span class="ix-toast__message">{entry.message}</span>
      <button
        class="ix-btn-icon ix-btn-icon--bare ix-btn-icon--sm ix-toast__close"
        type="button"
        onclick={() => toast.dismiss(entry.id)}
        aria-label="Cerrar"
      >
        <IxIcon name="x" size={14} ariaHidden />
      </button>
    </div>
  {/each}
</div>
