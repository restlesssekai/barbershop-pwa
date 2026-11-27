"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const supabase = createClient();

    const result =
      mode === "login"
        ? await supabase.auth.signInWithPassword({ email, password })
        : await supabase.auth.signUp({ email, password });

    setBusy(false);
    if (result.error) {
      setMessage(result.error.message);
      return;
    }
    router.push("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4f6f7] px-6 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">
          {mode === "login" ? "Вход для владельца" : "Создать аккаунт"}
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Календарь и данные салона доступны только после входа.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Email
            <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700" />
          </label>
          <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
            Пароль
            <input type="password" required minLength={6} autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700" />
          </label>
          <button type="submit" disabled={busy} className="rounded-lg bg-blue-800 px-5 py-3 text-base font-semibold text-white hover:bg-blue-700 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900">
            {busy ? "Проверяем…" : mode === "login" ? "Войти" : "Создать аккаунт"}
          </button>
          <p aria-live="polite" className="min-h-5 text-sm text-red-700">{message}</p>
        </form>

        <button type="button" onClick={() => { setMode(mode === "login" ? "signup" : "login"); setMessage(""); }} className="mt-2 text-sm text-blue-800 underline underline-offset-4">
          {mode === "login" ? "Нет аккаунта? Создайте" : "Уже есть аккаунт? Войдите"}
        </button>
        <p className="mt-6 text-sm">
          <a href="/" className="text-slate-600 underline underline-offset-4">Вернуться к записи</a>
        </p>
      </div>
    </main>
  );
}
