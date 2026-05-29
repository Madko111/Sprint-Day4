# 🚀 B2B Onboarding Wizard — Sprint Day 4

A production-ready, conversion-optimized 4-step onboarding wizard for B2B SaaS applications.

**Time to Build:** 7-9 hours  
**Focus:** Conversion funnel optimization, integrations, production quality

---

## ✨ Features

### Core Functionality
- ✅ **4-step wizard** with smooth transitions
- ✅ **Per-step validation** with Zod schemas
- ✅ **localStorage persistence** — refresh-safe, clears on success
- ✅ **Progress indicator** with percentage
- ✅ **Review step** with edit functionality
- ✅ **Loading states** — no double-submit
- ✅ **Error handling** with retry CTA
- ✅ **Success screen** with "Start Over"

### Technical Stack
- **Frontend:** Next.js 14 (App Router), TypeScript, Custom CSS
- **Validation:** Zod
- **Database:** Supabase (PostgreSQL)
- **Backend:** Supabase Edge Functions (Deno)
- **Email:** Resend API
- **Deployment:** Vercel-ready

---

## 📋 Wizard Steps

### Step 1: Company Information
- Company name (required)
- Website URL (validated)
- Company size (1-10 / 11-50 / 51-200 / 200+)
- Industry (8 options)

### Step 2: Contact Information
- Full name (required)
- Work email (validated)
- Role (required)
- Phone number with country code

### Step 3: Use Case
- Primary goals (multi-select chips, min 1)
- Expected volume (radio buttons)
- Additional info (textarea, 500 char limit with counter)

### Step 4: Review & Submit
- Read-only summary of all steps
- Edit buttons for each section
- Terms & conditions checkbox
- Submit with loading state

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Supabase account
- Resend account (for emails)

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Variables
Create `.env.local`:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 3. Supabase Setup

#### A. Create Database Table
Run the migration in Supabase SQL Editor:
```sql
-- Copy contents from supabase/migrations/001_onboarding_submissions.sql
```

#### B. Deploy Edge Function
```bash
# Install Supabase CLI
npm install -g supabase

# Login
supabase login

# Link project
supabase link --project-ref your-project-ref

# Deploy function
supabase functions deploy submit-onboarding

# Set secrets
supabase secrets set RESEND_API_KEY=your_resend_api_key
supabase secrets set ADMIN_EMAIL=admin@yourcompany.com
```

### 4. Resend Setup
1. Go to [resend.com](https://resend.com)
2. Create account & verify domain
3. Get API key
4. Update Edge Function email addresses in `supabase/functions/submit-onboarding/index.ts`

### 5. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📧 Email Templates

### User Email
- **Subject:** "Welcome — Next Steps"
- **Content:** Submission summary, next steps, CTA button

### Admin Email
- **Subject:** "[New Onboarding] {company_name}"
- **Content:** Full payload in formatted tables + JSON

---

## 🚢 Deployment

### Vercel Deployment
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Add environment variables in Vercel dashboard
```

---

## 📁 Project Structure

```
onboarding-wizard/
├── app/
│   ├── api/submit-onboarding/     # API route
│   ├── onboarding/                # Wizard pages
│   └── globals.css                # Custom CSS
├── components/wizard/             # Wizard components
├── lib/                           # Utils, types, validation
├── supabase/                      # Edge Functions & migrations
└── docs/emails/                   # Email screenshots
```

---

## 🎯 Acceptance Criteria

- [x] Both emails arrive
- [x] Refresh mid-wizard restores progress
- [x] Submit shows loading, can't double-click
- [x] Network failure → retry CTA
- [x] Invalid payload → 400 from edge function
- [x] Mobile responsive

---

## 🐛 Troubleshooting

### Emails not arriving
1. Check Resend API key in Supabase secrets
2. Verify domain in Resend dashboard
3. Check Edge Function logs: `supabase functions logs submit-onboarding`

### Edge Function errors
1. Check environment variables are set
2. Verify Supabase URL and keys
3. Check function logs for details

---

## 📝 License

MIT

---

**Built with ❤️ for Sprint Day 4**
