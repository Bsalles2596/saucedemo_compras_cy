# carrinho_itens

Projeto Cypress para testes de funcionalidade do carrinho de itens.

## Estrutura

- `cypress/e2e/` - testes end-to-end.
- `cypress/fixtures/` - dados de teste.
- `cypress/support/` - comandos e configuração global.
- `cypress/reports/` - relatórios de execução em HTML e JUnit.

## Instalação

No diretório `carrinho_itens`, execute:

```bash
npm install
```

## Comandos disponíveis

- `npm run cy:open:chrome` - abre Cypress no Chrome.
- `npm run cy:open:edge` - abre Cypress no Edge.
- `npm run cy:open:firefox` - abre Cypress no Firefox.
- `npm run cy:run:chrome` - executa testes no Chrome.
- `npm run cy:run:edge` - executa testes no Edge.
- `npm run cy:run:firefox` - executa testes no Firefox.

## Relatórios

Os testes podem gerar relatórios em:

- `cypress/reports/html/`
- `cypress/reports/junit/`

## Observações

- Certifique-se de ter o navegador instalado antes de executar os comandos `cy:open` ou `cy:run`.
- Use este projeto para validar cenários de adição, remoção e verificação de itens no carrinho.
