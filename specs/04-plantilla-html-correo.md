# SPEC 04 — Plantilla HTML para el correo del formulario de contacto

> **Estado:** Aprobado
> **Depende de:** SPEC 03
> **Fecha:** 2026-12-17
> **Objetivo:** Sustituir el correo de contacto en texto plano por una plantilla HTML con el estilo retro de Arcade Vault, conservando una versión en texto plano como alternativa.

---

## Por qué existe este spec

SPEC 03 envía el mensaje del formulario solo con `text`: nombre, correo y mensaje en líneas sueltas. El equipo lo recibe sin marca ni jerarquía visual, y el mensaje se mezcla con los datos del remitente.

Este spec da al correo un diseño reconocible y mantiene la entrega multipart (`html` + `text`). No cambia el formulario, la validación ni el destinatario.

---

## Alcance

**Dentro:**

- Función pura `buildContactEmail` que genera `subject`, `html` y `text` a partir de los datos validados.
- Plantilla HTML con tablas y estilos en línea, compatible con clientes de correo, con el aspecto retro del sitio: fondo oscuro, acentos cian y magenta, cabecera con el nombre de la marca y bloque del mensaje tipo terminal.
- Fuentes del sistema (monoespaciada), sin fuentes web ni imágenes externas.
- Escape de HTML de todos los datos del usuario.
- Versión `text` generada en el mismo módulo, para que HTML y texto no se desincronicen.
- `app/about/actions.ts` pasa a enviar `html` y `text` con el `subject` generado.
- Enlace `mailto:` con el correo del remitente dentro del HTML.

**Fuera de alcance (para otros specs):**

- Correo de confirmación al remitente.
- Dominio propio verificado en Resend.
- Protección antispam.
- Logo como imagen (exige alojarla en una URL pública).
- Fuentes web (Press Start 2P no se carga en clientes de correo).
- Fecha u hora de recepción dentro del correo.
- Modo claro de la plantilla.
- Pruebas automáticas.
- Cambios en el formulario, la validación, `lib/contact.ts` o las variables de entorno.

---

## Modelo de datos

No hay persistencia ni tipos de dominio nuevos. Un archivo nuevo, `lib/contact-email.ts`, sin dependencias del navegador ni de Resend, que reutiliza `ContactInput` de `lib/contact.ts`.

```ts
// lib/contact-email.ts
import type { ContactInput } from "@/lib/contact";

export interface ContactEmail {
  subject: string;
  html: string;
  text: string;
}

export function buildContactEmail(input: ContactInput): ContactEmail;
```

Contenido del correo enviado (cambios respecto a SPEC 03 marcados):

| Campo     | Valor                                                                |
| --------- | -------------------------------------------------------------------- |
| `from`    | `Arcade Vault <onboarding@resend.dev>` (sin cambios)                 |
| `to`      | `CONTACT_TO_EMAIL` (sin cambios)                                     |
| `replyTo` | Correo escrito en el formulario (sin cambios)                        |
| `subject` | `Contacto Arcade Vault: {nombre}` (sin cambios, sin saltos de línea) |
| `html`    | **Nuevo.** Plantilla HTML                                            |
| `text`    | Mismo contenido que SPEC 03: nombre, correo y mensaje                |

Estructura visual del HTML, de arriba abajo:

1. **Cabecera:** "ARCADE VAULT" en monoespaciada, con acento cian, y la etiqueta "NUEVO MENSAJE DE CONTACTO".
2. **Datos del remitente:** filas "NOMBRE" y "CORREO" con su valor; el correo es un enlace `mailto:`.
3. **Mensaje:** bloque tipo terminal con prefijo `>`, fondo más oscuro, borde cian y `white-space: pre-wrap` para conservar los saltos de línea.
4. **Pie:** "Responde a este correo para contestar a {nombre}" y "Enviado desde el formulario de contacto de Arcade Vault".

Paleta (tomada de los tokens de `app/globals.css`): fondo `#0a0a0f`, tarjeta `#0f0f18`, bloque `#15151f`, texto `#e6e9ff`, texto atenuado `#8a8fb5`, cian `#00f5ff`, magenta `#ff006e`.

Convenciones:

- `buildContactEmail` espera datos ya validados y recortados. No valida; eso sigue siendo responsabilidad de `validateContact`.
- Todo valor del usuario (nombre, correo, mensaje) pasa por una función de escape de `& < > " '` antes de entrar en el HTML. El `href` del `mailto:` también se escapa.
- El `subject` se genera aquí con la misma regla que SPEC 03 (espacios en blanco colapsados a uno), y `actions.ts` deja de construirlo.
- Los estilos van en línea y en tablas, sin `<style>` ni clases, porque Gmail y Outlook descartan o reescriben muchos selectores.

---

## Plan de implementación

Antes de empezar, usar la skill `/frontend-design` para decidir el diseño del correo. No hace falta leer la documentación de Next.js: no se toca ninguna API del framework.

1. **Módulo de plantilla.** Crear `lib/contact-email.ts` con `escapeHtml`, `buildContactEmail` y las constantes de color. Primero genera `subject` y `text` idénticos a los de SPEC 03, y `html` como estructura mínima con los tres datos escapados. `npm run lint` y `npm run build` pasan.
2. **Diseño del HTML.** Completar la plantilla con cabecera, datos del remitente, bloque terminal, pie y paleta. Verificar a mano la salida abriendo el HTML en el navegador a 360 px y a 600 px.
3. **Conectar el envío.** En `app/about/actions.ts`, llamar a `buildContactEmail({ name, email, message })` con los valores recortados y enviar `subject`, `html` y `text` a `resend.emails.send`. Eliminar la construcción inline de `subject` y `text`.
4. **Verificación con correo real.** Enviar desde `/about` un mensaje normal y otro con HTML y saltos de línea; revisar el resultado en Gmail (web y móvil) y comprobar el reenvío y la respuesta.

Cada paso deja la app ejecutable con `npm run dev`.

---

## Criterios de aceptación

- [x] `npm run lint` y `npm run build` terminan sin errores, también sin `RESEND_API_KEY`.
- [x] `lib/contact-email.ts` no importa `resend`, `next` ni nada del navegador.
- [x] El correo recibido se muestra en HTML, con fondo oscuro, cabecera "ARCADE VAULT" y el mensaje en el bloque terminal.
- [x] El correo incluye también la parte `text` con nombre, correo y mensaje (visible con "Mostrar original" en Gmail).
- [x] El asunto es `Contacto Arcade Vault: {nombre}` y no contiene saltos de línea.
- [x] Responder al correo dirige la respuesta al correo del formulario.
- [x] Un mensaje con saltos de línea conserva esos saltos en el bloque terminal.
- [x] Un nombre o mensaje con `<script>alert(1)</script>`, `<b>negrita</b>`, `"` y `&` se ve como texto literal y no se interpreta como HTML.
- [x] El enlace `mailto:` del remitente abre un correo hacia la dirección escrita.
- [x] A 360 px de ancho, el correo no tiene scroll horizontal y un mensaje largo sin espacios se ajusta con `word-break` en vez de desbordar.
- [x] El HTML no contiene imágenes ni recursos externos, ni `<style>`, ni `<script>`.
- [x] Con clave inválida o ausente sigue apareciendo el mensaje de error y se conserva el texto escrito (comportamiento de SPEC 03 intacto).

---

## Decisiones

- **Sí:** función TS con template string en `lib/contact-email.ts`. **No:** React Email ni `renderToStaticMarkup`. Es un solo correo con una plantilla pequeña; no justifica una dependencia nueva y la función pura queda aislada del framework.
- **Sí:** estilo retro oscuro con la paleta del sitio. **No:** diseño sobrio claro, que pierde la identidad de Arcade Vault.
- **Sí:** fuentes del sistema (`'Courier New', Courier, monospace`). **No:** Press Start 2P, porque los clientes de correo no cargan fuentes web de forma fiable.
- **Sí:** enviar `html` y `text` juntos. **No:** solo `html`, porque los filtros de spam y los clientes sin HTML penalizan un correo sin alternativa.
- **Sí:** que `buildContactEmail` genere también `subject` y `text`, para que los tres cuerpos del correo vivan en un solo lugar. **No:** dejar el texto en `actions.ts`, donde se desincronizaría del HTML.
- **Sí:** escapar siempre en la plantilla. **No:** confiar en la validación de SPEC 03, que comprueba formato y longitud pero no filtra caracteres de HTML.
- **Sí:** estilos en línea y tablas. **No:** `<style>` ni flexbox/grid, por compatibilidad con Outlook y Gmail.
- **No:** logo como imagen. Exige una URL pública y no se resuelve con `localhost`; queda para el spec del dominio propio.
- **No:** pruebas automáticas en este spec; se verifica a mano con correos reales, como en SPEC 03. El riesgo de inyección se cubre con un criterio de aceptación explícito.

---

## Riesgos

| Riesgo                                                                          | Mitigación                                                                                                     |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Inyección de HTML si algún valor del usuario entra sin escapar                  | Todo valor pasa por `escapeHtml`. Se verifica con el criterio del `<script>` antes de dar el spec por cerrado. |
| Gmail y Outlook en modo oscuro invierten o alteran los colores                  | Los colores ya son oscuros y se fijan en cada celda con `bgcolor` y `style`. Revisar Gmail web y móvil.        |
| Sin pruebas automáticas, un cambio futuro puede romper el escape sin detectarse | Aceptado. Si la plantilla crece, añadir pruebas con Vitest en `lib/__tests__/` en otro spec.                   |
| El correo cae en spam                                                           | Se mantiene la parte `text`. El problema de fondo, el dominio propio, queda para otro spec.                    |
| Un mensaje largo desborda la tarjeta en pantallas estrechas                     | `word-break: break-word` y `max-width: 600px` con ancho fluido. Se verifica a 360 px.                          |

---

## Lo que **no** está en este spec

- Correo de confirmación al remitente.
- Dominio propio y logo como imagen.
- Protección antispam.
- Almacenamiento de mensajes.
- Pruebas automáticas.
- Modo claro de la plantilla.

Cada uno, si se hace, va en su propio spec.
