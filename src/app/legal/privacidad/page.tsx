import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Política de privacidad y cifrado de datos de BillCodex.",
};

export default function PrivacidadPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
        Legal · BillCodex
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
        Política de Privacidad
      </h1>
      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--text-secondary)]">
        <p>
          BillCodex recopila únicamente los datos necesarios para procesar tus
          pedidos, gestionar tu bóveda de suscripciones y brindarte soporte
          técnico.
        </p>
        <p>
          Todas las credenciales digitales almacenadas en inventario se cifran en
          reposo mediante AES-256-GCM y los comprobantes de pago se resguardan en
          almacenamiento privado con acceso mediante URLs firmadas temporales.
        </p>
      </div>
    </div>
  );
}
