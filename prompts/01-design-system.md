# 01 · Design system

Status: done

<!-- review → approved → done, or dropped. Only the user approves. -->

**Request:** "Build the design system exactly as shown in the attached image. Turn every color, font, size, radius, and glow into theme tokens, and every element into a reusable component with its states. Then add a page that shows them all. In development only, so we can compare it with the image on desktop and phone. use admuse-design-system.png in prompts folder"

Design: `prompts/prompt-assets/admuse-design-system.png` (1448 × 1086, so 1 image px is about 1 CSS px at 1440).

## Goal

Every later AdMuse screen is assembled from one set of tokens (`app/globals.css`) and one set of primitives (`components/ui/`). `/design-system` shows all of them in the layout of the image, followed by every state, so it can be compared with the image at 1440 px and 390 px. The page does not exist in production.

## Out of scope

- Studio, pricing, sign in and profile screens. Their designs were read only to check that the primitives fit them.
- Dark mode. The design has none, so the starter's dark styles are removed.
- Clerk theming, real credits, real notifications, a working account menu.
- Changing `app/page.tsx` and `app/chats/`, except where the removed starter tokens force it.

## Decisions

Answered by the user:

- Display font: **Space Grotesk**, because it is the font the design names. The image is drawn in a more angular font (Chakra Petch is the closest match), so headings will look rounder than the image. This difference is accepted and is not a bug to fix.
- Brand colors: the **printed hex codes**, because they are exact. Drawn colors differ (mint is drawn about `#B6EDD4`, teal `#62CAB9`, yellow `#FEC84D`), so mint looks paler than the image. Also accepted.
- Photos: **the user provides them**. Until then each slot is a mint block of the right size.
- Icons: **lucide-react 1.96.0**, exact version. It is the only new dependency.

Defaults picked:

- Type and spacing samples are honest about size. The image labels H1 "48" but draws it at about 33 px, so ours renders at a real 48 px. The spacing squares are drawn at about 1.5 times their labels, so ours are exactly 1.5 times the token.
- Yellow is also the selected item in side navigation, as drawn. `AGENTS.md` says yellow is only for the main action, so close-out proposes widening that line.
- The image shows only resting and selected states. Hover, focus, pressed, disabled and error are ours, listed below.
- An error color is missing from the design. Proposed: `danger` `#B3261E` (6.06:1 on cream).
- No class merging library. Primitives take `className` for layout only (margin, width, grid placement).
- The design-only labels (COMPONENTS, TOKENS, PATTERNS, GUIDELINES) become anchor links to sections of the page.

## Context

- Read: `AGENTS.md`, `package.json`, `next.config.ts`, `app/globals.css`, `app/layout.tsx`, `app/page.tsx`, and the studio, pricing, sign in and profile designs.
- Next.js 16.5.3 bundled docs: `app/getting-started/fonts.md`, `app/getting-started/css.md`, `app/api-reference/functions/not-found.md`, `app/api-reference/file-conventions/loading.md` (status codes).
- Tailwind 4.3.3, configured in CSS with `@theme`. React 19.3.1. `cacheComponents` is on.
- Found: the folder is not a git repository, there is no `typecheck` script, and `.nvmrc` is missing (Node 26.2 is active, which `AGENTS.md` allows).

## Design

- **Principle:** one source of truth. A visual value is named once as a token, primitives use only tokens, and screens use only primitives.
- **Data:** none.
- **Flow:** `/design-system` is a static page. It calls `notFound()` unless `NODE_ENV` is `development`. The check runs during prerender, before any response starts, so production answers with a real 404.
- **Invariants:** none of the ten are touched. The page reads no user data, so it has no `requireUserId()`. When `proxy.ts` arrives, `/design-system` joins its allow list in development only.
- **Failure modes:** a missing photo shows the placeholder block. Fonts are self hosted by `next/font`, but the build needs network access the first time it downloads them.
- **Trade-offs:** a plain page over Storybook, because it adds no tooling and renders in the real app with the real fonts and CSS. We give up isolated stories and generated controls.

### Tokens (`@theme` in `app/globals.css`)

Tailwind's default colors, radii, shadows and text sizes are cleared (`--color-*: initial` and so on), so an off-system class produces nothing.

| Group | Token | Value | Used for |
|---|---|---|---|
| Color | `cream` | `#FAF6ED` | page and panels |
| | `ink` | `#0B0F1A` | text, icons, primary button |
| | `mint` | `#CDEFE4` | Pro tag, selected ratio, card icon, spacing squares |
| | `teal` | `#6ECFC0` | checkbox, status dot |
| | `yellow` | `#FFD45C` | main action, selected nav item |
| | `teal-vivid` | `#02C2B6` | logo, credits bolt, hero underline |
| | `mint-soft` | `#DAEFE1` | ghost button |
| | `mint-faint` | `#EAEFE7` | credits pill |
| | `stone` | `#EFEEE6` | Free tag |
| | `ink-muted` | `#4B515C` | captions, placeholders (7.4:1 on cream) |
| | `line` | `#D0D0CD` | quiet borders and dividers |
| | `line-strong` | `#5E636B` | panel, input and button borders |
| | `barcode` | `#AAAAA9` | barcode |
| | `danger` | `#B3261E` | errors (ours) |
| | `white` | `#FFFFFF` | tick in the checkbox |
| Font | `font-display` | Space Grotesk 300 to 700 | headings, labels, buttons, tags, nav |
| | `font-body` | Inter | everything else |
| Text | `text-hero` | 80 / 76, bold | page title (phone 48 / 46) |
| | `text-h1` | 48 / 52, bold | H1 |
| | `text-h2` | 24 / 28, semibold | H2 and panel titles |
| | `text-lead` | 20 / 28 | hero subtitle |
| | `text-body` | 16 / 24 | body, buttons, fields |
| | `text-small` | 14 / 20 | tags, captions |
| | `text-caption` | 12 / 16 | type notes |
| Tracking | `tracking-wide` | 0.2em | hero subtitle |
| Radius | `radius-xs` | 4 px | checkbox |
| | `radius-sm` | 8 px | spacing squares |
| | `radius-md` | 12 px | icon buttons, corner brackets |
| | `radius-lg` | 16 px | swatches, fields, card icon |
| | `radius-xl` | 20 px | panels, cards, photos |
| | `radius-2xl` | 28 px | header, hero photo |
| | `radius-full` | 999 px | buttons, tags, nav items |
| Spacing | 8 pt scale | 8, 16, 24, 32, 48 | gaps and padding, with 4 for fine tuning |
| Size | `control-sm`, `control-md`, `control-lg` | 32, 40, 48 px | tags; buttons, fields, icon buttons; header controls |
| Stroke | `thin`, `icon`, `bold` | 1, 1.5, 2 px | borders; large icons; corner brackets and focus ring |
| Glow | `glow-streak` | teal center fading through mint to clear, 24 × 190 px, rotated 35°, 8 px blur | the two hero streaks |
| | `glow-line` | `teal-vivid` to mint, 80 × 3 px | line under the hero links |

### Components (`components/ui/`)

| Component | Variants and content | States |
|---|---|---|
| `Button` | `primary` ink with cream text, `action` yellow, `outline`, `ghost` mint-soft; optional icon; renders a link when given `href` | rest, hover, focus, pressed, disabled, loading |
| `IconButton` | `square` (radius-md, `line`) and `round` (bell, card arrow); label required for screen readers | rest, hover, focus, pressed, disabled |
| `Pill` | `mint`, `stone`, `outline`, `quiet`, `credits`; optional icon or teal dot | static |
| `RatioPicker` | 1:1, 4:5, 16:9 as native radio buttons | rest, hover, focus, selected, disabled |
| `TextField` | leading icon, label (visually hidden in the image), `password` adds the show/hide eye | rest, hover, focus, filled, error with message, disabled |
| `Checkbox` | teal box, white tick, label | off, on, hover, focus, disabled |
| `Panel` | bordered section with an H2 title and optional light note, such as "(8PT SYSTEM)" | static |
| `ActionCard` | mint icon tile, title, text, round arrow; the whole card is one link or button | rest, hover, focus, pressed, disabled |
| `NavItem` | side nav, icon and label; `aria-current` turns it yellow | rest, hover, focus, pressed, selected |
| `TopNavLink` | STUDIO, PRICING; selected is an ink pill with cream text | rest, hover, focus, selected |
| `Photo` | rounded image, or the mint placeholder when there is no `src` | loaded, placeholder |
| `Avatar` | 56 px circle, or initials | loaded, placeholder |
| `CornerFrame` | four 2 px brackets around its children, choice of corners | static |
| `Barcode` | horizontal or vertical, drawn as SVG from a fixed pattern, hidden from screen readers | static |
| `Glow` | `streak`, `line`, decorative | static |
| `Divider` | horizontal, vertical | static |
| `Logo` | mark (circle and two leaves, SVG traced from the image) with or without "AdMuse" | static |

`components/app-header.tsx` composes the header bar from these: logo, two links, credits pill, bell, avatar and chevron. The credit count is a prop.

States we define:

- **Hover:** filled buttons shift 8% toward ink, outlined ones fill with `mint-faint`, borders go to `ink`.
- **Focus:** 2 px `ink` ring with a 2 px gap, keyboard only. Teal is too weak on cream for this (1.72:1).
- **Pressed:** scales to 0.98, or no movement when the user prefers reduced motion.
- **Disabled:** 40% opacity, no pointer.
- **Error:** `danger` border and message, linked with `aria-describedby`.

To show hover, focus and pressed side by side, three custom Tailwind variants match either the real state or a `data-show` attribute. Only the design system page sets that attribute.

### Page layout at 1440 px

24 px page margin, 24 px between panels, cream background throughout.

1. **Header bar**, 76 px high, `radius-2xl`, 1 px `line-strong` border. Logo left. STUDIO (cube) and PRICING (tag, selected) in the center. Right: teal bolt with "240 CREDITS", bell, avatar, chevron.
2. **Hero**, 260 px high, no border, brackets at all four corners. Left: "DESIGN / SYSTEM" at `text-hero`, below it "THE VISUAL LANGUAGE OF ADMUSE", with a faint 1 px circle and diagonal line behind and one glow streak on each side. Center right: portrait, 446 × 247. Right: four links, `glow-line` below them, vertical barcode at the edge.
3. **Color palette** (575 px) and **Typography** (the rest). Five swatches, 94 × 80, with name and hex; only cream has a border. Typography has three columns split by vertical dividers: a large "Aa"; "Space Grotesk (Display)" and "Inter (Body)" with their notes; H1 HEADLINE "48 / Bold", H2 SUBHEAD "24 / Semibold", Body Text "16 / Regular".
4. **Buttons, Pills / Tags, Form elements, Cards / Containers**, widths about 387, 304, 312, 314.
   - Buttons, two columns: PRIMARY (sparkles), ACTION (bolt), SECONDARY, EXPORT (download), GHOST, ADD (plus).
   - Pills, three rows: PRO (bolt), FREE, NEW; AI ENHANCED (dot), GENERATED (cube); 1:1 selected, 4:5, 16:9.
   - Form: "Email address" (mail), a filled password (lock, eye), "Remember me" checked.
   - Card: "Generate Ad", "Create product ads with AI.", image icon, arrow.
5. **Image styles, Navigation, Other elements, Spacing (8PT SYSTEM)**, widths about 400, 276, 326, 322.
   - Images: perfume, lily, fabric, 136 px high.
   - Navigation: Home (selected), Plan & Billing, Preferences, Sign Out.
   - Other: upload, download, edit, delete and like buttons; divider; corner brackets; barcode.
   - Spacing: five mint squares sitting on one baseline, labelled 8, 16, 24, 32, 48.
6. **Below the image's content:** a States section with every component in every state, and a Tokens section listing the derived colors, radii, text sizes, strokes and glows by name.

### Phone layout at 390 px (ours, because the design is desktop only)

- 16 px margins, one column, panels in the same order.
- Header keeps logo, credits, bell and avatar. STUDIO and PRICING move to a second row inside the bar.
- Hero stacks title, portrait (full width), then links in two columns. The vertical barcode and the circle are hidden, and one glow stays.
- Swatches wrap three and two. Typography columns stack with horizontal dividers.
- Buttons keep two columns. Touch targets are at least 44 px high, up from 40 on desktop.

### Photos to provide

Put these in `public/design-system/`. The page picks each one up by name on refresh. Sizes are twice the drawn size, for sharp screens.

| File | Size | Subject |
|---|---|---|
| `portrait.jpg` | 900 × 500 | woman with visor |
| `avatar.jpg` | 160 × 160 | same portrait, cropped to the face |
| `perfume.jpg` | 270 × 280 | Lumière bottle |
| `lily.jpg` | 230 × 280 | white lily |
| `fabric.jpg` | 200 × 280 | white fabric |

## Cost

0 generations. No Cloudinary calls.

## Steps

- [x] 1. Install `lucide-react@1.96.0` and add the `typecheck` script. (check: `npm ls lucide-react`, typecheck passes)
- [x] 2. Fonts in `app/layout.tsx`, tokens in `app/globals.css`, app title "AdMuse". (check: build passes, and computed fonts and colors in the browser match the table)
- [x] 3. Static primitives: Logo, Pill, Panel, Photo, Avatar, CornerFrame, Barcode, Glow, Divider. (check: lint, typecheck)
- [x] 4. Interactive primitives: Button, IconButton, RatioPicker, TextField, Checkbox, ActionCard, NavItem, TopNavLink, then the header. (check: lint, typecheck)
- [x] 5. `/design-system`, the part that mirrors the image. (check: screenshot at 1440 px beside the image)
- [x] 6. States and Tokens sections, and the phone layout. (check: screenshot at 390 px, no sideways scroll)
- [x] 7. Compare, list the differences, fix, repeat. (check: only accepted differences are left)
- [x] 8. Prove the page is missing in production, then close out. (check: `next start` returns 404)

## Files

- Create: `app/design-system/page.tsx` and its sections in `app/design-system/_components/`, the 17 primitives in `components/ui/`, `components/app-header.tsx`, `public/design-system/` (for the photos).
- Change: `app/globals.css`, `app/layout.tsx`, `package.json`, `package-lock.json`. `app/page.tsx` only if clearing the default tokens breaks the starter page, and then only its classes.

## Acceptance criteria

- WHEN `/design-system` is opened in development at 1440 px THE APP SHALL show every element of the image in the same order, layout and copy, apart from the accepted differences.
- WHEN it is opened at 390 px THE APP SHALL show everything in one column with no sideways scroll.
- WHEN the app runs from a production build THE APP SHALL answer `/design-system` with status 404.
- WHEN a user moves by keyboard THE APP SHALL show a visible focus ring on every control, in reading order.
- WHEN the eye is pressed THE APP SHALL show or hide the password and announce the new state.
- WHEN a photo file is missing THE APP SHALL show the placeholder block at the same size.

## Verification

- `npm run lint`, `npm run typecheck`, `npm run build`.
- `npm run build && npm run start`, then `curl -s -o /dev/null -w "%{http_code}" localhost:3000/design-system` prints 404.
- Screenshots at 1440 px and 390 px, compared with the image.
- **Proof of the principle:** a search for hex codes, `rgb(` and arbitrary color, font or radius classes in `app/` and `components/` finds them only in `app/globals.css`. Then change `--color-yellow` once, confirm that the action button, selected nav item and swatch all change, and change it back.
- Keyboard walk through the page, plus browser console free of errors.

## Risks and open questions

- The white tick on teal has low contrast (1.85:1). It is built as drawn, and the checked state is also exposed to screen readers. An ink tick would be 10.34:1.
- Side by side comparison stays weaker until the photos arrive.

## Result

Shipped as planned: tokens, 17 primitives, the header, and `/design-system`, which answers 404 in production.

Differences from the plan:

- Added tokens the measurements called for: an 8 px radius (`radius-sm`, so the larger names moved up one step), `text-lead` for the hero subtitle, a 1.5 px icon stroke, hover shades, and the `wide` breakpoint (1416 px) where the full desktop layout starts. `tracking-wide` became 0.2em.
- Between 390 and 1440 px the hero first ran off the page, so widths of 768, 1024, 1280 and 1400 px were checked too.
- `app/chats/[chatId]/page.tsx` was an empty file that broke typecheck and build. With the user's approval it now returns a 404 until the chat feature is built.
- `app/page.tsx` moved from the starter's colors to our tokens.
- Work was committed at the end in three commits, not after each step.

Remaining differences from the image: Space Grotesk letterforms, printed hex colors, H1 at a true 48 px (its row is 26 px taller), unmarked zeros (the marked zero had no effect with the loaded font), lucide's icon shapes, no tiny digits beside the vertical barcode, and mint blocks until the photos arrive.

One pass prompt: "Build the design system from admuse-design-system.png at /design-system, development only. Use Space Grotesk, Inter, the printed hex codes and lucide-react, leave mint blocks for photos, and check every width from 390 to 1440 px."

## What we learned

A design system is one source of truth: change the yellow token once and the button, the nav item and the swatch all change. A design image can disagree with its own labels, so decide early which one wins. Checking only the two target widths hides breakage in between.
