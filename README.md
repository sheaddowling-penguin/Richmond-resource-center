# Richmond Resource Center

A beginner-friendly, mobile-responsive resource directory built with plain HTML, CSS, and JavaScript. It does not need a database, paid website builder, or coding framework.

## Open the website

1. Unzip the folder.
2. Open `index.html` in Chrome, Safari, Edge, or Firefox.
3. The site works locally. Internet access is only needed when a visitor clicks an external resource link.

## Edit the content

Open `app.js` in a text editor such as Visual Studio Code.

All categories, topics, phone numbers, descriptions, and website links are inside the `RESOURCE_DATA` section near the top of the file. Keep the commas, quotation marks, brackets, and braces in place.

Example resource:

```js
{
  name: "Organization name",
  bestFor: "A short description",
  description: "What the organization does.",
  services: ["First service", "Second service"],
  phone: "804-555-1234",
  url: "https://example.org/"
}
```

## Change the site name or welcome message

Open `index.html` and search for:

- `Richmond Resource Center`
- `Find the right help`
- `Choose the problem you are facing`

Replace the text between the HTML tags, but do not delete the tags themselves.

## Change colors

Open `styles.css`. The main colors are at the top under `:root`.

- `--accent` controls the main green.
- `--warning` controls urgent-help buttons.
- `--paper` controls the page background.
- `--ink` controls the main text.

## Navigation video

The supplied `navigation-guide.mp4` is a simple silent walkthrough. Replace it with a narrated recording later by:

1. Naming the new file `navigation-guide.mp4`.
2. Placing it in the same folder as `index.html`.
3. Replacing `video-poster.png` if desired.

## Publish it free

### GitHub Pages
1. Create a free GitHub account and a new repository.
2. Upload all files from this folder.
3. Open **Settings → Pages**.
4. Set the source to the main branch and root folder.
5. GitHub will provide a public website address.

### Netlify
1. Create a free Netlify account.
2. Drag the unzipped website folder into Netlify’s deployment page.
3. Netlify will publish it and provide a public address.

## Important maintenance

This is a public-service directory. Programs, hours, funding, eligibility, and phone numbers can change.

Recommended process:
- Review every link and phone number at least once every three months.
- Add a visible “last reviewed” date after each review.
- Prefer official government and nonprofit websites.
- Call organizations before publishing details that are not clearly listed online.
- Never promise eligibility, funding, shelter availability, legal representation, or debt forgiveness.
- Do not collect sensitive personal information without a privacy and security plan.

## Accessibility included

The starter site includes:
- Keyboard navigation
- Visible focus states
- Semantic headings and buttons
- A “skip to content” link
- Mobile-responsive layouts
- High-contrast urgent-help links
- Search
- Expandable topic sections

Before a public launch, test with real users, including people using phones, screen readers, larger text, limited bandwidth, and limited digital experience.
