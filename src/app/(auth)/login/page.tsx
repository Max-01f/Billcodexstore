"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setLoading(false);
      toast.error("Credenciales incorrectas o cuenta bloqueada.");
      return;
    }

    let destination = "/cuenta";
    try {
      const sessionRes = await fetch("/api/auth/session", { cache: "no-store" });
      if (sessionRes.ok) {
        const sessionData = (await sessionRes.json()) as {
          user?: { role?: string };
        };
        if (sessionData.user?.role === "ADMIN") {
          destination = "/admin";
        }
      }
    } catch {
      // Fallback a /cuenta si falla la lectura de sesión
    }

    setLoading(false);
    toast.success("Sesión iniciada correctamente");
    router.push(destination);
    router.refresh();
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-16">
      <div className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-7 shadow-2xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          <Lock className="h-3.5 w-3.5" />
          Acceso a tu Bóveda
        </div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Iniciar Sesión
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Accede a tus licencias, renovaciones y tickets de soporte.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-mono text-[var(--text-secondary)]">
              Correo Electrónico
            </label>
            <input
              name="email"
              type="email"
              required
              placeholder="tu@correo.com"
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-mono text-[var(--text-secondary)]">
              Contraseña
            </label>
            <input
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Verificando..." : "Ingresar"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <div className="mt-6 border-t border-[var(--border-subtle)] pt-5 text-center text-xs text-[var(--text-secondary)]">
          ¿No tienes cuenta en BillCodex?{" "}
          <Link
            href="/registro"
            className="font-medium text-[var(--text-primary)] underline underline-offset-4"
          >
            Crear cuenta gratis
          </Link>
        </div>
      </div>
    </div>
  );
}
