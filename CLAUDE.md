# Clay.com Personalized Landing Pages — Project Brief

## What We're Building
Personalized HTML landing pages for each prospect in `landing-page-prospects.csv`. Each page shows how Clay.com can help that prospect's business, with messaging tailored to their role, company stage, and GTM pain points. Pages are stored locally for now; deployment comes later.

## Source Files (this folder)
| File | Purpose |
|------|---------|
| `landing-page-prospects.csv` | 10 prospects with name, email, title, company, website, LinkedIn |
| `clay_icp.txt` | Clay's Ideal Customer Profile — who they sell to and why |
| `clay_value_prop.txt` | Clay's value proposition, differentiators, use cases, stats |

## Output Location
`C:\Users\jhind\Documents\clay-landing-pages\`

Naming convention: `{company}-{first-name}-{last-name}.html`
Example: `retool-sarah-mitchell.html`

---

## Design System (established on prospect #1)

**Stack:** Pure HTML + CSS, no frameworks, no JS dependencies. Google Fonts only.

**Fonts:**
- Headlines: `Instrument Serif` (italic for emphasis)
- Body: `Inter`

**Color palette:**
```
--clay-orange:       #FF5C35
--clay-orange-light: #FF7A57
--clay-orange-glow:  rgba(255, 92, 53, 0.15)
--bg-dark:           #0A0A0B
--bg-card:           #111114
--bg-card-hover:     #16161A
--border:            rgba(255,255,255,0.07)
--border-highlight:  rgba(255,255,255,0.13)
--text-primary:      #F5F5F6
--text-secondary:    #9A9AA5
--text-muted:        #5A5A65
--accent-blue:       #4F8EF7
--accent-green:      #34C97A
```

**Visual effects:** ambient glow orbs (fixed, blurred), glassmorphism sticky nav, hover animations on cards (`translateY(-2px)`), fade-up entrance animations.

**Page sections (in order):**
1. Sticky nav — Clay logo + "Prepared for [Name] · [Company]" badge + Book a Demo CTA
2. Hero — Personalized headline with prospect's name, real company stats, dual CTA
3. Company Intelligence snapshot — Data cards sourced from real research (ARR, valuation, headcount, growth)
4. GTM Motion Analysis — Two-column: narrative + pain point cards specific to their company
5. Personalized pitch block — Direct address to the prospect, specific tension/problem statement
6. Metrics bar — Clay's headline numbers (10x research speed, 150+ providers, 3x reply rates, 0 headcount)
7. Six tailored use cases — Mapped to their specific GTM scenarios
8. How Clay works — 4-step visual workflow
9. Social proof / testimonial
10. Comparison table — Clay vs. their known stack
11. CTA section — Personalized close with prospect's name
12. Footer

---

## Workflow Per Prospect

1. **Research first** — Use the web research agent to gather: company overview, size/funding, GTM motion, tech stack signals, recent news, role-specific pain points, and why Clay fits
2. **Build the page** — Use real data points from research, not generic copy. Every section should feel like effort was put in.
3. **Iterate** — Show to user, get feedback, refine before moving to next prospect.

---

## Prospects

| # | Name | Title | Company | Status |
|---|------|-------|---------|--------|
| 1 | Sarah Mitchell | VP of Revenue Operations | Retool | ✅ Done — `retool-sarah-mitchell.html` |
| 2 | Marcus Chen | Head of Growth | Linear | ⬜ Next |
| 3 | Emily Rodriguez | Director of Sales Development | Loom | ⬜ Todo |
| 4 | James Okonkwo | GTM Engineer | Webflow | ⬜ Todo |
| 5 | Rachel Goldstein | VP of Sales | Airtable | ⬜ Todo |
| 6 | David Park | Head of Revenue Operations | monday.com | ⬜ Todo |
| 7 | Amanda Sullivan | Director of Growth Marketing | Asana | ⬜ Todo |
| 8 | Kevin Nakamura | VP of Marketing | Mixpanel | ⬜ Todo |
| 9 | Jessica Thompson | Head of Demand Generation | Amplitude | ⬜ Todo |
| 10 | Michael Santos | Director of RevOps | Calendly | ⬜ Todo |

---

## Key Decisions Made

- **One file per prospect** — standalone `.html`, no server needed, opens in browser
- **Research before building** — never use generic copy; personalization must be grounded in real data
- **Iterate one at a time** — build prospect #1, get sign-off, then move to #2
- **Tone** — polished, persuasive, marketing-grade; direct address to the prospect by first name; specific stats and data points throughout
- **No deployment yet** — keeping local until the set is complete and approved

---

## Prospect #1 — Sarah Mitchell / Retool (COMPLETE)

**Key research findings used:**
- $120M ARR (Oct 2025 estimate), $3.2B valuation, ~460 employees, ~68 quota-carrying reps
- PLG → enterprise hybrid; launched outbound SDR motion in early 2022 when 60% of revenue was still inbound
- SDR team is bifurcated: dedicated inbound reps + dedicated outbound reps
- 80% of customers start self-serve; 20% of AE revenue comes from converting self-serve users
- Already uses Hightouch for reverse ETL into HubSpot/Salesforce — achieved 32% higher reply rate
- RevOps team is 2 people (Director + Manager) supporting 460-person company with 68 quota-carriers
- Strategic AWS partnership; moving upmarket with AppGen targeting enterprise buyers
- Sources: Sacra, PitchBook, Hightouch case study, Pocus PLS AMA (Eleanor Dorfman), GTM Now podcast

**Personalization angle:** "Sarah, you're managing a RevOps team of two against a GTM motion of sixty-eight" — the leverage problem, not a headcount problem.
