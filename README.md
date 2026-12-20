# King's Finance

Educação financeira para quem vive de salário (de um salário mínimo a cerca de R$ 3.000 por mês). Vertical da família King's: a King's Economy explica a economia; a King's Finance ensina a cuidar do dinheiro do dia a dia.

A proposta completa do produto está em [`docs/proposta-kings-finance.md`](docs/proposta-kings-finance.md). O design segue o **Modelo C — Caderno**.

## Stack

- [Astro](https://astro.build) (saída estática) e JavaScript puro nos scripts das páginas
- [Express](https://expressjs.com) e Node.js para servir o site em `/finance`
- Ícones [Lucide](https://lucide.dev) (`@lucide/astro`). Sem emoji na interface.
- Fontes Space Grotesk, IBM Plex Sans e IBM Plex Mono via Fontsource (sem CDN externo)
- Testes com `node:test`

Sem React, sem Vue. O Astro usa Vite internamente, mas não há configuração de Vite no projeto. Tailwind ou Bootstrap ainda não foi decidido: por enquanto os componentes usam CSS próprio com os tokens da família (`src/styles/tokens.css`).

## Estrutura

Cada seção de página fica no seu próprio arquivo.

```
src/
  layouts/Base.astro           layout comum (topo, newsletter, rodapé)
  pages/                       uma página por arquivo
    index.astro                início
    [editoria]/index.astro     página de cada editoria (gerada a partir de data/conteudos.js)
    ferramentas/               índice + salário líquido, divisor do salário, à vista ou parcelado, checklist anti-golpe
    cabe-no-meu-bolso/         índice da série + edições
    fechar-o-mes/, dividas-e-credito/, seus-direitos/, banco-e-seguranca/   artigos
    buscar.astro, glossario.astro, sobre.astro, 404.astro
  components/
    layout/                    Topo, Trilha, Newsletter, Rodape, LinkEconomy
    ui/                        Caderno, Selo, Caixa, Foto, Icone, ListaFontes...
    inicio/                    seções da página inicial
    artigo/                    blocos das páginas de artigo
    cabe/                      blocos do "Cabe no meu bolso?"
    ferramentas/               calculadora de salário e blocos de apoio
  data/
    conteudos.js               catálogo de tudo o que está publicado (editorias, ferramentas, busca)
    glossario.js               termos do glossário
    regras/2026.js             salário mínimo, faixas do INSS, VT, IR (com fonte)
    cabe/geladeira.js          dados do "Cabe no meu bolso?" nº 01
    inicio.js                  listas da página inicial
  lib/
    calculos/                  funções puras (salário, juros, parcelado, divisor, veredito)
    golpe.js                   perguntas e leitura do checklist anti-golpe
    formato.js                 reais, leitura de valores em pt-BR
server/index.js                servidor Express
tests/                         testes das contas
docs/                          proposta do produto
```

As contas ficam em `src/lib/calculos/` e são as mesmas usadas no build, no navegador e nos testes.

Ao publicar uma página nova, acrescente-a em `src/data/conteudos.js`: é dali que saem as páginas de editoria, o índice de ferramentas, o índice do "Cabe no meu bolso?" e a busca.

## Comandos

Requer Node.js 22 ou mais novo.

```bash
npm install
npm run dev      # desenvolvimento: http://localhost:4321/finance
npm test         # testes das contas
npm run build    # gera dist/
npm start        # Express servindo dist/ em http://localhost:3000/finance
```

O servidor usa a variável `PORT` (padrão 3000), redireciona `/` para `/finance/` e responde com `404.html` quando a página não existe.

## Avisos

- Conteúdo, personagem e datas do calendário são **exemplos** para validar o design. Os números das regras de 2026 precisam ser conferidos nas publicações oficiais antes de ir ao ar, e revisados quando as regras de 2027 forem publicadas.
- Os artigos citam leis e regras (CLT, FGTS, seguro-desemprego, CadÚnico, Bolsa Família, BPC, Tarifa Social, MED do Pix, superendividamento). A redação precisa conferir cada número e prazo nas fontes oficiais antes de ir ao ar.
- O formulário da newsletter ainda **não está ligado** a nenhum serviço de inscrição: ele valida o e-mail e avisa o leitor que as inscrições abrem em breve, sem guardar nada.
- Pautas que ainda não existem aparecem como "em breve", sem link.

## Deploy na Vercel

O arquivo `vercel.json` já está pronto. Ele faz o build com `npm run build`, publica a pasta `dist/` e faz o site responder em `/finance`, com `/` redirecionando para `/finance/`.

1. Em vercel.com, clique em **Add New > Project** e importe o repositório `Programador-jr/King-s-Economy`.
2. Escolha a branch com o projeto e deixe as configurações como vêm do `vercel.json`.
3. Clique em **Deploy**. O endereço fica `https://<projeto>.vercel.app/finance/`.
