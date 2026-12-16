"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { Lock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function AdminLoginForm() {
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

    setLoading(false);
    if (res?.error) {
      toast.error("Credenciales inválidas o acceso no autorizado.");
      return;
    }

    toast.success("Acceso autorizado");
    router.push("/edisonvi");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div>
        <label className="block text-xs font-mono text-[var(--text-secondary)]">
          Correo de Administrador
        </label>
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          placeholder="admin@billcodex.com"
          className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[#739AF9] focus:outline-none"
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
          autoComplete="current-password"
          placeholder="••••••••"
          className="mt-1.5 h-10 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[#739AF9] focus:outline-none"
        />
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={loading}>
        <Lock className="h-4 w-4" />
        {loading ? "Verificando..." : "Ingresar al Panel"}
        <ArrowRight className="h-4 w-4" />
      </Button>
    </form>
  );
}
