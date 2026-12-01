"use server";

import { createClient } from "@/lib/supabase/server";

export type BookingState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function createBooking(
  _previous: BookingState,
  formData: FormData,
): Promise<BookingState> {
  const masterId = String(formData.get("master_id") ?? "");
  const serviceId = String(formData.get("service_id") ?? "");
  const clientName = String(formData.get("client_name") ?? "").trim();
  const clientPhone = String(formData.get("client_phone") ?? "").trim();
  const startsAt = String(formData.get("starts_at") ?? "");
  const website = String(formData.get("website") ?? "");

  // Скрытое поле для ботов: человек его не видит и не заполняет.
  if (website) {
    return { status: "success", message: "Запись принята" };
  }

  if (!masterId || !serviceId || !clientName || !clientPhone || !startsAt) {
    return { status: "error", message: "Заполните все поля записи." };
  }

  const supabase = await createClient();

  // Простая защита от спама: не больше трёх записей с одного номера в сутки.
  const startOfDay = new Date();
  startOfDay.setUTCHours(0, 0, 0, 0);
  const { count } = await supabase
    .from("bookings")
    .select("id", { count: "exact", head: true })
    .eq("client_phone", clientPhone)
    .gte("created_at", startOfDay.toISOString());

  if ((count ?? 0) >= 3) {
    return {
      status: "error",
      message: "Слишком много записей с одного номера. Попробуйте завтра.",
    };
  }
  const { data: salon } = await supabase
    .from("salons")
    .select("id")
    .limit(1)
    .single();

  if (!salon) {
    return { status: "error", message: "Салон ещё не настроен." };
  }

  const { error } = await supabase.from("bookings").insert({
    salon_id: salon.id,
    master_id: masterId,
    service_id: serviceId,
    client_name: clientName,
    client_phone: clientPhone,
    starts_at: startsAt,
  });

  if (error) {
    if (error.code === "23505") {
      return {
        status: "error",
        message: "Это время уже занято. Выберите другое.",
      };
    }
    return { status: "error", message: `Не удалось записаться: ${error.message}` };
  }

  return { status: "success", message: "Запись принята" };
}
