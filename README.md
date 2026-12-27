# Heitor Baldo - personal website

A static website in plain HTML, CSS and JavaScript. There is nothing to install or build.

## Structure

```
index.html       Home: introduction, latest preprint, about, research interests
research.html    Papers, works in progress, theses, research notes
teaching.html    Courses, talks and slides
software.html    Python packages and notebooks
cv.html          Appointments, industry, education
css/style.css    All styles, shared by every page
js/main.js       Switches the portrait between photo and illustration
images/          Photo and illustration
```

## Editing

- **Text:** edit the HTML file of that page. To add a paper, talk or package, copy an existing `<article class="entry">` block and change its contents.
- **Colors:** change the values at the top of `css/style.css`.
- **Menu and footer:** these are repeated in all five HTML files, so change them in each one.
- **PDFs:** the links point to `https://heitorbaldo.github.io/files/`. Keep that folder online, or update the links if you move the files.

## Viewing it on your computer

Open `index.html` in a browser.

## Publishing with GitHub Pages

1. Create a repository, for example `webpage`, and upload everything in this folder.
2. In the repository, open Settings > Pages and deploy from the `main` branch, folder `/ (root)`.
3. The site appears at `https://heitorbaldo.github.io/webpage/`.

## Credits

Font: EB Garamond, from Google Fonts. Icons: Font Awesome Free 6.7.2 (CC BY 4.0) and Simple Icons 13 (CC0).
