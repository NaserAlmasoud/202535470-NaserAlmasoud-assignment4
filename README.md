# Personal Portfolio – Assignment 4

My personal portfolio web application, built with plain HTML, CSS and JavaScript (no frameworks, no build step). Assignment 4 is the final, polished version of the site I built in [Assignment 1](https://github.com/NaserAlmasoud/202535470-NaserAlmasoud-assignment1), [Assignment 2](https://github.com/NaserAlmasoud/202535470-NaserAlmasoud-assignment2) and [Assignment 3](https://github.com/NaserAlmasoud/202535470-NaserAlmasoud-assignment3). It shows who I am, my projects, my latest GitHub repositories and my live competitive-programming record, and it keeps working when the network does not.

**Live site:** https://naseralmasoud.github.io/202535470-NaserAlmasoud-assignment4/

**Lighthouse (local test):** Performance 99 · Accessibility 100 · Best Practices 96 · SEO 100

## Features

| Area | Feature |
|---|---|
| About | Time-of-day greeting with the visitor's saved name (asked in a small inline form), social links |
| Projects | Filter by area and level, then sort (newest, oldest, A–Z) |
| GitHub | My 6 latest public repositories, loaded live from the GitHub API |
| Codeforces | Live rating and rank, plus an **interactive rating-history chart** (hover or arrow keys for each contest, or view it as a table) |
| Contact | Form with live validation; **Send** is enabled only when every field is valid |
| Navigation | Highlights the section you are reading; mobile menu; skip link |
| Preferences | Light/dark mode, visitor name and hidden sections are remembered between visits |
| Reliability | 8-second timeout on API calls, last good data shown if an API fails, offline banner with automatic refresh when back online |
| Performance | ~125 KB for all the site's own files, inline SVG icons instead of an icon library, WebP image, deferred script |

### What's new in Assignment 4

| Guideline | What I did |
|---|---|
| Professional quality | Active nav link while scrolling, inline name form instead of the browser `prompt()`, fuller footer, favicon and link-preview tags |
| Errors handled gracefully | Timeout, saved data, offline notice (see [technical documentation §9](docs/technical-documentation.md#9-error-handling-and-user-feedback)) |
| Innovation | Codeforces rating-history chart drawn as SVG without a chart library, keyboard accessible, with a table view |
| Performance | Replaced Font Awesome (~375 KB) with 9 inline SVG icons; removed unused CSS and an unused font |
| Deployment | Published on GitHub Pages |

## Tech stack

- HTML5, CSS3 (custom properties, Grid, Flexbox, media queries)
- Vanilla JavaScript (ES2022): `fetch` + `AbortController`, `async/await`, `localStorage`, `IntersectionObserver`, SVG DOM
- [GitHub REST API](https://docs.github.com/en/rest/repos/repos#list-repositories-for-a-user) and [Codeforces API](https://codeforces.com/apiHelp) (`user.info`, `user.rating`), both public, no key needed
- Self-hosted Manrope / Source Serif 4 fonts; icons from [Font Awesome Free](https://fontawesome.com/license/free) (CC BY 4.0) as an inline SVG sprite

## Project structure

```
.
├── README.md
├── index.html                  # Page markup, icon sprite, theme script in <head>
├── css/
│   ├── theme.css               # Dark palette, fonts, base element styles
│   ├── styles.css              # Light palette, layout, components, chart, animations, breakpoints
│   └── fonts/                  # Manrope + Source Serif 4 (WOFF2)
├── js/
│   └── script.js               # All interactivity, one function per feature
├── assets/
│   └── images/profile.webp     # Portrait
├── docs/
│   ├── ai-usage-report.md      # How AI tools were used (usage log + declaration)
│   └── technical-documentation.md
├── presentation/
│   ├── slides.pdf              # Presentation slides
│   ├── script.md               # Timed speaking notes for the video
│   └── demo-video.mp4          # 5–7 minute video presentation
├── .nojekyll                   # Tells GitHub Pages to serve the files as they are
└── .gitignore
```

## Run locally

No installation or build step. You need a web browser, and an internet connection for the live API data.

1. Clone the repository:
   ```bash
   git clone https://github.com/NaserAlmasoud/202535470-NaserAlmasoud-assignment4.git
   cd 202535470-NaserAlmasoud-assignment4
   ```
2. Open the site with **one** of these options:
   - **Simplest:** double-click `index.html`.
   - **VS Code:** install the *Live Server* extension, right-click `index.html` → **Open with Live Server**.
   - **Python:** run `python -m http.server 8000` and visit http://localhost:8000.
3. After pulling changes, hard-refresh with **Ctrl+Shift+R** (Windows/Linux) or **Cmd+Shift+R** (Mac).

## User guide

- **Theme:** click the half-circle icon in the top bar to switch light/dark. Your choice is remembered; on a first visit the site follows your device setting.
- **Your name:** click **What's your name?** under the greeting, type it and press **Save** (or Enter). Click **Not you?** to change it; save an empty box to forget it. **Escape** or **Cancel** closes the box.
- **Navigation:** the top bar highlights the section you are reading. On a phone, open the menu with the two-line button; **Escape** closes it.
- **Projects:** pick an area (**All / AI / Data Science / Web Dev**), a level and a sort order. They combine, e.g. *Web Dev + Beginner + Oldest first*.
- **Rating chart:** hover over the chart (or tap it on a phone) to see the rating, change, contest name, date and rank. With a keyboard, press **Tab** to focus the chart and use **← / →**. Open **Show as a table** for the full list.
- **Hide/Show:** collapse Skills or Competitive Programming; they stay that way on your next visit.
- **When something fails:** if GitHub or Codeforces cannot be reached, the site shows the last data it saved (with the date) or a message with **Try again**. If you go offline, a banner appears and the live sections refresh by themselves when you are back online.
- **Contact form:** **Send message** turns on only when the name, email and message are valid; errors appear when you leave a field. There is no backend, so nothing is emailed.

> To reset saved preferences and data, clear the site's data in your browser (or run `localStorage.clear()` in the console).

## Deployment (GitHub Pages)

1. In the repository, go to **Settings → Pages**.
2. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
3. After about a minute the site is live at https://naseralmasoud.github.io/202535470-NaserAlmasoud-assignment4/.

## AI use summary

I used **Claude Code** for this assignment. It read the Assignment 4 guidelines, proposed a step-by-step plan, and built each step (polish, error handling, rating chart, performance, deployment prep, documentation). It tested each step in a headless browser and explained the code after every commit. I chose the plan and the innovation feature (the rating chart), and I reviewed the explanations and checked the live site myself. Every AI-assisted commit is marked `Assisted-by: Claude (Claude Code)`. Full details, the usage log and my declaration are in [docs/ai-usage-report.md](docs/ai-usage-report.md).

## Documentation

- [Technical documentation](docs/technical-documentation.md)
- [AI usage report](docs/ai-usage-report.md)

## Credits

- Icons: [Font Awesome Free 6.5.2](https://fontawesome.com/license/free), CC BY 4.0
- Fonts: Manrope and Source Serif 4, SIL Open Font License

## Author

**Naser Almasoud**, Student ID `202535470`
