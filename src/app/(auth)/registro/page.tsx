"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { UserPlus, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { registerUserAction } from "@/actions/auth-actions";
import { toast } from "sonner";

export default function RegistroPage() {
  const router = useRouter();
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const res = await registerUserAction(formData);

    if (!res.ok) {
      setLoading(false);
      toast.error(res.error || "No se pudo completar el registro");
      return;
    }

    await signIn("credentials", {
      email: String(formData.get("email")),
      password: String(formData.get("password")),
      redirect: false,
    });

    setLoading(false);
    toast.success("Cuenta creada con éxito");
    router.push("/cuenta");
    router.refresh();
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md items-center px-4 py-16">
      <div className="w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-7 shadow-2xl">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[var(--text-muted)]">
          <UserPlus className="h-3.5 w-3.5" />
          Nuevo Cliente
        </div>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
          Crear Cuenta
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Tu bóveda personal para recibir licencias instantáneas y garantías.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-mono text-[var(--text-secondary)]">
              Nombre Completo
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="Carlos Mendoza"
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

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
              Contraseña (mín. 8 caracteres)
            </label>
            <input
              name="password"
              type="password"
              required
              minLength={8}
              placeholder="••••••••"
              className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--border-strong)] focus:outline-none"
            />
          </div>

          <Button type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? "Creando cuenta..." : "Registrarme"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        </form>

        <div className="mt-6 border-t border-[var(--border-subtle)] pt-5 text-center text-xs text-[var(--text-secondary)]">
          ¿Ya tienes cuenta?{" "}
          <Link
            href="/login"
            className="font-medium text-[var(--text-primary)] underline underline-offset-4"
          >
            Inicia sesión aquí
          </Link>
        </div>
      </div>
    </div>
  );
}
