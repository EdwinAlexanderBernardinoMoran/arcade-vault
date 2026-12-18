// Contenido del correo del formulario de contacto. Función pura, sin
// dependencias del navegador, de Next ni de Resend: recibe datos ya validados
// y recortados (ver `validateContact`) y devuelve los tres cuerpos del correo.
import type { ContactInput } from "@/lib/contact";

export interface ContactEmail {
  subject: string;
  html: string;
  text: string;
}

// Tokens de `app/globals.css`, copiados porque un correo no puede usar
// variables CSS ni clases.
export const EMAIL_COLORS = {
  bg: "#0a0a0f",
  card: "#0f0f18",
  block: "#15151f",
  ink: "#e6e9ff",
  inkDim: "#8a8fb5",
  cyan: "#00f5ff",
  magenta: "#ff006e",
} as const;

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

// Todo valor del usuario pasa por aquí antes de entrar en el HTML.
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char]);
}

const C = EMAIL_COLORS;
const FONT = "'Courier New', Courier, monospace";

// Gmail y Outlook descartan `<style>` y reescriben selectores, así que todo
// va en línea y en tablas. El color de fondo se repite en `bgcolor` porque
// algunos clientes ignoran el `background` del `style`.
const TABLE = 'role="presentation" cellpadding="0" cellspacing="0" border="0"';
// Un mensaje largo sin espacios no debe desbordar la tarjeta.
const WRAP = "word-break:break-word;overflow-wrap:anywhere;";

function fieldRow(label: string, valueHtml: string): string {
  return `<tr>
  <td style="padding:0 0 14px 0;font-family:${FONT};">
    <div style="font-size:11px;line-height:16px;letter-spacing:2px;color:${C.inkDim};">${label}</div>
    <div style="font-size:16px;line-height:24px;color:${C.ink};${WRAP}">${valueHtml}</div>
  </td>
</tr>`;
}

export function buildContactEmail({
  name,
  email,
  message,
}: ContactInput): ContactEmail {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message);

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<meta name="supported-color-schemes" content="dark">
<title>Contacto Arcade Vault: ${safeName}</title>
</head>
<body style="margin:0;padding:0;background-color:${C.bg};" bgcolor="${C.bg}">
<table ${TABLE} width="100%" bgcolor="${C.bg}" style="background-color:${C.bg};">
<tr>
<td align="center" style="padding:24px 12px;">
  <table ${TABLE} width="100%" bgcolor="${C.card}" style="max-width:600px;background-color:${C.card};border:1px solid ${C.cyan};">
    <tr>
      <td style="padding:24px 24px 20px 24px;font-family:${FONT};">
        <div style="font-size:22px;line-height:28px;font-weight:bold;letter-spacing:4px;color:${C.cyan};">ARCADE VAULT</div>
        <div style="padding-top:4px;font-size:12px;line-height:18px;letter-spacing:2px;color:${C.inkDim};">NUEVO MENSAJE DE CONTACTO</div>
      </td>
    </tr>
    <tr>
      <td style="padding:0;font-size:0;line-height:0;">
        <table ${TABLE} width="100%">
          <tr>
            <td width="70%" height="4" bgcolor="${C.cyan}" style="height:4px;font-size:0;line-height:0;background-color:${C.cyan};">&nbsp;</td>
            <td width="30%" height="4" bgcolor="${C.magenta}" style="height:4px;font-size:0;line-height:0;background-color:${C.magenta};">&nbsp;</td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:24px 24px 10px 24px;">
        <table ${TABLE} width="100%">
${fieldRow("NOMBRE", safeName)}
${fieldRow("CORREO", `<a href="mailto:${safeEmail}" style="color:${C.cyan};text-decoration:underline;">${safeEmail}</a>`)}
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:0 24px 24px 24px;">
        <table ${TABLE} width="100%" bgcolor="${C.block}" style="background-color:${C.block};border-left:3px solid ${C.cyan};">
          <tr>
            <td style="padding:14px 16px 0 16px;font-family:${FONT};font-size:11px;line-height:16px;letter-spacing:2px;color:${C.inkDim};" colspan="2">MENSAJE</td>
          </tr>
          <tr>
            <td valign="top" width="28" style="padding:6px 0 16px 16px;font-family:${FONT};font-size:15px;line-height:24px;font-weight:bold;color:${C.magenta};">&gt;</td>
            <td valign="top" style="padding:6px 16px 16px 4px;font-family:${FONT};font-size:15px;line-height:24px;color:${C.ink};white-space:pre-wrap;${WRAP}">${safeMessage}</td>
          </tr>
        </table>
      </td>
    </tr>
    <tr>
      <td style="padding:16px 24px 24px 24px;border-top:1px solid ${C.block};font-family:${FONT};font-size:12px;line-height:18px;color:${C.inkDim};${WRAP}">
        Responde a este correo para contestar a ${safeName}.<br>
        Enviado desde el formulario de contacto de Arcade Vault.
      </td>
    </tr>
  </table>
</td>
</tr>
</table>
</body>
</html>`;

  return {
    // Sin saltos de línea: el asunto es una cabecera.
    subject: `Contacto Arcade Vault: ${name.replace(/\s+/g, " ")}`,
    text: `Nombre: ${name}\nCorreo: ${email}\n\n${message}`,
    html,
  };
}
