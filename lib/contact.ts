// Tipos y validación del formulario de contacto. Sin dependencias del
// navegador ni del servidor: los usan el formulario (cliente) y el Server
// Action, para que ambos apliquen exactamente las mismas reglas.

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

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

// Recorta los espacios antes de comprobar. Devuelve un objeto vacío si todo
// es válido.
export function validateContact(input: ContactInput): ContactErrors {
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();
  const errors: ContactErrors = {};

  if (!name) errors.name = "Escribe tu nombre.";
  else if (name.length > CONTACT_LIMITS.name)
    errors.name = `Máximo ${CONTACT_LIMITS.name} caracteres.`;

  if (!email) errors.email = "Escribe tu correo electrónico.";
  else if (email.length > CONTACT_LIMITS.email)
    errors.email = `Máximo ${CONTACT_LIMITS.email} caracteres.`;
  else if (!EMAIL_PATTERN.test(email))
    errors.email = "Escribe un correo válido, como jugador@vault.gg.";

  if (!message) errors.message = "Escribe tu mensaje.";
  else if (message.length > CONTACT_LIMITS.message)
    errors.message = `Máximo ${CONTACT_LIMITS.message} caracteres.`;

  return errors;
}
