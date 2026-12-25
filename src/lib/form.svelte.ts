import { tick } from 'svelte';

/** Las faltas de un formulario, por campo: `{ email: 'Ese email no es válido' }`. */
export type Faults = Partial<Record<string, string>>;

/** Lo que un error al guardar quiere decir para el formulario. */
export interface Explained {
  /** Las faltas de cada campo, como las devolvió el servidor. */
  fields?: Faults;
  /** El aviso del formulario, para lo que no es de un campo. */
  message?: string;
}

export interface FormOptions {
  /**
   * Lo que la pantalla revisa sin preguntarle a nadie: que se llenó lo que
   * hace falta, que dos contraseñas coinciden. Qué es válido —la forma de un
   * email, de un documento— lo decide el servidor, no esto.
   */
  check?: () => Faults;
  /**
   * Traduce lo que tiró `save` a faltas y aviso. Cada producto conoce su
   * cliente HTTP y Inox UI no: el producto lo pasa una vez, en su envoltorio.
   */
  explain?: (error: unknown) => Explained;
}

const FALLBACK = 'No se pudo guardar. Probá de nuevo.';

/**
 * El estado de un formulario que se valida al guardar.
 *
 * - Junta las faltas propias (`check`) y las del servidor (`explain`), y las
 *   muestra todas a la vez, cada una en su campo.
 * - Lleva el foco a la primera. Si el servidor marca un campo que la pantalla
 *   no muestra, su falta pasa al aviso: ninguna se pierde.
 * - Un segundo envío mientras se guarda no hace nada; los botones no se
 *   deshabilitan.
 * - Corregir un campo le quita la falta del servidor, por su `name`: el campo
 *   lleva el mismo nombre con que lo nombra el servidor. Las faltas propias se
 *   recalculan solas mientras se escribe, después del primer intento.
 *
 * ```svelte
 * <form onsubmit={form.submit(save)} oninput={form.edited} novalidate>
 *   <IxAlert message={form.message} />
 *   <IxInput name="email" label="Email" bind:value={email} error={form.error('email')} />
 *   <IxBtn type="submit" loading={form.submitting}>Guardar</IxBtn>
 * </form>
 * ```
 */
export function useForm(options: FormOptions = {}) {
  let attempted = $state(false);
  let rejected = $state<Faults>({});
  let message = $state<string | undefined>();
  let submitting = $state(false);
  const own = $derived<Faults>(attempted ? (options.check?.() ?? {}) : {});

  async function focusFirst(form: HTMLFormElement): Promise<HTMLElement | null> {
    await tick();
    const marked = form.querySelector<HTMLElement>('[aria-invalid="true"]');
    // Un grupo de opciones no recibe el foco: lo recibe la opción que está en
    // el orden del Tab, la elegida o la primera.
    const field = marked?.getAttribute('role') === 'radiogroup'
      ? marked.querySelector<HTMLElement>('[role="radio"][tabindex="0"]')
      : marked;
    // El <dialog> recién abierto pone el foco en su primer botón en el cuadro
    // siguiente: sin esperarlo, el foco vuelve a la «×».
    requestAnimationFrame(() => field?.focus());
    return field;
  }

  function submit(save: () => Promise<unknown> | unknown) {
    return async (event: SubmitEvent) => {
      event.preventDefault();
      if (submitting) return;
      const form = event.currentTarget as HTMLFormElement;
      attempted = true;
      rejected = {};
      message = undefined;
      if (Object.values(options.check?.() ?? {}).some(Boolean)) {
        await focusFirst(form);
        return;
      }
      submitting = true;
      try {
        await save();
      } catch (error) {
        const explained = options.explain?.(error) ?? { message: FALLBACK };
        rejected = explained.fields ?? {};
        message = explained.message;
        const first = Object.values(rejected).find(Boolean);
        if (first && !(await focusFirst(form))) message ??= first;
        if (!first && !message) message = FALLBACK;
      } finally {
        submitting = false;
      }
    };
  }

  function edited(event: Event) {
    const name = (event.target as HTMLInputElement | null)?.name;
    if (name && name in rejected) {
      const { [name]: _, ...rest } = rejected;
      rejected = rest;
    }
  }

  return {
    /** La falta que se muestra en un campo: la del servidor, o la propia. */
    error: (field: string): string | undefined => rejected[field] ?? own[field],
    get message() { return message; },
    /** Un aviso que la pantalla pone por su cuenta, fuera de un envío. */
    set message(value: string | undefined) { message = value; },
    /** Las faltas del servidor, para la pantalla que reparte campos en pasos. */
    get rejected(): Faults { return rejected; },
    get submitting() { return submitting; },
    submit,
    edited,
    /** De vuelta a cero: al abrir el formulario para otro registro. */
    reset() {
      attempted = false;
      rejected = {};
      message = undefined;
    },
  };
}

export type Form = ReturnType<typeof useForm>;
