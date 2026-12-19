# descontaco-links

Página de links da bio do Descontaço BR (@descontacobr.oficial no Instagram e no TikTok). Mostra os achadinhos que aparecem nos vídeos, cada um com o link de afiliado do Mercado Livre.

Site estático, sem build: `index.html` lê `produtos.json` e monta os cards. Hospedado no Cloudflare Pages, que publica sozinho a cada push no `main`.

## Adicionar ou tirar produto

Edite `produtos.json`. Cada item tem:

| campo | o que é |
|---|---|
| `id` | identificador curto, sem espaço |
| `nome` | nome do produto como aparece no card |
| `gancho` | uma linha sobre o produto |
| `categorias` | `reveillon`, `natal`, `presentes` ou `tech` (as abas só aparecem se tiver produto nelas) |
| `img` | foto 4:5 em `img/`, em webp (720x900) |
| `link` | link de afiliado gerado no linkbuilder do Mercado Livre |
| `postado` | data do post (`AAAA-MM-DD`); o selo "Novo" aparece nos últimos 3 dias |

O produto mais novo vai no topo da lista. Atualize também `atualizado` no começo do arquivo.

## Rodar local

```
python3 -m http.server
```
