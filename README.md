# Personal portfolio

React + Vite portfolio for a developer and UI/UX designer. The content is kept in one place so routine updates do not require editing page components.

## Run it

```sh
npm install
npm run dev
```

Create a production build with `npm run build`.

## Customize content

Edit [`src/data/portfolio.js`](src/data/portfolio.js):

- `profile`: name, intro, location, email, and profile links.
- `projects`: project copy, case study sections, tags, links, and screenshot paths. Add or remove an object to add or remove a case study automatically.
- `skills`: skill groups and their items.
- `playground`: experiment cards.

Put project images in `public/images/`.

- To use a large image on a project card and at the top of its case study, set that project’s `cover` field to a path such as `'/images/colaunch-cover.jpg'`.
- To add more images inside a case study, append objects to its `screenshots` array: `{ src: '/images/colaunch-flow.jpg', alt: 'Description of the screen', caption: 'Optional caption' }`.
- To use a project cover only as a card image, set `cover` and leave `screenshots` empty.
- Playground cards open their own detail page. Add design images to a playground item’s `images` array using the same `{ src, alt, caption }` shape; the detail page will display them automatically.

Contact form submission opens the visitor’s email app. The email, social links, and resume URL are in `profile` in the same file.

## Structure

```text
src/
  components/   shared header, footer, and project card
  data/         centralized portfolio content
  pages/        home and data-driven case study pages
  App.jsx       routes and scroll handling
  main.jsx      React entry point
  styles.css    responsive design system and page styles
```
