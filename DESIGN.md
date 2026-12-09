# Creative direction: Clésidence (Mode B preview)

Problems the preview must visibly solve (report): 1. no website, so 28K followers / 4.6M reel views have
nowhere to land; 2. a property posted two weeks ago disappears in the Facebook feed.
Agreed scope (WhatsApp, 2026-12-09, 500 DT): a list of available biens, one page per bien
(photos, video, price, area), a WhatsApp button on every bien. Domain + hosting separate.
Single visitor action: ask about ONE specific bien on WhatsApp (message pre-filled with its reference).

## 1. Concept (one sentence)
The agency's shop window on Rue Fattouma Bourguiba, put online: his reels become a permanent vitrine of
vertical frames, each one a bien you can stop on, open and ask about in one tap.

## 2. Personality
Direct, bright, confident. Never "luxury gold on black", never corporate.

## 3. The one memorable thing
**The vitrine**: biens shown in the reel format he already films in (9:16 frames), lined up like the
shop window; on mobile it is a horizontal snap strip you swipe exactly like reels, on desktop a staggered
row. Each frame carries a sign-yellow price tag cut like a key tag (a notch on one side), taken from the
gold key in his logo. Everything else on the page is quiet.

## 4. Tokens
- Colour (from his shop sign: near-black navy panel, white letters, yellow "REAL ESTATE AGENCY"):
  - `paper` #F6F5F1: page (the white stone of his storefront, slightly warm)
  - `sheet` #FFFFFF: detail panels
  - `ink` #111A22: text, header, footer (the sign panel)
  - `accent` = `cle` #F4C21B: key tags, price tags, focus ring on dark (the sign yellow; never text on paper)
  - `muted` #5B636B: secondary text (AA on paper)
  - `line` #DEDBD3: rules
  - `wa` #1F8A4C: WhatsApp button (darker than brand green so white text passes AA)
- Type: **Bricolage Grotesque Variable** (`@fontsource-variable/bricolage-grotesque`, opsz + wdth + wght)
  for everything. Display at opsz 96 / wght 700 / wdth 85 (condensed, poster-like, a reel caption),
  body at opsz 14 / wght 400. Prices wght 700 tabular. Different from Archivo (alwided) and the serif sites.
- Scale (mobile → desktop): H1 2.6 → 5.2rem (lh 0.95), H2 1.9 → 3rem, price 1.35 → 1.6rem, body 1rem
  (lh 1.55), small 0.8125rem. Measure ≤ 62ch.
- Grid: max 78rem, gutters 1.25rem / 2.5rem. Frames 72vw wide on mobile (next one peeks), 17–18rem on desktop.
- Radius: 14px on frames (phone-screen corners, like a reel), 999px on chips and buttons, 0 elsewhere.
  No shadows except under the floating WhatsApp bar.
- Light page with one dark band (footer + "Confier mon bien"), because people browse in daylight on phones.

## 5. Image direction
His own listing photos from the Facebook posts (vertical phone shots, 330–960 px). They are small, so they
are never shown huge: frames are sized close to the source resolution, galleries use a vertical strip.
The Montfleury reel cover has text burnt in: cropped to the house only. Two biens have reels: their pages
show the cover with "Voir la visite vidéo" linking to the reel on Facebook. Preview/research use only:
production needs his OK (they are his own photos, so this is a formality).

## 6. Layout and wireframe
Pages: `/` (accueil + vitrine) and `/biens/<ref>/` (5 property pages, generated from `src/lib/biens.ts`).
```
[preview notice]
[header: key mark + CLÉsidence · "Appeler" pill]
H1  "Tous mes biens, au même endroit."     ← solves "lost in the feed"
sub: vente et location à La Soukra, Ariana et Tunis · slogan
[chips: Tout 5 · À vendre 3 · À louer 3]   ← filter, counts computed
[VITRINE: 9:16 frames, swipe →]            ← the memorable move
   frame: photo, key-tag price, type + quartier, "Voir le bien"
[band: "Un bien publié n'est plus perdu" 3 short lines on how it works: chaque bien a sa page,
 vous partagez le lien sous le réel, le client écrit avec la référence]  ← speaks to the owner AND visitor
[dark band: Confier mon bien → WhatsApp]   ← mandates
[contact: address, phone, WhatsApp, Google 4,7 (15 avis), Facebook]
[footer]
[sticky mobile bar: WhatsApp · Appeler]
```
Property page: back link · gallery strip (snap) · title + quartier · price tag · key facts list
(type, surface, étage, parking…) · description from his post · video link if any ·
big WhatsApp CTA "Ce bien m'intéresse" (pre-filled with ref + title) · other biens strip.

## 7. Interaction and motion
One moment: when a chip filters the vitrine, frames that leave fade/shrink and the rest slide together
(View Transitions API where supported, instant otherwise). Press = slight scale 0.98. Reduced motion: none.

## 8. Conversion path
Primary: "Demander sur WhatsApp" / on a bien "Ce bien m'intéresse" → wa.me/21625271271 with
"Bonjour, je suis intéressé(e) par le bien CL-03 (Duplex S+3 avec jardin, Lac 1)…". Secondary: Appeler.
Sticky bottom bar on mobile. No forms (preview, and the deal scope).

## 9. Arabic
Out of scope (French-only offer at 500 DT). `/ar/` removed.

## 10. Default check (before building)
Default I'd have made: landscape card grid with photo on top, white cards, blue CTA, hero photo of a
generic villa. Changed: vertical reel frames because his whole audience comes from reels; yellow key tags
from his own sign; condensed poster type like reel captions; no hero photo (his photos are too small for
it, and the list itself is the hero). Differs from alwided-immo (indigo/gold, no photos, typographic index).

## 11. Critique log (Stage 8)
Round 1 (qa 12-59): WhatsApp green failed contrast → #17733E; gallery strip not keyboard-focusable → tabindex;
mobile property page showed only a photo in the first screen → gallery frames 3:4 / 64vw on mobile so
title + price + WhatsApp bar are visible; desktop hero had a dead right half → two-column hero (H1 / lede +
Google rating); filter chips wrapped on mobile → nowrap, hint hidden < 30rem; card meta repeated "S+3" →
meta now says surface/étage/extras; CL-02 key tag showed the sale price on a rent-first card → follows
the first offer. Tap targets < 44px fixed (brand, footer links).
Round 2 (qa 13-01): 0 errors / 0 warnings. Mobile intro trimmed (address hidden on phones, it is in the
footer); dual-price bien lists prices in offer order. Verdict: gate B met.

## 12. Full-price preview (operator, 2026-12-09: "sell it at full price")
The preview now shows the whole 950 DT scope (catalogue + copywriting) as if sold in full, same direction.
Pages: `/` accueil · `/biens/` catalogue · `/biens/<slug>/` fiche · `/selection/` ma sélection · `/confier/`.
- Catalogue: filters by offer, type, quartier, max budget (budget list switches between sale and rent
  values), sort (récents / prix ↑ / prix ↓), live count, empty state with a WhatsApp "dites-moi ce que vous
  cherchez" fallback. Frames in a grid, same 9:16 reel frames and key tags.
- **Ma sélection** (second signature feature): a key-tag "bookmark" on every bien; picks are kept on the
  phone (localStorage), counted in the header, and sent in one WhatsApp message with all references.
  It mirrors how his clients already work: screenshot several reels, then ask "lesquels sont dispo ?".
- Fiche: full-screen photo viewer (dialog, swipe/arrow keys), visit request form (nom, jour, moment,
  message) composing a WhatsApp message with the reference, share (WhatsApp / copy link), sélection toggle.
- Confier mon bien: what he does with a mandate (only what is visible on his page: a reel, a page here,
  visits), then a form (offre, type, quartier, surface, chambres, prix souhaité, nom) → WhatsApp.
- Home: adds "Par quartier" (3 zones with live counts, links into the filtered catalogue), "L'agence"
  (address, slogan, Google 4,7 / 15 avis, 28 000 abonnés; no name or face since they are unknown),
  contact block with Maps link. Header gets nav: Biens · Confier un bien · Ma sélection (n).
All forms work without a backend (WhatsApp message). Nothing simulated needs a « démonstration » label.
Round 3 (full scope, qa 13-11 → 13-13): mobile overflow on the home vitrine header → wraps; bookmark
button shared the `.frame` class with the card and collapsed to 18px in the catalogue grid → renamed
`.on-frame`; "Partager" was a number-less wa.me link → native share sheet, WhatsApp fallback in JS;
meta descriptions trimmed. Round 4 (qa 13-15): footer "4,7sur 5" spacing, quartiers column got an intro
line, Confier headline on 2 lines instead of 3; photo viewer images overflowed (Astro responsive styles)
→ contained. Browser-tested: catalogue filters from URL (?offre=location&zone=La Soukra → CL-02, CL-05),
budget list switches with the offer, sélection count + page + WhatsApp message with both refs, visit form
message with date and moment, photo viewer next/prev. Verdict: gate B met for the full-price preview.
