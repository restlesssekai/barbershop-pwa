import { redirect } from "next/navigation";
import { AdminPanel } from "@/app/admin/admin-panel";
import { createClient } from "@/lib/supabase/server";

// Кабинет требует сессию и searchParams — блокирующий рендер допустим.
export const instant = false;

type SearchParams = { date?: string; view?: string };

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const date =
    params.date && /^\d{4}-\d{2}-\d{2}$/.test(params.date)
      ? params.date
      : new Date().toISOString().slice(0, 10);
  const view = params.view === "week" ? "week" : "day";

  const end = new Date(`${date}T00:00:00Z`);
  end.setUTCDate(end.getUTCDate() + (view === "week" ? 7 : 1));

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login");

  const [{ data: salon }, { data: masters }, { data: services }, { data: bookings }] =
    await Promise.all([
      supabase.from("salons").select("id, name").limit(1).single(),
      supabase.from("masters").select("id, name").order("name"),
      supabase.from("services").select("id, name, price").order("name"),
      supabase
        .from("bookings")
        .select("id, master_id, service_id, client_name, client_phone, starts_at")
        .gte("starts_at", `${date}T00:00:00Z`)
        .lt("starts_at", end.toISOString())
        .order("starts_at"),
    ]);

  return (
    <AdminPanel
      salon={salon ?? null}
      masters={masters ?? []}
      services={services ?? []}
      bookings={bookings ?? []}
      date={date}
      view={view}
    />
  );
}
