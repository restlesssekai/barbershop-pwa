"use client";

import { useActionState, useMemo, useState } from "react";
import { createBooking, type BookingState } from "@/app/actions";
import type { Master, Service } from "@/lib/types";

const slots = Array.from({ length: 21 }, (_, i) => {
  const minutes = 9 * 60 + i * 30;
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
});

const inputClass =
  "w-full rounded-none border-0 border-b border-line bg-transparent px-0 py-3 text-base text-ink placeholder:text-steel focus:border-oxblood focus:outline-none";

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

  const masterName = masters.find((master) => master.id === masterId)?.name ?? "";
  const serviceName = services.find((service) => service.id === serviceId)?.name ?? "";

  if (state.status === "success") {
    return (
      <section aria-live="polite" className="border border-ink bg-paper p-8 sm:p-10">
        <p className="font-mono text-xs tracking-[0.18em] text-oxblood">Подтверждение</p>
        <h3 className="mt-4 text-3xl font-semibold tracking-tight">Запись принята</h3>
        <dl className="mt-6 grid gap-3 border-t border-line pt-5 text-base sm:grid-cols-2">
          <div><dt className="text-steel">Когда</dt><dd className="font-mono">{date}, {time}</dd></div>
          <div><dt className="text-steel">Мастер</dt><dd>{masterName}</dd></div>
          <div><dt className="text-steel">Услуга</dt><dd>{serviceName}</dd></div>
          <div><dt className="text-steel">Телефон</dt><dd className="font-mono">{clientPhone}</dd></div>
        </dl>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-8 rounded-none bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-oxblood"
        >
          Записаться ещё раз
        </button>
      </section>
    );
  }

  return (
    <form action={formAction} className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      <input type="hidden" name="starts_at" value={startsAt} />
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Сайт
          <input name="website" tabIndex={-1} autoComplete="off" value="" readOnly />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Мастер</span>
        <select name="master_id" required value={masterId} onChange={(event) => setMasterId(event.target.value)} className={inputClass}>
          <option value="" disabled>Выберите мастера</option>
          {masters.map((master) => (
            <option key={master.id} value={master.id}>{master.name}</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Услуга</span>
        <select name="service_id" required value={serviceId} onChange={(event) => setServiceId(event.target.value)} className={inputClass}>
          <option value="" disabled>Выберите услугу</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>{service.name} — {service.price} ₽</option>
          ))}
        </select>
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Дата</span>
        <input type="date" required value={date} min={new Date().toISOString().slice(0, 10)} onChange={(event) => setDate(event.target.value)} className={inputClass} />
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm font-medium">Ваше имя</span>
        <input name="client_name" required autoComplete="name" value={clientName} onChange={(event) => setClientName(event.target.value)} placeholder="Как к вам обращаться" className={inputClass} />
      </label>

      <label className="flex flex-col gap-2 md:col-span-2">
        <span className="text-sm font-medium">Телефон</span>
        <input name="client_phone" required type="tel" autoComplete="tel" value={clientPhone} onChange={(event) => setClientPhone(event.target.value)} placeholder="+7 999 000-00-00" className={inputClass} />
      </label>

      <fieldset className="md:col-span-2">
        <legend className="text-sm font-medium">Время</legend>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
          {slots.map((slot) => (
            <button
              key={slot}
              type="button"
              aria-pressed={time === slot}
              onClick={() => setTime(slot)}
              className={`rounded-none border py-2.5 font-mono text-sm transition-colors ${
                time === slot
                  ? "border-oxblood bg-oxblood text-white"
                  : "border-line bg-paper text-ink hover:border-ink"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
        {!time && <p className="mt-2 text-sm text-steel">Выберите время из списка.</p>}
      </fieldset>

      <div className="flex flex-col gap-3 md:col-span-2">
        <button type="submit" disabled={pending} className="w-fit rounded-none bg-ink px-8 py-3.5 text-base font-semibold text-paper hover:bg-oxblood disabled:opacity-60">
          {pending ? "Отправляем…" : "Записаться"}
        </button>
        <p aria-live="polite" className="min-h-6 text-sm text-oxblood">
          {state.status === "error" && state.message}
        </p>
      </div>
    </form>
  );
}
