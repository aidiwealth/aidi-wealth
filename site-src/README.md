# site-src

Pages and scripts whose wording follows the compliance switches in Aidi OS (back office → Settings → Compliance).
They are not served from here: `modules/site-copy.ts` reads the wording in force from the Aidi app when the site is
built, fills these in and serves the result (`/advisors/` and `/aidi-ai.js`).

- `advisors.html` — joinaidi.com/advisors. Text the switches reword is swapped by exact match; a block between
  `<!--if:trading-->` and `<!--/if:trading-->` is left out while that switch is off.
- `aidi-ai.js` — the Aidi AI chat. `{{json:id}}` is the wording with that id; `{{help:id:Label}}` is a suggested
  question, left out when its wording is blank.
- `copy-off.json` — the neutral wording, used only if the Aidi app can't be reached during a build.
