# 🚀 Deployment Checklist

## Pre-Deployment

### 1. Environment Setup
- [ ] Создать Supabase проект
- [ ] Получить `SUPABASE_URL` и `SUPABASE_ANON_KEY`
- [ ] Создать Resend аккаунт
- [ ] Верифицировать домен в Resend
- [ ] Получить `RESEND_API_KEY`

### 2. Database Setup
- [ ] Открыть Supabase SQL Editor
- [ ] Запустить миграцию из `supabase/migrations/001_onboarding_submissions.sql`
- [ ] Проверить, что таблица `onboarding_submissions` создана
- [ ] Проверить индексы

### 3. Edge Function Setup
```bash
# Установить Supabase CLI
npm install -g supabase

# Логин
supabase login

# Связать проект
supabase link --project-ref YOUR_PROJECT_REF

# Деплой функции
supabase functions deploy submit-onboarding

# Установить секреты
supabase secrets set RESEND_API_KEY=re_xxxxx
supabase secrets set ADMIN_EMAIL=admin@yourcompany.com
```

- [ ] Edge Function задеплоена
- [ ] Секреты установлены
- [ ] Проверить логи: `supabase functions logs submit-onboarding`

### 4. Email Templates
Обновить в `supabase/functions/submit-onboarding/index.ts`:
- [ ] `from: 'Onboarding <onboarding@yourdomain.com>'` → ваш домен
- [ ] `from: 'System <system@yourdomain.com>'` → ваш домен
- [ ] Проверить ссылки в email (Calendly, support email)

### 5. Local Testing
- [ ] Создать `.env.local` с переменными
- [ ] Запустить `npm run dev`
- [ ] Пройти весь wizard
- [ ] Проверить, что данные сохраняются в Supabase
- [ ] Проверить, что приходят оба email (user + admin)

---

## Vercel Deployment

### 1. Подготовка
- [ ] Создать аккаунт на Vercel
- [ ] Установить Vercel CLI: `npm install -g vercel`
- [ ] Убедиться, что `.env.local` в `.gitignore`

### 2. Deploy
```bash
# Первый деплой
vercel

# Production деплой
vercel --prod
```

### 3. Environment Variables в Vercel
Добавить в Vercel Dashboard → Settings → Environment Variables:
- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 4. Проверка
- [ ] Открыть production URL
- [ ] Пройти весь wizard
- [ ] Проверить emails
- [ ] Проверить на мобильном
- [ ] Проверить в разных браузерах

---

## Post-Deployment

### 1. Monitoring
- [ ] Настроить Vercel Analytics
- [ ] Настроить Sentry (опционально)
- [ ] Проверить Supabase Dashboard → Logs

### 2. Testing
- [ ] Smoke test: пройти wizard полностью
- [ ] Проверить refresh mid-wizard
- [ ] Проверить network failure → retry
- [ ] Проверить invalid data → validation errors
- [ ] Проверить mobile UX

### 3. Performance
- [ ] Запустить Lighthouse audit
- [ ] Проверить bundle size
- [ ] Проверить load time
- [ ] Проверить Core Web Vitals

### 4. Security
- [ ] Проверить, что API keys не в коде
- [ ] Проверить CORS headers
- [ ] Проверить Supabase RLS (если используется)
- [ ] Проверить rate limiting (опционально)

---

## Troubleshooting

### Emails не приходят
1. Проверить Resend API key в Supabase secrets
2. Проверить домен верифицирован в Resend
3. Проверить Edge Function logs
4. Проверить spam folder
5. Проверить email адреса в коде

### Edge Function ошибки
1. Проверить логи: `supabase functions logs submit-onboarding`
2. Проверить environment variables
3. Проверить Supabase URL и keys
4. Проверить CORS headers

### Build ошибки
1. Запустить `npm run build` локально
2. Проверить TypeScript ошибки
3. Проверить import paths
4. Проверить tsconfig.json

### Validation не работает
1. Проверить Zod schemas
2. Проверить `result.error.issues` (не `errors`)
3. Проверить console для ошибок
4. Проверить network tab

---

## Rollback Plan

Если что-то пошло не так:

### Vercel
```bash
# Откатиться на предыдущий деплой
vercel rollback
```

### Supabase Edge Function
```bash
# Деплой предыдущей версии
git checkout previous-commit
supabase functions deploy submit-onboarding
```

### Database
```bash
# Если нужно откатить миграцию
# Создать rollback SQL и запустить в SQL Editor
```

---

## Success Criteria

### Technical
- ✅ Build проходит без ошибок
- ✅ Все environment variables установлены
- ✅ Edge Function деплоена и работает
- ✅ Emails приходят (user + admin)
- ✅ Data сохраняется в Supabase
- ✅ Mobile responsive работает

### Business
- ✅ Wizard проходится за < 3 минуты
- ✅ Validation работает на каждом шаге
- ✅ localStorage сохраняет прогресс
- ✅ Success screen показывается
- ✅ Error handling работает

---

## Maintenance

### Weekly
- [ ] Проверить Supabase logs на ошибки
- [ ] Проверить email delivery rate
- [ ] Проверить conversion rate
- [ ] Проверить error rate

### Monthly
- [ ] Обновить dependencies
- [ ] Проверить security updates
- [ ] Анализ drop-off по шагам
- [ ] A/B тесты новых вариантов

---

## Contact

**Developer:** Madko111  
**Support:** support@yourcompany.com  
**Docs:** README.md, BUSINESS.md, DECISIONS.md

---

**🎉 Ready to deploy!**
