"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type SubmitEvent,
} from "react";
import { sendContact } from "@/app/about/actions";
import { TerminalSuccess } from "@/components/about/terminal-success";
import { Button } from "@/components/ui/button";
import {
  validateContact,
  type ContactErrors,
  type ContactInput,
  type ContactResult,
} from "@/lib/contact";

const EMPTY_FORM: ContactInput = { name: "", email: "", message: "" };
const SHAKE_MS = 400;
const NETWORK_ERROR =
  "No pudimos enviar tu mensaje. Revisa tu conexión e inténtalo de nuevo.";

// Llama al Server Action y convierte una excepción de red en un resultado de
// fallo, para que el formulario trate ambos casos igual.
async function submitContact(values: ContactInput): Promise<ContactResult> {
  try {
    return await sendContact(values);
  } catch {
    return { ok: false, message: NETWORK_ERROR };
  }
}

function ContactField({
  label,
  name,
  value,
  error,
  onChange,
  placeholder,
  type,
  autoComplete,
  rows,
}: {
  readonly label: string;
  readonly name: keyof ContactInput;
  readonly value: string;
  readonly error?: string;
  readonly onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  readonly placeholder: string;
  readonly type?: string;
  readonly autoComplete?: string;
  /** Si se indica, el campo es un `<textarea>` de esas filas. */
  readonly rows?: number;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const control = {
    id,
    name,
    value,
    onChange,
    placeholder,
    autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {rows ? <textarea rows={rows} {...control} /> : <input type={type} {...control} />}
      {error && (
        <p id={errorId} className="m-0 font-mono text-[11px] tracking-[0.04em] text-magenta">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [shake, setShake] = useState(false);
  // Nombre de quien envió; no nulo cuando se muestra la terminal de éxito.
  const [sentBy, setSentBy] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  // Mensaje de fallo del envío; el texto escrito se conserva para reintentar.
  const [submitError, setSubmitError] = useState<string | null>(null);
  // Evita un segundo envío antes de que `sending` llegue a pintarse.
  const sendingRef = useRef(false);
  const shakeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(shakeTimer.current), []);

  const shakeForm = () => {
    setShake(true);
    clearTimeout(shakeTimer.current);
    shakeTimer.current = setTimeout(() => setShake(false), SHAKE_MS);
  };

  const update =
    (field: keyof ContactInput) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setForm((current) => ({ ...current, [field]: value }));
      // Quita el error del campo en cuanto se corrige.
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    };

  const onSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sendingRef.current) return;

    const found = validateContact(form);
    setErrors(found);
    setSubmitError(null);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      shakeForm();
      const control = event.currentTarget.elements.namedItem(firstInvalid);
      if (control instanceof HTMLElement) control.focus();
      return;
    }

    sendingRef.current = true;
    setSending(true);
    const values = {
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    };
    const result = await submitContact(values);
    sendingRef.current = false;
    setSending(false);

    if (result.ok) {
      setSentBy(values.name);
      return;
    }
    // El servidor repite la validación: si discrepa, se ven sus errores.
    if (result.errors) setErrors(result.errors);
    setSubmitError(result.message);
  };

  const reset = () => {
    setSentBy(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setSubmitError(null);
  };

  return (
    <form
      className={shake ? "contact-form shake" : "contact-form"}
      onSubmit={onSubmit}
      noValidate
      aria-busy={sending}
    >
      {sentBy === null ? (
        <>
          <ContactField
            label="Nombre"
            name="name"
            autoComplete="name"
            value={form.name}
            error={errors.name}
            onChange={update("name")}
            placeholder="px_kai"
          />
          <ContactField
            label="Correo electrónico"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            error={errors.email}
            onChange={update("email")}
            placeholder="jugador@vault.gg"
          />
          <ContactField
            label="Mensaje"
            name="message"
            rows={5}
            value={form.message}
            error={errors.message}
            onChange={update("message")}
            placeholder="Cuéntanos qué tienes en mente…"
          />
          <Button
            type="submit"
            size="xl"
            press
            disabled={sending}
            className="w-full disabled:opacity-60 disabled:cursor-wait!"
          >
            {sending ? "ENVIANDO…" : "▶ ENVIAR MENSAJE"}
          </Button>
          {submitError && (
            <p
              role="alert"
              className="mt-3 mb-0 font-mono text-[12px] leading-normal tracking-[0.04em] text-magenta"
            >
              {submitError}
            </p>
          )}
        </>
      ) : (
        <TerminalSuccess name={sentBy} onReset={reset} />
      )}
    </form>
  );
}
