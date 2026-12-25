# All Things Travel

The website for All Things Travel in Cordova, Tennessee. It is a static site built
with [Astro](https://astro.build), [Tailwind CSS](https://tailwindcss.com) and
[daisyUI](https://daisyui.com), and hosted on Netlify.

## Add a travel agent

You need two files in `src/content/agents/`: a photo and a text file.

1. **Add the photo.** Name it after the agent in lowercase with hyphens, such as
   `jane-smith.jpg`. Use a JPG or PNG that is roughly square, with the face near
   the center, and at least 400 x 400 pixels. The site crops it to a circle and
   shrinks it for you.
2. **Copy `_template.md`** and name the copy to match, such as `jane-smith.md`.
   Leave off the underscore, because files that start with one are not published.
3. **Fill in the details:**

   ```md
   ---
   name: Jane Smith
   photo: ./jane-smith.jpg
   order: 9
   summary: >
     A short introduction of two to four sentences for the card.
   ---

   The full bio, shown when visitors click "More Information".

   Leave a blank line between paragraphs.
   ```

4. **Preview the site,** then publish it. Both are covered below.

| Field     | What it does                                                          |
| --------- | --------------------------------------------------------------------- |
| `name`    | The name on the card and in the pop-up                                |
| `photo`   | The photo's file name, starting with `./`                             |
| `order`   | Position on the page; lower numbers come first                        |
| `summary` | The text on the card; keep each line indented by two spaces           |

The card, pop-up and position in the grid are created automatically.

### Edit or remove an agent

- **Edit:** change the agent's `.md` file.
- **Reorder:** change the `order` numbers. Gaps are fine.
- **Replace a photo:** add the new file and update `photo` if the name changed.
- **Remove:** delete the agent's `.md` file and photo.

## Other common changes

| To change                                        | Edit                              |
| ------------------------------------------------ | --------------------------------- |
| Phone, address, hours, menu or partner links     | `src/data/site.ts`                |
| Favorite Places photos                           | `src/data/places.ts`              |
| Travel Resources links                           | `src/data/resources.ts`           |
| Our Philosophy text                              | `src/components/Philosophy.astro` |
| Colors                                           | `src/styles/global.css`           |
| Order of the sections                            | `src/pages/index.astro`           |

## Preview on your computer

Install [Node.js](https://nodejs.org) 24. If you use `nvm`, run `nvm install` in
this folder instead. Then run:

```sh
npm install     # first time only
npm run dev
```

Open <http://localhost:4321>. The page updates as you save. Press `Ctrl+C` to stop.

Before publishing, run `npm run build`. It reports problems such as a missing photo
or field.

## Publish

Netlify publishes the site whenever `master` changes on GitHub.

1. Create a branch, commit your changes and push it.
2. Open a pull request into `master`. Netlify adds a preview link.
3. Check the preview, then merge.

If a build fails, the current site stays online. The Netlify deploy log shows which
file needs fixing.

The build settings are in `netlify.toml` and the Node.js version is in `.nvmrc`, so
nothing needs to be set in the Netlify dashboard.

## Project structure

```text
public/               Files copied as they are (favicon)
src/
  assets/             Logo, main photo and Favorite Places photos
  components/         One file per section of the page
  content/agents/     One text file and one photo per agent
  content.config.ts   The fields each agent file must have
  data/               Business details and lists of links
  layouts/            The page shell: title, description and fonts
  pages/index.astro   The home page
  styles/global.css   Colors and shared styles
```

The finished site is generated in `dist/`. Don't edit or commit that folder.
