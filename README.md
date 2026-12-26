# Titan Express booking form: design B, "Clear Day"

This branch holds one thing: the look of design B for the Titan Express item booking form.
It is a reference. Nothing on this branch is live, and it is not part of the Shopify theme.

The live booking form is design C ("Docket"). It lives on the `main` branch and shows at
`/pages/book-online`.

This branch has its own separate history on purpose. Do not merge it into `main`.

## What is here

| File | What it is |
| --- | --- |
| `DESIGN.md` | The design rules: the idea, colours, type sizes, spacing, corners, shadows, motion and each component. Start here. |
| `src/app.css` | The stylesheet. This is the look. |
| `src/page.html` | The page shell the form is drawn into. |
| `src/app.js` | The code that draws each step. Read it for the markup and class names that `app.css` styles. |
| `src/icons.js` | The line icons. |
| `index.html` | The whole form in design B as one page. Download it and open it in a browser to click through all four steps. It is a draft copy: no booking is sent. Its last button still opens the real Titan Express checkout, where a card that is entered is really charged, so do not pay there. |
| `screenshots/` | Phone-size pictures of the four steps, the error states, the size sheet and the thanks page. |

`DESIGN.md` names a build folder (`design-own/B/...`), 88 screenshots and driver scripts. Those sit on
the owner's computer and are not on this branch. Sections 1 to 6 and 9 of `DESIGN.md` are the parts to read.

## How to use it

Take the **look** from this branch: the colour tokens, type scale, white cards with the soft blue
shadow, the one solid royal-blue button per screen, the pill shapes and the spacing. `DESIGN.md`
explains each of them and `src/app.css` is the working stylesheet.

Take the **behaviour** from `main`. Prices, dates, the checks before payment, the checkout
hand-over and the customer wording live in these files on `main`:

- `assets/titan-ib.js`
- `assets/titan-ib.css`
- `sections/titan-item-booking.liquid`
- `layout/titan-item-booking.liquid`
- `templates/page.item-booking.json`
- `snippets/titan-book-card.liquid`

Do **not** copy `src/app.js` or the script inside `index.html` over the live files. This copy was
built at 1am on 26 December 2026. The live form has changed since then, and this copy does not have:

- weekends priced the same as weekdays,
- Saturday 26 and Monday 28 December 2026 open for online booking,
- the red service lines on the Standard, VIP and Express cards,
- runs outside Sydney coming in as a request with nothing to pay,
- start times that have already passed being blocked,
- the owner's own wording on the "What you're booking" card and the help notice.

The screenshots show the 1am draft too, so their dates, prices and notes are out of date. Use
them for the look only.

## House rules for anything a customer reads

- Say "we" and "us". Do not use the owner's name on booking pages.
- The customer pays a "$50 booking fee" online and "the rest on the day".
- Never write "insured", "insurance" or "covered".
- The service is "one man and oversize van". Do not promise any other vehicle or crew size.
- Brand colours are navy, royal blue and the badge red. No yellow or gold.
- The form has four steps. Do not add steps.
- No private API keys in theme files.
- Nothing goes to `main` without the owner's approval. `main` is the live website.
