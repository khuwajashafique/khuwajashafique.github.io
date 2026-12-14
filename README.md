# khuwajashafique.github.io

Personal website of Khuwaja Shafique Ahmed: https://khuwajashafique.github.io

The site uses the [Academic Pages](https://github.com/academicpages/academicpages.github.io) template (Jekyll, MIT licence). Everything you edit is plain text.

## Where things live

| To change | Edit |
| --- | --- |
| Name, short biography, email, profile links in the left column | `_config.yml` (the `author` block) |
| Menu at the top | `_data/navigation.yml` |
| Home page (About me) | `_pages/about.md` |
| Research page | `_pages/research.md` |
| CV page | `_pages/cv.md` |
| Publications | one file per item in `_publications/` |
| Teaching | one file per course in `_teaching/` |
| Projects | one file per project in `_portfolio/` |
| Blog posts | one file per post in `_posts/` |
| Talks (optional) | one file per talk in `_talks/`, then add a Talks link in `_data/navigation.yml` |
| PDFs and other downloads | `files/` (they appear at `/files/name.pdf`) |
| Photos and images | `images/` |

## Add a publication

1. Copy `_publications/2023-priority-article.md`, or finish that file: replace each `ADD` and delete the line `published: false`.
2. Write the `citation` line in APA 7th edition.
3. Use `category: manuscripts` for journal articles, `conferences` for conference papers and `working_papers` for working papers.

## Add a blog post

1. Copy `_drafts/new-post-template.md` into `_posts/`.
2. Rename it `YEAR-MONTH-DAY-short-english-slug.md`.
3. Set the title, date and permalink. For a Sindhi post, add the line `lang: sd`: it is then set right to left in a Sindhi typeface.

## Add a photo

Save a picture in `images/` and set `avatar: "yourfile.jpg"` in the `author` block of `_config.yml`.

## Add a CV file

Save a PDF as `files/cv.pdf`. A download link appears at the top of the CV page.

## Publish

The site is built by GitHub Actions each time you commit to `main`. One setting is needed once:
in the repository, open **Settings**, then **Pages**, and under **Build and deployment** set **Source** to **GitHub Actions**.
Then open the **Actions** tab to follow each build.

## Preview on your own computer (optional)

```
bundle install
npm install
npm run build:js
bundle exec jekyll serve
```

Then open http://localhost:4000. Restart `jekyll serve` after you change `_config.yml`.
`npm run build:js` creates the menu script; the site also works without it, but the top menu will not collapse on narrow screens.

The `examples` folder is kept in the repository but is not published.
