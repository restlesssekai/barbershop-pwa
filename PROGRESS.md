# PROGRESS.md — прогресс проекта

Этот файл — «журнал» проекта. Здесь записывается, на каком этапе мы находимся,
что уже сделано, что будет дальше и какие решения приняли (и почему).
Обновляется после завершения каждого этапа.

---

## Текущий этап

**Этап 2. Skills и MCP — ЗАВЕРШЁН.**
Следующий: **Этап 3. Идея и MVP** (нужны ответы пользователя на вопросы по продукту).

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
  Проверка: скилл появился в catalogue opencode и успешно загрузился по ID.

## Что дальше

1. **Этап 3:** задать пользователю вопросы по продукту (продукт, пользователь,
   проблема, монетизация), сузить идею до MVP (3–5 функций), записать в `docs/PRD.md`.
2. **Этап 4:** каркас PWA на Next.js + TypeScript + Tailwind + Serwist.
3. Дальше — по плану: PWA → Supabase → функционал → Vercel → чек-лист SaaS → запуск.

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

## Важные напоминания

- Новые терминалы нужны, чтобы увидеть `node`/`npm` (старые окна не подхватывают обновлённый PATH).
- Никаких удалений файлов, сбросов базы, force push и платных действий без явного подтверждения.
- Секреты — только в `.env.local`, который добавлен в `.gitignore`.
- Токен GitHub хранится в переменной Windows и в конфиге фонового сервиса opencode
  (вне репозитория); в `opencode.json` только ссылка `{env:...}`.
- Если токен больше не нужен, удалить его на странице https://github.com/settings/tokens
  и убрать командами `opencode service set env GITHUB_PERSONAL_ACCESS_TOKEN ""`.
