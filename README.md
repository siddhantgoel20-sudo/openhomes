# Open Homes: openhomes.co.in

Static site. No build step. Hosted on GitHub Pages, custom domain via `CNAME`.

**You only ever need to edit one file for content: `assets/js/data.js`**

---

## Everyday workflow

1. Edit files locally (VS Code or any text editor)
2. Open GitHub Desktop → it shows what changed
3. Write a short message → **Commit to main** → **Push origin**
4. Live in about 60 seconds

---

## Change contact details

`assets/js/data.js` → the `SITE` block at the top.

```js
phone:     "+91 98765 43210",
phoneLink: "+919876543210",     // digits only, with country code, no spaces
whatsapp:  "919876543210",      // digits only, NO + sign
email:     "hello@openhomes.co.in",
```

Leave `instagram`, `pinterest` or `linkedin` as `""` and that link disappears from the site automatically.

---

## Change package prices or specifications

`assets/js/data.js` → the `PACKAGES` block.

- `price`: the headline figure, e.g. `"₹2,000 – 3,000"`
- `basis`: what the figure is per, e.g. `"per sq. ft. of carpet area"`
- `positioning`: the one-line description
- `specs`: the list that opens when someone clicks "Specification"
- `featured: true`: makes that package the dark highlighted one (only set it on one)
- `active: false`: hides a package without deleting it

---

## Add a piece of work

`assets/js/data.js` → the `WORKS` block. Each entry is ONE room, wall, deck or kitchen, not a whole project. Copy one entry from `{` to `}`, paste it below, edit the values.

```js
{
  active: true,
  featured: true,              // true = also shows on the homepage (max 3)
  slug: "villa-crossings",     // lowercase, hyphens, must be unique
  name: "Villa, Crossings Republik",
  location: "Ghaziabad",
  type: "Villa",
  area: "3,400 sq. ft.",
  package: "Luxury",
  scope: "Full home interiors",
  status: "Completed",         // Completed | In progress | Concept
  image: "/assets/img/villa-cover.webp",
  imageAlt: "Living room with double-height ceiling",
  highlight: "Imported sanitaryware and a bespoke staircase balustrade.",
  summary: "One sentence describing the home.",
  brief: "What the homeowner asked for.",
  challenge: "What made it difficult.",
  design:    ["Merged balcony into living", "Reworked kitchen axis"],
  sourcing:  ["Sanitaryware: Dubai", "Lighting: Europe", "Joinery: India"],
  execution: ["Custom balustrade fabrication", "False ceiling in three levels"],
  tags: ["Villa", "Luxury"]
}
```

**Leave any field as `""` or `[]` and it simply won't display.** Never write "TBD" or "Coming soon".

Filters on the Work page appear automatically once there are 4+ projects.

---

## Add a Design Library entry

Same file, `DESIGNS` block. Same rules. `status` is `"Reference"`, `"Concept"` or `"Executed"`.

---

## Change the hero showcase (the fading images)

`assets/js/data.js` → the `SHOWCASE` block.

Each slide has an `image` and a `caption`. To swap a photo without touching any code,
**save your photo over the existing file, keeping the same filename**: e.g. replace `assets/img/showcase-1.jpg` with your own `showcase-1.jpg`.

**Any shape works**: portrait, landscape or square. The whole photo is always shown, padded to fit. Keep the longest edge around **1500 px** and the file under **250 KB**. Landscape photos fill the frame best.

To add a fourth slide, copy one block and point `image` at a new file.

---

## Replacing any placeholder image

Every placeholder shows its own filename and required pixel size. Save your photo
over the file of the same name in `assets/img/` and it appears automatically.

| File | Size | Where it shows |
|---|---|---|
| `showcase-1/2/3/4.jpg` | any shape, ~1500px long edge | Homepage hero carousel (in number order) |
| `work-{slug}.jpg` | 1400 × 1050 (4:3) | Our Work cards |
| `design-{slug}.jpg` | 1600 × 1100 | Design Library cards |
| `founder-gaurav.jpg` | 800 × 1000 | About page |
| `founder-siddhant.jpg` | 800 × 1000 | About page |
| `og.jpg` | 1200 × 630 | Social sharing preview |

For a new project, name the file `project-your-slug.jpg` to match the `slug` in `data.js`,
then set `image: "/assets/img/project-your-slug.jpg"`.

---

## Add photos

1. Resize first: go to **squoosh.app**, set width to **1600px**, export as **WebP**, keep under 250 KB
2. Save into `assets/img/`
3. Reference it in `data.js` as `"/assets/img/your-file.webp"`
4. Always fill in `imageAlt`: it matters for accessibility and search

Cards look best at a 16:11 ratio. If no image is set, a neutral placeholder shows instead: nothing breaks.

---

## Connect the enquiry form

See `docs/form-setup.md`. Once deployed, paste the web app URL into `SITE.formEndpoint` in `data.js`.

Until that's done, the form shows a clear message asking people to call or WhatsApp instead: it never silently discards a submission.

---

## File map

```
/                     index.html          Homepage
/about/               index.html          About Us
/work/                index.html          Our Work
/design-library/      index.html          Design Library
/contact/             index.html          Contact Us
/assets/css/          style.css           All styling: design tokens at the top
/assets/js/           data.js             ← ALL CONTENT LIVES HERE
                      site.js             Behaviour. Don't edit unless you need to.
/assets/img/                              Photographs
/docs/                form-backend.gs     Google Apps Script for the form
                      form-setup.md       Step-by-step form setup
about.html, work.html, contact.html       Redirects from the old site: do not delete
404.html, robots.txt, sitemap.xml, CNAME, .nojekyll
```

---

## Still to be supplied

- [ ] Real phone, WhatsApp and email in `SITE`
- [ ] Instagram / Pinterest / LinkedIn URLs
- [ ] Project photographs and founder portraits
- [ ] Real area figures and completion dates for projects
- [ ] `assets/img/og.jpg`: 1200×630 social sharing image
- [ ] Confirm the per-sq-ft pricing basis wording on the homepage matches how you actually quote
