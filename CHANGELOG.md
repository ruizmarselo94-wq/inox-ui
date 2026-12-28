# Changelog — Inox UI

Formato: [Keep a Changelog](https://keepachangelog.com/es/1.0.0/).
Versionado: [Semantic Versioning](https://semver.org/).

**El número sube una vez por tanda, y el pin sigue siendo el SHA.** No hay
paquete publicado en ningún registro: cada consumidor fija un commit de `main`,
así que la versión no resuelve nada. Dice, de un vistazo, qué tanda trae ese
commit y si hay algo que hacer al mover el pin. Vive en `package.json` y acá, y
en ningún otro lado: llegó a haber tres números distintos a la vez.

Mientras sea `0.x`, lo incompatible sube el segundo número y lo demás, el
tercero. El `1.0.0` es decir que la API está lista y se sostiene: es una
decisión, no una cuenta.

---

## [Unreleased]

Llega a cada consumidor cuando mueve su pin, no antes.

### Al mover el pin

- **Un `IxAlert` con `variant="ok"` se anuncia como `status`, no como
  `alert`**: un lector de pantalla lo lee sin interrumpir lo que estaba
  diciendo. Lo que salió mal sigue siendo `alert`. No hay nada que hacer; si
  dependías de que lo bueno interrumpiera, no lo hace más.
- **Los campos y los botones del stepper se ven con un borde más oscuro**, si
  tu tema define `--ix-color-border-interactive`. Si no lo define, no cambian.
- **Si aclarabas el borde de un campo pisando `--ix-color-border` sobre
  `.ix-input`, `.ix-select` o `.ix-textarea`, ya no alcanza**: pisá
  `--ix-color-border-interactive`. Si no, el campo toma el borde interactivo
  de tu tema. El modo Directo de Didimio lo hace.

### Changed
- **Un error o una advertencia quedan ocho segundos a la vista**, el doble que
  una confirmación o un dato. Lo que pide hacer algo dice más y se lee entero:
  con cuatro, como un «guardado», se iba antes de terminar de leerlo. Mientras
  se lo apunta o tiene el foco sigue sin irse, como antes.
- **El borde de `.ix-input`, `.ix-select`, `.ix-textarea` y `.ix-stepper__btn`
  pasa a `--ix-color-border-interactive`**, con respaldo en
  `--ix-color-border`, y el del stepper al apuntarlo, a su `-strong`. Su
  relleno casi no se separa de la página, así que el borde es lo que dice
  dónde está el campo, y con el decorativo no llegaba al 3:1 que pide WCAG
  1.4.11: en Neodimio medía 1,38 sobre el fondo, en LDT 1,41 y en el oscuro de
  Didimio 1,55. Con el interactivo, que es el de los botones sin relleno,
  quedan en 3,55, 3,24 y 3,78, y ni ellos ni el oscuro de LDT bajan de 3,0
  sobre ninguna de las tres superficies. El claro de Didimio pasa de 1,21 a
  2,08: el campo queda igual que sus botones `outline`, y el 3:1 depende de
  ese token en su tema.

### Added

- **`IxStars`: una calificación de solo lectura**, cuántas de cinco
  estrellas, como la de un cliente según lo que compra. No es un control: es
  una imagen con su número en palabras —«4 de 5 estrellas»—, para el lector de
  pantalla y el globo, porque las estrellas llenas y las apagadas se
  distinguen solo por el color. Sus colores son dos tokens optativos con
  respaldo, `--ix-color-rating` (el de advertencia) y `--ix-color-rating-off`
  (el borde), y la separación, `--ix-stars-gap`: el producto que quiera su
  dorado lo define.
- **`IxInput` acepta un botón pegado al final** (`append`), como el «Search»
  de un buscador de Bootstrap: el `IxBtn` que se le pase queda en el mismo
  grupo que la moneda o la unidad, con los bordes unidos al campo —el lado
  pegado sin esquinas también en el lenguaje Bootstrap, donde el radio del
  botón le ganaba al del grupo—. Lo pide la lista de clientes de Didimio.
- **`IxTag`: una ficha con algo elegido y su cruz para sacarlo**, como las
  opciones de una parte de un combo o los destinatarios de un envío. No se
  prende ni se apaga, que es lo de `IxChip`: está, y la cruz la saca. La cruz
  va adentro y al final, como en Bootstrap 5, Gmail o Carbon: suelta entre dos
  nombres se leía como un separador. En el lenguaje Bootstrap se arma con el
  fondo y el borde del «input group» y la cruz de `.btn-close`, como el tema
  de Bootstrap 5 de select2. Lo pidió Didimio para las opciones de un combo.
- **`IxInput` con `prefix` y `suffix`**: lo que va pegado al campo, el «input
  group» de Bootstrap —la moneda antes del número, la unidad después—, así la
  etiqueta dice «Precio final» y no «Precio final (₲)». Para un lector de
  pantalla la unidad sigue en el nombre del campo. En el lenguaje Bootstrap es
  su «input-group-text», con el fondo del bloque del ojo
  (`--ix-color-field-addon`); en el propio, el borde del campo y la letra
  apagada. Lo pidió Didimio para el precio de un combo.
- **`IxInput` con `type="date"` y `type="time"`**: los campos nativos, con
  la forma de los demás —el teléfono abre su propio selector—. Lo pidió un
  formulario de Didimio con «Desde el día», «Hasta el día», «Desde las» y
  «Hasta las»: cada campo con su nombre y su ayuda se entiende más que dos
  rangos de dos puntas, que fue el primer intento (`IxRange`, que entró a
  `main` en `60a6e01` y sale acá sin haber tenido otro consumidor).
- **`IxBtnIcon danger` en el lenguaje de Bootstrap**: su «btn-outline-danger»,
  el borde y el ícono en rojo y sin fondo, como el tacho con que una tabla
  quita una fila, y lleno de rojo con el ícono blanco al pasar el mouse o al
  tocarlo; afuera de `ix-bootstrap` sigue con su fondo tenue.
- **`IxBadge` en el lenguaje de Bootstrap**: dentro de `ix-bootstrap`, la
  insignia es la `.badge` de Bootstrap con su `bg-*` —llena, la letra blanca a
  0,75 de la del texto, las esquinas de un botón—, del color de cada variante.
  Afuera sigue la píldora tenue de siempre. Lo pidió Didimio, para el estado
  del stock en su lista de productos.
- **`.ix-field__value`, un valor que el formulario muestra y nadie escribe**
  —un total, un precio que se calcula de otro campo—: dentro de un
  `.ix-field`, bajo su `.ix-label`, a la altura de un campo y sin su caja.
  Un campo de solo lectura parece trabado y se intenta escribir; esto se lee
  como un dato. En el lenguaje de Bootstrap es su «form-control-plaintext».
  Lo pidió Didimio, para el precio final de uno que se carga sin IVA.
- **El lenguaje de Bootstrap, al lado del propio**: `style/bootstrap.scss`,
  opcional y fuera de `main.scss`, vale adentro de un elemento con la clase
  `ix-bootstrap` y les da a los mismos componentes la forma de Bootstrap 5
  —botones de 1,5 líneas con su halo de foco, campos con el borde aclarado del
  primario al enfocarse, la contraseña como «input-group», el modal de 500 px
  sin sombra, el aviso, la casilla y los marcadores de carga que laten—,
  rehecha y medida, sin copiar archivos de Bootstrap. **El color sigue siendo
  del producto**: todo sale de los `--ix-color-*`, y lo que Bootstrap deriva
  —el hover un 15 % más oscuro, el halo al 25 %, el fondo de un aviso— se
  deriva igual, con `color-mix`. Cuatro tokens propios, opcionales:
  `--ix-color-field-border`, `--ix-color-field-addon`, `--ix-color-divider` y
  `--ix-color-check-border`. Lo pidió Didimio, que lo hacía por su cuenta
  revistiendo los componentes desde afuera.
- **El interruptor, en el lenguaje de Bootstrap**: `IxToggle` adentro de
  `.ix-bootstrap` toma la forma del «form-switch» —dos letras de ancho y una
  de alto, la perilla gris a la izquierda y, prendido, lleno del primario con
  la perilla blanca—, con el borde de la casilla (`--ix-color-check-border`) y
  el foco de los campos. Lo pidió la Configuración de Directo, en Didimio.
- **`IxChoice` con una falta**: `invalid` marca el grupo con `aria-invalid` y
  el borde de cada opción en el color de peligro, como un campo, y `useForm`
  le pasa el foco a la opción que está en el orden del Tab —un grupo no lo
  recibe—. La falta va debajo, con su id en `describedby`. Lo pidió el IVA de
  un producto nuevo de Didimio, que no arranca con ninguno elegido.
- **`IxConfirm`**, la pregunta antes de algo que no se hace sin querer: el
  título y una línea al centro, y dos botones de texto que se reparten el
  ancho, el que hace primero; con `danger`, el título y ese botón en el color
  de peligro. El foco empieza en el que no hace nada. Clases `.ix-confirm*`.
- **`IxAlert` con su cruz y dos tonos más**: con `onclose` lleva la cruz y
  avisa al tocarla —qué pasa con el foco lo decide quien lo usa, porque el
  botón que lo tenía desaparece—, y `variant` suma `warn` e `info`.
- **`.ix-check`, la casilla**: en el lenguaje propio, la del navegador en el
  color primario; en el de Bootstrap, dibujada.
- **Tokens opcionales del esqueleto, `--ix-skeleton-*`**: las esquinas, el
  alto de `IxSkeleton`, las dos opacidades del latido, su duración y su curva.
  Cada uno cae en el valor de siempre, así que un consumidor que no los define
  lo ve igual; uno que quiere el de Bootstrap —en el color del texto, sin
  esquinas, de media opacidad hacia casi transparente en 2 s— los fija. Con
  movimiento reducido, la barra quieta se queda en su opacidad de reposo.
- **`tooltip`, una acción para los botones de ícono**: su nombre en un globo
  arriba, al pasar el mouse o al llegar con el teclado —nunca con el dedo—.
  El `title` del navegador tarda, sale gris y no se puede diseñar. Hay un
  solo globo por página, en la capa superior, así que ninguna tabla con
  `overflow` lo recorta; se ubica con JavaScript porque `anchor-name` todavía
  no está en Firefox. Lleva tono `danger` para el botón que explica, y lo
  demás sale de tokens opcionales `--ix-tooltip-*`, todos con respaldo: un
  consumidor que no los define lo ve con el texto y el fondo invertidos, y
  con la letra de la página. La letra no se toma del botón: un `<button>` no
  hereda la de la página, y el globo del tacho salía en Arial al lado del
  del lápiz. El
  modo Directo de Didimio lo usa en las acciones de sus tablas, como la
  plantilla que calca.
- **Ícono `trash`** (Lucide, sin cambios): el tacho sin las dos rayas de
  `trash-2`, el que usa la plantilla que calca el modo Directo de Didimio.
- **Siete íconos de Material Icons**, rellenos: `material-house-siding`,
  `material-stacked-line-chart`, `material-clear`, `material-chevron-right`,
  `material-warning`, `material-supervised-user-circle` y
  `material-manage-accounts`.
  Son los de la plantilla que calca el modo Directo de Didimio, bajados del
  repositorio de Google (Apache 2.0). Cada trazo trae su relleno y anula la
  línea de IxIcon, así que el componente no cambia.
- **Ícono `user`** (Lucide, sin cambios): la persona sola, para el perfil de
  quien está en la sesión. El «Profile» del menú de usuario del modo Directo de
  Didimio, como el de la plantilla que calca.
- **Ícono `microscope`** (Lucide, sin cambios): el tablero de análisis, donde
  se estudia una posición con el motor. Es el que ya usan los sitios de
  ajedrez para eso.

### Fixed
- **`IxShell` no deja sin enrutador a un sitio estático.** Es un error de la
  0.2.0: en la primera carga leía la dirección de la pantalla anterior, que en
  un build con `adapter-static` y página de respaldo es `null`, y el error
  cortaba el arranque de SvelteKit. Las pantallas se veían bien, pero cada
  enlace recargaba la página entera. Le pasó a Didimio en producción, con la
  0.1.12. En `vite dev`, en `vite preview` y con un servidor de Node no ocurre:
  quien use `IxShell` en un sitio estático y fije la 0.2.0 tiene que mover el
  pin.

## [0.2.0] — 2026-12-15

### Al mover el pin

Lo que tiene que hacer un consumidor que trae estos cambios, y qué pasa si no
lo hace.

**Si tu pin ya es `2826228`**, esto es todo. Probado el 2026-12-15 en copias de
Didimio, LDT y Neodimio: los tres compilan sin tocar nada, y el catálogo de
Didimio se ve igual salvo lo que dice acá.

- **⚠️ Hace falta Svelte 5.20 y SvelteKit 2.12, como mínimo.** Los ids salen de
  `$props.id()` y la ruta, de `$app/state`. Con menos, no compila. Los tres
  productos ya están por encima.
- **⚠️ Los botones − y + de `IxInput stepper` entregan un número**, igual que
  si se lo escribe, y disparan `oninput` y `onchange`. Antes entregaban un
  texto y no avisaban. Si tu código comparaba ese valor con un texto
  (`=== '3'`) o llamaba a `.trim()`, convertilo con `Number()` o `String()`.
- **⚠️ Solo un aviso de error lleva `role="alert"`.** Los demás se anuncian
  desde su contenedor, que es una región llamada «Avisos». Una prueba que
  buscaba un aviso de éxito por ese rol deja de encontrarlo: se busca adentro
  de `.ix-toast-container`.
- **«Mostrar contraseña» entra en el recorrido del Tab.** Una prueba que pasaba
  con un Tab de la contraseña al botón de ingresar ahora cae en el ojo. Enter
  sigue enviando.
- **`IxShell` lleva cada pantalla nueva arriba, y al volver la deja donde
  estaba.** Si lo hacías a mano sobre `.ix-page-slot`, sacalo: quedan los dos.
- **Lo que dibuja el navegador sigue a `data-theme`** —la lista de un
  `<select>`, el calendario de una fecha—: en oscuro, sale oscuro. Si tu tema
  ya declara `color-scheme`, gana el tuyo. Un `<iframe>` sin fondo propio
  sobre una pantalla oscura pasa a verse blanco: dale el suyo.
- **Las barras de desplazamiento se ven.** Van en
  `--ix-color-border-interactive-strong`; si no lo definís, en
  `--ix-color-border-strong`.
- **Un spinner adentro de un `.ix-btn` toma el color del texto del botón.** Si
  lo corregías en tu CSS, ya no hace falta.
- **Un token opcional que no definís ahora sí cae en su respaldo.** Sin
  `--ix-color-surface-chrome`, la barra y el menú quedaban transparentes;
  ahora van en `--ix-color-surface`. Quien los define no ve ningún cambio.
- **Los temas incluidos cambian de color**, para llegar a AA: las letras sobre
  el primario y el acento del oscuro pasan a oscuras, y la advertencia del
  neutral es más oscura. Un producto con tema propio no tiene nada que hacer.
- **Los ids que se generan solos cambiaron de forma**, y ahora son los mismos
  en el servidor y en el navegador. Si apuntabas a uno, pasale tu `id`.

**Si tu pin es más viejo**, además lo que sigue. Verificado el 2026-10-13
contra un consumidor fijado cinco commits atrás: compila sin errores y su CSS
solo suma reglas.

- **Copiar los cinco `.woff2` de Inter y JetBrains Mono** a donde sirva
  `/fonts/`, incluido el nuevo `Inter-SemiBold.woff2`. Sin ese archivo, la
  regla de peso 600 pide algo que no existe: cada texto en 600 deja un 404 en
  la consola y se sigue viendo sintetizado, como hasta ahora. Sin los otros
  cuatro, el `₲` y las letras del guaraní siguen saliendo de la fuente del
  sistema.
- **La monoespaciada deja de dibujar ligaduras** recién con sus archivos
  nuevos: `->`, `!=` y `>=` pasan a verse como los caracteres que son.
- **Las tablas en un celular usan la mitad del margen lateral** por debajo de
  640 px. Una tabla `.ix-table` se ve más apretada en el teléfono y deja de
  desplazarse de costado; no hay nada que hacer, salvo revisar que una celda
  con relleno propio siga viéndose bien.
- **La búsqueda rápida es un `<dialog>`**: `.ix-palette-overlay` ya no existe,
  y el velo es `.ix-palette::backdrop`. Un consumidor que estilaba esa clase
  pierde el estilo; uno que no, no tiene nada que hacer.
- **Quien use `IxShell` ve el botón ≡ también en la computadora**, en lugar
  de la flechita del encabezado del menú. La versión pasa al pie del menú.
  `.ix-brand__version` y `.ix-brand__collapse` ya no existen: si un
  consumidor los usaba en su propio marcado, pierden el estilo.
- **El título de un `IxModal` sube un escalón**, a `--ix-font-size-lg`: con
  13 px de base, de 14 a 16 px. Medía lo mismo que la etiqueta de un campo y
  no se distinguía de ellos. No hay nada que hacer, salvo mirar un modal con
  un título largo.
- Lo demás es aditivo. `--ix-font-input` y `--ix-font-chrome` caen en
  `--ix-font-mono` si no se definen, `.ix-tabular-nums` no se aplica sola, y
  el tercer modo de tema deja el valor por defecto del shell en `'dark'`.
- **En un `IxModal` se desplaza el cuerpo, no el diálogo**: el título y el
  pie con las acciones quedan siempre a la vista. Quien llevaba arriba un
  diálogo largo con `dialog.scrollTo(0, 0)` tiene que hacerlo ahora sobre su
  `.ix-modal__body`: sobre el diálogo ya no hace nada. El resto no tiene nada
  que hacer.
- **Un campo con error se ve con el borde rojo.** No hay nada que hacer: los
  campos que ya recibían `error` lo muestran solos. Si un consumidor dibujaba
  su propio borde rojo sobre ellos, ahora lo dibujan los dos.
- **Un `IxModal` deja, al cerrarse, una copia que se desvanece** durante 150 ms
  (`.ix-modal-leaving`, un `<div>` sin `id` ni `name`, inerte y oculto a los
  lectores). El `<dialog>` se cierra en el mismo instante que antes, así que
  quien busca `dialog[open]` no tiene nada que hacer; quien busca su contenido
  por clase en todo el documento puede encontrarlo dos veces en ese rato.

### Added
- **`IxBtn loading`**: lo que hace el botón está en curso. Muestra un spinner en
  el color de su texto y no responde, pero no se deshabilita: un botón
  deshabilitado pierde el foco, y quien usa el teclado quedaba al principio de
  la página. El ejemplo de `useForm` ya la usaba, y no existía.
- **`IxInput autocapitalize` y `spellcheck`**: para un usuario, un documento o
  un código, donde la mayúscula que pone sola el teclado del celular y el
  corrector cambian lo que se escribió. En una contraseña van siempre
  apagados: al mostrarla es un campo de texto más, y hay correctores que
  mandan lo escrito a un servidor.
- **`DataColumn cell`**, en el tipo que se exporta: `IxDataTable` ya lo aceptaba
  y quien tipaba sus columnas con `DataColumn` no podía usarlo. El tipo avisa
  además que `render` es HTML sin escapar.
- **El movimiento de los modales, en un solo lugar** (`modal-motion.ts`), para
  todos y sin que quien los usa haga nada:
  - **Al cerrarse se va**, él y su fondo, en vez de desaparecer de golpe. No
    frena a nadie: lo de atrás se puede tocar desde el primer momento.
  - **Cuando uno reemplaza a otro**, la caja nueva nace del tamaño de la
    anterior y se acomoda mientras lo de antes se desvanece: se ve una caja
    que cambia de contenido. El fondo no se mueve.
  - **Cuando cambia lo que muestra** —llegan los datos, aparece un error, se
    pasa a otra vista— va a su tamaño nuevo en vez de saltar.
  - **Si se abre mientras el navegador funde dos pantallas** (View
    Transitions), no entra por su cuenta: la pantalla ya lo trae puesto, y el
    fondo no se aclara en el medio.

  Con «menos movimiento» en el sistema, nada de esto.
- **`IxAlert variant="ok"`**: la confirmación de algo que se hizo dentro de un
  `IxModal` que sigue abierto —cobrar una deuda mirando la cuenta—. Ahí un
  toast queda detrás del velo, oscurecido. Ponerlo por encima del modal no lo
  arregla: lo que está fuera de un `<dialog>` modal no recibe clics, y el que
  iba a la «×» del toast cerraba el modal. Para quien usa solo el CSS,
  `.ix-alert--ok`. Sin `variant`, el aviso es el de siempre.
- **`IxChoice`**: elegir una de pocas opciones que se ven todas —el medio de
  pago, el tipo de un movimiento—. Botones del mismo ancho en una grilla: dos
  van en mitades, tres en tercios, y los que no entran bajan en filas
  parejas —cuatro que no entran en una fila van dos y dos, nunca tres y una
  suelta—. Es un grupo de radios: Tab entra a la elegida y las flechas
  cambian la elección; la elegida va rellena. Reemplaza las fichas que cada
  producto armaba a mano, que tomaban el ancho de su texto y dejaban las
  filas desparejas.
- **Ícono `qr-code`**, el de Lucide: para lo que ofrece un QR que otro
  escanea con el celular.
- **`IxChip`**: una ficha que se prende y se apaga, para elegir varias cosas
  de una lista corta que se ve entera —siete interruptores en fila son siete
  renglones; siete fichas, dos o tres—. Es un `<button>` con `aria-pressed`,
  y prendida lleva una tilde además del color.
- **Ocho muestras de color**, `--ix-color-swatch-<tono>` con `-bg` y
  `-border`: rojo, naranja, amarillo, verde, turquesa, azul, violeta y rosa,
  para distinguir lo que no tiene carga semántica —las categorías de un
  catálogo, las etiquetas—. Solo la estructura: cada tema pone sus valores, y
  uno que no los define no ofrece muestras. Nada de Inox UI las usa, así que
  un consumidor que no las quiere no tiene nada que hacer.
- **`IxBtn form`**: el `id` del formulario que envía un botón que no está
  adentro, como el de guardar en el pie de un `IxModal`. Enter en un campo
  sigue enviando.
- **La pieza de formularios**: `useForm` junta las faltas propias de la
  pantalla y las del servidor, las muestra todas a la vez —cada una en su
  campo—, lleva el foco a la primera, ignora un segundo envío mientras se
  guarda sin deshabilitar el botón, y le quita a un campo la falta del
  servidor cuando se lo corrige, por su `name`. Si el servidor marca un campo
  que la pantalla no muestra, la falta pasa al aviso del formulario: ninguna
  se pierde. No conoce el cliente HTTP de nadie: cada producto le pasa una vez
  cómo leer sus errores (`explain`). Es el modelo de Rails y Django —la regla
  en el servidor, las faltas juntas y por campo— sin una librería de
  validación: Inox UI muestra la falta, no decide qué es válido.
- **`IxAlert`**: el aviso de un formulario o de una pantalla, para lo que no es
  de un campo. Sin `message` no ocupa lugar, así que va fijo arriba del
  formulario. Clase `.ix-alert` para quien usa solo el CSS.
- **`IxToggleRow error`**: por qué no se pudo cambiar un interruptor, debajo
  de la fila, anunciado y atado al interruptor con `aria-describedby`, igual
  que la descripción (`IxToggle describedby`).
- **Esqueletos de carga**: `IxSkeleton` (una barra), `IxSkeletonText` (líneas
  de un párrafo) e `IxSkeletonTable` (los encabezados reales y filas del mismo
  alto que las verdaderas), y `.ix-appear`, un fundido de 120 ms para el
  contenido que llega. Lo que carga ocupa su lugar desde el principio, así
  nada se corre cuando llegan los datos —como en Carbon, Shopify o Material—.
  Sin animación si la persona pidió reducir el movimiento.
- **`IxTopbar places`**: el segundo nivel del contexto —en Didimio, la
  sucursal y la caja—, una lista agrupada (`PlaceGroup`) que se abre desde
  «Sucursal · Caja ⇅» con `onPlaceSelect`. Elegir una opción elige su grupo.
  Con una sola opción queda como texto, como antes.
- **`IxTopbar onContextRestore`**: los contextos con `inactive` —dados de
  baja— van al pie de la lista, bajo `inactiveLabel`, con `restoreLabel`
  («Reactivar»). A uno dado de baja no se puede entrar, así que la lista es el
  único lugar desde donde se lo reactiva. Sin `onContextRestore` no se
  muestran.
- **`IxTopbar contextAction`**: una acción al pie de la lista de contextos
  —«Nueva empresa»—, separada de las opciones. Con ella el botón aparece
  aunque haya una sola opción: es como se descubre que se puede tener otra.
- **Ícono `chevrons-up-down`** (Lucide): elegir de una lista, sin apuntar a
  ningún lado.
- **`IxBtnIcon size="lg"`** (32px), la altura de un `IxBtn size="sm"`: una
  fila de acciones con botones de texto y de ícono queda de una sola altura.
  Antes el ícono medía 28px al lado de botones de 32px. Nadie que no lo use ve
  cambios: suma la regla `.ix-btn-icon--lg`.
- **Ícono `receipt-text`** (Lucide): un recibo con renglones. Lo usa Didimio
  para imprimir la precuenta de un pedido, que es la lista de lo consumido y
  no un cobro —por eso sin el signo de moneda de `receipt`—.
- **Ícono `utensils`** (Lucide): un tenedor y un cuchillo, para lo
  gastronómico —una carta, la cocina—.
- **Ícono `dining-table`**, propio, con el trazo de Lucide: una mesa redonda
  de café vista de costado —tablero, pie y base—. Lucide no tiene una mesa de
  comedor, y las que se probaron con sillas —desde arriba o de costado— a
  16 px se leían como un sol o como letras. Lo usa Didimio para «Mesas».
- **`IxTabs`**: pestañas con el patrón de WAI-ARIA —la lista se recorre con
  las flechas, Inicio y Fin; solo la elegida entra en el orden del Tab—, y un
  panel atado a ellas. Las usa Didimio para pasar de un documento impreso a
  otro en Configuración. Nadie que no lo use ve cambios: el CSS suma reglas
  `.ix-tabs*` y nada más.
- **Cinco tamaños opcionales para formularios y títulos**:
  `--ix-font-size-field` —etiqueta, campo y título de una opción—,
  `--ix-font-size-hint` —la ayuda, el error y la descripción de una opción—,
  `--ix-font-size-button`, `--ix-font-size-modal-title` y
  `--ix-font-size-auth-title`. Se consumen con respaldo en la escala de
  siempre: **quien no los define no ve ningún cambio**. Los necesita quien
  sube la raíz a 16px, donde los formularios quedaban más grandes que las
  tablas; achicar la escala entera achicaba también los totales grandes.
- **Cambio de contexto en la barra**, opcional: `IxShell` e `IxTopbar` aceptan
  `contexts` (`ContextOption[]`), `onContextSelect` y `contextLabel`. Con dos
  o más opciones, el primer nivel del contexto —en Didimio, la empresa— se
  vuelve el botón que abre la lista, con la actual marcada; en el celular,
  donde el contexto no entra, la abre un botón de ícono. Se recorre con las
  flechas y se cierra con Esc. **Sin esas props, la barra queda igual.**
- **`--ix-color-ghost-hover-text`, opcional**: el color del rótulo de un
  botón fantasma al apuntar. Con respaldo en `--ix-color-text-inverse`:
  **quien no lo define no ve ningún cambio**. Lo necesita quien pone
  fantasmas sobre superficies claras, donde el inverso era blanco sobre gris
  claro y el rótulo desaparecía justo al apuntarlo.
- **`.ix-auth__notice`**: un aviso en la tarjeta de las pantallas públicas que
  no es un error —«Tu sesión venció», «Revisá tu correo»—. Mismo molde que
  `.ix-auth__error`, con los tokens de información: pintarlo de rojo le dice a
  la persona que hizo algo mal cuando no hizo nada.
- **`Inter-SemiBold.woff2`, y su `@font-face` de peso 600.** Los componentes
  piden 600 once veces y 700 siete, y el catálogo solo traía 400 y 500: el
  navegador fabricaba el resto engordando el Medium. Ahora el 600 es el que
  dibujó quien hizo la fuente, y el 700 cae en él.
- **Dos roles tipográficos opcionales: `--ix-font-input` y `--ix-font-chrome`.**
  «Monoespaciada» mezclaba el dato que se lee carácter por carácter con una
  elección de estilo para los campos y el chrome. Los dos se consumen con
  respaldo en `--ix-font-mono`: **quien no los define no ve ningún cambio**.
  `--ix-font-input` alcanza a `.ix-input`, `.ix-select` y `.ix-textarea`;
  `--ix-font-chrome`, a los ítems de navegación, las insignias, el subtítulo
  de tarjeta, el rol del usuario y la sección de la paleta.
- **`.ix-font-mono` alcanza al campo que tiene adentro.** Un `IxInput` con esa
  clase vuelve a monoespaciada aunque el consumidor haya cambiado
  `--ix-font-input`: es la salida para el campo que guarda un código.
- **`.ix-tabular-nums`**: cifras de ancho fijo con la fuente que ya tenga el
  elemento, para un total o una columna de importes fuera de una tabla.
- **El texto de cada licencia**, junto a las fuentes y tomado de su origen:
  cuatro OFL y la UFL de Ubuntu. `LICENSES.md` lo marcaba como faltante desde
  que el repositorio es público.
- **`scripts/subset-fonts.py`**: cómo se generan Inter y JetBrains Mono, con
  qué caracteres y qué features. No corre en el build; reproduce los binarios
  byte a byte.
- **Tercer modo de tema: `'system'`.** `Theme` pasa a
  `'light' | 'dark' | 'system'`. Con `'system'` el shell quita `data-theme` y
  el CSS sigue a `prefers-color-scheme`, así que la interfaz acompaña los
  cambios de modo del sistema operativo con la app abierta, sin recargar y sin
  listener. `IxThemePicker` cicla los tres (sol → luna → monitor). **Es un
  agregado: el default del shell sigue siendo `'dark'` y nada del
  comportamiento existente cambia** — un consumidor que solo guardaba
  `'light'`/`'dark'` sigue igual.
- **Íconos `minus` y `lock`.** `minus` faltaba y un consumidor lo usaba en un
  botón de "quitar uno": el fallback dibujaba una cruz y el botón se veía como
  un "+".
- **`IxIcon` avisa en desarrollo cuando el nombre no existe.** El fallback
  sigue siendo la cruz —mejor que un hueco—, pero ya no pasa en silencio.
- **`--ix-color-surface-chrome`** — fondo de sidebar y topbar, opcional. Si el
  consumidor no lo define, ambos siguen usando `--ix-color-surface`: nada
  cambia para quien ya estaba. Existe porque es una decisión de identidad y no
  de estilo — hay productos donde la navegación debe **adelantarse** (una
  herramienta que se anuncia) y otros donde debe **retroceder**, quedando por
  detrás del lienzo para que el contenido sea lo único que se ve. La librería
  no elige por el producto: le da el control.

### Fixed
- **Elegir texto en un `IxModal` y soltar afuera ya no lo cierra.** Arrastrar
  para seleccionar lo de un campo y soltar el mouse sobre el velo contaba como
  un toque en el velo, y se perdía el formulario con todo lo escrito. Ahora el
  toque tiene que haber empezado ahí. Lo mismo en la búsqueda rápida.
- **Un `IxModal` dice su título al abrirse**: el diálogo no tenía nombre para un
  lector de pantalla.
- **La pantalla nueva empieza arriba.** En `IxShell` lo que se desplaza es una
  caja y no la ventana, así que SvelteKit no la acomodaba: después de bajar en
  una lista, la pantalla siguiente aparecía por la mitad. Al volver queda donde
  estaba, y cambiar un filtro en la dirección no la mueve.
- **El menú cerrado del celular ya no se recorre a ciegas.** Estaba fuera de la
  pantalla pero seguía en el Tab y para un lector. Con Esc se cierra y el foco
  vuelve al ≡.
- **Con `layout="topbar"`, el ≡ del celular abre el menú.** Oscurecía la pantalla
  y no mostraba nada.
- **El menú marca una sola pantalla**: «/users» se marcaba también en
  «/users-groups». Y lo dice (`aria-current`), no solo lo pinta.
- **La búsqueda rápida encuentra sin tildes** —«categorias» da «Categorías»—;
  con las flechas, la elegida se trae a la vista en vez de seguir bajando a
  ciegas, y un lector de pantalla la nombra. Con Ctrl, ⌘ o Mayús un resultado
  se abre aparte, como cualquier enlace; también los de la campana.
- **La foto del usuario en la barra cae a la inicial si no carga.** Dibujaba su
  propia imagen; ahora es un `IxAvatar`.
- **La campana se cierra con Esc**, y mientras carga muestra un spinner: pedía un
  ícono `loader` quieto.
- **Un aviso no se va mientras se lo lee.** Con el mouse encima o el foco adentro
  espera; al salir, vuelve a tener sus cuatro segundos. La × mide 24 px, el
  mínimo para tocarla, y en un celular un aviso largo ya no llega al borde.
- **Los botones − y + de un número avisan** con los mismos eventos que teclear,
  así `useForm` quita la falta del servidor; 0,1 + 0,2 da 0,3, y con el campo
  vacío y un mínimo, el − ya no queda trabado.
- **`IxSelect` ata su error y su ayuda al campo** con `aria-describedby`, como
  `IxInput`.
- **Los ids son los mismos en el servidor y en el navegador.** Salían de
  `Math.random()`: en una página hecha en el servidor, cada campo cambiaba de
  id al cargar el JavaScript.
- **Un respaldo de token que no entraba nunca.** `tokens.scss` declaraba vacíos
  `--ix-color-surface-chrome`, `--ix-color-border-interactive`, su `-strong` y
  `--ix-color-danger-border-interactive`, y una variable declarada sin valor
  está definida: `var(--x, respaldo)` usaba el vacío. Quedan documentados en
  un comentario, sin declarar.
- **Los dos temas incluidos llegan a 4.5:1 en todos sus textos.** Del oscuro, las
  letras sobre el primario daban 2.74:1 y sobre el acento 2.49:1; del neutral,
  la advertencia daba 3.67:1 y el rótulo de un botón fantasma desaparecía al
  apuntarlo.
- **El número de la campana se lee en un tema oscuro**: era blanco fijo sobre un
  rojo que ahí es claro. Usa `--ix-color-primary-text`.
- **Un enlace deshabilitado (`IxBtn href disabled`) se ve deshabilitado.** Es un
  `<span>`, y el estilo solo miraba `:disabled`.
- **Con contraste alto en el sistema se ve dónde se está**: el ítem del menú, la
  pestaña, la opción elegida y el interruptor se marcaban solo con fondos, que
  en ese modo se borran.
- **`prefers-reduced-motion` también en el menú del celular y en los avisos.**
- **La × de un `IxModal` se toca en 44 px**, y un interruptor, en 24. Se ven
  del mismo tamaño.
- **«Buscar…» sale en la fuente de la interfaz**: un `<button>` no la hereda.
- **El avatar y el botón de GitHub se leen también en un tema oscuro.** La
  inicial del avatar usaba el texto inverso y ahora usa
  `--ix-color-primary-text`, el rol del texto sobre la marca: si el tema oscuro
  del consumidor aclara la marca, la letra queda oscura como en el botón
  primario. Detrás de una foto va `--ix-color-surface-alt` en lugar del
  gradiente, que asomaba como un hilo de color alrededor del círculo. Y el
  botón de GitHub, al apuntarlo o tocarlo, se enciende con `--ix-color-text` en
  vez de un negro fijo que sobre oscuro desaparecía. No hay nada que cambiar en
  el consumidor.
- **`IxInput autofocus` ya no le quita el foco a quien está escribiendo.** Una
  página que llega hecha del servidor se ve antes que su JavaScript: con la
  red lenta, quien empezaba por la contraseña veía saltar el foco al usuario
  cuando la página terminaba de cargar, y el resto de la contraseña se
  escribía ahí, a la vista. Ahora, si el foco ya está en otro campo del mismo
  formulario, se queda. En el resto de los casos enfoca igual que antes. No
  hay nada que cambiar en el consumidor.
- **Un modal que reemplaza a otro ya no parpadea.** Al pasar de un menú a un
  formulario —cerrar un `IxModal` y abrir otro en el mismo momento— el fondo
  oscuro del primero se iba de golpe y el del segundo entraba en fundido: la
  pantalla se aclaraba y se volvía a oscurecer. Ahora `IxModal` reconoce el
  reemplazo —el otro sigue abierto o se cerró hace menos de 100 ms—, lo marca
  con `data-replacing`, y ese fondo aparece ya oscuro. Un modal que se abre
  solo entra igual que antes. No hay nada que cambiar en el consumidor.
- **El borde rojo de un campo con error no se veía nunca.** `IxInput`,
  `IxSelect` e `IxInputTel` marcaban el envoltorio con `.ix-field--error` y el
  estilo esperaba `.ix-input--error` en el control, así que la falta se veía
  solo como el texto de abajo. Ahora el borde sigue a `aria-invalid`, que los
  tres ya ponían: lo que se ve y lo que oye un lector de pantalla no pueden
  separarse. `.ix-input--error` sigue valiendo para quien usa solo el CSS.
- **`IxBarChart` entra siempre en su lugar.** Cada rótulo vivía dentro de su
  columna y le imponía su ancho: desde unas 13 barras a 1024 px, o 10 en un
  celular, las últimas quedaban fuera de la tarjeta. Ahora las barras se
  achican, los rótulos van en su propia fila y se muestran uno cada 2, 3, 4,
  6 o 12 según el lugar, y el espacio entre barras se ajusta al ancho.
  Un valor en cero o negativo ya no dibuja una rayita de 4 px que se leía como
  un valor chico: no dibuja barra, y una línea de base marca el cero. Los
  rótulos van en Inter con cifras tabulares, no en mono, que es para códigos.
  Suma `ariaLabel`: un lector de pantalla lee ese título y cada valor mayor que
  cero, en vez de «Gráfico de barras» solo. Las props de antes siguen igual.
- **Al contraer el menú, la versión del pie ya no da un saltito.** Los «…»
  del recorte los dibujaba el pie, y al contraer había que apagarlos de golpe:
  el texto escondido aparecía un instante. Ahora los dibuja el texto y se van
  con él. Los textos del menú se desvanecen en 60 ms, rápido al principio, antes
  de que el borde los alcance.
- **Con la búsqueda abierta, la barra de arriba ya no responde.** El velo
  quedaba debajo de la barra: en el celular se podía tocar el ≡ y el menú se
  abría debajo de la búsqueda. Ahora es un `<dialog>` modal, en la capa
  superior, como `IxModal`.
- **Un ítem del menú dice su nombre al apuntarlo solo si está contraído**: con
  el menú expandido, el globo repetía el texto que ya estaba a la vista.
- **`IxInputTel` agrupa un teléfono fijo como fijo**: «021 600 200» y no
  «0216 002 00». El celular, que empieza con 09, sigue en 4 / 3 / 3; un fijo
  lleva el código de área de 3 y el resto de a 3 —con 7 dígitos, 3 / 4—.
- **Una tabla entra en el celular.** Por debajo de 640 px cada celda usa la
  mitad de su margen lateral (`--ix-sp-2` en vez de `--ix-sp-4`): con tres o
  cuatro columnas, un rem de cada lado se comía el ancho y la tabla se
  desplazaba de costado.
- **La ayuda y el error de un campo de código salen en la fuente de la
  interfaz.** `.ix-font-mono` en un `IxInput` pone la monoespaciada en el
  contenedor, y `.ix-field__hint` y `.ix-field__error` no declaraban fuente:
  la heredaban, y un mensaje para leer salía como si fuera un código. Ahora
  declaran `--ix-font-ui`, que es la que ya heredaban de la página en
  cualquier otro campo.
- **`IxThemePicker` nombra el tema en español.** El tooltip decía «Tema:
  system. Cambiar a claro»: mostraba el nombre del modo en el código. Ahora
  dice «Tema del sistema. Cambiar a claro», «Tema claro. Cambiar a oscuro» y
  «Tema oscuro. Cambiar al del sistema». Solo cambia el texto.
- **`IxToggle` apagado se ve.** La pista usaba `--ix-color-overlay`, el
  fondo de modales y desplegables: en un tema claro era blanca, con la perilla
  blanca, sobre una tarjeta blanca. Ahora es un borde de control
  (`--ix-color-border-interactive-strong`, con caída a los bordes de siempre),
  que llega a 3:1 contra el fondo.
- **La barra superior entra en un celular.** Debajo de 768 px el contexto
  operativo, el buscador con su atajo y el nombre del usuario se pisaban en
  una sola fila. Ahora quedan el menú, la búsqueda como ícono, las acciones y
  la salida, con 44 px de área de toque; la barra pasa a 56 px de alto
  (`--ix-topbar-h`), y el panel de la campana ocupa el ancho bajo la barra en
  vez de salirse por la izquierda.
- **Sin pesos que no tienen archivo en el tablero.** El valor de
  `IxStatCard`, el nombre de la marca del sidebar y el contador y el título de
  la campana pedían 700, y las fuentes llegan hasta 600: el navegador lo
  fingía engordando la letra. Pasan a 600, y el valor de `IxStatCard` usa
  cifras de ancho fijo. Quedan con 700 el avatar, `.ix-font-bold` y la marca
  del topbar en modo `topbar`, que no están en esta pasada.
- **Cifras de ancho fijo en `.ix-table`.** Las tipografías de interfaz traen
  cifras proporcionales por defecto, así que en una columna de importes los
  dígitos no caían en la misma vertical y la columna bailaba de fila en fila.
  `font-variant-numeric: tabular-nums` en `th`/`td` lo resuelve para cualquier
  tabla, sin tocar el texto.

Un solo anillo de foco para todo lo enfocable, heredado, en vez de uno por
componente. Convivían **cuatro variantes** del mismo anillo dentro de la propia
librería (con halo, sin halo, `outline: none` + halo, offset de 1px) y cada
consumidor sumaba las suyas encima.

El problema no era la repetición sino su consecuencia: **elegir el color quedaba
a criterio de quien escribía el componente**. Caso real en un consumidor: un
control tomó el rojo luminoso pensado para fondos oscuros, terminó sobre un
fondo claro y dio 2.90:1 — por debajo del 3:1 de WCAG 1.4.11. Con el anillo
heredado ese componente no habría tenido motivo para declarar foco.

### Changed
- **⚠️ Mínimos: Svelte 5.20 y SvelteKit 2.12**, por `$props.id()` y `$app/state`.
- **«Mostrar contraseña» se alcanza con el Tab.** Estaba salteado, y quien no usa
  el mouse no podía ver lo que escribió.
- **`.ix-chip`, `.ix-choice` y la marca del menú heredan el anillo de foco**, en
  vez de dibujar el suyo. En las pestañas y la barra, que lo llevan hacia
  adentro, usa `--ix-color-border-focus`.
- **El velo de la búsqueda rápida es `--ix-color-backdrop`**, el de los modales:
  era un negro fijo.
- **Una línea centrada de `.ix-state` se parte pareja** (`text-wrap: balance`),
  sin una palabra suelta abajo.
- **El botón del menú mide 32 px, con el ícono de 20**, a la altura del
  buscador de al lado; a 28 con 16 se veía chico, y a 18 el cambio no se notaba
  —el dibujo del ≡ ocupa dos tercios de su caja—. En el celular sigue en 44. Con
  cada contraer y expandir, el ícono entra con el mismo giro corto que en el
  celular.
- **Contraer el menú ya no da un saltito.** Los ítems se centraban de golpe
  en la barra todavía ancha —el ícono saltaba de x=16 a x=102— y volvían
  deslizándose. Ahora el ícono y el logo quedan quietos —el relleno izquierdo
  ya los centra en el ancho contraído— y los textos se desvanecen. Los títulos
  de sección se alinean con los íconos. El pie queda con el menú contraído,
  vacío, para que nada cambie de alto.
- **Contraer y expandir el menú ya no es un golpe.** Sigue el movimiento
  «productivo» de Carbon: una curva que reparte el recorrido —con la general,
  el 75 % de los 168 px se hacía en 96 ms, y el contenido de al lado se corría
  al mismo ritmo— y la mitad de velocidad en el pico. Abre en 240 ms y cierra
  en 200. Los textos van en orden: al cerrar se van primero, y al abrir esperan
  a que el menú haya hecho lugar, en vez de quedar destapados por el borde.
- **El ≡ se lava al apuntarlo**, como un ítem del menú: el cambio de color
  solo, de gris a violeta, tenía el mismo brillo y en el tema claro casi no se
  veía.
- **Contraído, el pie del menú no deja una caja vacía**: la raya se desvanece
  junto con la versión, y el pie sigue ocupando su lugar.
- **En el celular, el menú se cierra al elegir una pantalla** —o con
  cualquier navegación—, como el cajón de Material o de Gmail. Abierto, tapaba
  la pantalla que se acababa de pedir.
- **El botón del menú es la hamburguesa también en la computadora**, como en
  Gmail y YouTube. El panel con flecha no se leía a 16 px.
- **El contexto de la barra se separa con «·»** y el cambio de contexto usa
  `chevrons-up-down`: la «›» se leía como una ruta y, junto al «▾», apuntaba
  a dos lados a la vez.
- **El botón de menú va sin borde** (`.ix-btn-icon--bare`): el dibujo del
  panel ya es un marco, y el borde del botón lo enmarcaba dos veces. Responde
  el ícono, que se colorea al apuntar; el anillo de foco y el blanco táctil de
  44 px en el celular siguen. Los demás íconos de la barra conservan el borde.
- **El botón de menú muestra lo que va a pasar.** En la computadora, un panel
  con flecha —`panel-left-close` para contraer, `panel-left-open` para
  expandir—; en el celular, ≡ para abrir y × para cerrar. El ícono nuevo entra
  con una transición de 150 ms, y sin ninguna con `prefers-reduced-motion`,
  igual que el cambio de ancho del menú.
- **`IxShell` acepta `sidebarFooter`**, un snippet para el pie del menú
  lateral. Sin él, sigue `appName version`.
- **Un solo botón de menú.** El botón ≡ de `IxTopbar` se ve en todos los
  tamaños cuando hay menú lateral: en la computadora contrae y expande el
  menú, y en el celular lo abre y lo cierra, como en Carbon o Gmail. Lleva
  `aria-expanded`. Se va la flechita de 14 px que contraía desde el
  encabezado del menú, y el logo deja de expandir: siempre lleva al inicio.
- **La versión pasa al pie del menú lateral**, chica y apagada
  (`.ix-sidebar__footer`), y solo con el menú expandido. Estaba al lado de
  la marca, como una insignia, y competía con ella.
- **Inter y JetBrains Mono se generan acá, ya no son los de Google Fonts.** Su
  subset «latin» no trae el signo del guaraní (`₲`) ni las letras con tilde
  del idioma (ẽ ĩ ũ ỹ): un producto con precios en Paraguay dibujaba el signo
  con la fuente de cada máquina. Los nuevos salen de Inter 4.1 y JetBrains
  Mono 2.304, y suman flechas, `≈` y `✓`. Inter pasa de ~24 a ~30 KB por
  archivo.
- **⚠️ JetBrains Mono ya no trae ligaduras.** Es la variante NL: `->`, `!=`,
  `--`, `>=` y `www` se dibujan como los caracteres que son. Los archivos
  anteriores traían 138 ligaduras de programación, activas por defecto, y en
  un código o un SKU eso cambia lo que se ve. Es el único cambio visible para
  un consumidor que mueva su pin, y solo si mostraba esas secuencias en mono.
  Los archivos bajan de ~21 a ~15 KB.
  JetBrains Mono **no tiene `₲`** en ninguna versión: ver `LICENSES.md`.
- `_reset.scss` define el anillo canónico para
  `a, button, summary, input, select, textarea, [tabindex]`, en **`:where()`**
  (especificidad cero): es un piso, no una imposición, y cualquier componente lo
  pisa sin `!important`.
- El anillo es de **dos tonos** (`--ix-focus-ring` como halo claro + `outline`
  por fuera). Funciona sobre cualquier fondo porque el borde entre los dos
  tonos siempre existe: sobre claros contrasta el outline, sobre oscuros el
  halo. Un color solo no puede garantizar eso.
- `.ix-btn`, `.ix-btn-icon`, `.ix-btn-oauth` y `.ix-modal` dejan de declarar
  foco: heredan. Se conservan solo las definiciones que **realmente difieren** —
  anillos internos (`outline-offset: -2px`) en sidebar y topbar, offset de 1px
  en inputs, el radio del botón desnudo de `_forms`, y el `:has()` del toggle
  (su input está oculto, así que el anillo va en el envoltorio).

### Notes
- ⚠️ El halo se dibuja con `box-shadow` y por lo tanto **reemplaza** la sombra
  en reposo de un control que tenga una. Si hay que conservarla, componer:
  `box-shadow: <su sombra>, var(--ix-focus-ring)`.

El borde de los botones sin relleno pasa a cumplir WCAG 1.4.11. En un
consumidor (LDT) se midió el borde de `outline`/`ghost`/`btn-icon` en **1.42:1**
contra la superficie —menos de la mitad del 3:1 exigido— y el estado *hover* en
2.11:1, o sea que el hover era todavía menos visible que el mínimo. El texto de
esos botones pasaba de sobra: lo que no se leía era el botón COMO botón.

### Added
- `--ix-color-border-interactive` y `--ix-color-border-interactive-strong`
  (hover). Existen separados de `--ix-color-border`/`-strong` a propósito: esos
  son bordes **estructurales** —tarjetas, reglas de tabla, divisores—, son
  decorativos y NO caen bajo 1.4.11, así que subirlos para arreglar los botones
  habría engrosado cada línea fina del producto. El token nuevo cubre solo el
  borde que **identifica** un control cuando es su única identidad visual.
- `--ix-color-danger-border-interactive`, por lo mismo en rojo: el relleno de
  un botón `danger` es un lavado translúcido que ronda 1.2:1, así que quien
  identifica al control es el borde. `--ix-color-danger-border` se queda como
  está porque además dibuja avisos y badges CON relleno (`.ix-badge--err`, la
  caja de error de `_auth`), que no caen bajo 1.4.11 y deben poder quedarse
  suaves — subirlo habría puesto un contorno rojo pesado en cada badge.
- Valores en los dos temas propios, medidos sobre bg/surface/surface-alt de
  cada uno: neutral 3.04/3.07/3.02 (hover 4.61/4.67/4.53), danger
  3.10/3.24/3.01; dark 3.17/3.17/3.03 (hover 5.08/4.89/4.55), danger
  3.63/3.36/3.00.

### Changed
- `.ix-btn--outline`, `.ix-btn--ghost` y `.ix-btn-icon` consumen el token nuevo
  **con fallback** (`var(--ix-color-border-interactive, var(--ix-color-border))`),
  así que un tema que no lo defina se comporta exactamente como antes. No hay
  breaking change.

La API pública de los componentes queda íntegramente en inglés americano —
props en español eran una fuga del idioma de un consumidor dentro de la
librería, y obligaban a todo producto nuevo a mezclar idiomas en sus templates.

### Changed
- **Props renombradas (breaking):** `IxSelect` `opciones` → `options`;
  `IxStatCard` `valor`/`unidad`/`subtexto`/`acento` →
  `value`/`unit`/`subtext`/`accent`. Tipos internos `OpcionSelect` →
  `SelectOption`, `AcentoColor` → `StatAccent`. Los consumidores pinean por
  SHA — nadie se rompe sin bumpear.
- Identificadores internos en inglés: `avatarLetra` → `avatarInitial`
  (IxTopbar, IxSidebar), `esActivo` → `isActive`, `seccion` → `section`
  (IxSidebar). Sin cambio de comportamiento.

### Added
- `.ix-row--inactive` en `_table.scss` — fila apagada para registros
  inactivos; los consumidores la redefinían localmente en cada página.

El sistema de temas vuelve a su forma universal: **dos temas, `dark` y
`light`**, sin dimensión de acento. Los temas extra y los acentos que se
acumularon eran identidad de un consumidor filtrada dentro de la librería —
nombres de tema y valores hex de un producto no pueden vivir en Inox UI. Cada
producto define su paleta en su propio archivo de tema (`--ix-color-*` bajo
`[data-theme]`); la librería solo conoce el par semántico oscuro/claro.

### Changed
- **`Theme` es `'dark' | 'light'`** (antes incluía tres temas de producto).
  `AccentColor` se elimina, junto con `data-accent`, `shell.setAccent()` y la
  clave `accent` de `localStorage`. Breaking para quien usara esos valores;
  los consumidores pinean por SHA, así que nadie se rompe sin bumpear.
- **`IxThemePicker` pasa de panel desplegable a toggle** sol/luna
  (`shell.toggleTheme()`). Un botón `ix-btn-icon` simple: con dos temas, un
  panel con grupos, backdrop y swatches era sobre-ingeniería. El CSS del panel
  (`.ix-theme-picker__*`) se elimina de `_topbar.scss`.
- `shell.loadFromStorage()` solo acepta `dark`/`light` como valores guardados
  de `theme`; cualquier otro valor persistido cae al default.

Primer release desde que RustKnight/LDT salió a producción. Cierra el ciclo de
`IxAvatar` (el consumidor visual que ADR-0011 de LDT esperaba para poblar la
foto de perfil) y publica todo lo que se venía acumulando en `[Unreleased]`, que
ya estaba corriendo en prod vía pin por commit. Desde acá Inox UI versiona
independiente de los consumidores, con pasos incrementales simples (`0.1.x`)
mientras se sientan las bases.

### Changed
- `IxAvatar`: `src` acepta `string | null | undefined` (antes solo
  `string | undefined`). Los DTOs de los consumidores exponen `avatar_url` como
  `string | null`, así que cada call site necesitaba un `?? undefined`. Amplía lo
  aceptado, no rompe nada.
- `IxIcon`: agregado `user-plus` (persona + signo más, Lucide). Es el ícono
  canónico de "agregar contacto/amigo" y era un hueco real de la familia
  `user-*`, que tenía `check`, `cog`, `edit` y `x` —aprobar, configurar, editar,
  quitar— pero no **agregar**, la operación más común de una capa social.
  Sigue la generación de sus hermanos (`user-check`/`user-x`: torso clásico +
  `<line>`), no la variante nueva de Lucide, para que el trazo case con el set.
- `IxIcon`: agregado `user-edit` (persona + lápiz, Lucide `user-pen`). El set no
  tenía un ícono de editar-identidad — solo `pencil` genérico, `cog` y
  `settings`; `user-cog` era lo más cercano pero comunica "configuración". LDT lo
  usa en el botón "Editar perfil". Aparece automáticamente en `ICON_NAMES`.
- El script `build` pasa a ser un alias de `package`. Antes corría
  `vite build && npm run package`, y `vite build` **fallaba siempre**
  (`src/app.html does not exist`): Inox UI es una librería, no una app, y nadie
  consume la salida de Vite. `package` (`svelte-package` + `publint`) queda como
  el comando canónico.
- `@sveltejs/kit` pasa a `peerDependencies`. La librería importa `$app/*`
  (`IxTopbar`, `IxSidebar`, `IxNotificationBell`), así que SvelteKit lo provee el
  consumidor — `svelte-package` lo reportaba como dependencia no declarada.
- `tsconfig.json` extiende `./.svelte-kit/tsconfig.json` y deja de declarar
  `include`/`types` propios. Sin eso los tipos ambientales de `$app/*` no
  resolvían (y un `include` local los habría vuelto a tapar, porque reemplaza el
  del generado en vez de sumarse).

### Added
- **`src/app.html`** (causa raíz del build roto): `svelte-kit sync` lo exige para
  generar `.svelte-kit/`, y sin él fallaban `npm run package` **y**
  `npm run check`. Nadie sirve ese HTML —Inox UI es solo `src/lib/`—; existe por
  el mismo motivo por el que lo incluye la plantilla de librería de SvelteKit.
- **CI** (`.github/workflows/ci.yml`): en push y PR a `main` corre `check`
  (svelte-check) y `package`. El repo no tenía ninguno, y como los consumidores
  usan la **fuente**, nada impedía que un error de tipos llegara a LDT al bumpear
  el pin. Sin `lint` (el script existe pero prettier/eslint no están instalados)
  y sin `npm ci`/`cache: npm` (no hay lockfile).

### Fixed
- `IxSidebar`: `pathname` se tipa explícitamente como `string`. SvelteKit lo tipa
  según la tabla de rutas del proyecto y esta librería no tiene rutas propias, así
  que quedaba como ``"/" | `/${string}/` `` y comparar con una ruta del consumidor
  (`'/dashboard'`) se reportaba como "sin solapamiento". Para una librería el
  pathname **es** un string arbitrario. El error estaba latente: solo se hizo
  visible cuando los tipos de `$app/*` empezaron a resolver.

### Fixed
- `IxModal`: el `::backdrop` ahora hace fade-in con el mismo timing/easing que
  la caja (`ix-modal-in`). Antes el fondo oscuro aparecía de golpe mientras la
  caja entraba suave — esa disonancia se leía como un "pestañeo" chocante al
  abrir. Se agregó además respeto a `prefers-reduced-motion` (sin animación de
  entrada para quien lo prefiere).

### Added
- `IxAvatar` (`primitives/IxAvatar.svelte`): componente de avatar con foto +
  fallback a inicial. Props: `name` (requerido — deriva inicial y texto
  accesible), `src?` (URL de foto), `size?` (`sm/md/lg`), `alt?`, `class?`.
  Muestra la `<img>` si hay `src` y carga bien (circular, `object-fit: cover`,
  no deforma fotos no cuadradas); si no hay `src` **o la imagen falla al cargar**
  (`onerror`), cae a la inicial sobre el gradiente de marca — clave para URLs de
  proveedor (Google/GitHub) que pueden morir sin dejar el avatar roto. Reutiliza
  `.ix-avatar` (se le sumó `overflow: hidden` para recortar la foto, más
  `.ix-avatar__img`); los avatares solo-inicial existentes no cambian.
  Accesible: `alt` en la imagen, `role="img"`+`aria-label` en la inicial (o
  `aria-hidden` si `alt=""`). Reemplaza las copias inline del círculo que los
  consumidores (LDT: perfil/topbar/mini-perfil) hoy duplican.
- `IxInput`: props `min`/`max`/`step`/`inputmode` (reenviadas al `<input>`) y
  modo `stepper` para `type="number"`. `stepper` reemplaza las flechas nativas
  (feas e inconsistentes entre navegadores) por botones −/+ que respetan
  `min`/`max`/`step` (clases `.ix-stepper` / `.ix-stepper__btn`); el input sigue
  operable por teclado. Antes el number no podía acotarse (aceptaba negativos).
  LDT lo usa en la cadencia de partida; cualquier consumidor con campos
  numéricos lo hereda.
- `.ix-avatar--lg` (40px, font-size 1.08rem): tercer tamaño de avatar, sigue
  la misma proporción que `--sm`/`--md`. LDT lo usa en el mini-perfil del
  lobby.
- `IxIcon`: agregados `cpu` y `swords` (Lucide). LDT los usa en el lobby
  ("Contra la máquina" = motor de cálculo; "Contra un amigo" = duelo).
  Didimio/Cthulhu los heredan automáticamente vía el set compartido.
- `IxModal` (`primitives/IxModal.svelte`): diálogo modal sobre `<dialog>`
  nativo — `showModal()` aporta top-layer, focus-trap, Esc y `::backdrop`
  sin JS extra. Props: `open` (bindable), `title`, `size` (`sm/md/lg/xl`),
  `onclose`, snippet `footer`. Reutiliza la caja `.ix-modal` que ya vivía en
  `_modal.scss`; se agregó `dialog.ix-modal` + `::backdrop` + botón
  `.ix-modal__close`. Cierra por Esc, clic en el backdrop o el botón. LDT lo
  usa para configurar partida (vs-máquina / desafío a un amigo); Didimio
  también lo va a necesitar.
- Ícono `robot` al catálogo Lucide (`src/lib/icons.ts`). Para "Contra la
  máquina" en LDT. Aparece automáticamente en el catálogo vía `ICON_NAMES`.
- `IxInput` ahora soporta `revealable`: en campos `password` agrega un botón
  mostrar/ocultar (clases `ix-input-reveal` / `ix-input-reveal__toggle`).
  Reemplaza el markup custom que `/login` y `/setup` duplicaban.
- Layout `.ix-auth` (`_auth.scss`): split-screen de dos columnas para
  pantallas públicas — `.ix-auth__aside`, `.ix-auth__panel`, `.ix-auth__card`,
  `.ix-auth__title`, `.ix-auth__error`, `.ix-auth__form`. Reemplaza el grid
  `.di-login`/`.di-setup` que Didimio duplicaba en `/login` y `/setup`.
- Íconos `hard-drive` y `rocket` al catálogo Lucide (`src/lib/icons.ts`).
  Consumidos por el onboarding de Didimio. Aparecen automáticamente en el
  catálogo `/inox-ui` vía `ICON_NAMES`.
- Utilidad `.ix-icon-box` (`_icon-box.scss`): contenedor de ícono con fondo
  suave + color saturado a juego, para feature cards / destacados. Variantes
  `--primary/--accent/--neutral/--success/--danger/--warning/--info`, todas
  vía tokens `--ix-color-*-subtle`/`-bg` ya existentes (mismo mecanismo que
  `IxBadge`, sin `color-mix()`).
- `IxBtnOauth` (`primitives/IxBtnOauth.svelte`): encapsula el botón OAuth
  sobre `.ix-btn-oauth` — el SVG de marca vive en el componente, no en cada
  consumidor. Providers soportados hoy: `google`, `github` (los únicos con
  logo verificado; el CSS ya tiene tratamiento hover para facebook/vk pero
  el componente no les inventa un ícono hasta tener el SVG confirmado).
  Prop `disabled` para "proveedor visible, todavía no wireado" (`aria-disabled`
  + `tabindex="-1"`, sin `href`). El `href` lo decide el consumidor — el
  componente no asume ninguna convención de ruteo de backend.
- `.ix-divider` (`_divider.scss`): separador con texto centrado (línea a
  cada lado). Utilidad CSS pura, sin componente Svelte — mismo criterio que
  `.ix-icon-box`.

### Changed
- Renombrados los temas opt-in a inglés, consistente con el resto de nombres
  de archivo del repo: `_tema-neutro.scss` → `_theme-neutral.scss`,
  `_tema-oscuro.scss` → `_theme-dark.scss`. Actualizar los `@use
  'inox-ui/style/themes/tema-*'` existentes a `theme-neutral`/`theme-dark`.
- `IxInput`: `autofocus` deja de ser el atributo HTML nativo — ahora se
  aplica en JS al montar, y **solo si el dispositivo no es touch**
  (`hover: none` + `pointer: coarse`). Antes disparaba el teclado virtual
  apenas cargaba la página en mobile, sin que el usuario hiciera nada.

### Fixed
- `ix-label` e `ix-input`/`ix-select`/`ix-textarea`: font-size hardcodeado
  (0.85rem y 0.92rem respectivamente, fuera de la escala de tokens)
  reemplazado por `--ix-font-size-md` en ambos — quedan igualados en tamaño
  (un label más chico que su input invierte la jerarquía visual).
- `a:focus-visible` global (`_reset.scss`): cualquier link suelto (no
  `.ix-btn`/`.ix-btn-oauth`) caía al outline azul por defecto del
  navegador. Ahora usa el mismo anillo de marca (`--ix-color-border-focus`)
  que ya tenían botones e inputs. Consistencia visual, no un fix de
  accesibilidad — WCAG 2.4.7 ya se cumplía con el outline nativo.

---

---

## [0.1.0] — 2026-05-19

Primera versión de Inox UI como design system CSS/SCSS universal
más componentes Svelte 5. Punto de partida del sistema — no hay
versiones anteriores.

---

### Capa CSS/SCSS universal

El CSS de Inox UI es independiente del framework. Funciona con
cualquier proyecto HTML/JS/TS que importe `style/main.scss`.

#### Tokens (`tokens.scss`)

Todos los tokens usan el prefijo `--ix-`. Inox UI **no asigna
valores cromáticos** — cada proyecto consumidor define su tema.

- **Espaciado** — escala 4 px: `--ix-sp-1` … `--ix-sp-12` (0.25 rem … 3 rem).
- **Radios** — `--ix-r-xs/sm/md/lg/xl/full` + alias `--ix-radius-*`.
- **Transiciones** — `--ix-t-fast` (100 ms), `--ix-t-normal` (200 ms), `--ix-t-slow` (300 ms), `--ix-ease`.
- **Tipografía — roles** — `--ix-font-wordmark/brand/ui/mono/ubuntu/ubuntu-mono`.
  Los `@font-face` viven en `style/fonts/` y son opt-in.
- **Tipografía — escala** — `--ix-font-size-xs … 4xl` en `rem`.
  Base: `1 rem = 13 px` (`html { font-size: 81.25% }`). Escala con las
  preferencias de tamaño del navegador (WCAG 1.4.4).
- **Layout** — `--ix-sidebar-w` (220 px), `--ix-sidebar-w-col` (52 px),
  `--ix-topbar-h` (48 px), `--ix-container-xl` (1280 px), `--ix-page-padding`.
- **Z-index** — `--ix-z-base/raised/overlay/modal/toast/topbar` (0 → 400).
- **Colores semánticos** (estructura sin valores):
  - Primario: `--ix-color-primary/hover/text/subtle`.
  - Secundario: `--ix-color-secondary/hover/text`.
  - Acento: `--ix-color-accent/hover/text/subtle`.
  - Neutral: `--ix-color-neutral/text`.
  - Estado: `success/danger/warning/info` — cada uno con `-bg` y `-border`.
  - Superficies: `--ix-color-bg/surface/surface-alt/surface-raised/overlay`.
  - Texto: `--ix-color-text/muted/disabled/inverse/inverse-muted`.
  - Bordes: `--ix-color-border/border-focus/border-strong`.
  - Sombras: `--ix-shadow-sm/md/lg`.
  - Auxiliares: `--ix-color-backdrop`, `--ix-color-skeleton-base/shine`,
    `--ix-color-ghost-hover-bg/border`, `--ix-focus-ring`.

#### Reset y base (`_reset.scss`)

- `html { font-size: 81.25% }` — base rem proporcional.
- `box-sizing: border-box` universal.
- Normalize mínimo: márgenes, padding, herencia de fuente.

#### Componentes CSS (`style/components/` — 21 parciales)

| Parcial | Clase raíz | Notas |
|---|---|---|
| `_avatar.scss` | `.ix-avatar` | Variantes `--sm/md/lg` |
| `_badge.scss` | `.ix-badge` | Variantes `--ok/warn/err/info/neutral` |
| `_btn.scss` | `.ix-btn` | Variantes `--primary/secondary/outline/ghost/danger`; tamaños `--sm/md/lg`; `--full`; `min-height: 44px` (WCAG 2.5.5) |
| `_btn.scss` | `.ix-btn-icon` | Botón cuadrado 28×28 para íconos; variante `--danger` |
| `_btn-oauth.scss` | `.ix-btn-oauth` | Botones de login social: GitHub, Google, Facebook, VK |
| `_card.scss` | `.ix-card` | Contenedor de superficie con borde y sombra |
| `_forms.scss` | `.ix-field`, `.ix-label`, `.ix-input`, `.ix-select`, `.ix-textarea`, `.ix-req` | `.ix-select-wrapper::after` provee la flecha CSS pura |
| `_grid.scss` | `.ix-grid`, `.ix-grid-2`, `.ix-grid-stats` | Grids semánticos |
| `_layout.scss` | `.ix-page-slot`, `.ix-main-container` | Zonas del shell |
| `_modal.scss` | `.ix-modal` | Diálogo con backdrop |
| `_page.scss` | `.ix-page` | Cabecera de página con título y acciones |
| `_reset.scss` | — | Normalize base |
| `_shell.scss` | `.ix-shell`, `.ix-shell__backdrop` | Contenedor raíz; backdrop mobile |
| `_sidebar.scss` | `.ix-sidebar`, `.ix-nav`, `.ix-nav-item` | Drawer móvil con `transform` + `--mobile-open`; colapso escritorio |
| `_skeleton.scss` | `.ix-skeleton` | Placeholder animado para carga |
| `_spinner.scss` | `.ix-spinner`, `.ix-spinner__ring` | Variantes `--sm/md/lg`; tamaño vía `--ix-spinner-size` |
| `_stat-card.scss` | `.ix-stat-card` | Tarjeta de métrica con valor, tendencia y delta |
| `_table.scss` | `.ix-table`, `.ix-table-wrap`, `.ix-table-loading` | Scroll horizontal; filas hover; celdas mono |
| `_toast.scss` | `.ix-toast`, `.ix-toast-container` | Fijo en esquina inferior derecha; variantes `--ok/warn/err/info` |
| `_toggle.scss` | `.ix-toggle`, `.ix-toggle-row` | Estados via `:has(input:checked/disabled/focus-visible)`; sin JS |
| `_topbar.scss` | `.ix-topbar`, `.ix-breadcrumb` | Modo sidebar (breadcrumb) y modo topbar (nav + brand); hamburguesa mobile |
| `_utility.scss` | `ix-hidden`, `ix-flex`, `ix-grid`, … | Clases atómicas: display, flex, gap, width, overflow, posición, tipografía, color, fondo, borde, radio, accesibilidad (`ix-sr-only`) |

#### Temas opt-in (`style/temas/`)

- `_tema-neutro.scss` — grises minimalistas, sin color de marca.
- `_tema-oscuro.scss` — dark mode universal.

Cada proyecto consumidor puede ignorar estos temas y proveer el
suyo propio (p. ej. `didimio-theme.scss`). Las propiedades de color
se aplican via `[data-theme="dark/light"]` en el `<html>` raíz.
Fallback sin JS: `@media (prefers-color-scheme)` con `:root:not([data-theme])`.

---

### Capa Svelte 5 (`src/lib/`)

Todos los componentes usan la API de Svelte 5: runes (`$state`,
`$derived`, `$props`, `$bindable`), snippets (`{@render}`),
eventos inline (`onclick`). Sin stores `writable/readable`.

#### Primitivos

| Componente | Props clave |
|---|---|
| `IxBadge` | `variant` (ok/warn/err/info/neutral) |
| `IxBtn` | `variant`, `size`, `full`, `disabled`, `href`, `onclick`; acepta snippet `children` |
| `IxBtnIcon` | `danger`, `disabled`, `title`, `onclick`; acepta snippet `children` |
| `IxCard` | Snippet `children`; clase extra via `class` |
| `IxIcon` | `name` (del catálogo `icons.ts`), `size`, `ariaHidden`, `ariaLabel` |
| `IxSpinner` | `size` (px), `label` (para screen readers), variantes CSS `--sm/md/lg` |

#### Formularios

| Componente | Props clave |
|---|---|
| `IxInput` | `label`, `value` ($bindable), `type`, `placeholder`, `hint`, `error`, `required`, `disabled` |
| `IxSelect` | `label`, `value` ($bindable), `options` (`{value, label}[]`), `hint`, `error`, `required`, `disabled` |
| `IxToggle` | `checked` ($bindable), `disabled`, `ariaLabel` |
| `IxToggleRow` | `label`, `description`, `checked` ($bindable), `disabled` |

#### Layout

| Componente | Props clave |
|---|---|
| `IxShell` | `nav`, `usuario`, `titulo`, `subtitulo`, `onCerrarSesion`; snippets `actions`, `children` |
| `IxSidebar` | `nav` (`NavSection[]`), `usuario`; interactúa con `ShellContext` |
| `IxTopbar` | `nav`, `usuario`, `titulo`, `subtitulo`, `onCerrarSesion`; snippet `actions` |

`IxShell` provee el contexto de shell. `IxSidebar` e `IxTopbar`
lo consumen via `useShell()`.

#### Datos

| Componente | Props clave |
|---|---|
| `IxDataTable<T>` | `columns` (`DataColumn<T>[]`), `rows` (`T[]`), `loading`, `emptyText`; snippet `actions` por fila |
| `IxStatCard` | `titulo`, `valor`, `delta`, `tendencia` (up/down/flat), `icono`, `descripcion` |

#### Feedback

| Componente | Rol |
|---|---|
| `IxToastProvider` | Monta el contenedor `.ix-toast-container` y provee el contexto de toast |
| `IxToast` | Renderiza un toast individual; animación entrada CSS |

#### Composables y contextos

**`shell.svelte.ts` — `ShellContext`**
- `tema` (`'dark' | 'light'`) — aplica `data-theme` en `<html>`.
- `layout` (`'sidebar' | 'topbar'`) — aplica `data-layout` en el shell.
- `colapsado` — sidebar colapsado en escritorio.
- `mobileAbierto` — drawer sidebar abierto en mobile.
- Métodos: `toggleTema()`, `toggleLayout()`, `toggleColapsado()`, `toggleMobile()`, `cerrarMobile()`.

**`toast.svelte.ts` — `ToastContext`**
- `useToast()` — devuelve `{ ok, warn, err, info }` para disparar notificaciones.
- `provideToast()` — inicializa el contexto (llamado por `IxToastProvider`).
- Duración configurable; cola de toasts reactiva con `$state`.

#### Catálogo de íconos (`icons.ts`)

Íconos SVG inline del set Lucide (licencia ISC). Disponibles via
`IxIcon name="..."`. Exporta `ICON_NAMES`, `getIconPaths()`,
`getIconLabel()`.

---

### Accesibilidad

- `focus-visible` en todos los elementos interactivos (botones, inputs,
  nav items, toggles, collapse button). Sin `outline: none` sin reemplazo.
- Escala tipográfica en `rem` completa — respeta zoom y preferencias
  del sistema operativo (WCAG 1.4.4).
- `min-height: 44px` en `.ix-btn` (WCAG 2.5.5 — touch target).
- `.ix-sr-only` para contenido exclusivo de lectores de pantalla.
- `IxToggle` usa `<input type="checkbox" role="switch">` nativo;
  estados vía `:has()` sin JS adicional.
- `IxSpinner` incluye `role="status"` y `aria-label` configurable.
- `IxTopbar` hamburger con `aria-label` dinámico según estado del drawer.
