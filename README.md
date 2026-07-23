# DoLoHR.com — Website Starter

This is a working React + Tailwind website for DoLoHR. It's the **frontend only**
(no login, database, or payments yet — see "What's next" below).

## 1. Open this folder in VS Code

`File → Open Folder…` → select this `dolohr` folder.

## 2. Install dependencies

Open the built-in terminal (`` Ctrl+` `` or `Terminal → New Terminal`) and run:

```
npm install
```

This reads `package.json` and downloads every library the project needs
(React, Tailwind, Framer Motion, etc.) into a `node_modules` folder.

## 3. Run the site locally

```
npm run dev
```

Your terminal will print a link like `http://localhost:5173/`. Open it in
your browser — that's your live site. Any file you save updates the browser
automatically.

Press `Ctrl+C` in the terminal to stop the server when you're done.

## 4. Add your real photos

Put your 4 leadership photos in:

```
public/owners/owner-1.jpg
public/owners/owner-2.jpg
public/owners/owner-3.jpg
public/owners/owner-4.jpg
```

Square images work best. No code edits needed — the site already looks for
these exact filenames. If a photo is missing, the card just shows initials
instead of breaking.

To change names, titles, bios, phone numbers, etc. for each leader, edit:

```
src/sections/Leadership.tsx
```

(Look for the `LEADERS` array near the top of the file.)

## 5. Folder structure

```
dolohr/
├─ public/
│   ├─ owners/          ← leadership photos go here
│   └─ logos/            ← company logo, scrolling client logos go here
├─ src/
│   ├─ components/       ← reusable pieces: Navbar, Footer, icons
│   ├─ sections/         ← one file per homepage section
│   │   ├─ Hero.tsx
│   │   ├─ About.tsx
│   │   ├─ Services.tsx
│   │   ├─ Leadership.tsx
│   │   ├─ Process.tsx
│   │   ├─ Testimonials.tsx
│   │   ├─ GetInTouch.tsx   ← Employer / Employee forms
│   │   └─ Contact.tsx
│   ├─ App.tsx           ← assembles all sections in order
│   └─ index.css         ← colors, fonts, and design tokens
├─ index.html
└─ package.json
```

To reorder sections on the homepage, edit `src/App.tsx`.

## 6. Placeholders you still need to replace

Search these files for bracketed placeholder text like
`[Replace with your company's real origin story here.]`:

- `src/sections/About.tsx` — company story
- `src/sections/Contact.tsx` — real address, phone, Google Maps link
- `src/sections/Testimonials.tsx` — real client/candidate quotes
- `src/sections/Leadership.tsx` — real names, titles, bios, contact info

## 7. Editing the look

All colors and fonts are defined once in `src/index.css` under `@theme`.
Change a hex value there and it updates everywhere on the site.

- `--color-brass` — the gold accent color
- `--color-ink` — the dark navy used for text and dark sections
- `--color-paper` — the off-white background

## What's next (not built yet)

This starter covers the full **public website**: Home, About, Services,
Leadership, Process, Testimonials, Get In Touch (with working Employer and
Employee forms — currently they just show a success message), and Contact.

Not included yet, each of these is its own build session:

- Backend (Node.js + Express) and MongoDB database
- Real form submission (saving employer/employee data)
- Google/Email login + JWT authentication
- Cloudinary photo/resume uploads
- Admin / Employer / Employee dashboards
- QR/UPI payment flow
- Deployment to Vercel/Render

Come back and we'll build these the same way — one focused step at a time.
