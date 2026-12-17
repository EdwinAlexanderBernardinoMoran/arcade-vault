import { Button } from "@/components/ui/button";

// Terminal que sustituye al formulario cuando el mensaje se envía. Las líneas
// de registro son decorativas; solo el mensaje final informa del resultado.
export function TerminalSuccess({
  name,
  onReset,
}: {
  readonly name: string;
  readonly onReset: () => void;
}) {
  return (
    <output className="terminal-success block">
      <div className="term-bar" aria-hidden="true">
        <span className="dot r" />
        <span className="dot y" />
        <span className="dot g" />
        <span className="term-title">VAULT-OS // TERMINAL</span>
      </div>
      <div className="term-body">
        <div className="line" aria-hidden="true">
          <span className="prompt">vault@arcade:~$</span> ./send_message --to=team
        </div>
        <div className="line dim" aria-hidden="true">[OK] Conectando con servidor…</div>
        <div className="line dim" aria-hidden="true">[OK] Validando contenido…</div>
        <div className="line dim" aria-hidden="true">[OK] Transmitiendo paquete…</div>
        <div className="line success">
          &gt; MENSAJE RECIBIDO. TE RESPONDEREMOS PRONTO. GRACIAS, {name.toUpperCase()}.
          <span className="caret" aria-hidden="true">_</span>
        </div>
        <div className="mt-4.5">
          <Button variant="ghost" onClick={onReset}>
            ENVIAR OTRO MENSAJE
          </Button>
        </div>
      </div>
    </output>
  );
}
