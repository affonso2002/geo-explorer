# Estratégia de testes

Os testes usam `node:test` e `node:assert/strict`, recursos nativos do Node.js. Não é necessário instalar uma biblioteca adicional de testes.

A suíte verifica:

- listagem e consulta das trilhas;
- busca por apelidos e normalização de nomes;
- rejeição de tecnologias e níveis inválidos;
- geração e formatação de desafios;
- geração do certificado demonstrativo e validação de campos obrigatórios.

Execute todos os testes na raiz do projeto:

```bash
npm test
```

Para executar a suíte em modo de observação, pode-se usar:

```bash
node --test --watch
```
