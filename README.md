# Laiana & Ricardo — Site do Casamento

Site do casamento (31/10/2026), feito em React + Vite + TypeScript e publicado
no GitHub Pages com o domínio próprio `laianaericardo.com.br`.

## Desenvolvimento

```bash
npm install
cp .env.example .env.local   # preencha com a URL e a anon key do Supabase
npm run dev
```

## Deploy (GitHub Pages)

```bash
npm run deploy
```

Gera o build e publica a pasta `dist/` na branch `gh-pages` (pacote
`gh-pages`). O domínio vem de `public/CNAME`.

## Estrutura

- `src/pages/` — páginas: Início, Nossa História, Fotos, Presentes, Recados,
  RSVP (encerrado) e Admin. Informações e Estadia continuam acessíveis pela
  URL, mas saíram do menu depois do casamento.
- `src/components/` — componentes reutilizáveis (NavBar, Galeria, Lightbox…).
- `src/data/` — conteúdo estático e tipos.
- `supabase/` — SQL das tabelas e policies (recados, presentes, RSVP).
- Roteamento com `HashRouter` (funciona no GitHub Pages sem configuração de
  servidor).

## Fotos do pré-wedding

As originais ficam em `iCasei/fotos/` (fora do git). Para gerar as versões
comprimidas em `src/assets/images/fotos/` e o manifesto com as dimensões
(`src/data/fotos-prewedding.json`):

```bash
npm run fotos:compress
```

## Supabase

Recados, presentes e RSVP usam o Supabase. A anon key é pública por design;
a segurança está nas policies de RLS em `supabase/*.sql`. O painel `/#/admin`
usa login do Supabase Auth.
