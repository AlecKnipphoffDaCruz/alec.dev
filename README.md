# alec.dev

Portfólio em vídeo: projetos e conceitos de backend explicados com código. Astro + MDX + Tailwind, PT e EN.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build
```

## Adicionar um vídeo

1. Suba o vídeo no YouTube (público ou não listado, com incorporação ligada).
2. Crie `src/content/lessons/<slug>/pt.mdx` e `en.mdx` (copie de `oauth/`).
3. Preencha o frontmatter (`youtubeId`, `title`, `track`, `learn`, `timestamps`, `repo`...). `learn` vira a lista "Neste vídeo"..
4. Escreva a descrição longa no corpo. Imagens ficam na mesma pasta:
   `![alt](./diagrama.png)` ou `<Image src={img} alt="..." />`.
5. `git push`: a Vercel publica sozinha.

- `featured: true` coloca o vídeo no destaque.
- `status: em-breve` mostra só o card, sem página.
- `isPresentation: true` marca o vídeo de apresentação.

Rotas: `/videos/<slug>/` (PT) e `/en/videos/<slug>/` (EN).
Cor de destaque: `--color-accent` em `src/styles/global.css`.
Textos da página: `src/i18n/ui.ts` · Perfil e experiência: `src/data/profile.ts`.
