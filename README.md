# B Móveis — prévia comercial

Projeto front-end demonstrativo em React + Vite, com rotas para início, catálogo, página de produto, ofertas, sobre e contato. Inclui rotas comerciais, catálogo demonstrativo com produtos, uma cena 3D interativa feita em React Three Fiber, animações de interface e integração por links para WhatsApp.

## Como abrir

1. Instale Node.js (versão LTS) no computador.
2. Extraia esta pasta e abra o terminal dentro dela.
3. Execute `npm install`.
4. Execute `npm run dev` e abra o endereço local indicado no terminal.
5. Para gerar a versão de produção: `npm run build`.

## O que já funciona

- Navegação responsiva entre páginas.
- Busca por nome, filtros por categoria e ordenação por destaque, novidade demonstrativa e preço ilustrativo no catálogo.
- Página dinâmica para cada item demonstrativo.
- Links de atendimento ao WhatsApp com mensagem preenchida.
- Cena WebGL/Three.js com esferas metálicas, anéis, sofá, mesa lateral e luminária montados com geometrias 3D; reage ao ponteiro/toque. Em ambiente sem WebGL, usa imagem conceitual estática.
- Introdução opcional com botão para pular e preferência por movimento reduzido.
- Endereços, produtos, contatos e categorias centralizados em `src/data/products.js`.

## Observações para apresentação

- A logo oficial e algumas imagens de referência foram obtidas da página pública da B Móveis (https://lp.lojasbmoveis.com.br/) e incluídas em `public/images/`. Use imagens de referência apenas com autorização da empresa na versão publicada.
- Os produtos e preços do catálogo são demonstrativos; parte das imagens foi criada para a prévia e parte serve apenas como referência visual pública da loja. Confirme conteúdo, direitos de uso e disponibilidade antes de publicar.
- Não há checkout, pagamentos ou backend. O formulário da página de contato prepara uma mensagem e abre o WhatsApp para o visitante revisar e enviar; links de e-mail também estão disponíveis.
- Endereços completos, condições, estoque, horários e garantias não foram inventados.
- A seção do Instagram leva ao perfil oficial; os mosaicos são imagens ilustrativas, não publicações reais.
- O catálogo contém produtos demonstrativos; algumas fotos são imagens de referência publicadas no site oficial da loja, sem afirmar disponibilidade atual. Preços, estoque e especificações devem ser validados pela empresa.

## Estrutura

- `src/pages/` — páginas do site.
- `src/components/` — cabeçalho, rodapé, cards e introdução.
- `src/3d/OrbScene.jsx` — cena interativa Three.js/WebGL com escultura abstrata e modelos decorativos 3D.
- `public/images/bmoveis-logo.png` — logo oficial obtida da página da loja.
- `src/data/products.js` — conteúdo de demonstração editável.
- `public/images/` — imagens locais usadas no projeto.
