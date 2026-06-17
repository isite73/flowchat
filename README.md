# FlowChat — Your Marketing Automation Platform

This folder is your entire website. Here's what each file does, in plain English.

## What's in here

| File | What it is |
|---|---|
| `index.html` | Your homepage — what visitors see first |
| `dashboard.html` | The main app screen after "logging in" |
| `flows.html` | Where you build trigger-word automations |
| `excel-sync.html` | The Excel/store sync tool (your key feature) |
| `integrations.html` | Where you connect ManyChat, Claude AI, Shopify, etc. |
| `styles.css` | Colors, fonts, spacing for the whole site |
| `dashboard.css` / `excel-sync.css` / `flows.css` / `integrations.css` | Page-specific styling |
| `app.js` / `excel-sync.js` / `flows.js` / `integrations.js` | The interactive behavior (buttons, editing, toggles) |

## How to view it right now (on your own computer)

1. Download this whole folder.
2. Double-click `index.html` — it opens in your browser.
3. Click around. Everything works locally, but nobody else can see it yet — that's Phase 2 (deployment).

## What's real vs. what's a demo right now

Right now, this is a **working front-end demo**. That means:
- ✅ Buttons, toggles, editable spreadsheet cells, navigation — all functional
- ✅ The trigger-word simulator on the Excel Sync page actually "fires" and updates the sheet live, so you can see exactly how it'll behave
- ⏳ It is **not yet connected** to real ManyChat, real Claude AI, or a real Excel file — that data is currently fake/sample data stored in the page itself
- ⏳ There's no real login system yet — anyone who opens dashboard.html sees the same demo data

## What's next (Phase 3 and beyond)

1. **Deploy this live** so it has a real URL anyone can visit (next step — see chat)
2. **Add a real backend** (a small server) so data actually saves and the trigger words really come from ManyChat
3. **Connect real APIs** — Claude, ManyChat, Shopify, Twilio
4. **Add real user accounts** so each business has their own private dashboard

We're building this step by step together — don't worry about the technical parts, that's what I'm here for.
