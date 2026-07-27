Here is the fully translated text in English, keeping your exact structure, file layout, and technical detail intact:

---

# Bryan Bonilla — Portfolio

Personal portfolio built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, featuring an explicit *One Piece* theme executed in a minimalist and professional manner: designed for a recruiter to scan in 30 seconds and find memorable, rather than looking like fan art.

## Design Concept

* **Dark palette (default)**: Abyssal ink (`#0B141D`) as the base, doubloon gold (`#C79A44`) as the primary accent, and wax seal red (`#8F3A32`) as a subtle secondary accent.
* **Light palette**: Sails/off-white (`#FEFEFE`) as the base, terracotta red (`#C8472C`, Luffy's vest / the saga logo) as the primary accent, ocean blue (`#105EDD`) as a secondary accent, straw hat yellow (`#F8DE3C`) for specific details, and leather brown (`#412A1E`) for header text.
* **Typography**: `Cinzel` (display, map/stamp engraving style) for titles, `Inter` for reading body text, and `JetBrains Mono` for tags, dates, and "coordinates" (the logbook detail).
* **Signature element**: A "route spine" to the left of each section, featuring a "waypoint" marker and custom coordinates — a navigation logbook structure connecting Hero → Log Book → Arsenal → Treasures → Honors → Contact.
* All thematic icons (Jolly Roger, Log Pose compass, Den Den Mushi snail) are original SVGs created specifically for this project — no copyrighted franchise artwork is used.

## Structure

```
app/
  layout.tsx      # self-hosted fonts + theme script (anti-flash) + Providers + SEO metadata
  page.tsx        # async: fetches GitHub stats server-side, assembles all sections
  not-found.tsx   # thematic 404 page, bilingual
  globals.css     # theme CSS variables (dark/light), keyboard focus, prefers-reduced-motion
  icon.svg        # favicon
  api/
    contact/route.ts # POST: validates, applies honeypot + rate limit, sends email via Resend
components/
  Providers.tsx       # LanguageProvider + MotionConfig, mounted once in app/layout.tsx
  Nav.tsx             # "Log Pose" navigation bar (includes ThemeToggle and LanguageToggle)
  ThemeToggle.tsx     # sun/moon button to switch theme, persisted in localStorage
  LanguageToggle.tsx  # EN/ES button, persisted in localStorage
  Hero.tsx
  Waypoint.tsx        # section wrapper (route spine + header + optional icon)
  LogBookSection.tsx  # About + experience rendered as "WANTED" posters; icon: Log Pose compass
  ArsenalSection.tsx  # grouped skills, hover reveals icon; icon: firing cannon
  TreasuresSection.tsx# mounts the devil fruit grid; icon: opening/closing chest
  DevilFruitGrid.tsx  # projects as "devil fruits" + detail modal (Motion)
  HonorsSection.tsx   # shaking ship -> click -> wave reveals education/achievements
  ContactSection.tsx  # Den Den Mushi -> "answer" reveals contact + GitHubPanel + ContactForm
  GitHubPanel.tsx     # displays GitHub stats received via props (or fallback message if null)
  ContactForm.tsx     # functional contact form: name/email/message -> POST to /api/contact
  Footer.tsx
  icons.tsx           # original SVGs (Jolly Roger, compass, snail, wanted silhouette, devil fruit, ship, cannon, chest)
  Reveal.tsx          # scroll fade-up (respects prefers-reduced-motion)
  CopyButton.tsx      # copy email to clipboard
lib/
  i18n/
    types.ts      # shared content schema (Content, Project, LogEntry, ...)
    en.ts         # English content
    es.ts         # Spanish content
    index.ts      # exports { translations, ...types }
  github.ts       # server-side fetch to GitHub API, cached for 1h, returns null on failure
  LanguageContext.tsx # React context: { locale, setLocale, t }, persisted in localStorage
  useInView.ts    # two-way IntersectionObserver hook (enter/exit) for waypoint icons
  techIcons.tsx   # map "technology name" → icon component (react-icons / lucide)
  themeScript.ts  # script injected into <head> to set theme before hydration
  waveClip.ts     # two clip-path polygons (closed/open) shared between Honors and Contact
declarations.d.ts # module declarations for *.css and @fontsource/* for editor/TS
.env.example      # required environment variables (RESEND_API_KEY, optional GITHUB_TOKEN)

```

## Content Architecture

All text content (name, experience, skills, projects, education, contact, and UI microcopy) resides in **`lib/i18n/en.ts`** and **`lib/i18n/es.ts`** — one file per language, matching the exact shape defined by `lib/i18n/types.ts`. Updating site content is done by editing these files without altering components.

Key configuration details:

* **Project links**: If a project includes links like `links: [{ label: "View repo", href: "[https://github.com/](https://github.com/)..." }]` in **both** dictionary files (`en.ts` and `es.ts`), the buttons render automatically on the corresponding card.
* **`metadataBase`**: Configured in `app/layout.tsx` for proper Open Graph image generation.
* **Favicon**: Located at `app/icon.svg` as a simplified emblem stamp.

## Internationalization (EN/ES)

The "EN / ES" toggle resides in the navigation bar alongside the theme toggle. How it works:

* `lib/i18n/` contains the full bilingual content. `lib/LanguageContext.tsx` exposes a React context with `{ locale, setLocale, t }`, where `t` is the content object resolved for the active language — components access text directly via `useLanguage()` (e.g., `t.hero.ctaPrimary`, `t.treasures`, `t.ui.copy`).
* The server always renders in **English** by default (preventing `localStorage` mismatch during server rendering). If a returning visitor previously selected Spanish, the switch occurs immediately after hydration.
* User preference is saved in `localStorage` under the key `locale`.
* Technology names (`React`, `AWS Lambda`, etc.) and contact info are shared across languages, translating narrative copy and interface text.

## Color and Typography Customization

* **Colors**: Actual values live in `app/globals.css` as CSS variables. `tailwind.config.ts` maps semantic class names (`ink`, `parchment`, `gold`, `seal`, `foam`, `mist`, `flag`) to these variables.
* **Typography**: Self-hosted via `@fontsource` (no runtime external network requests).

## Dark / Light Mode

The theme toggle lives in the navigation bar and operates under the following logic:

* Theme colors are defined as CSS variables in `app/globals.css`: dark mode in `:root` and light mode in `[data-theme="light"]`. Components utilize utility classes such as `bg-ink` or `text-gold`, while the `data-theme` attribute on the `<html>` element determines the actual value.
* `lib/themeScript.ts` is injected as a `<script>` in the `<head>` (via `app/layout.tsx`) and executes **before** React hydration, preventing theme flash by reading `localStorage` or system preferences.
* `components/ThemeToggle.tsx` updates the `data-theme` attribute and persists the setting in `localStorage`.

## Animated Waypoint Symbols

Log Book, Arsenal, and Treasures feature unique icons along the route spine, responding to screen visibility via **`lib/useInView.ts`** (a two-way `IntersectionObserver` hook):

* **The Log Book**: A Log Pose compass that rotates continuously while the section is in view.
* **The Arsenal**: A cannon that triggers a firing animation whenever the section enters the viewport.
* **Recorded Treasures**: A chest whose lid opens via CSS transitions while in view.

Honors and Contact maintain dedicated interactive elements within their content rather than using waypoint icons.

## 404 Page

`app/not-found.tsx` implements a custom bilingual 404 page ("Off the Charts").

## Tech Stack Icons (Arsenal)

Hovering over items in "The Arsenal" displays the corresponding technology logo (using `react-icons` for official brand logos and `lucide-react` for general technical concepts).

Icon mappings are managed in **`lib/techIcons.tsx`** using the structure `{ "Exact name in lib/data.ts": IconComponent }`.

## "WANTED" Posters (Log Book)

Each work experience item renders as a pirate "wanted" poster: aged paper (`bg-parchment`), double borders, corner pin details, and a deterministic tilt that straightens on hover.

* Poster text uses a fixed ink color (`text-poster-ink`) regardless of active dark/light mode to maintain contrast against the light paper background.
* Portrait areas utilize a generic silhouette (`WantedSilhouette` in `icons.tsx`).
* Tilt variations are managed via the `TILT_CLASSES` array in `LogBookSection.tsx`.

## Devil Fruits + Modal (Treasures)

Projects are displayed as interactive "devil fruits" that open a detail modal upon interaction. Implemented in **`components/DevilFruitGrid.tsx`** (client component) and mounted inside `TreasuresSection.tsx`.

* Utilizes Motion's `layoutId` to seamlessly transition the icon from the project card into the detail modal with a rotating transition.
* Projects marked as confidential (`locked: true`) display a chain overlay and an NDA notice inside the modal.
* Modal accessibility features: ESC key listener, backdrop click listener, body scroll locking, and focus management.
* Visual fruit styles are declared in `FRUIT_STYLE` inside `DevilFruitGrid.tsx`.

## The Ship (Marks of the Voyage) & Den Den Mushi (Contact)

Sections designed with periodic shake animations to invite user interaction: clicking triggers content to emerge via a wave animation (`clip-path`) as the graphic element shifts aside.

* Alert animations loop periodically using Motion keyframes.
* Wave clip path values are centralized in **`lib/waveClip.ts`** (`WAVE_CLOSED` / `WAVE_OPEN` / `WAVE_TRANSITION`).
* Element repositioning leverages Motion's `layout` prop.
* The ship design (`VoyageShip` in `icons.tsx`) is an original illustration created for the project.
* The Den Den Mushi combines the `SnailReceiver` icon with an animated speech indicator.

### Providers

Global accessibility configuration `reducedMotion="user"` is applied in `components/Providers.tsx` and inherited across all Motion instances.

### Animations (Framer Motion)

Framer Motion manages component mount/unmount states (`AnimatePresence`) and shared layout transitions (`layoutId`) across modals and interactive UI components.

## Contact Form (Resend Integration)

The contact section includes a functional server-connected contact form (name, email, message).

**Architecture:**

* `components/ContactForm.tsx`: Client component managing submission states (`idle` / `sending` / `success` / `error`) and executing requests to `/api/contact`.
* `app/api/contact/route.ts`: Route Handler providing server-side validation and processing emails using the Resend SDK.

**Spam Protection:**

* **Honeypot**: Hidden input field (`company`) used to filter automated bots.
* **Rate limiting**: In-memory rate limiter restricting maximum request submissions per IP over time.

## Live GitHub Stats

`components/GitHubPanel.tsx` fetches metrics from the GitHub API to display profile stats (public repositories, followers, top languages, and featured repositories).

* `lib/github.ts` performs server-side fetches with caching strategy (`next: { revalidate: 3600 }`) to optimize API quota usage.

## Accessibility and Performance

* Explicit keyboard focus rings (`:focus-visible`).
* Native respect for user reduced motion preferences (`prefers-reduced-motion`).
* Self-hosted fonts eliminating external runtime request overhead.
* Lightweight `IntersectionObserver` usage for scroll-based entrance effects.