import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Reembolsos y Garantías",
  description: "Cobertura de garantía y política de reemplazo para productos digitales en BillCodex.",
};

export default function ReembolsosPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
        Legal · BillCodex
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
        Política de Reembolsos y Garantías
      </h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <p>
          Debido a la naturaleza digital e irrevocable de las licencias y
          credenciales entregadas, no realizamos devoluciones una vez que el
          código o acceso ha sido revelado en tu Bóveda BillCodex, salvo que no
          podamos proveer un reemplazo funcional.
        </p>
        <p>
          La garantía de nuestros productos digitales cubre desde{" "}
          <strong>24 horas</strong> hasta un máximo de{" "}
          <strong>7 días (1 semana)</strong> desde la entrega, según lo
          indicado en la ficha de cada producto. Si experimentas un fallo de
          acceso dentro de ese plazo, contáctanos directo vía WhatsApp (+51 926
          011 983) o abre un ticket en Mi Cuenta para recibir un reemplazo o el
          reembolso correspondiente si no hubiera stock.
        </p>
      </div>
    </div>
  );
}
