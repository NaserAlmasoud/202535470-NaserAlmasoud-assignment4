# AI Usage Report – Assignment 4

> **Before submitting:** fill in every **TODO**, make sure each line describes what you actually did, and sign the declaration at the end.

## 1. Tools used & use cases

| Tool | How I used it |
|---|---|
| **Claude Code** (claude.ai/code) | Read the Assignment 4 guidelines and my Assignment 3 repository, then proposed an 8-step plan mapped to the guidelines and rubric. Copied my Assignment 3 site in as the starting point. Built each step (polish, error handling, rating chart, performance, deployment prep, documentation, presentation draft), tested it in a headless browser (including fake API failures, offline mode, phone widths and a Lighthouse run), committed it, explained the code in the chat, then pushed. |

**TODO:** confirm I did not use any other AI tools, or add a row for each one (including any AI used for the slides, script, voice-over or video editing).

## 2. Usage log

| ID | Tool (model) | Date | Purpose | Files affected | What I changed and how I verified it |
|---|---|---|---|---|---|
| C01 | Claude Code (**TODO:** model shown in the session) | 2026-11-28 | Read the guidelines, plan Assignment 4, build every step, write documentation and the presentation draft | `index.html`, `css/*`, `js/script.js`, `README.md`, `docs/*`, `presentation/*`, `.nojekyll` | Asked it to read the Assignment 3 chat and "do the same here". Approved the 8-step plan and chose the innovation feature myself (option b, the Codeforces rating chart, over a command palette or a "Now learning" section). Reviewed step 1 before allowing commits, then asked for each step to be committed, explained in the chat, then pushed. **TODO:** add what you checked on the live site and anything you changed yourself. |
| A01 | Claude Code | 2026-11-28 | Step 1: active nav link, inline name form, footer | `index.html`, `css/styles.css`, `js/script.js` | Its first version of the active link used `IntersectionObserver` and never highlighted Contact; it found this in testing and switched to a scroll check before the commit. Shortened the name placeholder after the phone screenshot. Commit `4314d99`. |
| A02 | Claude Code | 2026-11-28 | Step 2: timeout, saved data, offline banner | same | Tested with fake success, failure, timeout and offline. Commit `379d39e`. |
| A03 | Claude Code | 2026-11-28 | Step 3: Codeforces rating-history chart | same | First draft scaled the SVG with `viewBox`, which made text tiny on phones, and its resize handler kept old data; both were fixed before the commit. Checked light, dark and phone screenshots. Commit `59665ab`. |
| A04 | Claude Code | 2026-11-28 | Step 5: inline SVG icons, remove unused CSS and font | `index.html`, `css/*`, `js/script.js` | Tested at 5 widths with no horizontal scroll or errors. Commit `67ea0e5`. |
| A05 | Claude Code | 2026-11-28 | Step 6: favicon, share tags, `.nojekyll`; Lighthouse fix for the logo label | `index.html`, `.nojekyll` | Lighthouse: 99 / 100 / 96 / 100. Commits `6abf974`, `d6c5095`. |
| A06 | Claude Code | 2026-11-28 | Step 7: README, technical documentation, this report | `README.md`, `docs/*` | **TODO:** describe what you edited in the drafts. |
| A07 | Claude Code | 2026-11-28 | Step 8: slide deck and presentation script draft | `presentation/*` | **TODO:** describe what you changed in the slides/script, and how you recorded the video. |

Step 4 (replace the sample projects) was not done by AI: it needs my real project details. **TODO:** update this line if you do it.

Intermediate artifacts for the evidence ZIP (`artifacts/`): the AI drafts that changed before a commit are visible in the conversation (e.g. the first active-link version, the `viewBox` chart). Committed versions can be exported, for example:
```bash
git show 59665ab:js/script.js > artifacts/A03-script.js
```

## 3. Benefits & challenges

**Benefits**
- **Plan from the guidelines:** the AI turned the assignment text and rubric into 8 concrete steps, reusing my Assignment 3 code instead of starting over.
- **Testing I could not easily do myself:** fake API responses for success, failure, a request that never answers, and going offline; screenshots at five widths and in both themes; a Lighthouse run.
- **It caught its own mistakes in testing:** the nav never highlighted the last section, chart text became tiny on phones, and the resize handler kept old data. All three were found and fixed before committing.
- **Explanations after every commit** made it easier to understand and present the code.

**Challenges**
- **Working without approval is faster but riskier:** after step 1 I let it commit without asking me first, so I had to read the explanations carefully and check the live site afterwards.
- **Environment limits:** its sandbox could not reach the real GitHub/Codeforces APIs or external links, and only Chromium was available, so I had to test the live site, Firefox/Safari and my phone myself.
- **It cannot do the personal parts:** real project details, the video recording and the declaration had to come from me.

## 4. Learning outcomes

- **`AbortController`:** how to cancel a `fetch` after a time limit, and why `finally` is used to clear the timer.
- **Offline-first thinking:** saving the last good response in `localStorage` with a timestamp, and the `online`/`offline` events.
- **Drawing charts with SVG:** mapping data to pixels with simple scale functions, `createElementNS`, `polyline`, and finding the nearest point to the pointer.
- **Accessible charts:** keyboard focus with `tabindex`, an `aria-label` summary, and a table alternative; inserting API text with `textContent` to avoid HTML injection.
- **Performance:** an icon font downloads every icon even if you use 9; an SVG sprite with `<use>` and `fill: currentColor` replaces it. Measuring with Lighthouse (LCP, CLS, TBT).
- **Workflow:** small commits with clear messages and `Assisted-by:` trailers.

**TODO:** add anything else you learned, in your own words.

## 5. Responsible use & modifications

- **I chose the direction:** I approved the plan and picked the innovation feature; I reviewed step 1 before allowing direct commits.
- **Verification:** each step was tested by the AI in a headless browser before committing. **TODO:** confirm you checked the live site, and list the browsers/devices you used.
- **Understanding:** the code was explained after every commit, and the technical documentation describes how each function works. I can explain every function in `js/script.js`.
- **Licences respected:** the icons are Font Awesome Free (CC BY 4.0) and are credited in the README and in the HTML comment.
- **Transparency:** every AI-assisted commit has `Assisted-by: Claude (Claude Code)`. The full conversation and intermediate artifacts are in the AI Evidence ZIP on Blackboard, not in this repository.

| AI suggestion | My decision | Why |
|---|---|---|
| Three innovation options (command palette, rating chart, "Now learning") | Chose the rating chart | It shows my real competitive-programming progress |
| Replace the sample projects | Left for me to do | The AI should not invent my projects |
| **TODO** | **TODO:** any other change you make before submitting | |

## 6. Innovation

- **AI as a builder and a tester:** besides writing code, the AI simulated failures (blocked API, rate limit, hanging request, offline) and checked layouts at five widths, which I could not easily do by hand.
- **AI-assisted performance audit:** it searched the CSS for unused selectors, measured the page weight, ran Lighthouse, and fixed the one accessibility issue it found.
- **A data feature built on my own activity:** the rating-history chart turns my Codeforces record into an interactive visual without any chart library.

## 7. Declaration

I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

- **Name:** Naser Almasoud
- **Student ID:** 202535470
- **Date:** **TODO**
