"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Master, Salon, Service } from "@/lib/types";

function PriceRow({ service }: { service: Service }) {
  const router = useRouter();
  const [price, setPrice] = useState(String(service.price));
  const [saved, setSaved] = useState(false);

  async function save() {
    const supabase = createClient();
    const { error } = await supabase
      .from("services")
      .update({ price: Number(price) })
      .eq("id", service.id);
    if (!error) {
      setSaved(true);
      router.refresh();
    }
  }

  return (
    <li className="flex items-center justify-between gap-3 border-t border-slate-100 py-3 first:border-0">
      <span className="font-medium text-slate-800">{service.name}</span>
      <div className="flex items-center gap-2">
        <input type="number" min={0} value={price} onChange={(e) => { setPrice(e.target.value); setSaved(false); }} aria-label={`Цена: ${service.name}`} className="w-24 rounded-lg border border-slate-300 px-2 py-1.5 text-sm" />
        <span className="text-slate-500">₽</span>
        <button type="button" onClick={save} className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white hover:bg-slate-700">
          {saved ? "Сохранено" : "Сохранить"}
        </button>
      </div>
    </li>
  );
}

export function SettingsPanel({
  salon,
  masters,
  services,
}: {
  salon: Salon | null;
  masters: Master[];
  services: Service[];
}) {
  const router = useRouter();
  const [salonName, setSalonName] = useState(salon?.name ?? "");
  const [newMaster, setNewMaster] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [servicePrice, setServicePrice] = useState("");
  const [message, setMessage] = useState("");

  async function saveSalon() {
    const supabase = createClient();
    const { error } = salon
      ? await supabase.from("salons").update({ name: salonName }).eq("id", salon.id)
      : await supabase.from("salons").insert({ name: salonName });
    setMessage(error ? error.message : "Название сохранено");
    if (!error) router.refresh();
  }

  async function addMaster() {
    if (!salon || !newMaster.trim()) return;
    const supabase = createClient();
    const { error } = await supabase.from("masters").insert({ salon_id: salon.id, name: newMaster.trim() });
    setMessage(error ? error.message : "Мастер добавлен");
    if (!error) { setNewMaster(""); router.refresh(); }
  }

  async function addService() {
    if (!salon || !serviceName.trim() || !servicePrice) return;
    const supabase = createClient();
    const { error } = await supabase.from("services").insert({ salon_id: salon.id, name: serviceName.trim(), price: Number(servicePrice) });
    setMessage(error ? error.message : "Услуга добавлена");
    if (!error) { setServiceName(""); setServicePrice(""); router.refresh(); }
  }

  return (
    <section aria-labelledby="settings-heading">
      <h2 id="settings-heading" className="text-2xl font-semibold">Данные салона</h2>
      <p className="mt-1 text-slate-600">Эти данные сразу видны клиентам на публичной странице.</p>
      <p aria-live="polite" className="mt-2 min-h-5 text-sm text-blue-900">{message}</p>

      <div className="mt-4 grid gap-5 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="font-semibold">Название</h3>
          <div className="mt-3 flex flex-col gap-2">
            <input value={salonName} onChange={(e) => setSalonName(e.target.value)} aria-label="Название салона" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <button type="button" onClick={saveSalon} className="rounded-lg bg-blue-800 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Сохранить</button>
          </div>
          <h3 className="mt-6 font-semibold">Мастера</h3>
          <ul className="mt-2 text-sm text-slate-700">
            {masters.map((master) => <li key={master.id} className="py-1">{master.name}</li>)}
          </ul>
          <div className="mt-3 flex flex-col gap-2">
            <input value={newMaster} onChange={(e) => setNewMaster(e.target.value)} placeholder="Имя нового мастера" aria-label="Имя нового мастера" className="rounded-lg border border-slate-300 px-3 py-2 text-sm" />
            <button type="button" onClick={addMaster} className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50">Добавить мастера</button>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 md:col-span-2">
          <h3 className="font-semibold">Услуги и цены</h3>
          <ul className="mt-3">
            {services.map((service) => <PriceRow key={service.id} service={service} />)}
          </ul>
          <div className="mt-5 flex flex-wrap items-end gap-3">
            <label className="flex flex-col gap-1 text-sm">
              Услуга
              <input value={serviceName} onChange={(e) => setServiceName(e.target.value)} placeholder="Название" className="rounded-lg border border-slate-300 px-3 py-2" />
            </label>
            <label className="flex flex-col gap-1 text-sm">
              Цена, ₽
              <input type="number" min={0} value={servicePrice} onChange={(e) => setServicePrice(e.target.value)} className="w-28 rounded-lg border border-slate-300 px-3 py-2" />
            </label>
            <button type="button" onClick={addService} className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50">Добавить услугу</button>
          </div>
        </div>
      </div>
    </section>
  );
}
