# Pak Debate Forum (PDF)

**Debate tournaments and training, founded in Pakistan**

Pak Debate Forum (PDF) opens up access to debate education, critical thinking, and competitive public speaking. Designed as an institutional digital hub, PDF connects debaters, coaches, schools, and tournament organizers across the nation and internationally.

---

## 🌟 Our Mission

To foster an articulate, confident, and critically engaged generation by providing structured training, competitive platforms, transparent  governance, and comprehensive debate resources for debaters of all experience levels.

---

## 🏛 Key Features & Core Services

### 📚 PDF Academy & Programs
Structured debate training curriculum ranging from novice fundamentals to international parliamentary competition tactics:
- **Parliamentary Debate Mastery**: Asian Parliamentary (AP), World Schools Debate Championship (WSDC), and British Parliamentary (BP) formats.
- **Public Speaking & Oratory**: Persuasive communication, speech structuring, and impromptu speaking.
- **Research & Argumentation Workshops**: Policy analysis, economics, international relations, and ethical philosophy.

### 📅 Tournaments & Events
Centralized hub for discovering, tracking, and registering for debate tournaments, workshops, and exhibition debates across Pakistan and abroad. Real-time status updates for upcoming, open, and completed events.

### 📁 Resource & Knowledge Center
Curated library of debate formats, motion packs, adjudication guides, lecture slides, video sessions, and historical competition results.

### 🏆 Adjudication & Coaching Network
Direct access to experienced coaches, adjudicators, and debate mentors committed to raising the standard of debate education across schools and universities.

---

## 📱 Platform Experience

- **Responsive Editorial Design**: Built with a sleek, cinematic dark design system featuring custom typography, atmospheric depth, and mobile-first responsiveness.
- **Global Search & Discovery**: Deep search functionality across programs, events, resources, and coaches with real-time filtering and deep-linking support.
- **Institutional Governance**: Secure administration system for real-time event, program, and registration management.

---

## Working on the site

[AGENTS.md](AGENTS.md) explains how the site works, how to add an event, and how to get registrations into a spreadsheet. AI tools should read it first.

| Folder | What is in it |
| --- | --- |
| `public/` | The pages, styles, scripts and images. Edit these. |
| `divine-boat-b7b4/` | The Cloudflare Worker: the API, the build script and the tests. Cloudflare builds from this folder, so its name must stay as it is. |
| `docs/` | Design and content specifications, and past reports. Nothing here is published. |

Visitors see the wording in `public/js/i18n.js` (English and Chinese), which the build writes into the pages.

```
cd divine-boat-b7b4
npm ci
npm run dev     # the site on your own computer
npm test -- run # builds the site and runs the tests
```

Every merge to `main` goes live on pakdebateforum.com by itself.

---

© Pak Debate Forum. All Rights Reserved.
