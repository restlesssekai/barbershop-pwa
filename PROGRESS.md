# PROGRESS.md — прогресс проекта

Этот файл — «журнал» проекта. Здесь записывается, на каком этапе мы находимся,
что уже сделано, что будет дальше и какие решения приняли (и почему).
Обновляется после завершения каждого этапа.

---

## Текущий этап

**Этап 7. Деплой на Vercel — ЗАВЕРШЁН.**
Production-адрес: https://barbershop-pwa-resprod.vercel.app/
Следующий: **Этап 8. Чек-лист SaaS** и **Этап 9. План первых 10 пользователей**.

## Что сделано

### Этап 0. Диагностика

- Уточнены исходные данные:
  - Операционная система: **Windows 11**.
  - Опыт пользователя: база ЕГЭ по информатике, Excel, Python.
  - Идея продукта: сервис для **парикмахерских** — запись клиентов, цены и связанные с этим задачи.
- Проверено окружение (только чтение, ничего не меняли):
  - Git — `2.56.1.windows.1` (уже был установлен).
  - winget — `v1.29.380` (уже был).
  - Python — `3.14.2` (уже был).
  - Node.js и npm — отсутствовали.
- Установлен **Node.js LTS `v26.13.1`** через winget (`OpenJS.NodeJS.LTS`), скачан с nodejs.org, хэш установщика проверен.
- Разрешена и применена политика выполнения скриптов PowerShell:
  `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned -Force`.
  Причина: без неё Windows блокирует `npm.ps1`. Изменение только для текущего пользователя,
  откатывается командой `Set-ExecutionPolicy -Scope CurrentUser Restricted`.
- Повторная проверка: `node --version` → `v26.13.1`, `npm --version` → `11.20.0`.
- Подтверждено наличие аккаунтов **GitHub, Vercel, Supabase**.
- Создан `PROGRESS.md`, инициализирован Git, сделан первый коммит `4b1f051`.

### Этап 1. opencode и AGENTS.md

- Сверены с официальной документацией opencode V2 страницы
  [Instructions](https://opencode.ai/docs/instructions/) и [TUI](https://opencode.ai/docs/cli/tui/).
- Пользователю объяснено, где выбирается модель в TUI: `Ctrl+X` → `M` или `/models`,
  `F2` — переключение недавно использованных моделей; `Ctrl+X` → `A` / `/agents` — выбор агента.
- Объяснено, что такое `AGENTS.md`: постоянные инструкции проекта, которые загружаются
  в начале сессии; при отсутствии opencode использует `CLAUDE.md` как запасной вариант.
- Пользователю объяснены правила именования: `kebab-case` для файлов, `PascalCase` для
  компонентов, префикс `use` для хуков (последнее — требование React, а не только стиль).
- Создан `AGENTS.md` со стеком, стилем кода и правилами работы (одобрен пользователем).

### Этап 2. Skills и MCP (начат)

- Изучена актуальная документация: opencode [MCP servers](https://opencode.ai/docs/mcp-servers/),
  [Skills](https://opencode.ai/docs/skills/), [Permissions](https://opencode.ai/docs/permissions/),
  [Keybinds](https://opencode.ai/docs/cli/keybinds/); официальные страницы Supabase MCP,
  Vercel MCP, GitHub MCP, каталог skills.sh.
- Выяснено, что Supabase и Vercel поддерживают OAuth без ручного создания токенов;
  GitHub-удалённый сервер не поддерживает динамическую регистрацию клиента (ошибка
  «does not support dynamic auth»), поэтому для него нужен персональный токен.
- Создан `opencode.json` с MCP-сервером GitHub в режиме **только чтение**:
  `https://api.githubcopilot.com/mcp/readonly`.
- Создан тонкий PAT GitHub (`github_pat_...`) с минимальными правами; пользователь сохранил
  его в переменной окружения Windows `GITHUB_PERSONAL_ACCESS_TOKEN`.
- В `opencode.json` добавлены `oauth: false` и заголовок
  `Authorization: Bearer {env:GITHUB_PERSONAL_ACCESS_TOKEN}` — сам секрет в файле отсутствует.
- Возникла ошибка `Authorization header is badly formatted`: сервис opencode был запущен до
  появления переменной, поэтому подставил пустое значение. Лечение: записать переменную
  в конфиг фонового сервиса через `opencode service set env GITHUB_PERSONAL_ACCESS_TOKEN <значение>`
  (вне репозитория) и перезапустить сервис.
- Проверка: `opencode mcp list` → `✓ github connected`; тестовый вызов `get_me` вернул
  пользователя `restlesssekai`. Подключение работает.
- Подключён **Supabase MCP** (`https://mcp.supabase.com/mcp`) через OAuth в браузере,
  без ручного токена. Проверка: `✓ supabase connected`; через `search_docs` получены
  страницы документации про Row Level Security.
- Подключён **Vercel MCP** (`https://mcp.vercel.com`) через OAuth в браузере.
  Проверка: `✓ vercel connected`; через `search_vercel_documentation` получены страницы
  про preview-деплои (275 инструментов доступно).
- Установлен скилл **`frontend-design`**: файлы `SKILL.md` и `LICENSE.txt` скачаны
  из официального репозитория `anthropics/skills` в `.opencode/skills/frontend-design/`.
  Проверка: скилл появился в catalog opencode и успешно загрузился по ID.

### Этап 3. Идея и MVP

- Получены ответы пользователя: приложение для клиентов; главная боль — звонки по записи;
  вторая — непонятные цены; продажа владельцам одним платежом; язык русский.
- Решено исключить отзывы/рейтинг из MVP; финальное название отложено.
- Выбран вариант «один салон» (шаблон с редактируемыми данными), с запасом в структуре базы
  на будущее расширение до нескольких салонов.
- Уточнено подтверждение записи: клиент сразу видит «Запись принята», без ручного одобрения
  владельцем и без уведомлений в MVP.
- Создан и пользователем утверждён `docs/PRD.md` (11 разделов, 5 функций MVP с критериями готовности).
- Репозиторий опубликован на GitHub: https://github.com/restlesssekai/barbershop-pwa.
  Ветка `main` отслеживает `origin/main`, первый push выполнен (`58aea2a`). Force push не применялся.

### Дополнение после этапа 3: скилл apple-design

- По запросу пользователя установлен скилл `dickwu/apple-design-skill` (⭐ 3918, MIT):
  `npx skills add dickwu/apple-design-skill -a opencode -y`.
- Путь установки: `.agents/skills/apple-design/` (137 файлов, ~1,27 МБ, включая 123 страницы HIG);
  создан `skills-lock.json`.
- CLI показал оценки безопасности: Gen = Safe, Socket = 0 alerts, Snyk = Low Risk.
- Проверка: скилл появился в каталоге opencode как `apple-design` и успешно загрузился по ID.
- Теперь в проекте два дизайн-скилла: `frontend-design` (генерация нешаблонного стиля)
  и `apple-design` (ревью по HIG). При расхождении рекомендаций решим, какой главный.

### Этап 4. Каркас PWA

- Схемы и `docs/SCREENS.md` **не создавались** — пользователь явно отказался.
- `create-next-app` отказался работать в корне (конфликт с AGENTS.md и др.); каркас создан
  в подпапке `web-app/` с флагами `--no-agents-md --no-agent-feedback --disable-git`.
  Первая попытка в `web/` была прервана пользователем и удалена им же. Уточнение: флаг
  `--no-agents-md` не помешал `next dev` создать минимальный `web-app/AGENTS.md` с напоминанием
  читать встроенную документацию Next.js; он совместим с правилом №6 и оставлен.
- Версии: Next.js 16.4.6, React 19.3.0, Tailwind 4.3.3, TypeScript, ESLint; 358 пакетов, 0 уязвимостей.
- Установлены `@serwist/turbopack`, `esbuild`, `serwist` (28 пакетов, 0 уязвимостей).
 Postinstall-скрипты esbuild/@swc по умолчанию пропущены, но `npx esbuild --version` → 0.28.2 (работает).
- Добавлены: `next.config.ts` (withSerwist), `app/sw.ts`, `app/serwist/[path]/route.ts`,
  `SerwistProvider` в `app/layout.tsx`, `app/manifest.json`, `app/~offline/page.tsx`,
  иконки 192/512 в `public/icons/`.
- Сборка `npm run build` успешна: 21 precache-запись, маршруты `/`, `/~offline`, `/manifest.json`, `/serwist/[path]`.
- Локально проверено: все endpoints отвечают 200, в HTML есть<link rel="manifest">` и регистрация SW.
- Пользователь разрешил работать до MVP без частых вопросов; спрашиваем только важные развилки.

### Этап 5. Supabase

- Проект создан пользователем вручную: `barbershop-pwa`, ref `inqjyxfqcegecgttgwvz`,
  регион `eu-west-1`, статус ACTIVE_HEALTHY.
- Установлены `@supabase/supabase-js`, `@supabase/ssr`; создан `web-app/.env.local`
  с URL и publishable key (игнорируется Git через `.env*`).
- Добавлены `lib/supabase/client.ts`, `server.ts`, `proxy.ts` и корневой `web-app/proxy.ts`;
  защищается только `/admin`, публичные страницы остаются открытыми.
- SQL-миграции: `initial_schema` (таблицы `salons`, `masters`, `services`, `bookings`, RLS,
  уникальный индекс `(master_id, starts_at)` от двойной записи) и `grant_table_privileges`
  (GRANT SELECT/INSERT/ALL — без них был 42501 permission denied).
- Тестовые данные: 1 салон, 2 мастера, 4 услуги. Найденная ошибка доступа исправлена грантами.
- Вход: email+пароль (sign up / sign in) на странице `/login`. Google-вход отложен по решению пользователя.
- Security advisor Supabase: замечаний нет.

### Этап 6. Пять функций MVP

- F1 публичная страница услуг и цен; F2 форма записи с выбором мастера/услуги/даты/времени;
  F3 календарь день/неделя в кабинете; F4 вход + редактирование данных салона;
  F5 подтверждение «Запись принята» на экране (без ручного одобрения).
- Файлы: `app/actions.ts`, `app/booking-form.tsx`, `app/login/page.tsx`, `app/admin/page.tsx`,
  `app/admin/admin-panel.tsx`, `app/admin/settings-panel.tsx`, `lib/types.ts`.
- Тест в браузере выявил баг: неконтролируемые поля сбрасывались при re-render `useActionState`
  → форма переделана наcontrolled-поля; `FormData` теперь содержит все значения,
  включая `starts_at` с учётом локального времени (10:00 MSD → 07:00Z).
- Сборка после исправлений успешна. Полная сквозная проверка записи в БД не завершена локально:
  с этого компьютера прямой REST/Node-fetch до Supabase падает по Connect Timeout,
  хотя MCP и SQL через MCP работают. Проблема сетевая, не в коде.

### Этап 7. Vercel

- Vercel-проект `barbershop-pwa` создан пользователем через UI: GitHub `restlesssekai/barbershop-pwa`,
  Root Directory `web-app`, Next.js, Team RESPROD (Hobby). Переменные окружения добавлены
  для production и preview (проверено через MCP).
- Первый деплой: `dpl_H9EsUZaAwdjCwNT2fmBhZX1iChtX`, статус READY, коммит `297345b`.
- У удалённого deployment-адреса была включена Vercel SSO Protection; отключена через
  `update_project` (`ssoProtection: null`). Рабочий публичный адрес:
  **https://barbershop-pwa-resprod.vercel.app/**.
- На боевом адресе проверено: страница с реальными данными из Supabase, `/admin` редиректит
  на `/login`, service worker зарегистрирован, Lighthouse: Accessibility 0.96 / Best Practices 1 /
  SEO 1. Найдена и исправлена проблема контраста футера (`text-slate-500` → `text-slate-700`).
- Сквозной тест на боевом сайте: форма → Server Action → вставка в `bookings`; запись видна в БД
  с корректным временем (11:00 MSD → 08:00 UTC), клиент видит «Запись принята».
- Пользователь добавил Redirect URLs в Supabase для production-адреса и localhost:3000.
- GitHub-репозиторий сделан публичным (проверено API: `"private": false`) — это сняло блокировку
  деплоя правилом Hobby-команды для приватных репозиториев.
- Повторный production-деплой `dpl_45NcdXyC9XjCHR52yuQeW12PkhtR` с коммитом `92c715a` — READY.
  Финальный Lighthouse на боевом адресе: Accessibility 1.0, Best Practices 1.0, SEO 1.0,
  ошибок в консоли нет.
- Пользователь подтвердил: PWA с боевого адреса добавляется на главный экран телефона.

## Что дальше

1. **Этап 8:** пройти чек-лист SaaS — домен и HTTPS, лендинг/тарифы/политики,
   оплата (Stripe, тестовый режим), почта (Resend), аналитика и мониторинг, бэкапы, безопасность.
2. **Этап 9:** составить план первых 10 пользователей.
3. Google-вход (после подготовки ключей); установка PWA на телефон подтверждена пользователем.

## Принятые решения и почему

| Решение | Причина |
|---|---|
| Ставить Node.js LTS через winget, а не вручную с сайта | winget встроен в Windows 11, проверяет хэш установщика и упрощает обновление |
| `RemoteSigned` для текущего пользователя | Стандартный режим для разработки на Windows: локальные скрипты работают, скачанные — только с подписью |
| Не хранить токены и ключи в коде | Секреты попадут в Git; для них позже используем `.env.local` + `.gitignore` |
| Не добавлять функции без обсуждения | Пользователь просил строгое MVP из 3–5 функций, согласованное в PRD |
| Стек выбран пользователем в плане этапов | Next.js/TypeScript/Tailwind/Supabase/Vercel/PWA указаны в исходной задаче; AGENTS.md только фиксирует их |
| GitHub MCP — PAT через переменную окружения, а не OAuth | Удалённый сервер GitHub отклоняет динамическую регистрацию opencode; Docker отсутствует; npm-пакет с таким именем оказался сторонним |
| GitHub MCP подключён в режиме `readonly` | Для теста достаточно чтения; меньше риска случайно изменить репозиторий |
| MVP — один салон, без multi-tenant | Пользователь выбрал вариант «А»: быстрее; база проектируется с запасом на второй салон |
| Отзывы/рейтинг исключены | Пользователь убрал 6-й пункт, чтобы осталось ровно 5 функций |
| Подтверждение записи на экране клиента | Пользователь выбрал вариант 1: без ручного одобрения и без уведомлений |
| Оплата не включается в MVP | Сначала работающий продукт; Stripe обсуждается на Этапе 8 |
| Вход для MVP — email+пароль | Не требует секретов Google Cloud; Google добавим позже |
| GRANT-ы на таблицы добавлены отдельной миграцией | После RLS были ошибки 42501: политики есть, прав у роли anon нет |
| Установлен `apple-design` вместе с `frontend-design` | Один — генерация стиля, другой — проверка по HIG; при конфликте выберем主-й по согласованию |

## Важные напоминания

- Новые терминалы нужны, чтобы увидеть `node`/`npm` (старые окна не подхватывают обновлённый PATH).
- Никаких удалений файлов, сбросов базы, force push и платных действий без явного подтверждения.
- Секреты — только в `.env.local`, который добавлен в `.gitignore`.
- Токен GitHub хранится в переменной Windows и в конфиге фонового сервиса opencode
  (вне репозитория); в `opencode.json` только ссылка `{env:...}`.
- Если токен больше не нужен, удалить его на странице https://github.com/settings/tokens
  и убрать командами `opencode service set env GITHUB_PERSONAL_ACCESS_TOKEN ""`.
