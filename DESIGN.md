# Titan Express booking form: "Clear Day"

Design B. Work folder: `design-own/B/project` (a copy; the original `website/anyvan-style-booking` is untouched).
Screenshots: `design-own/B/shots` (88 pictures). Driver scripts: `design-own/B/lib.js`, `shoot.js`.

## 1. The idea

A clear Sydney day: a pale-sky page, white cards with no lines and a soft blue shadow, and ONE solid royal-blue
button per screen, with the badge red used only as a spark. Each screen answers one question, the answer sits
under the thumb, and the price is always the biggest thing near the button.

Four rules hold the whole form together. A developer adding a new part should follow them:

1. **A container has no line.** Cards are white on the sky page with shadow `--e1` only.
2. **Anything with a line around it can be tapped.** Inputs, tiles, day buttons, pills and steppers all carry a
   1.5px `--edge` line (3:1 or better on every surface). Dashed line = "this one works differently"
   (a public holiday you call about, the "Not sure" size, the typed-item row).
3. **Solid royal blue is the next action and nothing else.** A choice that has been made is shown with a blue
   line, a pale blue fill and a tick, never with a solid fill, so the eye always finds the one button.
4. **Red is where the job ends.** The delivery dot, the last stop of the step road, the tail light of the van,
   the count badge and the dot beside "Booking fee now". Nothing else is red (errors use a darker `--err`).

## 2. Colour tokens

The logo (112 x 112 px, `theme/assets/titan-ib-logo.png`) was sampled in 16-step buckets: white 7179 px,
`#003080` 897 px, `#f00000` 607 px, `#002070` 554 px. Blue average `#1e438d`, red average `#f31515`.
`--badge` is the logo blue exactly. `--spark` is the logo red taken one step darker so white text on it passes.

| Token | Hex | Used for |
|---|---|---|
| `--navy` | `#071a3d` | Headings and body ink (the live site's navy) |
| `--mute` | `#4a5a78` | Secondary text, labels inside fields, captions |
| `--badge` | `#003080` | Logo blue: the wordmark, big prices, the van outline, text on sky-200 |
| `--blue` | `#0b5cff` | The action: primary button, links, focus ring, chosen state line, icons |
| `--blue-d` | `#0847cc` | Hover and pressed for the action |
| `--sky-50` | `#f5f8ff` | Page (bottom of the sky gradient) |
| `--sky-100` | `#eef4ff` | Tint: chosen tile fill, icon wells, notes |
| `--sky-200` | `#dfeaff` | Top of the sky gradient, the fee card, browser theme colour |
| `--sky-300` | `#cfe0ff` | Pale graphics, van quarter marks |
| `--road` | `#9db6ea` | The dashed road (a drawing, never the only sign of state) |
| `--edge` | `#7388b0` | The line around every control |
| `--hair` | `#e1e9f8` | Hairlines between rows inside a card |
| `--off` | `#76849f` | Disabled text (days that can't be booked) |
| `--spark` | `#e60012` | Badge red: see rule 4 |
| `--green` | `#16a34a` | Tick graphics only (3.30 on white, not for text) |
| `--green-ink` | `#0f7a3a` | Green text: day prices, "you get it back" line |
| `--green-tint` | `#e7f6ec` | Tick wells |
| `--err` / `--err-tint` | `#b4141e` / `#fff1f2` | Error text and line / error field fill |
| placeholder | `#5f6f8d` | Example text in empty fields |
| busy button | `#2f63d9` | Primary button while it works (spinner + label) |

No gold, yellow or amber anywhere (`grep -i "gold\|yellow\|figtree"` on `src/` and `build.py` finds nothing).

### Contrast (WCAG ratio, computed with `contrast.py`)

| Foreground | on white | on sky-50 | on sky-100 | on sky-200 | other |
|---|---|---|---|---|---|
| navy | 17.15 | 16.14 | 15.54 | 14.17 | |
| mute | 6.94 | 6.53 | 6.29 | 5.74 | |
| badge | 12.11 | | 10.97 | 10.00 | on sky-300 9.09 |
| blue (text, links) | 5.26 | 4.95 | 4.77 | 4.35 (not used) | |
| green-ink | 5.43 | | 4.92 | | on green-tint 4.86 |
| err | 6.86 | | | | on err-tint 6.25 |
| placeholder | 5.07 | | | | on err-tint 4.61 |
| edge (control lines, needs 3) | 3.57 | 3.36 | 3.24 | | |
| spark (graphics, needs 3) | 4.80 | | 4.35 | 3.97 | |
| off (disabled, exempt) | 3.77 | | | | |
| green (graphics, needs 3) | 3.30 | | | | |
| **white text** on | blue 5.26 | blue-d 7.54 | busy 5.37 | badge 12.11 | navy 17.15, spark 4.80 |

Rule that falls out of the table: **royal-blue text sits only on white, sky-50 or sky-100. On sky-200 (the fee
card, the top of the page) text is navy, mute or badge blue.** The dashed road (2.04 on white) is a drawing: the
state of every step is carried by the dot (edge line, number, tick or van) and the label weight, never by the road.

## 3. Type

- **Display: Plus Jakarta Sans** 600/700/800 for h1, h2, prices, buttons and step numbers. Friendly round
  numerals, which is what makes the prices feel like a banking app.
- **Text: Inter** 400/500/600/700 for everything else. Chosen on purpose: it is the face of the live Titan
  website, so the form reads as part of the same business. Figtree (the other developer's choice) is gone.
- One link, in both `src/page.html` and the layout string in `build.py`:
  `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap`
  plus a `preconnect` to `fonts.gstatic.com`. `display=swap`, so text shows at once in the fallback.
- Fallback stack: `Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
  (display puts "Plus Jakarta Sans" in front of the same stack).
- Scale (px): h1 26 on a phone, up to 32 on desktop / h2 17 (18 to 20 in the sheet and notice) / body 16 /
  sub line 15 / small 13 to 14.5 / label inside a field 12 / captions 11 to 12.5.
  Numbers: the fee "$50" 52, finish and job-summary total 30, bottom-bar price 21, load 19, tier price 18,
  day price 17. Inputs are 16px so iOS never zooms.

## 4. Space, radius, elevation

- Space: 4-point base: 4, 8, 12, 16, 20 (10, 14, 18 and 22 appear where an optical fit needed it). Cards have
  16 to 18 inside on a phone, 22 on desktop; 12 to 14 between cards.
- Radius: `--r-s` 8 (focus shapes, small tags) / `--r-m` 12 (inputs, day buttons) / `--r-l` 14 (tiles, notes) /
  `--r-xl` 20 (cards) / 22 (top of the bottom bar) / 24 (size sheet) / `--r-pill` 999 (buttons, chips, steppers).
- Elevation: `--e1` cards (1px + 24px blue-tinted, very soft) / `--e2` things that float (sticky summary,
  suggestion list, the van marker, chips) / `--e3` the bottom bar (shadow goes up).

## 5. Motion

- State changes: 160ms ease-out (colour, line, fill). Things that enter (size sheet): 240ms
  `cubic-bezier(.2,.8,.2,1)`. Press: scale .98.
- The van "drives in" to its stop on each step change (450ms; from the left going forward, from the right when
  going back: `show()` adds class `bk` to the current step).
- The floating item name: a navy pill rises from the tapped row to the tray (1s), the chip pops, the count bumps.
- Everything animated lives inside `@media (prefers-reduced-motion: no-preference)`. With reduced motion there is
  no fly, no pop, no drive-in, no sheet slide, and transitions are 0s (checked by `node shoot.js calm`).
- Hover styles live inside `@media (hover: hover)` so a phone never shows a stuck hover after a tap.
- Nothing animates layout. No layout jump: the bottom bar and summary reserve their space through
  `--footer-space` and `--top-space`.

## 6. Signature element: the Titan run

One road from a **blue pickup dot** to a **red delivery dot**, with the small Titan van on it. It is the job
itself drawn as a line, so it always tells the customer where they are. It appears in five places, always the
same way round (blue first, red last):

1. **Step indicator.** Four stops on a road. Done = blue dot with a tick and a solid blue road; now = the van on
   a white marker pill; later = a numbered dot on the dashed road; the last stop is the red destination ring.
2. **Step 1 route card.** Blue Pickup dot, dashed rail down the side, red Delivery dot (as in a ride app), with
   the swap button sitting on the rail between them.
3. **Sticky summary on step 4**, **job summary header** and **finish card**: the small upright run glyph
   (`--i-run`) beside "Punchbowl → Bondi".
4. **The load meter is the van.** The box of the van fills from the back doors, with quarter marks, and the cab
   has a red tail light. Used in the "Your load" card, small in the bottom bar on step 2, in the job summary,
   and empty in the "Nothing added yet" state. Over one van load it turns to navy stripes.
5. **The red dot** before the header tagline and before "Booking fee now" is the same spark.

## 7. What changed in the markup

All look-only. Money maths, the fee constant and variants, the check-first gates, cart and checkout, the email
pre-fill, the field names in `send()`, the line properties in `booking()`, storage keys, the four steps and the
required fields are untouched. `src/tb.js` is byte for byte the frozen file (SHA-256 `8e519f19...0af8dd`), and
`catalogue.js`, `icons.js`, `map.js`, `maps-data.js`, `suburbs.js` and `test/` are identical to the original.

`src/app.js` (47 changed lines):
- New `CAB` and `RUNVAN` inline SVGs. `vanBar()` now returns
  `<div class="van[ ov]"><span class="van-box"><i style="width:N%"></i></span>` + CAB + `</div>`.
- `where()`: one `.card.route` with `.leg.leg-a` / `.leg.leg-b`, each `.pt` dot + label + `.fld.ac` suburb +
  `.fld` floor; `.route-mid` holds `<button class="swapbtn" id="swap" aria-label="Swap pickup and delivery">`.
  The suburb input also removes its own `bad` class as soon as the customer types.
- Every text field is `<div class="fld"><label class="f">..</label><input class="in"></div>`: the label sits
  inside the 60px box. `f()` in `details()` returns this; the time select and the notes textarea use it too.
- `what()`: `<div class="card finder"><div class="fld find">…` (the search field is still inside a `.card`).
- `cats()`: `<i class="ic">icon</i><span>label</span><span class="cat-plus">chevron</span>`.
- `mine()`: empty state is `<div class="empty">` + an empty van + "Nothing added yet."
- `photoDraw()`: `#phm` gets class `warn` when there is a message.
- `quickDates()`: `<span class="qd-w">Tue</span><span class="qd-d">29 Dec</span><b>price</b>` (same words).
- `serviceMini()`: drawn marks (van, note, info); the strip now sits between the date card and the price card.
- `pick()`: tier rate is `<small class="tier-rate"><span class="tr-w"><span>…first 30 min</span><span><i> · </i>…per extra 30 min</span></span></small>`
  (same text; it breaks between the two halves, never inside one).
- `LIFT` drawing recoloured with tokens (no gold).
- `details()`: the two field cards carry class `fields` (two columns on desktop).
- `show()`: remembers the last step (`show.was`) to know the drive-in direction; the current step dot holds the van.
- Request thank-you page: a drawn tick (`<div class="okmark" aria-hidden="true">`) above the heading.

`src/page.html`: the font link, a `preconnect`, `<meta name="theme-color" content="#dfeaff">`. Body unchanged.
`build.py`: the same font link and theme-colour meta in the layout string. Nothing else.
`src/app.css`: rewritten from nothing as one stylesheet in 16 numbered sections on the tokens above (518 lines,
46 KB). The old appended "Titan mobile-first refresh" block is not in it.

## 8. For the developer taking this over

- Build: `python build.py` in `project/`. Never hand-edit `dist/` or `theme/`.
- Tests: `node test/prices.test.js`, `node test/catalogue.test.js`, `node test/gates.test.js`. All three pass
  (14364 + 14364 price cases, 14595 catalogue checks, 600 gate checks).
- The gates test pins some strings. Do not restyle these by changing markup:
  the fee card `<dt>Booking fee now</dt><dd>$50</dd><dt>Rest on the day, about</dt>…<dt>Estimated total</dt>…`
  (the big "$50" is done in CSS on the first `dd`), the `#go` labels, and the order of the text in `#sum`.
- JS depends on: `#find` being inside a `.card` (`lift()`), `.sum` being `position:sticky` (`inView()`),
  `--top-space` and `--footer-space` (set by JS), `body[data-booking-step]`.
- Tiles stay 44px or more: day buttons, calendar days from 360px wide (the calendar goes edge to edge at 400px
  and under), steppers, chips, the tick box row (56px).
- Screenshots: `node shoot.js` in `design-own/B` runs everything; or one part:
  `phone` (360x740 full walk), `phone2` (412x915), `over`, `wide` (1280x800 + keyboard walk), `small` (320x568),
  `side` (740x360), `calm` (reduced motion). Each run checks: no sideways scroll, tap targets 44px, nothing past
  the edge, no cut text, banned words, page errors; and blocks every request except the two Google font hosts.
  Last run: ALL OK, blocked requests: none.
- The pretend-shop cart cases (`finish/final-shop.js`) were run against this build from `design-own/B/shopcheck`
  (a copy that reads this `dist/`; DNS off): ALL OK.

## 9. Known weak spots

- Fonts come from Google. On a slow first load the page shows in the system face for a moment, then swaps; the
  metrics are close but a heading can re-wrap once.
- At 320px wide the calendar days are about 40px wide (44px high). 360px and up are 44px.
- The map inside the job summary is drawn by `map.js` (unchanged): its end marker is a chequered flag, not the
  red dot, so the run's colours are not repeated inside the map.
- The words in the "What you're booking" card were left exactly as found, including the line about years of
  experience. That claim is the owner's to confirm or remove.
- A chosen tile is shown by line + tint + tick, not a solid fill. This is deliberate (rule 3) but is quieter
  than the old design.
- Tested in headless Chromium with touch on, not on a real phone or in the real shop.
