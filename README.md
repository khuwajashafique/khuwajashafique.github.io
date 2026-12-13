# khuwajashafique.github.io

Source for the personal website of Khuwaja Shafique Ahmed, published at https://khuwajashafique.github.io.

The site is built by GitHub Pages with Jekyll. Everything you edit is plain text.

## Where things live

| To change | Edit |
| --- | --- |
| Name, tagline, email, profile links | `_data/profile.yml` |
| Publications and working papers (APA) | `_data/publications.yml` |
| Short news items | `_data/updates.yml` |
| Projects on the Work page | `_data/projects.yml` |
| Research, Work and About text | `research.md`, `work.md`, `about.md` |
| Home page text | `index.html` |
| Colors and fonts | `assets/css/site.css` |

## Adding a blog post

1. Copy `_drafts/new-post-template.md` into `_posts/`.
2. Rename it `YEAR-MONTH-DAY-short-english-slug.md`, for example `2027-01-15-industrial-policy-notes.md`.
3. Set `title` and `lang` (`en` for English, `sd` for Sindhi) and write the post in Markdown.
4. Commit. The site updates in a minute or two.

Sindhi posts are set right-to-left in a Sindhi font. The writing page has a language filter.

## Adding a CV

Save a PDF as `assets/cv.pdf`. A download link then appears on the About page.

## Publishing

In the repository on GitHub, open Settings, then Pages, and set the source to deploy from the `main` branch, root folder. Every commit to `main` rebuilds the site.

## Previewing on your own computer (optional)

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

The `examples` folder is kept in the repository but is not published.
