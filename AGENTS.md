# Guide for AI tools (and people) working on pakdebateforum.com

Read this first. It covers how the site is built, how to add an event, and where registrations are.
Keep it up to date: when you change how something here works, change this file in the same pull request.

## Rules

1. **Every push or merge to `main` goes live by itself in about a minute.** Work on a branch, open a pull request, and let Kevin merge.
2. **This repository is public.** Never put passwords, keys, or anyone's registration details in it.
3. **Never invent facts**: no made-up dates, fees, coaches, results or partners. If something is missing, leave it out and ask.
4. Do only what was asked. Keep the black and gold look, and use the variables in `public/css/tokens.css`.
5. Nothing that looks AI-generated, such as a small label or pill above a title. Plain wording.
6. Do not rename the folder `divine-boat-b7b4`. Cloudflare builds from it.

## Structure

| Where | What |
| --- | --- |
| `public/*.html` | One file per page. A page's own script is at the bottom. |
| `public/event.html` | The page of every event. There is no separate file per event. |
| `public/js/i18n.js` | All wording, in English (`en`) and Chinese (`zh`). It wins over text in the HTML, so change both languages here. |
| `public/js/ui.js` | Shared cards, dates, forms, and the event display. |
| `public/js/nav.js` | Header, phone menu and footer. |
| `public/admin.html`, `public/js/admin.js` | The admin portal. |
| `public/js/spreadsheet.js` | Excel, CSV and Google Sheets output for the portal. |
| `public/css/` | Styles. |
| `divine-boat-b7b4/src/index.js` | The Cloudflare Worker: the API, and event addresses such as `/rdo`. |
| `divine-boat-b7b4/src/database-changes.js` | One-time database changes, run by themselves after a deploy. |
| `divine-boat-b7b4/schema.sql` | The tables, for a new database. |
| `divine-boat-b7b4/test/index.spec.js` | The tests. |
| `docs/` | Old design notes. Not published. Not needed for everyday work. |

Never edit `divine-boat-b7b4/dist/`; the build recreates it from `public/`.

Events, programs, registrations, coaches, resources and messages are in a Cloudflare D1 database, not in files.

## Add an event in the portal (the usual way)

1. Go to pakdebateforum.com/admin and sign in with the admin key.
2. Open **Events**, then start in one of three ways:
   - **+ New Event** and fill in the form.
   - **+ New Event**, then **Fill this in with AI**: copy the instructions into any AI chat with your announcement, paste the reply back, and press **Fill the form**.
   - **Copy** beside an older event, to reuse its details. Add a new title and dates.
3. Check the form and press **Save**. The event is live at once at `pakdebateforum.com/<web address>`.
4. Press **View** to see its page.

If someone gives you an announcement and asks for the form contents, reply with one JSON object using the field names below. The portal's **Fill the form** box accepts it.

## Event fields

Title, web address, type and start date are required.

| Field | What to write |
| --- | --- |
| `title` | The event's name. |
| `slug` | The web address: lowercase letters, numbers and hyphens, kept short (`rdo`). It cannot be changed in the portal afterwards. |
| `type` | `tournament`, `workshop`, `camp` or `seminar`. |
| `status` | `upcoming` (not open yet), `open` (taking registrations), `closed`, `completed` or `cancelled`. Empty means `upcoming`. |
| `date_start`, `date_end`, `registration_deadline` | `YYYY-MM-DD`. |
| `venue`, `city` | For online events, city is `Online` and venue is the app. |
| `fee` | A number in PKR. `0` is free. |
| `fee_note` | Text shown instead of the fee, such as `PKR 2,500 per team`. |
| `max_participants` | A number, for information only. |
| `registration_url` | Only for a form on another website. Empty means people register on this site. |
| `image_url` | A picture. A see-through PNG or WebP blends in best. Files in `public/assets/events/` are written `/assets/events/name.webp`. |
| `featured` | `1` shows it large on the home and events pages. |
| `description` | One or two sentences. |
| `details` | Everything else, in the format below. |

`details` is plain text, one item per line:

```
## Schedule
All times are Pakistan time.
### Day 1: Friday, 12 February
Check-ins: 07:30 PM
Round 1: 08:30 PM
## Please note
- Fees are non-refundable.
```

`## ` starts a section that folds away, `### ` a box inside it, `Label: value` a row, `- ` a bullet. Anything else is a sentence.

What the site does by itself:

- An `open` event closes after its registration deadline (or its start date), and every event becomes completed after its last day.
- A `tournament` gets the team form (representative, institution, contact, team and judge slots) on its own page. Other types use the general registration page.

## Add an event in the code

Use this only when asked to, or when the event needs new artwork in the repository. Add one entry at the **end** of `CHANGES` in `divine-boat-b7b4/src/database-changes.js`:

```js
newEvent('0005_spring_open', {          // the next free number, never used before
  slug: 'spring',
  title: 'Spring Open 2027',
  type: 'tournament',
  status: 'open',
  date_start: '2027-04-10',
  registration_deadline: '2027-04-01',
  city: 'Lahore',
  fee: 2000,
  description: '…',
}),
```

It runs once after the merge. From then on, edit the event in the portal: changing the entry does nothing. Never edit or remove an entry that has run, and never ask Kevin to paste SQL.

## Registrations

In the portal, open **Registrations**, or press the number beside an event to see only its own. Search looks through names, emails, contacts, institutions and notes. What is on screen is what gets exported:

- **Download Excel**: an `.xlsx` file. It also opens in Google Sheets.
- **Copy for Google Sheets**: paste into cell A1 of an empty sheet.
- **Download CSV**: for any other program.
- **Copy emails**: every address once, to paste into Bcc.

Registrations hold personal details. They must only ever be served under `/api/admin/`, which requires the admin sign-in. Do not add a public link, feed or automatic copy of them.

To add a question to a form: add the column at the end of `database-changes.js` and in `schema.sql`, save it in `createRegistration` in `index.js`, add the field in `event.html` or `register.html` with its wording in `i18n.js`, and show it in the table and export in `admin.html` and `admin.js`.

## Run and test

```
cd divine-boat-b7b4
npm ci
npm test -- run      # builds the site and runs the tests; do this before every pull request
npm run dev          # the site at http://localhost:8787
```

For the portal on your own computer, the first time only:

```
npx wrangler d1 execute pakdebate-db --local --file=schema.sql
npx wrangler d1 execute pakdebate-db --local --file=seed.sql
cp .dev.vars.example .dev.vars      # holds the local admin key
```

`seed.sql` is sample data. Never use it on the live database.
