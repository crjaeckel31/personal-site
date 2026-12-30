# chrisjaeckel.com

Plain HTML and CSS. No build step: whatever is on `main` is the site.

## Add your images

Put them in `images/` with exactly these names. They appear on their own.

- `portrait.jpg` (shown in black and white automatically)
- `oh-my-guinness.jpg`
- `violet-in-the-field.jpg`
- `boatride.jpg`
- `morning-on-the-lake.jpg`

Use JPGs around 2000 px on the long side. Whatever is here ends up on the public site, and phone photos can
carry the location they were taken, so strip that before uploading.

## Add a painting

1. Upload the image to `images/`.
2. In `painting.html`, copy a `<section class="work">` block and a line in the list, and edit both.
3. Add the same line to the list in `index.html`. Newest goes first in all three places.

## Write a caption

In `painting.html`, type under the medium and size, inside `<figcaption>`. Wrap each
paragraph in `<p>` and `</p>`. Morning on the Lake is the example to copy.

## Add a section

Professional, Music and Writing are commented out in the menus of `index.html` and
`painting.html`. Make the page, then remove the comment marks.
