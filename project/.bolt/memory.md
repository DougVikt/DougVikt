# Project memory

## Product intent & audience

- Personal portfolio for a software engineer (placeholder identity "Alex Brick", 6 sample projects).
- Audience: recruiters, clients, peers on desktop and mobile.
- Vite + React (JSX), Tailwind CSS, lucide-react icons.
- Core concept: software-engineering identity fused with building-block (LEGO-like) gamification — engineering terminology wrapped in a playful block aesthetic.

## Brand personality & voice

- Playful-but-professional; engineering jargon mixed with game-like fun ("git push" as button label, "deploy concluído" on form success, badges like game achievements).
- Confident, direct; UI content in pt-BR.

## Visual design & UX direction

- Dark theme with subtle grid/checkered "baseplate" background.
- Fonts: Press Start 2P for headings/menus; **Pixelify Sans for skill names/percentages** (user found Silkscreen hard to read for long tech names; swapped for legibility while keeping pixel style). Slightly larger skill text with more visible percentages.
- Motif: block-style cards with studs, thick black outlines, hard offset shadows, hover lift.
- Accents per section/project: red, orange, yellow, green, blue, cyan; purple avoided.
- Engineering-flavored visuals:
  - Hero: terminal/editor window typing an `engenheiro.ts` object live, with comments and blinking cursor; game-achievement badges below bio (12K commits, 32 deploys, 4 hackathons).
  - Inter-section connectors show terminal commands (`git log --about`, `ls ~/projetos`, `cat skills.json`, `./deploy --contato`) "running" with a green check before the next piece assembles.
  - Project cards styled as repos: branch `main`, version number, status chips ("EM PRODUÇÃO", "BUILD PASSING", "EM DESENVOLVIMENTO").
  - About: engineering metrics (years of XP, commits, 99.9% uptime, deploys/year) with count-up animations; practice tags (clean code, testes, code review).
  - Skills as a "skill tree" with levels; contact form uses git jargon (`NOME_DO_AUTOR`, `git push` submit, "deploy concluído" confirmation).
- Gamified scroll narrative: labeled falling pieces snapping into view, fixed brick progress bar filling red→cyan on scroll, drop-snap card entrances, cascading project grid, brick-by-brick skill bar fills, page-load intro with three falling blocks.

## Decisions, constraints & rationale

- Direction locked: emphasize software-engineer profession while preserving block gamification (terminal hero, command connectors, repo cards, engineering stats).
- Sample content fictional pending real data (name, projects, skills, links).
- Stick to existing stack per global instructions; scroll/typing animations via React hooks/custom components, no animation library.
- User prioritizes legibility within the pixel aesthetic — Silkscreen considered too tight; Pixelify Sans chosen for dense/small text. Open to extending it to other sections if user asks.

## Open questions & assumptions

- Real identity, bio, projects, skills, and contact links not yet provided.
- Site is pt-BR; EN version unconfirmed.
- Audio micro-interactions (snap sounds) undecided.
- Performance of many scroll-triggered animations on low-end/mobile devices untested.
- Whether to apply Pixelify Sans to menus/project titles too — awaiting user feedback.