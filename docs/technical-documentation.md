# Technical Documentation

## 1. Overview

A single-page static website with no server, database or build step, deployed on GitHub Pages. The browser loads `index.html`, which links two stylesheets (`css/theme.css`, then `css/styles.css`) and one deferred script (`js/script.js`). Icons are an inline SVG sprite in `index.html`. Besides the site's own files (about 125 KB in total), the only network requests are three calls to two public APIs: GitHub and Codeforces.

| Assignment 4 guideline | Implementation |
|---|---|
| Complete, deployed application | All Assignment 1–3 features, published on GitHub Pages (`.nojekyll`, favicon, link-preview tags) |
| Professional quality | Active nav link (`setupActiveNav`), inline name form (`setupVisitorName`), footer, Lighthouse 99 / 100 / 96 / 100 |
| Errors handled gracefully | `fetchJSON` with timeout, saved last-good data, offline banner (section 9) |
| Performance | Inline SVG icons instead of Font Awesome, unused CSS and font removed (section 8) |
| Innovation | Codeforces rating-history chart drawn as SVG with no library (section 5.3) |

## 2. Page structure (`index.html`)

| Element | Purpose |
|---|---|
| `<head>` | Meta description, favicon (inline SVG `data:` URL), Open Graph tags, and a script that applies the saved theme before the page is drawn (section 6.1) |
| Hidden `<svg>` sprite | 9 `<symbol>` icons used with `<svg class="icon"><use href="#i-…"></use></svg>` |
| `#offlineBanner` | Fixed message shown while the browser is offline |
| `<header>` / `<nav>` | Section links (the current one is highlighted), theme button, mobile menu button |
| `#about` | Greeting, **What's your name?** button and its inline `#nameForm`, profile image, social links |
| `#skills` | Skills list, with a **Hide/Show** button |
| `#projects` | Category buttons, level and sort `<select>`s, and an empty `#projectGrid` that JavaScript fills |
| `#github` | `#ghList` (filled by JavaScript), a `#ghNote` for saved data, and a hidden `#ghError` box with **Try again** |
| `#codeforces` | Panel with three states (`#cfLoading`, `#cfError`, `#cfContent`), then the `#cfChart` figure (SVG, tooltip, table view) |
| `#contact` | Form with an error line under each field, a message counter, a disabled **Send** button and a `#formStatus` message |
| `<footer>` | Copyright with the current year, time-on-site timer, social links, "Back to top" |

Accessibility: filter buttons use `aria-pressed`; Hide/Show and the name button use `aria-expanded`; the current nav link has `aria-current="location"`; the chart has `role="img"`, an `aria-label` that states the latest rating, keyboard support and a table alternative; loading messages use `role="status"`, error boxes `role="alert"`; form errors use `aria-live="polite"` and `aria-invalid`; all icons are `aria-hidden` and their links have `aria-label`s.

## 3. Styling

- **`css/theme.css`** defines the dark palette as CSS variables on `:root`, spacing and radius tokens, the self-hosted fonts and base element styles. In Assignment 4 it was cut from 9.4 KB to 3.4 KB by removing rules the site never uses.
- **`css/styles.css`** holds the layout and components, plus a `[data-theme="light"]` block that overrides the same variables. Because every component uses variables (`var(--bg)`, `var(--ink)` …), switching theme is one attribute change on `<html>`. The chart uses the same variables, so it follows the theme with no extra code.
- **Icons:** `.icon { width: 1em; height: 1em; fill: currentColor; }` makes SVG icons size and colour themselves like text, exactly like the icon font did.
- **Grid** is used for the About section, project cards, GitHub cards and Codeforces tiles; **Flexbox** for the nav, filters, name form and footer.
- Class names follow a light BEM style (`block__element--modifier`); state classes start with `is-` (`is-active`, `is-open`, `is-invalid`, `is-visible`, `is-collapsed`, `is-left`).

| Width | Changes |
|---|---|
| > 900px | 3 project columns, 4 Codeforces tiles, 240px-tall chart |
| ≤ 900px | 2 project columns, Codeforces tiles in a 2×2 grid |
| ≤ 680px | 1 column, hamburger menu, smaller photo above the text |
| < 480px (chart width) | Chart drawn 200px tall |

## 4. JavaScript (`js/script.js`)

One function per feature; all are started from a single `DOMContentLoaded` listener.

| Function | What it does |
|---|---|
| `setGreeting()` | "Good morning / afternoon / evening" from the visitor's clock, plus their saved name |
| `setupVisitorName()` | Shows the inline name form, saves or forgets the name |
| `setupMobileNav()` | Opens/closes the mobile menu |
| `setupProjects()` | Filters, sorts and renders project cards |
| `fetchJSON(url)` | Shared fetch with an 8-second timeout and HTTP status check |
| `saveCache()` / `readCache()` / `showCacheNote()` | Save the last good API data, read it back safely, show the "saved data from …" note |
| `loadCodeforces()` / `renderCodeforces()` | Codeforces stats with loading/error/saved-data states |
| `loadGitHub()` / `renderGitHub()` | Latest GitHub repositories with error/saved-data states |
| `setupOfflineNotice()` | Offline banner; reloads the live sections when back online |
| `loadRatingHistory()` / `drawRatingChart()` / `setupChartResize()` | Rating-history chart (section 5.3) |
| `setupContactForm()` | Field rules, error messages, counter, **Send** enabled only when valid |
| `setupReveal()` | Fades sections in as they scroll into view |
| `startVisitTimer()` | Time-on-site counter |
| `setupThemeToggle()` | Switches and saves light/dark mode |
| `setupSectionToggles()` | Hides/shows sections and saves the choice |
| `setupActiveNav()` | Highlights the nav link of the section on screen |

## 5. APIs

All three calls go through `fetchJSON`:

```js
async function fetchJSON(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000); // give up after 8 s
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`HTTP ${response.status}`); // 403 rate limit, 404, 500…
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}
```

- `fetch` only rejects on network errors, so `response.ok` is checked to also treat HTTP errors as failures.
- Without a timeout a hanging server would leave the spinner forever; `abort()` turns it into a normal error after 8 seconds.

### 5.1 GitHub REST API

- **Endpoint:** `GET https://api.github.com/users/NaserAlmasoud/repos?sort=updated&per_page=6` (public, no key; 60 requests per hour per visitor IP).
- **Fields kept:** `name`, `html_url`, `description`, `language`, `stargazers_count`. Only these are saved, so the cached copy stays small.
- Missing values get fallbacks: `repo.description || "No description yet."`, `repo.language || "Code"`.
- `innerHTML` is acceptable here because the repositories are my own; text typed by visitors is never inserted as HTML.

### 5.2 Codeforces `user.info`

- **Endpoint:** `GET https://codeforces.com/api/user.info?handles=Naser_md`.
- Codeforces also reports errors inside the JSON (`status !== "OK"`), which is checked too. Values are inserted with `textContent`.

### 5.3 Codeforces `user.rating` and the rating chart

- **Endpoint:** `GET https://codeforces.com/api/user.rating?handle=Naser_md`. Each item is one rated contest; the site keeps `contestName`, `rank`, `newRating` and `ratingUpdateTimeSeconds` (converted to milliseconds).
- **Drawing (no library):** `drawRatingChart()` builds SVG elements with `document.createElementNS`.
  1. **Scales:** `x(t)` maps a date to a pixel between the left and right padding; `y(r)` maps a rating between `yMin` and `yMax`, which are rounded outward to multiples of 100 so grid lines land on round numbers.
  2. **Marks:** horizontal grid lines with rating labels, the first and last dates, a 2px `polyline` through all contests, a dot per contest (only when there are 40 or fewer, so dense histories stay readable), and a direct label on the latest rating.
  3. **Hover:** on `pointermove`, the contest whose `x` is nearest the pointer is found, and a dashed crosshair, a larger dot and the tooltip move there. The tooltip shows the rating, the change from the previous contest, the contest name, date and rank, and flips to the left near the right edge.
  4. **Keyboard:** the SVG has `tabindex="0"`; on focus the tooltip opens, and **← / →** move between contests.
  5. **Table view:** the same data, newest first, inside `<details>`, for screen readers and anyone who prefers numbers.
- **Safety:** contest names come from the API, so they are inserted with `textContent`, never `innerHTML`.
- **Responsive:** the chart is drawn at the container's real pixel width (not scaled with `viewBox`), so 12px text stays 12px on a phone. `setupChartResize()` redraws it 150 ms after the window stops resizing, using the data kept in `ratingHistory`.
- **States:** "Loading rating history…", "No rated contests yet.", an error message, or saved data if the call fails.

## 6. State management

All state is kept in `localStorage`, so it survives reloads and new visits on the same browser.

| Key | Values | Set by | Read when |
|---|---|---|---|
| `theme` | `"light"` / `"dark"` | Theme button | In `<head>`, before the page is drawn |
| `visitorName` | the name, or removed | Name form | `setGreeting()` on load and after a change |
| `hide-skills`, `hide-codeforces` | `"true"` / `"false"` | Hide/Show buttons | `setupSectionToggles()` on load |
| `cache-gh`, `cache-cf`, `cache-cf-history` | `{ data, savedAt }` as JSON | Each successful API call | When the next call to that API fails |

### 6.1 Light/dark mode

```html
<script>
  document.documentElement.dataset.theme = localStorage.getItem("theme")
    || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
</script>
```

- This tiny script is in `<head>` instead of `script.js` so the right colours apply **before** the first paint; otherwise light-mode users would see a dark flash.
- With no saved choice, the device setting (`prefers-color-scheme`) is used.
- The button flips `data-theme` between `dark` and `light` and saves it.

### 6.2 Visitor name

- The **What's your name?** button hides itself and shows a small form (`showForm(true)`), with the saved name filled in and the cursor in the box.
- **Save** (or Enter) stores the trimmed name; an empty box removes it. **Cancel** or **Escape** closes the form without changes and returns focus to the button.
- `setGreeting()` builds the greeting from the time and the name, changes the button to **Not you?**, and fills the contact form's name field.

### 6.3 Show/hide sections

- Each `.section-toggle` button finds its section with `closest("section")` and uses the key `hide-<section id>`.
- One `apply(hidden)` function updates the class, button text, `aria-expanded` and storage, so the saved state and the page can never disagree.
- The code is generic: adding the button to any other section works without new JavaScript.

## 7. Application logic

### 7.1 Filter + sort projects

Each project in the `PROJECTS` array has `title`, `category`, `level`, `date` (`"YYYY-MM"`), `tech`, `description` and an optional `sample` flag.

```js
const SORTS = {
  newest: (a, b) => b.date.localeCompare(a.date),
  oldest: (a, b) => a.date.localeCompare(b.date),
  az: (a, b) => a.title.localeCompare(b.title),
};

const visible = PROJECTS
  .filter((p) => (filter === "all" || p.category === filter) && (level === "all" || p.level === level))
  .sort(SORTS[sortSelect.value]);
```

1. **Filter:** a project must match **both** the category button and the level select.
2. **Sort:** the chosen comparison function from `SORTS` is used. Because dates are written `YYYY-MM`, comparing them as text gives the correct date order.
3. **Render:** if nothing matches, "No projects match these choices." is shown; otherwise the cards are built in one `innerHTML` update.

Using a lookup object (`SORTS`) instead of an `if/else` chain keeps each rule in one place and makes adding a new sort option a one-line change.

### 7.2 Contact form

| Field | Rule |
|---|---|
| Name | At least 2 characters |
| Email | Matches `text@text.text` |
| Message | At least 10 characters (max 500, enforced by `maxlength`) |

1. **While typing** (`input` event): the counter updates, and **Send** is enabled only if every rule returns no error.
2. **On leaving a field** (`blur`): that field's error message is shown.
3. **On submit:** all fields are checked again (in case the button was enabled by another route), errors are shown together, and focus moves to the first invalid field. On success, a confirmation appears, the form resets, and **Send** is disabled again.

The same `rules` object drives all three steps, so a rule is never written twice.

### 7.3 Time on site

`setInterval` adds one second each tick and shows it as `m:ss` (`padStart(2, "0")` turns `5` into `05`).

### 7.4 Active nav link

On every scroll (`{ passive: true }`, so scrolling is never delayed), `setupActiveNav()` finds the last section whose top has passed 40% of the screen height. At the very bottom of the page the last section can never reach that line, so it is chosen directly. The matching link gets `aria-current="location"`, which the CSS highlights.

## 8. Performance

| Change | Result |
|---|---|
| Font Awesome (CDN CSS + 2 icon fonts) replaced with an inline sprite of the 9 icons used | ~375 KB and a third-party server removed |
| Unused rules removed from `theme.css` (Arabic, cards, tags, type classes) and `styles.css` | 9.4 KB → 3.4 KB |
| Unused italic font deleted | 20 KB less in the repository |
| Rating chart drawn as hand-made SVG instead of a chart library | No extra download |
| Portrait as a 560×560 WebP with `width`/`height` | 12 KB, no layout shift |
| `<script src="js/script.js" defer>` | HTML is drawn without waiting for the script |
| Scroll handlers use `{ passive: true }`; resize redraw is debounced (150 ms) | Smooth scrolling and resizing |

Also kept from earlier assignments: no frameworks, self-hosted WOFF2 fonts with `font-display: swap`, project covers made with CSS gradients instead of images, `IntersectionObserver` for the fade-in, and animations that only use `opacity` and `transform`.

**Lighthouse** (Lighthouse 12, local server, desktop Chromium):

| Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|
| 99 | 100 | 96 | 100 |

LCP 1.8 s, CLS 0, TBT 50 ms. The Best Practices point lost was console errors caused by the test machine blocking the two APIs. Text compression and caching are handled by GitHub Pages on the live site.

## 9. Error handling and user feedback

| Situation | What the user sees |
|---|---|
| Data loading | "Loading repositories…", a spinner for Codeforces, "Loading rating history…" |
| API slow | After 8 seconds the request is cancelled and treated as a failure |
| API fails, saved data exists | The saved data, with "Couldn't refresh, so this is saved data from 28 Nov, 21:05." |
| API fails, nothing saved | A friendly message and **Try again** (Codeforces also links to the profile) |
| Browser goes offline | Banner: "You're offline. Live sections will refresh when the connection is back." |
| Connection comes back | Banner hides; GitHub, Codeforces and the chart reload automatically |
| No rated contests | "No rated contests yet." |
| Saved data damaged | `readCache` catches the `JSON.parse` error and behaves as if nothing was saved |
| No project matches the filters | "No projects match these choices." |
| Form field invalid | Red outline and a message explaining the fix |
| Form not complete | **Send** stays disabled |
| Form sent | Green confirmation explaining nothing was actually emailed |
| JavaScript turned off | "Turn on JavaScript to see the project list." |

## 10. Browser compatibility

Everything used (`fetch`, `AbortController`, `async/await`, optional chaining `?.`, `Array.prototype.at`, `localStorage`, `IntersectionObserver`, SVG `<use>`, CSS Grid, custom properties, `:not()` with a selector list, WebP) is supported by current Chrome, Edge, Firefox and Safari (Safari 15.4 or newer).

| Browser | Desktop | Mobile |
|---|---|---|
| Chrome / Chromium | ✅ (headless, tested at 320, 375, 768, 1024 and 1440px) | ✅ (headless, phone widths) |
| Edge | Not tested | – |
| Firefox | Not tested | – |
| Safari | Not tested | Not tested |

**Live site:** the deployed GitHub Pages version (https://naseralmasoud.github.io/202535470-NaserAlmasoud-assignment4/) was checked by me and every feature works, including the live GitHub and Codeforces data and the rating chart.

## 11. Testing checklist

Tested in headless Chromium, with the APIs replaced by fake responses where needed:

- [x] Name form: opens with focus in the box, Save / Enter / empty / Cancel / Escape all behave correctly
- [x] Active nav link is correct for every section, including Contact at the bottom
- [x] APIs succeed → data shown and saved; fail with saved data → saved data + note; fail without → error + **Try again**
- [x] A request that never answers turns into an error after 8 seconds
- [x] Offline banner appears and hides; data reloads when back online
- [x] Chart: tooltip on hover and with arrow keys, table rows match, light and dark themes, 375px phone, redraw on resize, empty and error states
- [x] No horizontal scrolling and no JavaScript errors at 320, 375, 768, 1024 and 1440px
- [x] Lighthouse report run (section 8)
- [x] Live GitHub Pages site checked: every feature works with the real APIs
- [ ] Checked in Firefox, Safari and on a real phone

## 12. Challenges and future work

| Challenge | Status |
|---|---|
| The last section never became "active" in the nav because the page cannot scroll it up to the trigger line | Resolved: the bottom of the page is detected and the last section is chosen |
| Chart text shrank to ~6px on phones when the SVG was scaled with `viewBox` | Resolved: the chart is drawn at its real width and redrawn on resize |
| Icon library was the heaviest download and a single point of failure | Resolved: inline SVG sprite |
| Contact form has no backend, so messages are not sent | Not implemented: needs a service such as Formspree |
| Five projects are still sample entries | Planned: replace with real projects and links |
| Chart could show rank colours (Codeforces bands) and zoom | Planned for future work |
