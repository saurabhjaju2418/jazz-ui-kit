# Variant pack (52 components)

Simple, ready-made variants for the parts every website needs — with dummy
data by default, so they render instantly; pass props to make them real.
Import `src/variants.css` after `components.css`. Total kit: **182
components** (111 core + 52 variants + 2 aurora + 7 animated logins + 10 agent flow), 160 icons, 44 themes, 22 languages.

```tsx
import "jazz-ui-kit/tokens.css";
import "jazz-ui-kit/themes.css";
import "jazz-ui-kit/components.css";
import "jazz-ui-kit/variants.css";
import { LoginSplit, NavbarPill, StatCard, BreadcrumbSteps } from "jazz-ui-kit";
```

## Animation presets (5)
`Reveal` (fade/slide-up/slide-down/slide-start/scale/blur + delay),
`Stagger`, `HoverLift`, `PageTransition`, `AnimatedBackground`.
One-shot / user-action only, 150–350ms ease-out; all off under
`prefers-reduced-motion`; glass goes solid under
`prefers-reduced-transparency`.

## Login / Auth (8)
`LoginSplit` (art + form), `LoginGlassCard`, `LoginOtp`, `LoginSocial`,
`LoginMagicLink`, `LoginBiometric` (wire `onBiometric` to WebAuthn),
`LoginMinimal`, `LoginAnimated`. Forms validate with fix-explaining
errors; disabled buttons say why.

## Theme pickers (5, plus the full `ThemePicker` gallery)
`ThemePickerList` (settings rows), `ThemePickerDock` (floating dots),
`ThemePickerFloating` (button + gallery panel), `ThemePreviewCard`
(mini UI mock), `ThemeSwitcherBar` (prev/next). Users select their
theme on every website; choice persists.

## Dashboard widgets (9)
`StatCard` (delta + sparkline), `KpiCard` (target progress),
`ChartWidget`, `ActivityWidget`, `TableWidget`, `MapWidget`
(CSP-safe, no external tiles), `CalendarWidget`, `ProgressWidget`,
`QuickActions`. Dummy data defaults; pass `data`/`rows`/`items` for real.

## Header (5) · Footer (5)
Header: `HeaderSimple`, `HeaderGlass`, `HeaderCentered`,
`HeaderWithSearch`, `HeaderAnnouncement`.
Footer: `FooterSimple`, `FooterColumns`, `FooterGlass`,
`FooterNewsletter`, `FooterMinimal`.

## Sidebar (5) · Navbar (5)
Sidebar: `SidebarCollapsed` (icon rail), `SidebarFloating`,
`SidebarGlass`, `SidebarTree`, `SidebarProfile`.
Navbar: `NavbarPill`, `NavbarGlass`, `NavbarMegaMenu`,
`NavbarMobileDrawer`, `BottomNav` (mobile, safe-area aware).

## Breadcrumbs (5, plus classic `Breadcrumb`)
`BreadcrumbPill`, `BreadcrumbGlass`, `BreadcrumbDropdown`
(long trails collapse), `BreadcrumbSteps` (checkout flows),
`BreadcrumbBack` (simple mobile pattern).

## Ideas to mix
- Landing: `HeaderAnnouncement` + `NavbarPill` + `Reveal`/`Stagger`
  hero + `ThemePickerDock` + `FooterNewsletter`.
- SaaS app: `SidebarProfile` + `HeaderWithSearch` + `StatCard`/
  `ChartWidget`/`TableWidget` grid + `BottomNav` on mobile.
- Auth flow: `LoginAnimated` → `LoginOtp` → `BreadcrumbSteps`.
- Docs: `SidebarTree` + `BreadcrumbDropdown` + `ThemePickerList`.
- Every site: a theme picker variant + `LanguagePicker`, so users
  choose theme and mother tongue themselves.

Demo gallery (dummy data): `demo/index.html#variants`.
