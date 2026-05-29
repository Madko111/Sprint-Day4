# 🏗️ DECISIONS.md — Technical Decisions & Trade-offs

## 📋 Overview

This document explains key technical decisions, trade-offs, and architectural choices made during development.

---

## 🎨 Design & Styling

### Decision: Custom CSS (No Tailwind)
**Rationale:**
- Previous sprint feedback: Tailwind led to "generic AI-generated" look
- Custom CSS allows precise control over design system
- Better performance (no unused utility classes)
- Easier to maintain consistent spacing/colors via CSS variables

**Trade-offs:**
- ✅ Unique, premium design
- ✅ Smaller bundle size
- ❌ Slower initial development
- ❌ More verbose code

**Outcome:** Worth it. Design feels polished and intentional.

---

### Decision: CSS Modules for Components
**Rationale:**
- Scoped styles prevent conflicts
- Co-located with components
- Type-safe with TypeScript
- Better than global CSS for large apps

**Alternative Considered:** Styled-components
**Why Not:** Adds runtime overhead, increases bundle size

---

### Decision: Glassmorphism + Dark Theme
**Rationale:**
- Modern, premium aesthetic
- Matches Linear/Stripe/Vercel design language
- Reduces eye strain for long forms
- Differentiates from competitors

**Trade-offs:**
- ✅ Unique visual identity
- ❌ Harder to read for some users (mitigated with high contrast text)

---

## 🏛️ Architecture

### Decision: Next.js 14 App Router
**Rationale:**
- Server Components reduce client-side JS
- Built-in API routes
- File-based routing
- Vercel deployment optimization

**Alternative Considered:** Vite + React Router
**Why Not:** More setup, no built-in API routes, harder deployment

---

### Decision: Client-Side State Management (useState)
**Rationale:**
- Simple wizard flow doesn't need Redux/Zustand
- localStorage handles persistence
- No global state needed
- Reduces complexity

**Trade-offs:**
- ✅ Simple, easy to understand
- ✅ No external dependencies
- ❌ Prop drilling (mitigated with small component tree)

---

### Decision: localStorage for Persistence
**Rationale:**
- Survives page refresh
- No backend needed for draft state
- Fast, synchronous access
- Works offline

**Alternative Considered:** Session storage
**Why Not:** Clears on tab close (bad UX for multi-tab users)

**Alternative Considered:** Backend draft API
**Why Not:** Adds complexity, requires auth, slower

**Trade-offs:**
- ✅ Simple, fast, reliable
- ❌ Not synced across devices (acceptable for onboarding)

---

## 🔐 Validation

### Decision: Zod for Schema Validation
**Rationale:**
- Type-safe validation
- Generates TypeScript types automatically
- Works on client and server
- Better DX than Yup/Joi

**Example:**
```typescript
const schema = z.object({
  email: z.string().email(),
  website: z.string().url(),
});

type FormData = z.infer<typeof schema>; // Auto-generated!
```

**Trade-offs:**
- ✅ Type safety
- ✅ Single source of truth
- ❌ Slightly larger bundle than manual validation

---

### Decision: Per-Step Validation (Not Final Submit)
**Rationale:**
- Immediate feedback reduces frustration
- Users can't proceed with invalid data
- Reduces server-side validation failures
- Better UX than "submit and fail"

**Trade-offs:**
- ✅ Better UX
- ✅ Fewer failed submissions
- ❌ More client-side code

---

## 🗄️ Backend

### Decision: Supabase Edge Functions (Not API Routes Only)
**Rationale:**
- Keeps sensitive logic server-side
- Deno runtime (secure, fast)
- Built-in secrets management
- Scales automatically
- Closer to database (lower latency)

**Alternative Considered:** Next.js API Routes only
**Why Not:** Exposes Resend API key to Vercel (less secure)

**Architecture:**
```
Client → Next.js API Route → Supabase Edge Function → Database + Resend
```

**Why the extra hop?**
- Next.js API validates and sanitizes
- Edge Function handles sensitive operations
- Separation of concerns

---

### Decision: JSONB Column (Not Normalized Tables)
**Rationale:**
- Flexible schema (easy to add fields)
- Single query to fetch submission
- No joins needed
- Easier to export/analyze

**Alternative Considered:** Normalized tables (company, contact, use_case)
**Why Not:** Over-engineering for MVP, harder to query

**Trade-offs:**
- ✅ Flexible, fast queries
- ❌ Harder to query specific fields (mitigated with JSONB operators)

---

## 📧 Email

### Decision: Resend (Not SendGrid)
**Rationale:**
- Modern API (better DX)
- React Email support (future)
- Simpler pricing
- Better deliverability

**Alternative Considered:** SendGrid
**Why Not:** More complex API, legacy feel

**Alternative Considered:** AWS SES
**Why Not:** Harder setup, requires domain verification in AWS

---

### Decision: HTML Email Templates (Not React Email)
**Rationale:**
- No build step needed
- Works in Edge Functions
- Full control over HTML
- Lighter weight

**Alternative Considered:** React Email
**Why Not:** Requires build step, adds complexity for MVP

**Future:** Migrate to React Email for better maintainability

---

## 🎯 UX Decisions

### Decision: 4 Steps (Not 3 or 5)
**Rationale:**
- 3 steps: Too much info per step (overwhelming)
- 5 steps: Too many clicks (higher drop-off)
- 4 steps: Sweet spot (7-10 fields per step)

**Research:** Studies show 4-6 steps optimal for B2B forms

---

### Decision: Progress Bar with Percentage
**Rationale:**
- Reduces uncertainty ("how much longer?")
- Motivates completion (progress visible)
- Industry standard (familiar pattern)

**Alternative Considered:** Step dots only
**Why Not:** Less informative, harder to see progress

---

### Decision: Edit Buttons in Review (Not Back Button Only)
**Rationale:**
- Faster to jump to specific step
- Reduces anxiety about mistakes
- Better UX than "back, back, back"

**Trade-offs:**
- ✅ Better UX
- ❌ More complex state management (worth it)

---

### Decision: Multi-Select Chips (Not Dropdown)
**Rationale:**
- Visual, engaging
- Faster than typing
- Shows all options at once
- Mobile-friendly (large touch targets)

**Alternative Considered:** Multi-select dropdown
**Why Not:** Hidden options, harder to use on mobile

---

### Decision: Character Counter (Not Hard Limit)
**Rationale:**
- Guides without blocking
- Shows remaining space
- Reduces frustration
- Industry best practice

**Alternative Considered:** Block input at 500 chars
**Why Not:** Frustrating UX, users can't see limit

---

## 🚀 Performance

### Decision: No External UI Library (shadcn/ui)
**Rationale:**
- Reduces bundle size
- Full control over components
- No dependency updates
- Faster load time

**Alternative Considered:** shadcn/ui
**Why Not:** Overkill for simple form, adds complexity

**Trade-offs:**
- ✅ Smaller bundle
- ✅ Faster load
- ❌ More code to write (acceptable for MVP)

---

### Decision: CSS Variables (Not Sass/Less)
**Rationale:**
- Native browser support
- Dynamic theming possible
- No build step needed
- Faster compilation

**Example:**
```css
:root {
  --blue-500: #3b82f6;
}

.button {
  background: var(--blue-500);
}
```

---

### Decision: No Code Splitting (Yet)
**Rationale:**
- Small app (< 200KB)
- All steps needed immediately
- Premature optimization

**Future:** Split if bundle grows > 500KB

---

## 🔒 Security

### Decision: Client-Side Validation + Server-Side Validation
**Rationale:**
- Client-side: Better UX (immediate feedback)
- Server-side: Security (never trust client)
- Both use same Zod schemas (DRY)

**Trade-offs:**
- ✅ Secure + good UX
- ❌ Duplicate validation logic (mitigated with shared schemas)

---

### Decision: Environment Variables for Secrets
**Rationale:**
- Never commit secrets to git
- Different values per environment
- Industry standard

**Critical:**
- `RESEND_API_KEY` only in Edge Function (never client)
- `SUPABASE_ANON_KEY` safe to expose (RLS protects data)

---

## 🧪 Testing Strategy

### Decision: Manual Testing (No Automated Tests Yet)
**Rationale:**
- MVP phase
- Fast iteration needed
- UI changes frequently
- Tests would be rewritten constantly

**Future:** Add tests after design stabilizes
- Unit tests: Validation logic
- Integration tests: API routes
- E2E tests: Critical user flows

---

## 📊 Analytics

### Decision: No Analytics in MVP
**Rationale:**
- Focus on core functionality first
- Easy to add later
- Reduces complexity

**Future:** Add Vercel Analytics or PostHog
- Track step completion rates
- Identify drop-off points
- A/B test variants

---

## 🚢 Deployment

### Decision: Vercel (Not AWS/Railway)
**Rationale:**
- Zero-config Next.js deployment
- Automatic HTTPS
- Preview deployments
- Edge network (fast globally)

**Alternative Considered:** AWS Amplify
**Why Not:** More complex setup, slower deployments

**Alternative Considered:** Railway
**Why Not:** Less Next.js optimization

---

## 🔄 State Management Flow

```
User Input
    ↓
Local State (useState)
    ↓
Validation (Zod)
    ↓
localStorage (auto-save)
    ↓
Next Step / Submit
    ↓
API Route (Next.js)
    ↓
Edge Function (Supabase)
    ↓
Database + Emails
    ↓
Success Page
    ↓
Clear localStorage
```

---

## 🎓 Lessons Learned

### What Worked Well
1. **Custom CSS** — Worth the extra effort, looks premium
2. **Zod validation** — Type safety + validation in one
3. **localStorage** — Simple, reliable persistence
4. **Edge Functions** — Clean separation of concerns

### What We'd Change
1. **Add analytics earlier** — Would help optimize drop-off
2. **React Email** — HTML templates hard to maintain
3. **Component library** — Some components could be reused (buttons, inputs)

### What We'd Keep
1. **4-step structure** — Good balance
2. **Per-step validation** — Great UX
3. **Edit buttons** — Users love this
4. **Progress bar** — Reduces anxiety

---

## 🔮 Future Improvements

### Phase 1: Polish
- [ ] Add loading skeletons
- [ ] Improve error messages
- [ ] Add success animations
- [ ] Better mobile keyboard handling

### Phase 2: Features
- [ ] "Save & Continue Later" email link
- [ ] Social proof ("Join 500+ companies")
- [ ] Smart defaults (IP → country code)
- [ ] Conditional fields (show/hide based on answers)

### Phase 3: Optimization
- [ ] A/B testing framework
- [ ] Analytics integration
- [ ] Performance monitoring
- [ ] Automated tests

---

## 📚 References

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Zod Documentation](https://zod.dev)
- [Supabase Edge Functions](https://supabase.com/docs/guides/functions)
- [Resend API](https://resend.com/docs)
- [Form UX Best Practices](https://www.nngroup.com/articles/web-form-design/)

---

**Built with careful consideration of trade-offs and user experience.**
