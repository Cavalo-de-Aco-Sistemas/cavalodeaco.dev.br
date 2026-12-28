# cavalodeaco.dev.br

Site da Cavalo de Aço Sistemas: apresentação da empresa, portfólio, suporte de todos os aplicativos e a política de privacidade do Traço & Aprende.

Feito com Vite, React, TypeScript e [Mantine](https://mantine.dev/).

## Endereços que não podem mudar

Estão gravados no app e na ficha da loja:

- `https://cavalodeaco.dev.br/privacidade`
- `https://cavalodeaco.dev.br/#suporte`

## Onde mudar

- **Projetos do portfólio**: `src/components/Portfolio/projects.ts` (logos em `src/img/projects/`).
- **Política de privacidade**: `src/content/privacy-policy.md` é uma cópia, sem nenhuma mudança, da política que está dentro do app. Atualize os dois juntos.
- **CNPJ, e-mail e endereços das páginas**: `src/site.ts`.

O site não usa cookies, medição de visitas, formulários nem recursos de terceiros. Se isso mudar, ele precisa de um aviso de privacidade próprio.

## Comandos

- `yarn dev`: servidor de desenvolvimento
- `yarn test`: tipos, formatação, lint, testes e build
- `yarn build` e `yarn preview`: versão de produção
- `yarn storybook`: catálogo de componentes

## Publicação

A Vercel publica a produção a cada mudança na `master` e cria um endereço de teste para cada push nas outras branches.

O `vercel.json` entrega o `index.html` nos endereços que não são arquivos. Sem ele, abrir `/privacidade` direto dá erro 404.

Como alternativa, em servidor próprio, `docker compose up -d --build` gera o site e o serve com o nginx (`nginx.conf`, que tem a mesma regra). Os certificados vêm de `/etc/letsencrypt` no servidor.
