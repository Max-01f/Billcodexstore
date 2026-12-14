import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Shield } from "lucide-react";
import { auth } from "@/lib/auth";
import { AdminLoginForm } from "@/components/admin/admin-login-form";

export const metadata: Metadata = {
  title: "Acceso Privado",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLoginPage() {
  const session = await auth();
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (session?.user?.id && role === "ADMIN") {
    redirect("/admin");
  }

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-16">
      <div className="w-full rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-7 shadow-2xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#739AF9]">
          <Shield className="h-3.5 w-3.5" />
          Acceso Restringido
        </div>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text-primary)]">
          Panel Administrativo
        </h1>
        <p className="mt-1 text-xs text-[var(--text-secondary)]">
          Uso exclusivo para administración de BillCodex.
        </p>

        <AdminLoginForm />
      </div>
    </div>
  );
}
