# Landing page de vídeo-aulas — Alec Knipphoff da Cruz

> Documento de briefing e especificação. Serve para guiar o desenvolvimento da landing page (por mim ou por uma IA de código como o Claude Code) do início ao deploy.

---

## 1. A ideia em uma frase

Uma landing page pessoal que reúne **vídeo-aulas gravadas por mim** sobre backend, banco de dados, arquitetura, mensageria e cloud, funcionando como um **portfólio que prova conhecimento**: em vez de só mostrar projetos, eu mostro que sei explicar como sistemas reais funcionam.

## 2. Por que isso existe

- Portfólio de projetos virou commodity: qualquer pessoa gera vários projetos com IA em pouco tempo, e recrutadores passam batido.
- Explicar um conceito em vídeo, com código e decisões justificadas, é muito mais difícil de fingir. Mostra **domínio técnico, comunicação e iniciativa**, que são exatamente o que uma entrevista tenta medir.
- O diferencial do conteúdo é a **experiência real em produção** (cadastro, autenticação, KYC, Kafka, Keycloak), não tutoriais genéricos.

## 3. Objetivos

| Objetivo | Como a página atende |
|---|---|
| Ser o link principal do meu perfil no LinkedIn | Link fixado no perfil e compartilhado em posts |
| Mostrar quem eu sou em menos de 1 minuto | Introdução forte + vídeo de apresentação logo no topo |
| Fazer o visitante assistir pelo menos um vídeo | Vídeo em destaque e mais recente com player embutido |
| Organizar o conteúdo por tema | Trilhas filtráveis (Backend, Banco, Arquitetura, Mensageria, Cloud) |
| Ligar cada vídeo a código real | Link do repositório no GitHub em cada aula |
| Facilitar contato | Seção final com LinkedIn, GitHub e e-mail |

## 4. Público

1. **Recrutadores e tech leads** vindos do LinkedIn, majoritariamente pelo celular, com pouco tempo.
2. **Devs iniciantes e intermediários** que querem aprender backend Java com exemplos reais.
3. (Futuro) **Empresas internacionais**, por isso a página deve suportar PT e EN.

---

## 5. Sobre mim (conteúdo base da página)

**Nome:** Alec Knipphoff da Cruz
**Posicionamento:** Desenvolvedor backend Java
**Localização:** Santa Cruz do Sul, RS, Brasil

**Contatos**
- LinkedIn: https://www.linkedin.com/in/alec-knipphoff-da-cruz-155358314
- GitHub: https://github.com/AlecKnipphoffDaCruz
- E-mail: alecknipcruz@gmail.com

**Formação**
- Ciência da Computação, UNISC (4º semestre em nov/2026)
- AWS Certified Cloud Practitioner (CLF-C02), aprovado em out/2026
- Inglês avançado (EF SET C2)

**Experiência**
- **Aprendiz de tecnologia, KTO** (plataforma de iGaming, contratado pela Apollo Operations), até out/2026
  - Time de cadastro, autenticação e KYC
  - Arquitetura hexagonal (convenção de pastas `zin` / `zout` / `zdto`)
  - O cadastro disparava um evento no Kafka; migrei um consumer desse evento do monolito para um microserviço
  - Autenticação com OAuth2, Keycloak e JWT
  - Kubernetes em nível básico: declaração de paths de endpoints e acompanhamento de logs e deploys no ArgoCD
  - Criei um agente de verificação de logs usando o Claude
- **Desenvolvedor full stack autônomo, Teccon Engenharia e Tecnologia** (fev/2026 a jun/2026)
- **Co-fundador da Clyst** (startup)
- **Voluntário na APAE** de Santa Cruz do Sul (mar/2023 a ago/2023)

**Stack**
- Principal: Java, Spring Boot, PostgreSQL, Docker, Kafka, Keycloak, AWS
- Secundária: React, HTML, CSS, Tailwind, Git
- Outros: Python (projetos acadêmicos de machine learning), Kubernetes básico

> Atenção: na página, o cargo na KTO deve aparecer como **Aprendiz de tecnologia**, que é o cargo real. Recrutadores conferem.

---

## 6. Estrutura da página

```mermaid
flowchart TD
    A[Header fixo<br/>logo · navegação · PT/EN] --> B[Hero<br/>introdução longa + fundo 3D]
    B --> C[01 · Apresentação<br/>vídeo de quem eu sou]
    C --> D[02 · Destaque + Mais recente<br/>dois vídeos lado a lado]
    D --> E[03 · Trilhas<br/>filtros + grade de aulas]
    E --> F[Modal / página da aula<br/>player · descrição · timestamps · repo]
    E --> G[04 · Sobre<br/>história + experiência]
    G --> H[05 · Contato<br/>LinkedIn · GitHub · e-mail]
    H --> I[Footer]
```

### 6.1 Header
- Logo em texto monoespaçado, ex.: `alec.dev`
- Links âncora: Apresentação, Destaque, Trilhas, Sobre, Contato
- Seletor de idioma PT | EN
- Fica fixo no topo com fundo semitransparente ao rolar
- No celular, vira menu hambúrguer

### 6.2 Hero (introdução maior)
- **Sem** selo de "aberto a oportunidades"
- Linha pequena em mono acima do título: `// backend · banco de dados · arquitetura · mensageria`
- Título grande, ex.: **"Backend explicado do jeito que ele roda em produção."**
- Dois parágrafos de introdução:
  1. Quem sou e com o que trabalhei (cadastro, autenticação e KYC, Spring Boot, Kafka, Keycloak, PostgreSQL)
  2. O que é o canal: aulas com conceito, código e problemas do mundo real, cada uma com repositório aberto
- Botões: **Assistir apresentação** (principal) e **Explorar aulas** (secundário)
- Linha de chips com a stack
- **Fundo 3D** (ver seção 8)

### 6.3 Apresentação
- Vídeo curto (1 a 3 min) de apresentação, com player embutido
- Ao lado, três blocos curtos: **O formato**, **O foco**, **O código**

### 6.4 Destaque + Mais recente
- Card grande: vídeo em destaque (o melhor ou o mais importante), escolhido manualmente via `featured: true`
- Card menor: o vídeo mais recente, calculado automaticamente pela data de publicação
- Se o destaque também for o mais recente, mostrar o segundo mais recente no card menor

### 6.5 Trilhas (grade de aulas)
- Filtros em chips: Todos, Backend, Banco de dados, Arquitetura, Mensageria, Cloud
- Cada trilha tem uma cor própria (usada na tag e na thumbnail)
- Card de vídeo:
  - Thumbnail (do YouTube ou personalizada)
  - Trilha + duração
  - Título
  - Descrição de 1 a 2 linhas
  - Tags de tecnologia
  - Selo "em breve" para aulas ainda não gravadas
- Clique no card abre um modal (ou rota `/aulas/:slug`) com:
  - Player
  - Descrição completa
  - "O que você vai aprender" (lista)
  - Timestamps clicáveis
  - Botão para o repositório no GitHub
  - Botão "Assistir no YouTube"

### 6.6 Sobre
- Dois parágrafos contando a história
- Coluna com cards de experiência e certificação

### 6.7 Contato
- Título chamativo, ex.: **"Bora conversar?"**
- Frase curta convidando para sugestões de aula, dúvidas ou propostas
- Botões: LinkedIn, GitHub, e-mail (`mailto:`)
- Botão opcional para baixar o currículo em PDF

### 6.8 Footer
- © ano + nome
- Links repetidos de forma discreta

---

## 7. Design

### 7.1 Direção
Escuro, técnico e limpo, com um único toque de cor forte. A sensação deve ser de "documentação técnica bem feita com personalidade", não de template genérico de portfólio.

### 7.2 Cores
Base **preta** + **uma cor secundária**. A escolha final da secundária fica em aberto; as opções abaixo funcionam bem sobre preto:

| Papel | Valor sugerido |
|---|---|
| Fundo | `#000000` ou `#0A0A0A` |
| Superfície (cards) | `#111111` |
| Borda | `#222222` |
| Texto principal | `#F2F2F2` |
| Texto secundário | `#A3A3A3` |

**Opções de cor secundária (escolher uma):**
- Verde-limão `#C6F432` (energético, muito chamativo)
- Violeta `#8B7CFF` (tecnológico, mais sóbrio)
- Laranja `#FF6B2C` (quente, destaca bem no LinkedIn)
- Ciano `#22D3EE` (frio, combina com 3D)

Regras:
- A secundária aparece só em: botão principal, palavra-chave do título, links ativos, filtro selecionado e no elemento 3D.
- Cores das trilhas podem ser variações suaves da secundária, ou uma paleta pequena e dessaturada.
- Todo texto deve ter contraste mínimo de 4.5:1.
- Deixar a cor secundária numa única variável CSS (`--accent`) para trocar fácil.

### 7.3 Tipografia
- Títulos: **Space Grotesk** (600–700)
- Texto: **Inter** (400–500)
- Detalhes técnicos, tags, logo: **JetBrains Mono**
- Título do hero: `clamp(44px, 6.4vw, 84px)`, espaçamento entre letras levemente negativo

### 7.4 Thumbnails
Padronizar um template (Figma ou Canva) para todas as thumbnails:
- Fundo preto
- Título curto em Space Grotesk na cor da trilha
- Tag da trilha no canto
- Sempre a mesma posição e tamanho

Uma grade de thumbs consistentes passa ar profissional mesmo com poucos vídeos.

### 7.5 Componentes e detalhes
- Cantos arredondados: 12–20px em cards, pill nos chips
- Bordas finas (1px), sem sombras pesadas
- Hover nos cards: borda fica na cor da trilha e o card sobe 2–4px
- Animações de entrada suaves ao rolar (fade + leve translate), respeitando `prefers-reduced-motion`

---

## 8. Fundo 3D (a decidir na hora)

A ideia é um fundo chamativo no hero. Opções, da mais leve para a mais pesada:

| Opção | Como | Prós | Contras |
|---|---|---|---|
| A. CSS 3D | Grade em perspectiva animada + cubos wireframe girando com `transform-style: preserve-3d` | Zero dependências, leve | Menos "uau" |
| B. React Three Fiber | Cena Three.js com geometria (ex.: cubos, toro, rede de nós) reagindo ao mouse | Muito impacto, controle total | +bundle, precisa otimizar |
| C. Spline | Cena 3D montada no Spline e embutida com `@splinetool/react-spline` | Visual bonito sem código 3D | Depende de serviço externo, mais pesado |

**Ideias de cena que combinam com o tema backend:**
- Rede de nós conectados (como microserviços trocando eventos), com "pacotes" de luz viajando pelas arestas
- Cubos flutuando (containers) que giram devagar
- Grade infinita em perspectiva (estilo synthwave discreto) com a cor secundária

**Requisitos independentemente da opção:**
- Não pode atrapalhar a leitura do texto (opacidade, posição à direita ou desfoque)
- Pausar animação quando o hero sair da tela
- Versão estática para `prefers-reduced-motion`
- No celular: versão simplificada ou imagem estática
- Carregar o 3D de forma lazy, depois do conteúdo principal

---

## 9. Vídeos: como funciona o upload

1. Gravo o vídeo e subo no **YouTube**.
2. Visibilidade: **Público** ou **Não listado** (não listado só aparece para quem tem o link, e o embed funciona). **Privado não funciona** no embed.
3. No YouTube Studio, conferir se **"Permitir incorporação"** está ligado (vem ligado por padrão).
4. Copio o ID do vídeo (o trecho depois de `watch?v=` ou `youtu.be/`).
5. Adiciono uma entrada no arquivo `src/data/videos.json`.
6. Faço commit e push; a Vercel publica sozinha.

O vídeo toca **dentro da página**, com o player do YouTube, e as views contam no canal.

### 9.1 Player
- Usar **embed leve**: mostrar só a thumbnail e carregar o iframe no clique, com [`lite-youtube-embed`](https://github.com/paulirish/lite-youtube-embed) ou `react-lite-youtube-embed`.
- Domínio `youtube-nocookie.com` para o modo de privacidade aprimorada.
- Thumbnail padrão do YouTube: `https://i.ytimg.com/vi/<ID>/maxresdefault.jpg` (fallback para `hqdefault.jpg`).
- Sempre `aspect-ratio: 16 / 9`.

### 9.2 Modelo de dados (`videos.json`)

```json
{
  "id": "slug-unico-da-aula",
  "youtubeId": "ID_DO_YOUTUBE",
  "title": "Título da aula",
  "shortTitle": "Título curto para a thumb",
  "track": "backend | banco | arquitetura | mensageria | cloud",
  "level": "iniciante | intermediário | avançado",
  "duration": "12:34",
  "publishedAt": "2026-12-01",
  "description": "Descrição curta de 1 a 2 linhas.",
  "longDescription": "Descrição completa para o modal.",
  "learn": ["Tópico 1", "Tópico 2"],
  "timestamps": [{ "time": "00:00", "label": "Introdução" }],
  "tags": ["java", "spring"],
  "repo": "https://github.com/AlecKnipphoffDaCruz/...",
  "featured": false,
  "status": "publicado | em-breve",
  "isPresentation": false,
  "lang": "pt"
}
```

### 9.3 Vídeos de mock (para testar formato)

São vídeos públicos de outros canais, **só para validar layout, player e filtros**. Trocar pelos meus antes de publicar. Se algum ID não carregar, substituir por outro vídeo qualquer.

```json
[
  {
    "id": "apresentacao",
    "youtubeId": "bDWApqAUjEI",
    "title": "[MOCK] Vídeo de apresentação",
    "shortTitle": "Apresentação",
    "track": "arquitetura",
    "level": "iniciante",
    "duration": "—",
    "publishedAt": "2026-11-01",
    "description": "Mock do vídeo de apresentação.",
    "tags": [],
    "repo": null,
    "featured": false,
    "status": "publicado",
    "isPresentation": true,
    "lang": "pt"
  },
  {
    "id": "hexagonal",
    "youtubeId": "bDWApqAUjEI",
    "title": "[MOCK] Hexagonal Architecture: What You Need To Know",
    "shortTitle": "Arquitetura hexagonal",
    "track": "arquitetura",
    "level": "intermediário",
    "duration": "—",
    "publishedAt": "2026-11-05",
    "description": "Portas, adaptadores e como organizar o código.",
    "tags": ["arquitetura", "java"],
    "repo": "https://github.com/AlecKnipphoffDaCruz",
    "featured": false,
    "status": "publicado",
    "isPresentation": false,
    "lang": "en"
  },
  {
    "id": "oauth",
    "youtubeId": "996OiexHze0",
    "title": "[MOCK] OAuth 2.0 and OpenID Connect (in plain English)",
    "shortTitle": "OAuth2 e OIDC",
    "track": "backend",
    "level": "intermediário",
    "duration": "—",
    "publishedAt": "2026-11-10",
    "description": "Fluxos de autorização e tokens explicados sem jargão.",
    "tags": ["oauth2", "jwt", "keycloak"],
    "repo": "https://github.com/AlecKnipphoffDaCruz",
    "featured": true,
    "status": "publicado",
    "isPresentation": false,
    "lang": "en"
  },
  {
    "id": "postgres",
    "youtubeId": "n2Fluyr3lbc",
    "title": "[MOCK] PostgreSQL in 100 Seconds",
    "shortTitle": "PostgreSQL",
    "track": "banco",
    "level": "iniciante",
    "duration": "—",
    "publishedAt": "2026-11-15",
    "description": "Visão rápida do banco relacional mais querido.",
    "tags": ["postgresql", "sql"],
    "repo": "https://github.com/AlecKnipphoffDaCruz",
    "featured": false,
    "status": "publicado",
    "isPresentation": false,
    "lang": "en"
  },
  {
    "id": "docker",
    "youtubeId": "gAkwW2tuIqE",
    "title": "[MOCK] Learn Docker in 7 Easy Steps",
    "shortTitle": "Docker",
    "track": "cloud",
    "level": "iniciante",
    "duration": "—",
    "publishedAt": "2026-11-20",
    "description": "Dockerfile, imagens e containers na prática.",
    "tags": ["docker"],
    "repo": "https://github.com/AlecKnipphoffDaCruz",
    "featured": false,
    "status": "publicado",
    "isPresentation": false,
    "lang": "en"
  },
  {
    "id": "kafka-pratica",
    "youtubeId": null,
    "title": "Kafka na prática: producer, consumer e o que dá errado",
    "shortTitle": "Kafka na prática",
    "track": "mensageria",
    "level": "intermediário",
    "duration": "—",
    "publishedAt": null,
    "description": "Do primeiro evento ao consumer que falha, e como lidar com isso.",
    "tags": ["kafka", "spring"],
    "repo": null,
    "featured": false,
    "status": "em-breve",
    "isPresentation": false,
    "lang": "pt"
  },
  {
    "id": "monolito-consumer",
    "youtubeId": null,
    "title": "Migrando um consumer do monolito para um microserviço",
    "shortTitle": "Saindo do monolito",
    "track": "mensageria",
    "level": "intermediário",
    "duration": "—",
    "publishedAt": null,
    "description": "Como tirar um consumer do monolito sem perder eventos.",
    "tags": ["kafka", "microserviços"],
    "repo": null,
    "featured": false,
    "status": "em-breve",
    "isPresentation": false,
    "lang": "pt"
  }
]
```

### 9.4 Primeiras aulas planejadas (conteúdo real)
1. Arquitetura hexagonal com Spring Boot, do zero
2. Kafka na prática: producer, consumer e o que dá errado
3. Autenticação com Keycloak e JWT num microserviço
4. Migrando um consumer do monolito para um microserviço
5. Índices no PostgreSQL e como ler um EXPLAIN
6. Deploy de uma API Spring na AWS

Regra de ouro: **nada de código ou detalhe interno da KTO**. Explicar o conceito e recriar num projeto próprio.

---

## 10. Stack técnica

| Camada | Escolha | Motivo |
|---|---|---|
| Framework | **React + Vite + TypeScript** | Já domino React; Vite é rápido e simples |
| Estilo | **Tailwind CSS** | Já uso; tokens de cor fáceis de trocar |
| 3D (se opção B) | **@react-three/fiber + @react-three/drei** | Padrão do ecossistema React para Three.js |
| Animações | **Framer Motion** (ou CSS puro) | Entradas suaves e modal |
| Player | **react-lite-youtube-embed** | Leve, carrega o iframe só no clique |
| i18n | **react-i18next** ou JSON simples por idioma | PT e EN |
| Ícones | **lucide-react** | Traço fino, combina com o visual |
| Deploy | **Vercel** | Deploy automático a cada push |
| Alternativa de deploy | **S3 + CloudFront** | Pratica AWS e vira assunto de entrevista |
| Domínio | ex.: `alecdacruz.dev` | Fica melhor no LinkedIn do que um subdomínio |

### 10.1 Estrutura de pastas

```
landing-videoaulas/
├── public/
│   ├── og-image.png          # preview do link no LinkedIn (1200x630)
│   ├── favicon.svg
│   └── curriculo-alec.pdf
├── src/
│   ├── components/
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── Background3D.tsx
│   │   ├── PresentationSection.tsx
│   │   ├── FeaturedSection.tsx
│   │   ├── TracksSection.tsx
│   │   ├── VideoCard.tsx
│   │   ├── VideoModal.tsx
│   │   ├── YouTubePlayer.tsx
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   ├── videos.json
│   │   └── tracks.ts         # nome, slug e cor de cada trilha
│   ├── i18n/
│   │   ├── pt.json
│   │   └── en.json
│   ├── hooks/
│   │   └── useVideos.ts      # destaque, mais recente, filtro
│   ├── types/
│   │   └── video.ts
│   ├── styles/
│   │   └── index.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── tailwind.config.ts
└── package.json
```

### 10.2 Fluxo dos dados

```mermaid
flowchart LR
    YT[YouTube<br/>vídeo público ou não listado] -->|ID do vídeo| JSON[videos.json]
    JSON --> HOOK[useVideos<br/>destaque · recente · filtro]
    HOOK --> FEAT[Destaque + Recente]
    HOOK --> GRID[Grade de trilhas]
    GRID -->|clique| MODAL[Modal da aula]
    MODAL --> PLAYER[Player lite-youtube<br/>youtube-nocookie]
    GIT[git push] --> VERCEL[Vercel build] --> SITE[alecdacruz.dev]
```

### 10.3 Regras de lógica
- **Apresentação:** o vídeo com `isPresentation: true`.
- **Destaque:** o primeiro com `featured: true` e `status: "publicado"`.
- **Mais recente:** o publicado com maior `publishedAt`, excluindo apresentação e destaque.
- **Grade:** todos exceto a apresentação, ordenados por `publishedAt` decrescente, com os `em-breve` no final.
- **Filtro:** estado na URL (`?trilha=mensageria`) para que o link filtrado possa ser compartilhado.
- Aulas `em-breve` não abrem modal; mostram só o selo.

---

## 11. SEO e compartilhamento no LinkedIn

- `<title>`: "Alec Knipphoff da Cruz · Backend Java em vídeo"
- `<meta name="description">` com 1 frase de posicionamento
- **Open Graph** (essencial, é o card que aparece no post do LinkedIn):
  - `og:title`, `og:description`, `og:url`
  - `og:image` com 1200x630px: fundo preto, nome, frase e um elemento visual do 3D
- `twitter:card = summary_large_image`
- Testar o preview no [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) antes de postar
- `lang="pt-BR"` / `lang="en"` conforme o idioma

## 12. Responsividade, acessibilidade e performance

**Responsivo (mobile first, a maioria vem do celular)**
- Uma coluna no celular, duas ou três no desktop
- Vídeo em destaque aparece antes do texto lateral no celular
- Áreas de toque com no mínimo 44px

**Acessibilidade**
- Botões e links reais (`<button>`, `<a>`), navegáveis por teclado
- `aria-label` em botões só com ícone (ex.: play)
- Foco visível
- Contraste mínimo de 4.5:1
- `prefers-reduced-motion` desliga 3D animado e transições

**Performance (meta: Lighthouse 90+)**
- Player carregado só no clique
- 3D carregado de forma lazy e pausado fora da tela
- Imagens em WebP com `loading="lazy"`
- Fontes com `display=swap`

---

## 13. Etapas do projeto

```mermaid
flowchart LR
    E1[1. Setup<br/>Vite + Tailwind + estrutura] --> E2[2. Layout estático<br/>todas as seções]
    E2 --> E3[3. Dados e player<br/>videos.json + mocks]
    E3 --> E4[4. Filtros e modal]
    E4 --> E5[5. Fundo 3D<br/>escolher opção A/B/C]
    E5 --> E6[6. i18n PT/EN]
    E6 --> E7[7. SEO + OG image]
    E7 --> E8[8. Deploy + domínio]
    E8 --> E9[9. Trocar mocks<br/>pelos meus vídeos]
```

1. **Setup:** criar projeto, configurar Tailwind, fontes e variáveis de cor.
2. **Layout estático:** montar todas as seções com textos finais.
3. **Dados e player:** `videos.json` com os mocks, componente de player leve.
4. **Interações:** filtros por trilha, modal da aula, lógica de destaque e mais recente.
5. **3D:** testar as opções da seção 8 e escolher na hora.
6. **Idiomas:** PT e EN.
7. **SEO:** metatags, Open Graph e imagem de preview.
8. **Deploy:** Vercel (ou S3 + CloudFront) e domínio próprio.
9. **Conteúdo real:** gravar as 3 primeiras aulas, trocar os mocks e publicar no LinkedIn.

## 14. Checklist antes de postar no LinkedIn

- [ ] Nenhum vídeo `[MOCK]` sobrando
- [ ] Pelo menos 3 aulas reais publicadas + vídeo de apresentação
- [ ] Todos os vídeos com embed liberado e tocando dentro da página
- [ ] Cada aula com link de repositório funcionando
- [ ] Preview do link testado no Post Inspector
- [ ] Página testada no celular (iOS e Android)
- [ ] Cargo na KTO como "Aprendiz de tecnologia"
- [ ] Nenhum detalhe interno da KTO nos vídeos ou na página
- [ ] Link fixado no perfil (seção Destaques e campo de site)
- [ ] Post de lançamento escrito, com um trecho curto de vídeo

## 15. Critérios de aceite

- A página carrega rápido no celular e o texto do hero aparece antes do 3D.
- Clicar em qualquer aula publicada toca o vídeo sem sair da página.
- Os filtros mostram só as aulas da trilha escolhida e o link filtrado pode ser compartilhado.
- Adicionar uma aula nova exige editar **apenas** o `videos.json`.
- Trocar a cor secundária exige mudar **apenas** uma variável.
- O card do link no LinkedIn mostra imagem, título e descrição corretos.

---

## 16. Prompt para começar com uma IA de código

> Leia este documento inteiro. Crie o projeto da seção 10 (React + Vite + TypeScript + Tailwind) seguindo a estrutura de pastas da 10.1. Implemente as seções da página na ordem da seção 6, usando o design da seção 7 com fundo preto e a cor secundária numa variável `--accent`. Use os vídeos de mock da 9.3 no `src/data/videos.json` e o player leve da 9.1. Implemente as regras de lógica da 10.3. Para o fundo 3D, comece pela opção A (CSS) da seção 8 dentro de um componente `Background3D` isolado, para que eu possa trocar pela opção B depois. Deixe i18n preparado mas comece só com PT. No final, me diga como rodar localmente e como fazer deploy na Vercel.
