export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-white p-8 text-center text-slate-900">
      <span className="text-5xl">✂️</span>
      <h1 className="text-2xl font-semibold">Нет соединения</h1>
      <p className="max-w-sm text-slate-600">
        Проверьте интернет и попробуйте снова. Запись, сделанная ранее, сохранится.
      </p>
    </main>
  );
}
