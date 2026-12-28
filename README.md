# prithvihl.github.io

Personal portfolio of **Prithvi**: AI/ML engineer building LLM
systems, RAG and observability tools, and medical AI.

**Live site:** https://prithvihl.github.io

## What's here

- `index.html`, `styles.css`: page structure and styles.
- `data.js`: **all content**: profile, projects (with project details,
  metrics and architecture flow), journey, skills, certifications. Edit this
  file to update the site.
- `scene.js`: the WebGL background. About 5,000 particles (2,200 on phones)
  morph between a neural sphere, a heart, a DNA helix, a signal wave, a spiral
  galaxy and a torus knot as you scroll, with an ECG-style pulse.
- `main.js`: interactions: hero intro, project filters, 3D card tilt, project detail
  dialogs with animated flows (deep links like `#project/spanscope`), timeline,
  draggable skills sphere, scroll reveals.

- `voice/`: live TinyML demo. The ESP32 keyword-spotting model compiled to
  WebAssembly, with microphone capture, speech detection and an OLED-style
  readout. See `voice/model/README.md` for how the model was built.

No build step and no dependencies to install: Three.js loads from a CDN, pinned
to a fixed version. Respects `prefers-reduced-motion`, and falls back to a
static gradient without WebGL.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. (Opening `index.html` directly won't work,
because browsers block ES modules from `file://`.)

After changing `main.js`, `scene.js`, `data.js` or `chatbot/chat.js`, also change its `?v=`
tag where it is loaded, so returning visitors get the new file instead of a
cached one.

## LeaveNow launch release — December 20, 2026

The LeaveNow card and details now add a phone-first layout (an account menu behind ⋮, a shorter planner, saved and recent places shown when a box is tapped) and the launch check: every button was tapped at iPhone size, plus the smallest phones and tablets, and the 12 issues found were all fixed with regression tests. Among them: 12-hour AM/PM times in Depart at / Arrive by, ticket times that no longer break "9:55 / AM" on phones, a filled star once a place is saved, and rider-friendly messages when live bus data is unavailable. Card metrics: 226 automated tests (121 Node + 105 Python) and 93.7% server line coverage. [Release evidence](https://github.com/PrithviHL/LeaveNow-Real-Time-Bus-Location-Tracking-and-Smart-Departure-Prediction/blob/feature/streamlit-containers/docs/project-metrics.md) · [JSON snapshot](metrics/leavenow.json).

## LeaveNow pre-launch release — December 19, 2026

The LeaveNow card and details now add the one-tap live example, the Amazon DynamoDB usage log (within the always-free tier, never trips or locations) and password-reset help, plus a home-screen tip and a dark loading screen. An end-to-end test of every feature on the live site found six issues, all fixed with regression tests before launch. Card metrics: 218 automated tests, 3.1× more trips with one-transfer routing (47 vs 15 of 60 searches), and 93.8% server line coverage. The re-run real-timetable check found 0 timing-rule failures across 2,436 candidate trips; routing is 16 ms median / 69 ms p95. [Release evidence](https://github.com/PrithviHL/LeaveNow-Real-Time-Bus-Location-Tracking-and-Smart-Departure-Prediction/blob/feature/streamlit-containers/docs/project-metrics.md) · [JSON snapshot](metrics/leavenow.json).

## LeaveNow December release — December 14, 2026

The LeaveNow card and details now cover missed-bus detection with a "Did you get on?" check and riding mode, timetable times for buses parked at their first stop, the stop-by-stop trip list, road-following live bus lines, email accounts (Amazon Cognito), saved places, leave reminders, home-screen install and accessibility support. Card metrics: 181 automated tests, 3.1× more trips with one-transfer routing, and 92.8% server line coverage. November 18 feed-run figures stay labelled with their date. [Release evidence](https://github.com/PrithviHL/LeaveNow-Real-Time-Bus-Location-Tracking-and-Smart-Departure-Prediction/blob/feature/streamlit-containers/docs/project-metrics.md) · [JSON snapshot](metrics/leavenow.json).

## Project descriptions updated — November 16, 2026

LeaveNow reflects Gainesville RTS, direct-first trip recommendations, direction-verified live buses, address/GPS input, GTFS route shapes, and its current deployed branch. CodeAtlas distinguishes the hosted Groq app from the local experimental LangGraph engine and labels its development pilot. Existing design, contact details, other project entries, and the TinyML voice demo are preserved.

## CodeAtlas evaluation documented

The CodeAtlas card now links to the reproducible web evaluation and displays 96.6% exact-source recovery (281/291 parser-checked lookups), +16.2% MRR@10 for the AST + BM25 component on 5,000 queries, and 3.6 ms local retrieval p95 excluding HTTP and LLM generation. Its detail panel also reports the full web pipeline’s lower MRR and keeps local semantic embeddings distinct from the hosted hashed-vector pipeline.

## LeaveNow OSM rollout — November 18, 2026

The project card and detail flow now describe bundled Gainesville OSM walking A*, combined stop/address autocomplete, conservative connection checks, and labelled fallback estimates. Historical availability/latency metrics are explicitly marked pre-OSM. The rollout passed 94 tests and both remote workflows; hosted startup verified mapped access walks. [Implementation, licensing, coverage and deployment evidence](https://github.com/PrithviHL/LeaveNow-Real-Time-Bus-Location-Tracking-and-Smart-Departure-Prediction/blob/feature/streamlit-containers/docs/walking-routing.md).

## Current LeaveNow verification — November 18, 2026

The current card presents 127 tests, 1,296 generated walking-oracle pairs, and 120 generated real-feed searches. Details report 2,428 candidate journeys and zero invariant failures without implying measured forecast accuracy. [Versioned evidence](https://github.com/PrithviHL/LeaveNow-Real-Time-Bus-Location-Tracking-and-Smart-Departure-Prediction/blob/feature/streamlit-containers/docs/project-metrics.md) includes the at-stop buffer exception, exact-trip tracking, live destination provenance, camera preservation, raw runs, local latency, hosted memory samples and older baseline metrics. The synchronized [JSON snapshot](metrics/leavenow.json) keeps version and scope attached to every number.

## Ride Along updated — December 14, 2026

The Ride Along card and detail panel now cover the AWS design and testing work. Searches use date-partitioned DynamoDB indexes (3 tables, 3 indexes, 1–3 partitions per search, no scans), seats are reserved in transactions, and contact details are shared only while a request is accepted and the ride is on. Each pull request runs 41 unit tests and 30 Playwright checks on three screen sizes, and the first run of an on-demand Claude Code QA agent found 6 bugs, all fixed with regression tests. The code repository is private, so the card links only to the live demo.

## Ask about Prithvi added — December 14, 2026

The portfolio's own chatbot is now a featured project, next to Ride Along. It is the first card with its own 3D art: a CSS-3D "retrieval orbit" of knowledge cards circling a chat bubble, which stays still for visitors who prefer reduced motion. Its numbers come from the chatbot's code (52 knowledge sections, at most 8 sent per question, 20 questions per visitor per 10 minutes) and a spot check of 3 live answers (1.0–1.5 s). Links ending in `#chat` now open the chat window, so the card's demo button opens the bot directly.

## Project card art — December 14, 2026

Six featured cards (LeaveNow, Ride Along, CodeAtlas, Spanscope, SayWatt, RoleCraft) now show the same animated 3D art as their GitHub profile cards, beside the title and larger in the detail panel. The files in `assets/art/` are exported from the profile repo with `python3 scripts/build_assets.py --art-dir ../PrithviHL.github.io/assets/art`. Re-run that after changing a profile card's art. Ask about Prithvi keeps its CSS-3D retrieval orbit. The SVG art is hidden for visitors who prefer reduced motion, because SVG animations can't be paused from CSS.

## Ride Along chat — December 17, 2026

The Ride Along card and detail panel now describe the in-app chat that replaced contact sharing. Once a driver accepts a rider, the two can message each other privately, and the app no longer asks for phone numbers or emails. A chat is deleted when the ride is cancelled or the rider withdraws or is removed, and it closes 12 hours after departure. Each pull request now runs 46 unit tests and 33 Playwright checks (79 in total).

## Ride Along matching — December 19, 2026

The Ride Along card and detail panel now describe ride matching. Riders pick towns from 17,112 US places (GeoNames), and search ranks rides as the same route, nearby (both ends within 25 miles), on the way (a detour of up to 25 miles for the driver), or farther away (up to 50 miles, only when few rides match). On a benchmark of 272 rides between 17 Florida cities searched from real Florida towns, it finds 98–100% of usable nearby and on-the-way rides, against 0% for the old text search, with no wrong-direction matches; the riders are simulated, which the panel says. Ranked search over 5,000 rides takes 3.1 ms at p95 on the in-memory store. The panel also adds password reset with one-time recovery codes, and each pull request now runs 82 unit tests and 39 Playwright checks (121 in total).

## Ride Along UI polish — December 19, 2026

The Ride Along panel adds a highlight for the phone-first UI: one-tap popular trips from Gainesville, search visible on the first screen, and an info tooltip that opens on hover, tap or keyboard focus. Each pull request now runs 82 unit tests and 42 Playwright checks (124 in total).

## Ride Along filters — December 19, 2026

A new Ride Along highlight covers the My rides and Requests filters: Upcoming / Past / Cancelled and To reply / Accepted / Closed, each with a count, the soonest trip first, and a badge on the Requests tab for requests waiting on a reply. Each pull request now runs 82 unit tests and 45 Playwright checks (127 in total).

## Ride Along installable app — December 19, 2026

A new Ride Along highlight covers the installable web app: students can add it to their home screen and open it full screen with its own icon, Android and desktop Chrome get an Install button, and an offline page shows when there's no connection. The service worker never caches rides, chats or account data. Each pull request now runs 82 unit tests and 51 Playwright checks (133 in total).

## Ride Along launch polish — December 20, 2026

The Ride Along entry now describes the launch layout: four tabs (Find rides, My rides, Riders, My trips) that turn into a bottom bar on phones, an account menu under the profile photo, and a stacked From / To / Date search. A full tap-through on iPhone, Android and 320 px screens led to phone fixes: no keyboard popping up on its own, a clear profile step (name and photo) before posting or requesting, and a confirm before giving up an accepted seat. Each pull request now runs 82 unit tests and 63 Playwright checks (145 in total).

## Ride Along feedback — December 20, 2026

A new Ride Along highlight covers in-app feedback: **Send feedback** in the photo menu lets people report a problem, suggest an idea or say something else. It's saved under the same pseudonymous hash as the other events, never the username, is limited to 5 an hour, and the app tells people if it couldn't be saved. Each pull request now runs 83 unit tests and 66 Playwright checks (149 in total).
