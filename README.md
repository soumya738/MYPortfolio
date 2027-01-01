# Portfolio

Static portfolio for Soumya Ankireddypalli, focused on product design and frontend development.

## Run locally

No dependencies or build step are needed. From the repository root:

```sh
python -m http.server 8000
```

Open http://localhost:8000 and use the project cards to navigate to the case studies.

- `index.html`: portfolio and project cards
- `case-studies.html`: retrospective project narratives, implemented workflows, limitations and future validation plans
- `styles.css`: shared responsive design tokens, light/dark themes
- `portfolio.js`: mobile navigation and persisted theme preference
- `assets/corpcart-notebook.jpg` and `assets/corpcart-shirt.jpg`: catalog imagery from the owner's [CorpCart project](https://github.com/soumya738/CorpCart)

The project preview designs are illustrative rather than screenshots (the CorpCart preview uses actual catalog imagery). The existing profile photo and résumé PDF are preserved.

The site can be deployed as static files on the existing Vercel project. Verify the production branch in Vercel before merging the review branch.
