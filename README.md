# Vijay Pardhu, portfolio

Personal portfolio built with Next.js 16, React 19, TypeScript, Tailwind CSS 4 and Motion.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit the content

| What | File |
| --- | --- |
| Name, location, GitHub username, feature switches | `config/site-client.ts` |
| Intro text | `config/hero.ts` |
| About, bookmarks, certificates, section order | `config/site.ts` |
| Projects (screenshots go in `public/projects/`) | `config/projects.ts` |
| Social links | `config/socials.ts` |
| Stack | `config/skills.ts` |
| Testimonials (currently sample cards) | `config/testimonials.ts` |
| Books (currently a sample shelf) | `config/books.ts` |

Optional environment variables are listed in `.env.example`. Set
`NEXT_PUBLIC_SITE_URL` to the final domain when deploying.

## Credits

Design and original code by [Aditya Ojha](https://github.com/AdityaKodez/adityaojha),
used under the [MIT License](./LICENSE). Keep the LICENSE file in place.
