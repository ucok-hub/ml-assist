"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { LogIn, AlertCircle } from "lucide-react";
import { loginAction, type LoginState } from "@/lib/auth/actions";
import { DEMO_CREDENTIALS } from "@/lib/data/users";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" className="w-full" disabled={pending}>
      <LogIn className="h-4 w-4" />
      {pending ? "Memproses…" : "Masuk"}
    </Button>
  );
}

export function LoginForm() {
  const [state, formAction] = useActionState<LoginState, FormData>(
    loginAction,
    {},
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function fill(role: "owner" | "cs") {
    setEmail(DEMO_CREDENTIALS[role].email);
    setPassword(DEMO_CREDENTIALS[role].password);
  }

  return (
    <div className="space-y-5">
      {/* Tombol autofill demo */}
      <div className="rounded-xl border border-blue-light/40 bg-blue-soft/60 p-3">
        <p className="text-xs font-medium text-blue-mid">
          Akun demo — klik untuk isi otomatis:
        </p>
        <div className="mt-2 flex gap-2">
          <button
            type="button"
            onClick={() => fill("owner")}
            className="flex-1 rounded-lg border border-blue-light/50 bg-white px-3 py-2 text-xs font-medium text-blue-dark transition-colors hover:bg-blue-soft"
          >
            Isi sebagai Owner
          </button>
          <button
            type="button"
            onClick={() => fill("cs")}
            className="flex-1 rounded-lg border border-brand/40 bg-white px-3 py-2 text-xs font-medium text-brand-strong transition-colors hover:bg-brand-soft"
          >
            Isi sebagai CS
          </button>
        </div>
      </div>

      <form action={formAction} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            placeholder="anda@medialab.demo"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="password">Kata Sandi</Label>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {state.error && (
          <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
            <AlertCircle className="h-4 w-4 shrink-0" />
            {state.error}
          </div>
        )}

        <SubmitButton />
      </form>
    </div>
  );
}
