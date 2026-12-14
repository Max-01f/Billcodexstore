import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description: "Términos y condiciones de uso para productos y licencias digitales en BillCodex.",
};

export default function TerminosPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
        Legal · BillCodex
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
        Términos y Condiciones
      </h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <p>
          Al adquirir cualquier licencia, cuenta o suscripción digital en BillCodex,
          aceptas utilizar los accesos conforme a las instrucciones de activación
          indicadas en cada ficha de producto.
        </p>
        <p>
          En cuentas compartidas o perfiles asignados, está prohibido modificar la
          contraseña, correo de recuperación o PINs ajenos. El incumplimiento
          anula la garantía de reemplazo.
        </p>
        <p>
          La entrega automática se ejecuta en la Bóveda de Compras tras la
          confirmación del pago. Los pedidos con pago manual se validan tras
          verificar el comprobante adjunto.
        </p>
      </div>
    </div>
  );
}
