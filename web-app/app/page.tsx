import { BookingForm } from "@/app/booking-form";
import { createClient } from "@/lib/supabase/server";

// Серверные данные Supabase читаются на каждый запрос.
export const instant = false;

export default async function Home() {
  const supabase = await createClient();
  const [{ data: salon }, { data: masters }, { data: services }] =
    await Promise.all([
      supabase.from("salons").select("id, name").limit(1).single(),
      supabase.from("masters").select("id, name").order("name"),
      supabase.from("services").select("id, name, price").order("name"),
    ]);

  return (
    <main className="min-h-screen bg-[#f4f6f7] text-slate-900">
      <header className="border-b-4 border-blue-800 bg-slate-950 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-300">
            Запись без звонков
          </span>
          <a href="/login" className="text-sm text-slate-300 underline underline-offset-4 hover:text-white">
            Вход для владельца
          </a>
        </div>
        <div className="mx-auto max-w-5xl px-6 pb-12 pt-6">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {salon?.name ?? "Парикмахерская"}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-300">
            Выберите услугу, мастера и удобное время. Запись занимает меньше минуты —
            звонки больше не нужны.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-14 px-6 py-12">
        <section aria-labelledby="prices-heading">
          <h2 id="prices-heading" className="text-2xl font-semibold">
            Услуги и цены
          </h2>
          <p className="mt-1 text-slate-600">Все цены видны сразу, без звонка.</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {(services ?? []).map((service) => (
              <li key={service.id} className="flex items-baseline justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4">
                <span className="font-medium text-slate-800">{service.name}</span>
                <span className="whitespace-nowrap font-semibold text-blue-900">
                  {service.price} ₽
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="booking-heading">
          <h2 id="booking-heading" className="text-2xl font-semibold">
            Записаться
          </h2>
          <p className="mt-1 text-slate-600">Мастера: {(masters ?? []).map((m) => m.name).join(", ") || "пока не добавлены"}.</p>
          <div className="mt-6">
            <BookingForm masters={masters ?? []} services={services ?? []} />
          </div>
        </section>
      </div>

      <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500">
        Запись в салон — приложение можно поставить на телефон
      </footer>
    </main>
  );
}
