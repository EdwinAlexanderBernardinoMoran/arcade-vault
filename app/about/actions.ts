"use server";

import { Resend } from "resend";
import {
  validateContact,
  type ContactInput,
  type ContactResult,
} from "@/lib/contact";

const FROM = "Arcade Vault <onboarding@resend.dev>";
const SEND_FAILED: ContactResult = {
  ok: false,
  message: "No pudimos enviar tu mensaje. Inténtalo de nuevo en unos minutos.",
};

// Un Server Action es un endpoint público: el cliente puede enviar cualquier
// cosa, así que se comprueba el tipo y se valida aunque el formulario ya lo
// haya hecho.
export async function sendContact(input: ContactInput): Promise<ContactResult> {
  if (
    typeof input?.name !== "string" ||
    typeof input.email !== "string" ||
    typeof input.message !== "string"
  ) {
    return { ok: false, message: "Los datos del formulario no son válidos." };
  }

  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, message: "Revisa los campos marcados." };
  }

  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("sendContact: faltan RESEND_API_KEY o CONTACT_TO_EMAIL");
    return SEND_FAILED;
  }

  try {
    // El cliente se crea aquí, no en el módulo, para que el build no dependa
    // de la clave.
    const resend = new Resend(apiKey);
    // `emails.send` no lanza ante errores de la API: los devuelve en `error`.
    const { error } = await resend.emails.send({
      from: FROM,
      to,
      replyTo: email,
      // Sin saltos de línea: el asunto es una cabecera.
      subject: `Contacto Arcade Vault: ${name.replace(/\s+/g, " ")}`,
      text: `Nombre: ${name}\nCorreo: ${email}\n\n${message}`,
    });
    if (error) {
      console.error("sendContact: Resend rechazó el envío", error);
      return SEND_FAILED;
    }
    return { ok: true };
  } catch (error) {
    console.error("sendContact: fallo al llamar a Resend", error);
    return SEND_FAILED;
  }
}
