# 🗄️ SUPABASE_SETUP.md — Настройка базы данных

## 📋 Обзор

Этот проект использует Supabase для хранения данных онбординга. Таблица имеет уникальное имя `onboarding_submissions_day4` для избежания конфликтов с другими проектами на бесплатном аккаунте.

---

## 🚀 Быстрый старт

### 1. Создать проект в Supabase

1. Перейти на [supabase.com](https://supabase.com)
2. Войти или создать аккаунт
3. Нажать **"New Project"**
4. Заполнить:
   - **Name:** `onboarding-wizard-day4`
   - **Database Password:** (сохранить в безопасном месте)
   - **Region:** выбрать ближайший
5. Нажать **"Create new project"**
6. Дождаться создания (~2 минуты)

### 2. Получить API ключи

1. В Supabase Dashboard → **Settings** → **API**
2. Скопировать:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Создать таблицу

1. В Supabase Dashboard → **SQL Editor**
2. Нажать **"New query"**
3. Скопировать и вставить SQL код ниже
4. Нажать **"Run"** или `Ctrl+Enter`

---

## 📝 SQL Миграция

Скопируйте этот код в SQL Editor:

```sql
-- Create onboarding_submissions_day4 table (unique name for Sprint Day 4)
CREATE TABLE IF NOT EXISTS onboarding_submissions_day4 (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  payload JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'received',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index on created_at for faster queries
CREATE INDEX IF NOT EXISTS idx_onboarding_submissions_day4_created_at 
ON onboarding_submissions_day4(created_at DESC);

-- Create index on status for filtering
CREATE INDEX IF NOT EXISTS idx_onboarding_submissions_day4_status 
ON onboarding_submissions_day4(status);

-- Add comment
COMMENT ON TABLE onboarding_submissions_day4 IS 'Stores B2B onboarding wizard submissions (Sprint Day 4)';
```

### Проверка

После выполнения SQL:
1. Перейти в **Table Editor**
2. Найти таблицу `onboarding_submissions_day4`
3. Должны быть колонки: `id`, `payload`, `status`, `created_at`

---

## 🔍 Структура таблицы

### Колонки

| Колонка | Тип | Описание |
|---------|-----|----------|
| `id` | UUID | Уникальный ID (auto-generated) |
| `payload` | JSONB | Все данные формы в JSON |
| `status` | TEXT | Статус: 'received', 'processed', 'failed' |
| `created_at` | TIMESTAMPTZ | Дата создания (auto) |

### Индексы

- `idx_onboarding_submissions_day4_created_at` — для сортировки по дате
- `idx_onboarding_submissions_day4_status` — для фильтрации по статусу

### Пример данных в `payload`

```json
{
  "companyName": "Acme Corporation",
  "website": "https://acme.com",
  "companySize": "11-50",
  "industry": "Technology",
  "fullName": "John Smith",
  "workEmail": "john@acme.com",
  "role": "CEO",
  "phone": "+1 555 123 4567",
  "primaryGoals": ["Increase Revenue", "Scale Operations"],
  "expectedVolume": "1,000-10,000/month",
  "additionalInfo": "Looking to scale globally",
  "termsAccepted": true
}
```

---

## 🔐 Row Level Security (RLS)

По умолчанию RLS отключен для простоты. Если нужна безопасность:

### Включить RLS

```sql
ALTER TABLE onboarding_submissions_day4 ENABLE ROW LEVEL SECURITY;
```

### Политика для вставки (через Edge Function)

```sql
CREATE POLICY "Allow service role to insert"
ON onboarding_submissions_day4
FOR INSERT
TO service_role
WITH CHECK (true);
```

### Политика для чтения (для админов)

```sql
CREATE POLICY "Allow authenticated users to read"
ON onboarding_submissions_day4
FOR SELECT
TO authenticated
USING (true);
```

---

## 📊 Просмотр данных

### В Supabase Dashboard

1. Перейти в **Table Editor**
2. Выбрать `onboarding_submissions_day4`
3. Увидите все submissions

### SQL запросы

#### Все submissions
```sql
SELECT * FROM onboarding_submissions_day4
ORDER BY created_at DESC;
```

#### Последние 10
```sql
SELECT * FROM onboarding_submissions_day4
ORDER BY created_at DESC
LIMIT 10;
```

#### По статусу
```sql
SELECT * FROM onboarding_submissions_day4
WHERE status = 'received'
ORDER BY created_at DESC;
```

#### Поиск по компании
```sql
SELECT * FROM onboarding_submissions_day4
WHERE payload->>'companyName' ILIKE '%acme%'
ORDER BY created_at DESC;
```

#### Статистика по индустриям
```sql
SELECT 
  payload->>'industry' as industry,
  COUNT(*) as count
FROM onboarding_submissions_day4
GROUP BY payload->>'industry'
ORDER BY count DESC;
```

---

## 🔧 Edge Function Setup

### 1. Установить Supabase CLI

```bash
npm install -g supabase
```

### 2. Логин

```bash
supabase login
```

### 3. Связать проект

```bash
cd onboarding-wizard
supabase link --project-ref YOUR_PROJECT_REF
```

**Где найти PROJECT_REF:**
- Supabase Dashboard → Settings → General → Reference ID

### 4. Деплой Edge Function

```bash
supabase functions deploy submit-onboarding
```

### 5. Установить секреты

```bash
supabase secrets set RESEND_API_KEY=re_xxxxxxxxxxxxx
supabase secrets set ADMIN_EMAIL=admin@yourcompany.com
```

### 6. Проверить логи

```bash
supabase functions logs submit-onboarding
```

---

## 🧪 Тестирование

### Тест вставки через SQL

```sql
INSERT INTO onboarding_submissions_day4 (payload, status)
VALUES (
  '{
    "companyName": "Test Company",
    "website": "https://test.com",
    "companySize": "1-10",
    "industry": "Technology",
    "fullName": "Test User",
    "workEmail": "test@test.com",
    "role": "CEO",
    "phone": "+1 555 000 0000",
    "primaryGoals": ["Test Goal"],
    "expectedVolume": "Less than 100/month",
    "additionalInfo": "Test submission",
    "termsAccepted": true
  }'::jsonb,
  'received'
);
```

### Проверка

```sql
SELECT * FROM onboarding_submissions_day4
WHERE payload->>'companyName' = 'Test Company';
```

### Удаление тестовых данных

```sql
DELETE FROM onboarding_submissions_day4
WHERE payload->>'companyName' = 'Test Company';
```

---

## 📈 Мониторинг

### Dashboard метрики

1. **Table Editor** → количество записей
2. **Database** → **Usage** → размер таблицы
3. **Logs** → ошибки и запросы

### SQL метрики

#### Общее количество
```sql
SELECT COUNT(*) FROM onboarding_submissions_day4;
```

#### По дням
```sql
SELECT 
  DATE(created_at) as date,
  COUNT(*) as submissions
FROM onboarding_submissions_day4
GROUP BY DATE(created_at)
ORDER BY date DESC;
```

#### Средний размер payload
```sql
SELECT 
  AVG(LENGTH(payload::text)) as avg_size_bytes
FROM onboarding_submissions_day4;
```

---

## 🔄 Бэкап и восстановление

### Экспорт данных

```sql
COPY (
  SELECT * FROM onboarding_submissions_day4
) TO '/tmp/onboarding_backup.csv' WITH CSV HEADER;
```

### Через Dashboard

1. **Table Editor** → `onboarding_submissions_day4`
2. **Export** → CSV/JSON

---

## 🐛 Troubleshooting

### Ошибка: "relation does not exist"

**Решение:** Запустить SQL миграцию снова

### Ошибка: "permission denied"

**Решение:** Проверить RLS политики или отключить RLS:
```sql
ALTER TABLE onboarding_submissions_day4 DISABLE ROW LEVEL SECURITY;
```

### Edge Function не может вставить данные

**Решение:** Проверить:
1. Таблица создана
2. Edge Function задеплоена
3. Секреты установлены
4. Логи: `supabase functions logs submit-onboarding`

### Данные не отображаются

**Решение:**
```sql
SELECT COUNT(*) FROM onboarding_submissions_day4;
```
Если 0 — данные не вставляются, проверить Edge Function

---

## 📝 Environment Variables

Добавить в `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Добавить в Vercel:
1. Vercel Dashboard → Settings → Environment Variables
2. Добавить обе переменные
3. Redeploy

---

## ✅ Чеклист

- [ ] Создан Supabase проект
- [ ] Получены API ключи
- [ ] Запущена SQL миграция
- [ ] Таблица `onboarding_submissions_day4` создана
- [ ] Индексы созданы
- [ ] Edge Function задеплоена
- [ ] Секреты установлены (RESEND_API_KEY, ADMIN_EMAIL)
- [ ] Environment variables добавлены в `.env.local`
- [ ] Протестирована вставка данных
- [ ] Проверены логи Edge Function

---

## 🔗 Полезные ссылки

- [Supabase Dashboard](https://app.supabase.com)
- [Supabase Docs](https://supabase.com/docs)
- [Edge Functions Docs](https://supabase.com/docs/guides/functions)
- [JSONB Operators](https://www.postgresql.org/docs/current/functions-json.html)

---

**🎉 После выполнения всех шагов база данных готова к работе!**
