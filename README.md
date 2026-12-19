# descontaco-links

Página de links da bio do Descontaço BR (@descontacobr.oficial no Instagram e no TikTok). Mostra os achadinhos que aparecem nos vídeos, cada um com o link de afiliado do Mercado Livre.

No ar em https://descontaco.pages.dev

## Como a página funciona

- O produto em destaque ocupa o topo, com o botão "Quero o link".
- Embaixo vêm as prateleiras por tema (Pra virada, Presente que acerta, Tech, Natal), que rolam pro lado.
- A busca procura pelo nome e pela descrição curta de cada produto.

React, Vite, TypeScript e Tailwind. Hospedado no Cloudflare Pages, que roda `npm run build` e publica a pasta `dist` a cada push no `main`.

## Adicionar ou tirar produto

Tudo fica em `src/dados/produtos.json`:

- `destaque`: o `id` do produto que vai no topo.
- `prateleiras`: título e categoria de cada prateleira, na ordem em que aparecem. Prateleira sem produto some sozinha.
- `produtos`: um item por achadinho, do mais novo pro mais antigo.

| campo | o que é |
|---|---|
| `id` | identificador curto, sem espaço |
| `nome` | nome do produto como aparece na página |
| `gancho` | uma linha sobre o produto (aparece no destaque e conta na busca) |
| `categorias` | categorias das prateleiras em que ele entra (`reveillon`, `natal`, `presentes`, `tech`) |
| `img` | foto 4:5 em `public/img/`, em webp (720x900) |
| `link` | link de afiliado gerado no linkbuilder do Mercado Livre |
| `postado` | data do post (`AAAA-MM-DD`) |

Atualize também `atualizado`, que aparece no rodapé.

## Rodar local

```
npm install
npm run dev
npm run verificar   # lint e build, antes de subir
```
