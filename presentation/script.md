# Presentation Script (5–7 minutes)

Draft speaking notes for the video. Change them into your own words before recording, and practise with a timer.
Have the live site open in a browser tab next to the slides.

| Part | Slides | Time |
|---|---|---|
| 1. Introduction | 1–2 | 1:00 |
| 2. Technical demonstration | 3–7 + live site | 3:30 |
| 3. Technical deep dive | 8 | 1:30 |
| 4. Conclusion | 9–10 | 1:00 |
| **Total** | | **7:00 max** |

## 1. Introduction (≈1 min) – slides 1–2

> Hello, I'm Naser Almasoud, student ID 202535470. This is my personal portfolio web application, the final version of the site I built across the four assignments of this course.
>
> My goal was one place that shows who I am and what I build, with live data from my real activity on GitHub and Codeforces, and that is fast and reliable on any device.
>
> I'm a computer science student at KFUPM and a former member of the Saudi informatics team, so I wanted the site to reflect both AI and competitive programming.

## 2. Technical demonstration (≈3.5 min) – slides 3–7, then the live site

**Slide 3 → switch to the live site** and show, in this order:
1. **Greeting:** click *What's your name?*, type a name, press Enter. The greeting changes; reload to show it is remembered.
2. **Theme:** switch light/dark; reload to show it is remembered.
3. **Navigation:** scroll down slowly; point out that the active link follows the section.
4. **Projects:** click *AI*, choose *Beginner*, change the sort. "Filters combine, then the result is sorted."
5. **GitHub:** "My latest repositories, loaded live from the GitHub API."
6. **Codeforces chart (slide 4):** hover across the chart, then press Tab and use the arrow keys. Open *Show as a table*.
   > It's drawn as SVG by hand, without a chart library. For each point I convert the date and rating into pixels; on hover I find the contest closest to the mouse. It works with the keyboard and has a table view for screen readers.
7. **Contact form:** type an invalid email, leave the field to show the error; show that *Send* turns on only when everything is valid.
8. **Phone view:** open DevTools device mode (Ctrl+Shift+M), show the menu.

**Slide 5 – architecture**
> It's a static site with plain HTML, CSS and JavaScript, with no framework and no build step, hosted on GitHub Pages. The script has one function per feature, all started when the page loads. Preferences and the last good API data are kept in localStorage.

**Slide 6 – error handling.** In DevTools → Network, set *Offline* and reload.
> Every API call has an 8-second timeout. If a call fails, the site shows the last data it saved, with the date, or a friendly message with Try again. When the connection comes back, the sections reload by themselves.

**Slide 7 – AI integration**
> I used Claude Code. It read the guidelines and my Assignment 3 code and proposed an 8-step plan; I approved it and chose the chart as the innovation feature. It built and tested each step, including failures and phone sizes, then explained the code to me after each commit. Every AI-assisted commit is marked, and the full log is in the AI usage report.

## 3. Technical deep dive (≈1.5 min) – slide 8

> **Resolved:** the last section was never highlighted in the menu, because the page can't scroll it high enough, so I detect the bottom of the page. The chart text became tiny on phones because the SVG was scaled down, so it is now drawn at its real width and redrawn on resize. And the icon library was the heaviest download at about 375 KB, so I replaced it with the 9 icons I actually use, as inline SVG.
>
> **Not implemented:** the contact form doesn't send messages because there is no backend, and some projects are still samples.
>
> **Future work:** connect the form to a service like Formspree, add my real projects with links, and add rank colours and zoom to the chart.

## 4. Conclusion (≈1 min) – slides 9–10

> The result scores 99 for performance and 100 for accessibility and SEO in Lighthouse, and the whole site is about 125 KB.
>
> I learned to plan for failure with timeouts, saved data and offline handling; to measure before optimising, since the biggest file turned out to be an icon font; and that AI makes me faster, but I still have to review, test and understand every line.
>
> Thank you. The live site and the code are linked on the last slide.

## Before recording

- [ ] Replace the chart screenshot on slide 4 with one from the live site, if you want your real history on the slide (the current one uses test data and says so)
- [ ] Check the live site works (GitHub Pages turned on)
- [ ] Clear `localStorage` first so the name and theme demo start fresh
- [ ] Record at 1080p, then save as `presentation/demo-video.mp4`
- [ ] Declare any AI used for the slides, script, voice-over or editing in `docs/ai-usage-report.md`
