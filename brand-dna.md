# Brand DNA: Nigerian Canadian Community & Sports Development

Direction: "Matchday" (chosen by the studio on 28 Nov 2026; Jacques asked for one strong direction per site).

## 1. Brief
- Who: North York not-for-profit (Executive Director Julius Fagbemi) using sport, mentorship, youth workshops and food support (Kick Out Hunger) for Nigerian Canadian and newcomer families.
- Visitors must: get help (food first), volunteer or join, give, contact.
- Personality: energetic, proud, grounded. Not: not corporate, not flashy.
- Roots: Nigerian Canadian community, youth soccer (Super Eagles green), match days under floodlights, pitch line paint.
- Real assets: Real (from the WordPress site): nccsd2016@gmail.com, 647-402-8625, 117-2464 Weston Rd, North York, ON M9N 0A2. No logo or own photos yet (see PLACEHOLDERS.md).

## 2. Design system (tokens in `tailwind.config.ts`)
| Role | Colour | Meaning |
| --- | --- | --- |
| Ink | `#0B0F0C` | floodlit night: dominant dark |
| Pitch | `#087D40 (deep #06622F, glow #2BD47D)` | Super Eagles green: brand |
| Flare | `#FF5A1F` | Kick Out Hunger and calls to action (always with ink text) |
| Chalk | `#F3F1E9` | line paint: page background |
| Smoke | `#5B635D` | body text on light |

All text/background pairs used pass WCAG AA (checked 28 Nov 2026).

- Type: Big Shoulders Display 700–900 (uppercase, condensed, sports) + Figtree 400–700.
- Layout rhythm: Full-bleed dark/light bands, asymmetric 12-column grid, square corners, hairline-free blocks with heavy 2–4 px ink rules.
- Shape language: Square corners; kit-sash diagonal crops on photos (`.sash`, `.sash-up`); striped pitch band under page heroes.
- Imagery: Action photos of youth football, families and food days; dark gradient overlays; no rounded corners.
- Motion: Headline words rise in sequence; sections fade-up on scroll; slow-spinning ball outline; ticker band. (`prefers-reduced-motion` turns it off; content is never hidden without JavaScript).
- Signature moment: Pitch markings (`PitchMarks.tsx`) in line paint behind dark sections + giant squad numbers (01–05) on programmes + scoreboard of real figures.

## 3. Must not look like
Any other studio client. In particular: no Playfair/Inter, no navy+gold, no LDII serif/green, no Sankofa ink/red/gold, and none of the other two sites built the same day (NCCSD "Matchday", CRRY "Dispatch", Hope Arise "Daybreak").
