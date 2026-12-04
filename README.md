# Nossa Padaria · Estratégia de Instagram

Site em React (Vite + Motion) com a estratégia de Instagram e tráfego pago da Nossa Padaria (St. QI 24, Taguatinga – DF).

## Páginas

| Rota | Conteúdo |
|---|---|
| `#/` | Início: números, linha do tempo das 4 fases, progresso do perfil e as 4 áreas |
| `#/plano` | Fases, diagnóstico, concorrência e quem faz o quê |
| `#/instagram` | Checklist do perfil, conteúdo, calendário e post da identidade |
| `#/vendas` | WhatsApp, tráfego pago (com simulador de orçamento), ações locais e métricas |
| `#/marca` | Identidade, cardápio, uniformes e fachada, vagas |
| `#/perfil` | Perfil de exemplo do @nossapadaria.df com posts e stories |

O conteúdo fica em `src/data.js` (plano) e `src/feed/feedData.js` (posts). Logos e ícones ficam em `public/assets`.

## Rodar no computador

```
npm install
npm run dev
```

## Publicar no GitHub Pages

O site fica em https://victorlimass.github.io/nossa-padaria-site/

Para publicar uma atualização, rode na pasta do projeto:

```
npm run deploy
```

O comando gera o site e envia a pasta `dist` para a branch `gh-pages`, que é a fonte do GitHub Pages. Em um ou dois minutos a versão nova está no ar. Lembre também de dar `git push` para guardar o código-fonte na branch `main`.

O site é público. As artes da marca aparecem dentro do próprio site.
