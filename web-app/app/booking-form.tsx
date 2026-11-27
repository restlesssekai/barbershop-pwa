"use client";

import { useActionState, useMemo, useState } from "react";
import { createBooking, type BookingState } from "@/app/actions";
import type { Master, Service } from "@/lib/types";

const slots = Array.from({ length: 21 }, (_, i) => {
  const minutes = 9 * 60 + i * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
});

const initialState: BookingState = { status: "idle", message: "" };

export function BookingForm({
  masters,
  services,
}: {
  masters: Master[];
  services: Service[];
}) {
  const [masterId, setMasterId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [state, formAction, pending] = useActionState(
    createBooking,
    initialState,
  );

  const startsAt = useMemo(() => {
    if (!date || !time) return "";
    const value = new Date(`${date}T${time}:00`);
    return Number.isNaN(value.getTime()) ? "" : value.toISOString();
  }, [date, time]);

  if (state.status === "success") {
    return (
      <section
        aria-live="polite"
        className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"
      >
        <span className="text-4xl" aria-hidden="true">✂️</span>
        <h2 className="mt-4 text-2xl font-semibold text-slate-900">
          Запись принята
        </h2>
        <p className="mt-2 text-slate-600">
          {date} в {time}. Мы ждём вас!
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-6 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
        >
          Записаться ещё раз
        </button>
      </section>
    );
  }

  return (
    <form
      action={formAction}
      className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-2"
    >
      <input type="hidden" name="starts_at" value={startsAt} />

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Мастер
        <select name="master_id" required value={masterId} onChange={(event) => setMasterId(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
          <option value="" disabled>Выберите мастера</option>
          {masters.map((master) => (
            <option key={master.id} value={master.id}>{master.name}</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Услуга
        <select name="service_id" required value={serviceId} onChange={(event) => setServiceId(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
          <option value="" disabled>Выберите услугу</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name} — {service.price} ₽
            </option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Дата
        <input type="date" required value={date} min={new Date().toISOString().slice(0, 10)} onChange={(event) => setDate(event.target.value)} className="rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700" />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Время
        <select required value={time} onChange={(event) => setTime(event.target.value)} className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700">
          <option value="" disabled>Выберите время</option>
          {slots.map((slot) => (
            <option key={slot} value={slot}>{slot}</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Ваше имя
        <input name="client_name" required autoComplete="name" value={clientName} onChange={(event) => setClientName(event.target.value)} placeholder="Как к вам обращаться" className="rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700" />
      </label>

      <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
        Телефон
        <input name="client_phone" required type="tel" autoComplete="tel" value={clientPhone} onChange={(event) => setClientPhone(event.target.value)} placeholder="+7 999 000-00-00" className="rounded-lg border border-slate-300 px-3 py-2.5 text-base text-slate-900 placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-700" />
      </label>

      <div className="md:col-span-2 flex flex-col gap-3">
        <button type="submit" disabled={pending} className="rounded-lg bg-blue-800 px-6 py-3 text-base font-semibold text-white hover:bg-blue-700 disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-900">
          {pending ? "Отправляем…" : "Записаться"}
        </button>
        <p aria-live="polite" className="min-h-6 text-sm">
          {state.status === "error" && (
            <span className="text-red-700">{state.message}</span>
          )}
        </p>
      </div>
    </form>
  );
}
