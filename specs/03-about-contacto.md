# SPEC 03 — Página "Acerca de" y envío del formulario de contacto con Resend

> **Estado:** Implementado
> **Depende de:** SPEC 01, SPEC 02
> **Fecha:** 2026-12-16
> **Objetivo:** Portar `references/templates/home-about/about.jsx` a la ruta `/about` y enviar el formulario de contacto por correo con Resend.

---

## Por qué existe este spec

SPEC 02 dejó fuera la página "Acerca de" y su formulario. La plantilla solo simula el envío: comprueba que los campos no estén vacíos y muestra una terminal de éxito. Este spec porta la página tal como se ve y hace que el envío sea real.

El aspecto sigue la plantilla exactamente. Lo que la plantilla no define (envío en curso, fallo y mensajes de validación) se añade con el mismo estilo visual.

La fuente de los estilos es el bloque `ABOUT PAGE` de `references/templates/home-about/styles.css`.

---

## Alcance

**Dentro:**

- Página `/about` con las tres partes de `about.jsx`, en este orden: cabecera "Acerca de" con misión y tres destacados, divisor de píxeles y sección de contacto.
- Iconos `HEART`, `BROWSER` y `PLANT` en SVG, iguales a los de la plantilla.
- Aparición al hacer scroll en el divisor y en la sección de contacto.
- Enlace "Acerca de" en el nav y en el panel móvil, después de "Salón de la Fama".
- Formulario con nombre, correo y mensaje, sacudida al fallar la validación y terminal de éxito.
- Envío real con Resend desde un Server Action: un correo al equipo, con `replyTo` del remitente.
- Validación en el servidor (obligatorios, formato de email y longitudes máximas), reutilizada en el cliente.
- Estado "ENVIANDO…" y mensaje de error si el envío falla.
- Variables de entorno `RESEND_API_KEY` y `CONTACT_TO_EMAIL`, documentadas en `.env.example`.
- Estilos de la página portados a `app/globals.css`.

**Fuera de alcance (para otros specs):**

- Correo de confirmación al remitente.
- Dominio propio verificado en Resend.
- Protección antispam (honeypot, rate limit, captcha).
- Plantilla HTML del correo (se envía en texto plano).
- Guardar los mensajes en una base de datos.
- Pruebas automáticas.
- Cambios en el footer.

---

## Modelo de datos

No hay persistencia nueva. Un archivo nuevo, `lib/contact.ts`, sin dependencias del navegador ni del servidor, con los tipos y la validación que comparten el formulario y el Server Action.

```ts
// lib/contact.ts
export interface ContactInput {
  name: string;
  email: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export type ContactResult =
  | { ok: true }
  | { ok: false; errors?: ContactErrors; message: string };

export const CONTACT_LIMITS = { name: 80, email: 254, message: 2000 } as const;

export function validateContact(input: ContactInput): ContactErrors;
```

```ts
// app/about/actions.ts  ("use server")
export async function sendContact(input: ContactInput): Promise<ContactResult>;
```

Variables de entorno (en `.env.local`, nunca en el repositorio):

| Variable           | Uso                                                              |
| ------------------ | ---------------------------------------------------------------- |
| `RESEND_API_KEY`   | Clave de API de Resend.                                          |
| `CONTACT_TO_EMAIL` | Destinatario. Sin dominio propio, el correo de la cuenta Resend. |

Correo enviado:

| Campo     | Valor                                    |
| --------- | ---------------------------------------- |
| `from`    | `Arcade Vault <onboarding@resend.dev>`   |
| `to`      | `CONTACT_TO_EMAIL`                       |
| `replyTo` | Correo escrito en el formulario          |
| `subject` | `Contacto Arcade Vault: {nombre}`        |
| `text`    | Nombre, correo y mensaje, en texto plano |

Convenciones:

- `validateContact` recorta los espacios antes de comprobar. El Server Action envía los valores recortados.
- El Server Action valida siempre, aunque el cliente ya lo haya hecho, y comprueba que los tres campos sean cadenas.
- Los errores de Resend o de configuración se registran en el servidor. Al usuario se le muestra un mensaje genérico.

---

## Comportamiento del formulario

| Situación                                                | Resultado                                                                           |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Campo vacío, email mal formado o longitud excedida       | El formulario se sacude 400 ms y muestra el error bajo cada campo. No se envía.     |
| Envío en curso                                           | El botón dice "ENVIANDO…" y está deshabilitado.                                     |
| Resend acepta el correo                                  | La terminal de éxito sustituye al formulario, con "GRACIAS, {NOMBRE}".              |
| Resend falla, falta una variable de entorno o no hay red | Mensaje de error bajo el botón. El texto escrito se conserva y se puede reintentar. |
| "ENVIAR OTRO MENSAJE"                                    | Vuelve el formulario vacío.                                                         |

---

## Plan de implementación

Antes de empezar, leer en `node_modules/next/dist/docs/` las guías de páginas, mutación de datos (Server Actions) y variables de entorno, teniendo en cuenta `cacheComponents`. Usar la skill `/frontend-design` al construir la interfaz.

1. **Estilos.** Portar a `app/globals.css` el bloque `ABOUT PAGE` de `home-about/styles.css`, incluidas sus media queries, `.btn.press`, `.terminal-success` y los `@keyframes` `pxblink` y `shake`. No duplicar `.reveal`, `.field` ni `@keyframes` existentes. Con `prefers-reduced-motion`, desactivar `pxblink`, `shake` y el cursor parpadeante.
2. **Cabecera.** Crear `app/about/page.tsx` (título "Acerca de") y `components/about/highlights.tsx` con los tres destacados y sus iconos.
3. **Nav.** En `components/nav.tsx`, añadir la sección `about` a `NavSection`, `NAV_LINKS` y `sectionOf`.
4. **Divisor.** Crear `components/about/pixel-divider.tsx`. Ampliar `components/home/reveal.tsx` lo necesario para envolver el divisor con `aria-hidden`.
5. **Contacto, parte visual.** Crear `components/about/contact-section.tsx` (introducción y consejos) y `components/about/contact-form.tsx` (cliente). Los botones usan `Button` de `components/ui/button.tsx`; añadir ahí las variantes `press` o tamaño si faltan.
6. **Validación.** Crear `lib/contact.ts`. El formulario usa `noValidate`, valida con `validateContact`, se sacude y muestra los errores.
7. **Terminal de éxito.** Crear `components/about/terminal-success.tsx`. En este paso el envío válido aún es simulado, como en la plantilla.
8. **Envío.** Instalar `resend`, crear `app/about/actions.ts` y `.env.example`, y añadir `!.env.example` en `.gitignore`, que hoy ignora `.env*`. Crear el cliente de Resend dentro de la acción, para que el build no dependa de la clave. Comprobar el campo `error` de la respuesta, porque `emails.send` no lanza excepción ante errores de la API.
9. **Estados de envío.** Conectar el formulario con `sendContact`: "ENVIANDO…", error y conservación del texto.

Cada paso deja la app ejecutable con `npm run dev`.

---

## Criterios de aceptación

- [x] `npm run lint` y `npm run build` terminan sin errores, también sin `RESEND_API_KEY`.
- [x] `/about` muestra cabecera, divisor y contacto, con el mismo aspecto que la plantilla.
- [x] El nav y el panel móvil muestran "Acerca de", activo solo en `/about`.
- [x] El divisor y el contacto aparecen al hacer scroll.
- [x] Enviar con campos vacíos sacude el formulario y muestra un error bajo cada campo.
- [x] Un email sin formato válido, un nombre de más de 80 caracteres o un mensaje de más de 2000 no se envían.
- [x] Llamar a `sendContact` con datos inválidos devuelve `ok: false` sin llamar a Resend.
- [x] Durante el envío el botón dice "ENVIANDO…" y no admite un segundo clic.
- [x] Con las dos variables configuradas, el correo llega a `CONTACT_TO_EMAIL` con nombre, correo y mensaje.
- [x] Responder a ese correo dirige la respuesta al correo del formulario.
- [x] La terminal de éxito muestra el nombre en mayúsculas y "ENVIAR OTRO MENSAJE" limpia el formulario.
- [x] Con una clave inválida o ausente aparece el mensaje de error y el texto se conserva.
- [x] La clave de API no aparece en el JavaScript enviado al navegador.
- [x] `.env.example` está versionado y `.env.local` no.
- [x] A 360 px de ancho, `/about` no tiene scroll horizontal.
- [x] Entre 720 px y 1100 px de ancho, el nav con cuatro enlaces no se desborda.
- [x] La consola no muestra errores de hidratación en `/about`.

---

## Decisiones

- **Sí:** ruta `/about`, como en la plantilla y en línea con `/games`. **No:** `/acerca-de`.
- **Sí:** remitente `onboarding@resend.dev`, porque no hay dominio verificado.
- **Sí:** un solo correo, al equipo. **No:** confirmación al remitente, que exige dominio propio.
- **Sí:** destinatario en `CONTACT_TO_EMAIL`, para no dejar un correo personal en git.
- **Sí:** Server Action. **No:** Route Handler, porque el único cliente es este formulario.
- **Sí:** la terminal aparece solo cuando Resend acepta. **No:** mostrarla al pulsar enviar, porque anunciaría un éxito que puede no ocurrir. Sus líneas de registro siguen siendo decorativas.
- **Sí:** solo validación en el servidor. **No:** honeypot ni rate limit por ahora.
- **No:** pruebas automáticas en este spec; se verifica a mano, con lint y build.

---

## Riesgos

| Riesgo                                                                 | Mitigación                                                                                |
| ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Sin antispam, un bot puede agotar la cuota de Resend y llenar el buzón | Aceptado. Añadir honeypot o rate limit en otro spec antes de publicar el sitio.           |
| `onboarding@resend.dev` solo entrega al correo de la cuenta Resend     | `CONTACT_TO_EMAIL` debe ser ese correo. Anotarlo en `.env.example`.                       |
| El correo cae en spam                                                  | Revisar la carpeta de spam al verificar. Un dominio propio queda para otro spec.          |
| El cuarto enlace no cabe en el nav en anchos intermedios               | Verificar el rango del criterio de aceptación y ajustar el punto de corte del menú móvil. |

---

## Lo que **no** está en este spec

- Correo de confirmación al remitente.
- Dominio propio en Resend.
- Protección antispam.
- Almacenamiento de mensajes.
- Pruebas automáticas.

Cada uno, si se hace, va en su propio spec.
