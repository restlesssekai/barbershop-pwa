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
    <main className="min-h-screen bg-paper text-ink">
      <header className="border-b border-ink">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-baseline gap-3">
            <span aria-hidden="true" className="font-mono text-lg tracking-tighter text-oxblood">//</span>
            <span className="text-sm font-semibold tracking-tight">Запись в салон</span>
          </div>
          <a href="/login" className="border-b border-ink pb-0.5 text-sm text-steel hover:border-oxblood hover:text-oxblood">
            Владельцу
          </a>
        </div>
      </header>

      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-[1.25fr_0.75fr] md:py-20">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-steel">
              Парикмахерская, запись онлайн
            </p>
            <h1 className="mt-5 text-5xl font-semibold leading-[0.95] tracking-tight sm:text-7xl">
              Ваше время
              <br />
              без звонков
            </h1>
            <p className="mt-7 max-w-lg text-lg leading-relaxed text-steel">
              {salon?.name ?? "Парикмахерская"}: выберите услугу, мастера и удобное время.
              Цены видны сразу, подтверждение приходит на экране.
            </p>
          </div>

          <div aria-hidden="true" className="record-line hidden border-l border-line pl-8 md:block">
            <div className="flex h-full flex-col justify-between py-1 font-mono text-sm text-steel">
              <span>09:00</span>
              <span>12:30</span>
              <span>16:00</span>
              <span>19:00</span>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="prices-heading" className="mx-auto max-w-6xl px-6 py-14">
        <h2 id="prices-heading" className="text-3xl font-semibold tracking-tight">
          Услуги и цены
        </h2>
        <ul className="mt-6 border-t border-ink">
          {(services ?? []).map((service) => (
            <li key={service.id} className="flex items-baseline justify-between gap-6 border-b border-line py-4">
              <span className="text-lg">{service.name}</span>
              <span className="font-mono text-lg text-oxblood">{service.price} ₽</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="booking-heading" className="border-t border-ink bg-[#ebe8e0]">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <h2 id="booking-heading" className="text-3xl font-semibold tracking-tight">
            Записаться
          </h2>
          <p className="mt-2 text-steel">
            Мастера: {(masters ?? []).map((master) => master.name).join(", ") || "пока не добавлены"}.
          </p>
          <div className="mt-7">
            <BookingForm masters={masters ?? []} services={services ?? []} />
          </div>
        </div>
      </section>

      <footer className="mx-auto max-w-6xl px-6 py-8 text-sm text-steel">
        Запись в салон — приложение можно поставить на телефон
      </footer>
    </main>
  );
}
