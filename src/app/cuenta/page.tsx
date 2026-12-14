import Link from "next/link";
import { redirect } from "next/navigation";
import { Shield, LogOut, LifeBuoy, Package } from "lucide-react";
import { auth, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { decryptCredential } from "@/lib/crypto";
import { formatShortDate } from "@/lib/utils";
import { VaultCredentialCard } from "@/components/dashboard/vault-credential-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createSupportTicketAction } from "@/actions/ticket-actions";

export const dynamic = "force-dynamic";

const STATUS_LABEL: Record<string, string> = {
  PENDING: "Pendiente",
  VERIFYING_PAYMENT: "Verificando Pago",
  COMPLETED: "Completado",
  REFUNDED: "Reembolsado",
  CANCELLED: "Cancelado",
};

export default async function CuentaPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const isAdmin = (session.user as { role?: string }).role === "ADMIN";
  if (isAdmin) {
    redirect("/admin");
  }

  const [orders, tickets] = await Promise.all([
    prisma.order.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        items: {
          include: {
            product: { select: { slug: true, images: true } },
            credentials: true,
          },
        },
      },
    }),
    prisma.supportTicket.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        messages: { orderBy: { createdAt: "asc" } },
      },
    }),
  ]);

  const completedItems = orders
    .filter((o) => o.status === "COMPLETED")
    .flatMap((order) =>
      order.items.map((item) => {
        const decryptedCreds = item.credentials.map((c) => {
          try {
            return decryptCredential(c.credentialData, c.iv, c.authTag);
          } catch {
            return "Error al desencriptar credencial";
          }
        });
        return {
          id: item.id,
          productName: item.productName,
          variantName: item.variantName,
          productSlug: item.product.slug,
          imageUrl: item.product.images[0] ?? null,
          orderNumber: order.orderNumber,
          expiresAt: item.subscriptionExpiresAt?.toISOString() ?? null,
          credentials: decryptedCreds,
          manualNote: item.manualDeliveryNote,
        };
      })
    );

  async function handleTicketSubmit(formData: FormData) {
    "use server";
    await createSupportTicketAction(formData);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      {/* Header Cuenta */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
            Panel de Cliente · BillCodex
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-[var(--text-primary)]">
            Hola, {session.user.name || session.user.email}
          </h1>
          <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
            {session.user.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          >
            <Button type="submit" variant="ghost" size="sm">
              <LogOut className="h-4 w-4" />
              Cerrar Sesión
            </Button>
          </form>
        </div>
      </div>

      {/* Bóveda de Compras / Mis Suscripciones */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-[var(--text-primary)]" />
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            Bóveda de Compras &amp; Suscripciones
          </h2>
        </div>

        {completedItems.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-8 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              Aún no tienes suscripciones completadas en tu bóveda.
            </p>
            <Button variant="outline" size="sm" className="mt-4" asChild>
              <Link href="/catalogo">Explorar Catálogo</Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {completedItems.map((item) => (
              <VaultCredentialCard key={item.id} {...item} />
            ))}
          </div>
        )}
      </section>

      {/* Historial de Pedidos */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Package className="h-5 w-5 text-[var(--text-primary)]" />
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            Historial de Pedidos
          </h2>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)]">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-[var(--border-subtle)] font-mono text-xs uppercase text-[var(--text-muted)]">
              <tr>
                <th className="px-5 py-3.5">Pedido</th>
                <th className="px-5 py-3.5">Fecha</th>
                <th className="px-5 py-3.5">Método</th>
                <th className="px-5 py-3.5">Total</th>
                <th className="px-5 py-3.5">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {orders.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-5 py-8 text-center text-[var(--text-muted)]"
                  >
                    No tienes pedidos registrados.
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td className="px-5 py-3.5 font-mono text-xs font-medium text-[var(--text-primary)]">
                      {order.orderNumber}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[var(--text-secondary)]">
                      {formatShortDate(order.createdAt)}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[var(--text-secondary)]">
                      {order.paymentMethod}
                    </td>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[var(--text-primary)]">
                      ${Number(order.total).toFixed(2)} {order.currency}
                    </td>
                    <td className="px-5 py-3.5">
                      <Badge
                        variant={
                          order.status === "COMPLETED"
                            ? "success"
                            : order.status === "CANCELLED" ||
                                order.status === "REFUNDED"
                              ? "danger"
                              : "default"
                        }
                      >
                        {STATUS_LABEL[order.status] || order.status}
                      </Badge>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Tickets de Soporte & Garantía */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="flex items-center gap-2">
            <LifeBuoy className="h-5 w-5 text-[var(--text-primary)]" />
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              Abrir Ticket de Garantía
            </h2>
          </div>

          <form
            action={handleTicketSubmit}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 space-y-4"
          >
            <div>
              <label className="block font-mono text-xs text-[var(--text-secondary)]">
                Asunto
              </label>
              <input
                name="subject"
                required
                placeholder="Ej. Reemplazo de cuenta o consulta de activación"
                className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)] focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-mono text-xs text-[var(--text-secondary)]">
                Categoría
              </label>
              <select
                name="category"
                className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 text-sm text-[var(--text-primary)] focus:outline-none"
              >
                <option value="WARRANTY">Garantía / Reemplazo</option>
                <option value="DELIVERY">Entrega de Pedido</option>
                <option value="BILLING">Pagos y Facturación</option>
                <option value="GENERAL">Consulta General</option>
              </select>
            </div>

            <div>
              <label className="block font-mono text-xs text-[var(--text-secondary)]">
                Mensaje
              </label>
              <textarea
                name="message"
                required
                rows={4}
                placeholder="Describe el número de pedido y el detalle..."
                className="mt-1.5 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-3 text-sm text-[var(--text-primary)] focus:outline-none"
              />
            </div>

            <Button type="submit" className="w-full">
              Enviar Ticket
            </Button>
          </form>
        </div>

        <div className="space-y-4 lg:col-span-7">
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            Mis Tickets ({tickets.length})
          </h2>
          {tickets.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-8 text-center text-sm text-[var(--text-secondary)]">
              No has abierto tickets de soporte.
            </div>
          ) : (
            <div className="space-y-3">
              {tickets.map((t) => (
                <div
                  key={t.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {t.ticketNumber} · {t.category}
                    </span>
                    <Badge variant={t.status === "RESOLVED" ? "success" : "default"}>
                      {t.status}
                    </Badge>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-[var(--text-primary)]">
                    {t.subject}
                  </p>
                  {t.messages[0] && (
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">
                      {t.messages[0].message}
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
