# Clean Architecture: Notification Pattern na Entidade Product

Projeto baseado no template oficial do curso ([devfullcycle/fc-clean-architecture](https://github.com/devfullcycle/fc-clean-architecture)).
A validação da entidade **Product** foi refatorada para usar o **Notification Pattern**, do mesmo jeito que o template já faz com **Customer**.

## O que mudou

Antes, `Product.validate()` lançava um `Error` na primeira regra quebrada, e as demais nem eram verificadas.
Agora todas as regras são verificadas e cada erro é adicionado à `notification` da entidade.
A entidade só é inválida se a notificação tiver erros; nesse caso é lançado um `NotificationError` com **todos** os erros juntos.

| Arquivo | Descrição |
|---|---|
| `src/domain/product/entity/product.ts` | `Product` agora estende `Entity` (que tem a `notification`) e valida via factory |
| `src/domain/product/validator/product.yup.validator.ts` | Regras com Yup (`abortEarly: false`), adicionando cada erro à notificação no contexto `product` |
| `src/domain/product/factory/product.validator.factory.ts` | Factory que devolve o validador da entidade |
| `src/domain/product/entity/product.spec.ts` | Testes unitários do novo comportamento |

Regras de negócio mantidas:
- `Id is required`: id não pode ser vazio;
- `Name is required`: nome não pode ser vazio;
- `Price must be greater than zero`: preço não pode ser negativo.

Exemplo: `new Product("123", "", -1)` lança `NotificationError` com a mensagem
`product: Name is required,product: Price must be greater than zero`.

## Pré-requisitos

- Node.js 18 ou superior (testado com Node 22)
- npm

> Observação: `sqlite3` foi atualizado de `5.0.2` para `5.1.7` (a versão antiga não instala mais no Node atual) e `@types/node` foi fixado na versão 16 (compatível com o TypeScript 4.5 do template).

## Como rodar os testes

```bash
npm install
npm test
```

`npm test` faz a checagem de tipos (`tsc --noEmit`) e roda todos os testes com Jest.

Apenas os testes da entidade Product:

```bash
npx jest src/domain/product/entity/product.spec.ts
```

O teste de múltiplos erros é o `should report name and price errors at the same time`.
Ele cria um produto com nome vazio e preço negativo e verifica que a notificação contém os dois erros:

```bash
npx jest src/domain/product/entity/product.spec.ts -t "name and price errors"
```
