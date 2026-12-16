<script lang="ts">
  import type { Snippet } from 'svelte';
  import { onMount, untrack } from 'svelte';
  import { afterNavigate, beforeNavigate } from '$app/navigation';
  import type { Theme, LayoutMode, NavSection, UserProfile, ContextOption, PlaceGroup } from '../../types.js';
  import { provideShell } from '../../shell.svelte.js';
  import IxSidebar from './IxSidebar.svelte';
  import IxTopbar from './IxTopbar.svelte';

  interface Props {
    nav: NavSection[];
    user?: UserProfile;
    theme?: Theme;
    layout?: LayoutMode;
    collapsed?: boolean;
    logoSrc?: string;
    appName?: string;
    version?: string;
    onSignOut?: () => void;
    actions?: Snippet;
    /** A qué se puede pasar desde el contexto de la barra. Ver `IxTopbar`. */
    contexts?: ContextOption[];
    onContextSelect?: (key: string) => void;
    contextLabel?: string;
    contextAction?: { label: string; onSelect: () => void };
    onContextRestore?: (key: string) => void;
    inactiveLabel?: string;
    restoreLabel?: string;
    places?: PlaceGroup[];
    onPlaceSelect?: (key: string) => void;
    placeLabel?: string;
    /** Lo que va al pie del menú lateral. Sin esto, `appName version`. */
    sidebarFooter?: Snippet;
    children: Snippet;
  }

  let {
    nav,
    user,
    theme = 'dark',
    layout = 'sidebar',
    collapsed = false,
    logoSrc,
    appName = 'App',
    version = 'v0.1',
    onSignOut,
    actions,
    contexts,
    onContextSelect,
    contextLabel,
    contextAction,
    onContextRestore,
    inactiveLabel,
    restoreLabel,
    places,
    onPlaceSelect,
    placeLabel,
    sidebarFooter,
    children,
  }: Props = $props();

  const shell = untrack(() => provideShell({ theme, layout, collapsed }));

  // En el celular el menú es una capa encima de la pantalla: elegida una, se
  // cierra, como el cajón de navegación de Material, Gmail o Shopify. Abierto,
  // tapaba la pantalla que se acababa de pedir. Cualquier navegación lo cierra:
  // un ítem, la marca, la búsqueda o el botón de volver.
  afterNavigate(() => shell.closeMobile());

  // Lo que se desplaza es esta caja y no la ventana, así que SvelteKit no la
  // acomoda: la pantalla nueva aparecía tan abajo como había quedado la
  // anterior. Se hace lo mismo que hace él con la ventana: arriba al entrar, y
  // donde estaba al volver. Un cambio dentro de la misma pantalla —un filtro en
  // la dirección— no la mueve, y con «#» manda el ancla.
  //
  // `from.url` es `null` en la primera carga de un sitio estático, aunque su
  // tipo diga que no. Un error acá corta el arranque de SvelteKit: el enrutador
  // no llega a andar, y cada enlace recarga la página entera.
  let slot = $state<HTMLElement>();
  const scrolled = new Map<string, number>();
  beforeNavigate(({ from }) => {
    if (from?.url && slot) scrolled.set(from.url.href, slot.scrollTop);
  });
  afterNavigate(({ from, to, type }) => {
    if (!slot || !from?.url || !to || to.url.hash || from.url.pathname === to.url.pathname) return;
    slot.scrollTop = type === 'popstate' ? (scrolled.get(to.url.href) ?? 0) : 0;
  });

  onMount(() => {
    shell.loadFromStorage();
  });
</script>

<div class="ix-shell" data-layout={shell.layout}>
  <!-- Backdrop mobile — toque fuera del sidebar cierra el drawer -->
  <!-- svelte-ignore a11y_click_events_have_key_events a11y_no_static_element_interactions -->
  <div
    class={shell.mobileOpen ? 'ix-shell__backdrop ix-shell__backdrop--visible' : 'ix-shell__backdrop'}
    onclick={() => shell.closeMobile()}
    aria-hidden="true"
  ></div>

  <IxSidebar {nav} {user} {logoSrc} {appName} {version} {onSignOut} footer={sidebarFooter} />
  <div class="ix-main-container">
    <IxTopbar {nav} {user} {onSignOut} {actions} {contexts} {onContextSelect} {contextLabel} {contextAction} {onContextRestore} {inactiveLabel} {restoreLabel} {places} {onPlaceSelect} {placeLabel} />
    <div class="ix-page-slot" bind:this={slot}>
      {@render children()}
    </div>
  </div>
</div>
