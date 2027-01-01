# cavalodeaco.dev.br

Site da Cavalo de Aço Sistemas: apresentação da empresa, portfólio, suporte de todos os aplicativos e as políticas de privacidade do Traço & Aprende: Letras e Números, do Traço & Aprende: Palavras e do Traço & Aprende: Desenhos.

Feito com Vite, React, TypeScript e [Mantine](https://mantine.dev/).

## Endereços que não podem mudar

Estão gravados no app e na ficha da loja:

- `https://cavalodeaco.dev.br/privacidade`
- `https://cavalodeaco.dev.br/#suporte`

A página de privacidade é a mesma para os três aplicativos. Cada política tem também um endereço direto:

- `https://cavalodeaco.dev.br/privacidade#letras-e-numeros` (é a que aparece sem a âncora)
- `https://cavalodeaco.dev.br/privacidade#palavras`
- `https://cavalodeaco.dev.br/privacidade#desenhos`

## Onde mudar

- **Projetos do portfólio**: `src/components/Portfolio/projects.ts` (logos em `src/img/projects/`).
- **Políticas de privacidade**: os arquivos abaixo são cópias, sem nenhuma mudança, das políticas que estão dentro dos apps (repositório `traco-aprende`). Ao mudar uma, copie o arquivo inteiro, sem editar o texto aqui, e atualize o app e o site juntos.
  - `src/content/privacy-policy.md`: cópia de `TracoAprende/Resources/Legal/privacy-policy.md` (Letras e Números).
  - `src/content/privacy-policy-palavras.md`: cópia de `Apps/Palavras/Resources/Legal/privacy-policy.md` (Palavras).
  - `src/content/privacy-policy-desenhos.md`: cópia de `Apps/Desenhos/Resources/Legal/privacy-policy.md` (Desenhos).
- **Política por preencher**: enquanto o texto de uma política tiver colchetes (`[data de vigência]`, por exemplo), o site não o mostra: no lugar aparece o aviso de que ela será publicada antes do lançamento. Preenchidos os dados no app e copiado o arquivo, o texto aparece sem mudar código.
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
