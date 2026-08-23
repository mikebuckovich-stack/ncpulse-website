# NC-Pulse — Landing Page

Pre-launch landing page for NC-Pulse, North Carolina's ecosystem intelligence platform, by VisionToVenture. Hosted on Vercel, deployed automatically from this repository.

---

## How to make a content edit

Every change you push to the `main` branch goes live automatically, usually within 30–60 seconds. There is nothing to build, upload, or "publish."

Right in your browser:

1. Click **`index.html`** in the file list above.
2. Click the **pencil icon** (top right of the file view).
3. Find your text and change it.
4. Scroll to the bottom, type a short note in the **Commit changes** box (e.g. `Update timeline dates`), and click **Commit changes**.
5. Wait about a minute, then reload the live site.

To undo a bad edit: open the **Commits** tab, click the commit, and hit **Revert**.

---

## Where things live

`index.html` is the whole page, about 345 lines. Each section is marked with a comment banner, so searching the file for the section name jumps you straight to it.

| Search for | What it controls |
| --- | --- |
| `── NAV ──` | Top bar, logo, links out to visiontoventure.org |
| `── HERO ──` | Main headline, the first waitlist form, hero photo |
| `── STATS BAR ──` | The "100 ESOs / 900 Small Businesses" figures |
| `── WHAT IS NC-PULSE ──` | The explainer, plus the Problem / Solution / Difference cards |
| `── THREE PILLARS ──` | Resource Discovery, Ecosystem Coordination, Impact Intelligence |
| `── FOR WHOM ──` | The four audience cards |
| `── TIMELINE ──` | The five launch phases |
| `── BOTTOM CTA ──` | Community photos and the second waitlist form |
| `── FOOTER ──` | Footer links and contact address |

Other things you may want to change:

- **Page title** — line 5 of `index.html`, the `<title>` tag. Shows in the browser tab and in Google results.
- **Contact email** — search for `community@visiontoventure.org`.
- **Outbound links** — search for `visiontoventure.org` to find them all (the nav logo, two footer links, and the contact address).

---

## The other files

- **`styles.css`** — all colors, spacing, and layout. Design tokens (`--blue-500`, `--gray-700`, `--radius-lg`, and so on) are defined at the top under `:root`, so changing a brand color in one place updates the whole page.
- **`fonts.css`** — nothing but `@font-face` declarations. You will never need to edit this.
- **`app.js`** — the small amount of JavaScript: the scroll behavior of the nav, the animated hero background, and the waitlist form handlers.
- **`assets/`** — `logo.png`, `hero.jpg`, and the two community photos. To swap a photo, upload a new file under the **same filename** and it replaces the old one.
- **`assets/fonts/`** — Bruno Ace, Manrope, and Space Mono, self-hosted as `.woff2`. Self-hosting means the page renders its real typefaces immediately and makes no third-party requests.

---

## Rules of thumb

**Safe to change:** anything between `>` and `<`.

```html
<h2 class="section-heading">Intelligence that activates ecosystems.</h2>
```

**Leave alone:** anything inside angle brackets — `class="..."`, `id="..."`, `href="..."`, `style="..."`.

**Keep tags in pairs.** If a line opens with `<p>` it must close with `</p>`.

**Special characters.** Write `&amp;` instead of a bare `&`.

---

## Known issues

Three things carried over from the original build. None of them break the page, and all are worth fixing before the page is promoted widely.

**1. The waitlist forms do not collect anything.** Both signup forms — hero and bottom CTA — call `handleHeroSignup` / `handleCtaSignup` in `app.js`, which hide the form and show "You're on the list." The email address the visitor typed is discarded. Nothing is stored, sent, or emailed. Connecting these to a real destination (a form service, a Google Sheet, an email inbox) is a prerequisite for using this page to build a waitlist.

**2. No meta description, social preview, or favicon.** The `<head>` has only a charset and viewport tag. Shared in Slack, LinkedIn, or iMessage, the page shows a bare URL with no title card, description, or image. Adding a `<meta name="description">`, Open Graph tags, and a favicon is a ten-line change.

**3. The page scrolls sideways on phones.** At a 390px viewport the document is 539px wide. Two causes: the `── WHAT IS NC-PULSE ──` section sets `grid-template-columns: 1fr 1fr` as an *inline* style, which no media query in `styles.css` can override, so it never collapses to one column; and the decorative logo watermarks in `── FOR WHOM ──` and `── BOTTOM CTA ──` are fixed at 420px and 520px wide with no `overflow: hidden` on their sections.

---

## Deployment

| | |
| --- | --- |
| Host | Vercel |
| Production branch | `main` |
| Build step | none — static files served as-is |
| Deploy trigger | every push to `main` |

A failed deploy leaves the previous version live, so the site does not go down while you experiment.

---

Built by VisionToVenture. Winston-Salem, North Carolina.
