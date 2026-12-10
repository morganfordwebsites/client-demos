# NY Notary Licensing Classes — Platform Demonstration

Built by **Your Web Studios** for NY Notary Licensing Classes.
Demonstration build: all data is sample data, all payments are simulated.

Live demo: https://morganfordwebsites.github.io/client-demos/ny-notary-licensing/

---

## Design direction

"Electric Notary" — the language of an official New York certificate, rebuilt
for a screen. Warm bone paper with a fine grain, aubergine-black ink, electric
cobalt and a hot flame orange. Hairline rules and hard offset shadows instead of
soft cards. Bricolage Grotesque for display, Instrument Serif italic for the
emphasis words, JetBrains Mono for labels, prices and data. A running ticker,
a slowly turning seal, and a giant outlined word behind the hero.

Everything is one CSS file (`assets/css/site.css`) with tokens at the top, so the
palette and type can be re-skinned without touching markup.

---

## Demo logins

| Role | Email | Password |
|---|---|---|
| Student (enrolled in two courses) | `student@demo.com` | `demo1234` |
| Owner / administrator | `admin@demo.com` | `admin1234` |

Any sample student can be signed in with `demo1234` (for example
`marisol.vega@example.com`, `anthony.russo@example.com`).

Owner dashboard: `admin.html` · Student portal: `portal.html`

---

## The five journeys (all live, not mocked screens)

1. **Student enrollment** — Courses → pick a program → pick a session →
   details → review → demo card → confirmation with reference number.
   Seats decrement immediately and the session closes when the room is full.
2. **Student learning** — Sign in → My courses → open a lesson → mark complete.
   Progress, ticks and the next lesson update instantly; 100% unlocks the certificate.
3. **Owner updates a class** — Dashboard → Class schedule → Add class date →
   publish. The date appears on the public calendar and in the enrollment flow.
4. **Owner updates website content** — Dashboard → Website content → edit an FAQ
   (or the homepage headline, announcement, testimonials, contact details) → save.
   The public page reflects it on reload.
5. **Owner manages students** — Dashboard → Students → open a student for
   enrollments, lesson-level progress and payment records. Suspend or restore access.

Extra: reset the whole demo from **Settings → Reset demo data** between presentations.

---

## What is in the build

| Area | Files |
|---|---|
| Public site | `index.html`, `about.html`, `courses.html`, `course.html`, `classes.html`, `faq.html`, `contact.html` |
| Enrollment + checkout | `enroll.html` (5 steps, validation, simulated card, confirmation email preview) |
| Authentication | `login.html` (sign in, create account, password reset) |
| Student LMS | `portal.html` (dashboard, courses, class dates, resources, notifications, account), `learn.html` (lesson player, progress, certificate) |
| Owner dashboard | `admin.html` (overview, courses, curriculum editor, class schedule, students, registrations + CSV export, website content, settings) |
| Shared | `assets/css/site.css`, `assets/js/store.js` (data layer), `assets/js/site.js` (shell) |

Real business data used throughout: instructor Mike Brown and the 14 years /
70,000-student history, the $77 online class, the 5-hour format, four to eight
months of access, the 13 walk-in testing centers and Manhattan email
appointments, the $2 statutory fee context, RON fee guidance, supplies pricing,
the 2015–2025 Best of New York awards, the office at 440 W 57th St, the
(732) 553-0654 and (347) 427-9091 numbers, and the school's published student
testimonials.

---

## Architecture recommendation

**Recommended: the custom application shown here, not WordPress plus an LMS plugin.**

| Requirement | WordPress + LMS plugin | This build (custom) |
|---|---|---|
| Course, module, lesson structure | Plugin-specific, brittle to theme changes | Native data model |
| Enrollment tied to seat-capped live sessions | Weak; needs a second booking plugin | First-class |
| Payments | Plugin stack, per-plugin updates | Stripe Checkout, one integration |
| Owner editing courses, FAQs, schedules, content | Split across plugin screens, easy to break | One dashboard |
| Performance and security surface | Theme + 5–8 plugins to patch | One codebase |
| Cost over 3 years | Hosting + plugin licences + maintenance | Hosting + maintenance |

WordPress is the cheaper *first invoice* and the more expensive second year. The
only case for it here is if the school wants to publish blog content daily and
already has a WordPress team.

### Production stack to connect

- **Frontend**: this interface, unchanged.
- **Backend**: Node or Laravel API with PostgreSQL (students, courses, modules,
  lessons, sessions, enrollments, registrations, content).
- **Auth**: hosted identity (Auth0 / Clerk / Cognito) with `student` and `admin` roles.
- **Payments**: Stripe Checkout + webhooks; card data never touches the app.
- **Email**: transactional confirmations, seat receipts, password resets from the school domain.
- **Media**: lesson video on Vimeo Pro or Mux with signed playback URLs.
- **Deploy**: managed host with automated backups and staging.

The demo's data layer (`assets/js/store.js`) mirrors the production tables one to
one, so the swap is a data-source change, not a rebuild.

---

## Simulated versus production-ready

**Simulated in this demo**
- Payments (test card, no charge, no card data stored)
- Confirmation emails (rendered on screen, not sent)
- Password reset (temporary password shown on screen)
- Video playback (placeholder player) and file downloads
- Session persistence (browser `localStorage`, per device)

**Production-ready structure**
- Every screen, form, validation rule and state transition
- Role-based routing (student versus owner) and access guards
- Seat inventory logic that prevents overbooking
- Content model for FAQs, testimonials, homepage copy and contact details
- CSV export of registration records

---

## Running it locally

Static files, no build step:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Reset demo data any time from the owner dashboard, or clear the
`nynlc.state.v3` key in browser storage.

---

© Your Web Studios · demonstration build, not for public launch without the
production integrations listed above.
