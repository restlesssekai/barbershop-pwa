"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { SettingsPanel } from "@/app/admin/settings-panel";
import type { Booking, Master, Salon, Service } from "@/lib/types";

function shiftDate(date: string, days: number) {
  const value = new Date(`${date}T00:00:00Z`);
  value.setUTCDate(value.getUTCDate() + days);
  return value.toISOString().slice(0, 10);
}

export function AdminPanel({
  salon,
  masters,
  services,
  bookings,
  date,
  view,
}: {
  salon: Salon | null;
  masters: Master[];
  services: Service[];
  bookings: Booking[];
  date: string;
  view: "day" | "week";
}) {
  const router = useRouter();
  const masterName = (id: string) => masters.find((m) => m.id === id)?.name ?? "—";
  const serviceName = (id: string) => services.find((s) => s.id === id)?.name ?? "—";

  async function logout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-[#f4f6f7] text-slate-900">
      <header className="border-b-4 border-blue-800 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-6">
          <div>
            <p className="text-sm uppercase tracking-widest text-blue-300">Кабинет</p>
            <h1 className="text-2xl font-semibold">{salon?.name ?? "Парикмахерская"}</h1>
          </div>
          <nav className="flex items-center gap-4 text-sm">
            <a href="/" className="underline underline-offset-4 hover:text-blue-300">На сайт</a>
            <button type="button" onClick={logout} className="rounded-lg border border-slate-500 px-4 py-2 hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400">
              Выйти
            </button>
          </nav>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-12 px-6 py-10">
        <section aria-labelledby="calendar-heading">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="calendar-heading" className="text-2xl font-semibold">Календарь записей</h2>
              <p className="mt-1 text-slate-600">Вид на {view === "week" ? "неделю" : "день"}.</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a href={`/admin?date=${shiftDate(date, view === "week" ? -7 : -1)}&view=${view}`} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm">← Назад</a>
              <input type="date" value={date} onChange={(event) => { if (event.target.value) router.push(`/admin?date=${event.target.value}&view=${view}`); }} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm" />
              <a href={`/admin?date=${shiftDate(date, view === "week" ? 7 : 1)}&view=${view}`} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm">Вперёд →</a>
              <a href={`/admin?date=${date}&view=${view === "day" ? "week" : "day"}`} className="rounded-lg bg-blue-800 px-4 py-2 text-sm font-medium text-white">
                {view === "day" ? "Неделя" : "День"}
              </a>
            </div>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-100 text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-medium">Время</th>
                  <th className="px-4 py-3 font-medium">Мастер</th>
                  <th className="px-4 py-3 font-medium">Услуга</th>
                  <th className="px-4 py-3 font-medium">Клиент</th>
                  <th className="px-4 py-3 font-medium">Телефон</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length === 0 ? (
                  <tr><td colSpan={5} className="px-4 py-8 text-center text-slate-500">На этот период записей нет.</td></tr>
                ) : (
                  bookings.map((booking) => (
                    <tr key={booking.id} className="border-t border-slate-100">
                      <td className="px-4 py-3 font-medium text-blue-900">
                        {new Date(booking.starts_at).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })}
                      </td>
                      <td className="px-4 py-3">{masterName(booking.master_id)}</td>
                      <td className="px-4 py-3">{serviceName(booking.service_id)}</td>
                      <td className="px-4 py-3">{booking.client_name}</td>
                      <td className="px-4 py-3">{booking.client_phone}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <SettingsPanel salon={salon} masters={masters} services={services} />
      </div>
    </main>
  );
}
