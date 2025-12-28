# User business flows (Xmafat)

This document lists the main business flows in the product, by persona, and maps them to the relevant pages and API routes.

## Personas

- **Public visitor**: not logged in, browsing content and submitting forms.
- **Member**: logged in with role `MEMBER` (must have `members.status = APPROVED` to use credentials login).
- **Admin**: logged in with role `ADMIN`, uses `/admin/*` console to manage the system.

---

## Public visitor flows

### 1) Browse public site

- **Home**: `app/page.tsx`
- **News list / detail**: `app/news/page.tsx`, `app/news/[id]/page.tsx`
- **Gallery list / album**: `app/gallery/page.tsx`, `app/gallery/[albumId]/page.tsx`
- **Events list / detail**: `app/events/page.tsx`, `app/events/[id]/page.tsx`
- **Terms / Privacy**: `app/terms/page.tsx`, `app/privacy/page.tsx`

### 2) Apply for membership (Join us)

**Goal:** visitor submits a membership application.

- **UI page**: `app/membership/page.tsx`
- **API**: `POST /api/membership/register` → `app/api/membership/register/route.ts`
- **DB outcome:** creates a `Member` row with `status = PENDING`

**Next steps (manual/admin):**
- Admin reviews the application and approves/rejects in Admin console (see Admin flows).

### 3) Contact submission

**Goal:** visitor sends a message via contact form.

- **UI page**: `app/contact/page.tsx`
- **API**: `POST /api/contact/submit` → `app/api/contact/submit/route.ts`
- **DB outcome:** creates `ContactSubmission`

### 4) Support submission

**Goal:** visitor submits support/donation/collaboration message.

- **UI page**: `app/support/page.tsx`
- **API**: `POST /api/support/submit` → `app/api/support/submit/route.ts`
- **DB outcome:** creates `SupportSubmission`

---

## Member flows (role MEMBER)

### 1) Login

**Goal:** member authenticates and reaches the member portal.

- **UI page**: `app/login/page.tsx`
- **Auth route**: `app/api/auth/[...nextauth]/route.ts` (NextAuth)

**Credentials login rules (important):**
- The user must have `users.password` set (bcrypt hash).
- If `users.role === MEMBER`, the system requires a `Member` record with `members.userId = users.id` AND `members.status === APPROVED`.
- This logic is enforced in `lib/auth.ts` (CredentialsProvider authorize).

### 2) First-time password setup (after approval)

**Goal:** approved member sets a password.

- **UI page**: `app/auth/setup-password/page.tsx`
- **API**: `POST /api/auth/setup-password` → `app/api/auth/setup-password/route.ts`
- **Expected inputs:** token + email (from approval email link)
- **DB outcome:** hashes + stores password in `users.password`, consumes verification token.

> Note: approval email delivery depends on Resend domain verification. If email is not available, admins can set/reset passwords manually.

### 3) Member portal navigation

- **Layout / navigation**: `app/app/layout.tsx`, `components/ui/member-navigation.tsx`
- **Home**: `app/app/home/page.tsx`
- **Profile**: `app/app/profile/page.tsx`
- **News**: `app/app/news/page.tsx`, `app/app/news/[id]/page.tsx`
- **Gallery**: `app/app/gallery/page.tsx`, `app/app/gallery/[albumId]/page.tsx`
- **Events**: `app/app/events/page.tsx`, `app/app/events/[id]/page.tsx`

### 4) Register to an event (RSVP)

**Goal:** member registers to an event.

- **UI detail page**: `app/app/events/[id]/page.tsx`
  - shows “הירשם לאירוע” when:
    - user is logged in
    - member exists and is approved
    - event is not in the past
    - member is not already registered
- **Client component**: `components/forms/event-registration.tsx`
- **API**: `POST /api/app/events/[id]/register` → `app/api/app/events/[id]/register/route.ts`
- **DB outcome:** creates `EventRegistration` (unique per event+member)

---

## Admin flows (role ADMIN)

> Admin routes are protected by middleware: `middleware.ts` (matches `/admin/*` and `/app/*`).

### 1) Admin login

- **UI page**: `app/login/page.tsx`
- **Redirect after login:** admins go to `/admin/dashboard`

### 2) Dashboard

- **UI page**: `app/admin/dashboard/page.tsx`
- **Purpose:** show key stats (members pending/approved, events, recent posts, etc.)

### 3) Member management (approve / reject)

**Goal:** approve membership applications.

- **UI list**: `app/admin/members/page.tsx`
- **Actions component**: `components/admin/member-status-actions.tsx`
- **API**: `PATCH /api/admin/members/[id]/status` → `app/api/admin/members/[id]/status/route.ts`
- **DB outcomes (approval):**
  - links/creates `User`
  - sets `Member.status = APPROVED`
  - creates verification token for password setup
  - sends email with setup link (if email provider configured)

### 4) Reset a member password (admin initiated)

- **API**: `POST /api/admin/members/[id]/reset-password` → `app/api/admin/members/[id]/reset-password/route.ts`
- **DB outcome:** updates `users.password` (bcrypt hash)

### 5) Event management (CRUD + participants)

- **List**: `app/admin/events/page.tsx`
- **Create**: `app/admin/events/new/page.tsx` + `components/admin/event-form.tsx`
- **Edit**: `app/admin/events/[id]/page.tsx` + `components/admin/event-form.tsx`
- **API**:
  - `GET/POST /api/admin/events` → `app/api/admin/events/route.ts`
  - `GET/PATCH/DELETE /api/admin/events/[id]` → `app/api/admin/events/[id]/route.ts`
  - `GET /api/admin/events/[id]/participants` → `app/api/admin/events/[id]/participants/route.ts`

### 6) News/posts management (CRUD)

- **List**: `app/admin/news/page.tsx`
- **Create**: `app/admin/news/new/page.tsx` + `components/admin/post-form.tsx`
- **Edit**: `app/admin/news/[id]/page.tsx` + `components/admin/post-form.tsx`
- **API**:
  - `GET/POST /api/admin/posts` → `app/api/admin/posts/route.ts`
  - `GET/PATCH/DELETE /api/admin/posts/[id]` → `app/api/admin/posts/[id]/route.ts`

### 7) Gallery management (CRUD + images)

- **List**: `app/admin/gallery/page.tsx`
- **Create**: `app/admin/gallery/new/page.tsx` + `components/admin/gallery-form.tsx`
- **Edit**: `app/admin/gallery/[id]/page.tsx` + `components/admin/gallery-form.tsx`
- **API** (high level):
  - `app/api/admin/galleries/route.ts`
  - `app/api/admin/galleries/[id]/route.ts`
  - image add/remove/reorder under `app/api/admin/galleries/[id]/images/*`

### 8) Email operations (admin)

- **Dashboard**: `app/admin/emails/page.tsx`
- **Templates**: `app/admin/emails/templates/page.tsx`
- **Send**: `app/admin/emails/send/page.tsx`
- **Logs**: `app/admin/emails/logs/page.tsx`
- **Email sending core**: `lib/email.ts`

---

## Data model notes (high level)

- `User` (`users`): authentication identity; contains `password` hash for credentials flow and `role`.
- `Member` (`members`): membership application + status; linked to `User` via `userId`.
- `VerificationToken` (`verification_tokens`): password setup token storage.
- `Event` (`events`) + `EventRegistration` (`event_registrations`): event system.
- `Post` (`posts`): news/posts.
- `Gallery` / `GalleryImage`: gallery system.
- `EmailLog` (`email_logs`): email send attempts and status.

