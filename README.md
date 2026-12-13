# Geo-Explorer

Aplicação de linha de comando que oferece uma experiência fictícia de exploração de trilhas de aprendizagem. A pessoa usuária pode consultar planos de estudo, receber desafios de programação e gerar certificados demonstrativos. O projeto também disponibiliza essas funcionalidades por meio de um servidor MCP.

> **Aviso:** as trilhas e os desafios são conteúdos didáticos fictícios. Os certificados são apenas simulações, sem validade oficial ou comprovação de formação.

## Funcionalidades

- **Trilha:** apresenta objetivos e módulos de estudo por tecnologia e nível.
- **Desafio:** seleciona um desafio de programação de acordo com a tecnologia e o nível informados.
- **Certificado:** gera um certificado fictício em Markdown e o salva na pasta `output/`.
- **Servidor MCP:** expõe os três recursos como ferramentas para aplicações compatíveis com Model Context Protocol.
- **Testes:** valida as principais regras de negócio por meio do test runner nativo do Node.js.

## Tecnologias utilizadas

- Node.js 20 ou superior;
- JavaScript com módulos ES (ESM);
- JSON para armazenamento local das trilhas fictícias;
- `node:test` e `node:assert/strict` para testes;
- SDK oficial `@modelcontextprotocol/server` e Zod para a integração MCP.

## Estrutura do projeto

```text
Geo-Explorer/
├── data/
│   └── trilhas.json
├── docs/
│   ├── ARQUITETURA.md
│   └── TESTES.md
├── output/
│   └── .gitkeep
├── src/
│   ├── commands/
│   │   ├── certificado.js
│   │   ├── desafio.js
│   │   └── trilha.js
│   ├── mcp/
│   │   └── server.js
│   ├── services/
│   │   ├── arquivoService.js
│   │   ├── texto.js
│   │   └── trilhasService.js
│   └── cli.js
├── tests/
│   ├── certificado.test.js
│   ├── desafio.test.js
│   └── trilhas.test.js
├── .gitignore
├── package.json
└── README.md
```

## Como executar

### 1. Pré-requisitos

Instale o [Node.js](https://nodejs.org/) versão 20 ou superior. O npm é instalado junto com o Node.js.

### 2. Baixe o projeto e instale as dependências

No terminal, entre na pasta do projeto e execute:

```bash
npm install
```

### 3. Consulte os comandos disponíveis

```bash
npm start -- ajuda
```

### 4. Execute os comandos

**Consultar todas as trilhas disponíveis:**

```bash
npm start -- trilha
```

**Consultar uma tecnologia e um nível específico:**

```bash
npm start -- trilha JavaScript iniciante
```

**Gerar um desafio:**

```bash
npm start -- desafio Python intermediario
```

**Gerar um certificado fictício:**

```bash
npm start -- certificado React iniciante --nome "Seu Nome"
```

O certificado será exibido no terminal e salvo como arquivo `.md` dentro da pasta `output/`.

### Tecnologias e níveis disponíveis

Tecnologias: `JavaScript`, `Python`, `Node.js`, `React` e `SQL`.

Níveis: `iniciante`, `intermediario` e `avancado`. A aplicação também aceita variações com acentos e maiúsculas/minúsculas.

## Executar os testes

```bash
npm test
```

Os testes são executados pelo recurso nativo `node:test`, sem precisar instalar ferramentas adicionais de teste.

## Servidor MCP

O Geo-Explorer disponibiliza três ferramentas MCP:

| Ferramenta | Finalidade |
|---|---|
| `consultar_trilha` | Consulta uma trilha completa ou um nível específico. |
| `gerar_desafio` | Gera um desafio para tecnologia e nível informados. |
| `gerar_certificado` | Retorna o conteúdo de um certificado fictício. |

Para iniciar o servidor localmente:

```bash
npm run mcp
```

O servidor utiliza o transporte stdio e aguarda a conexão de um cliente MCP. Para testar com o MCP Inspector, execute em outro terminal:

```bash
npx @modelcontextprotocol/inspector node src/mcp/server.js
```

Em um cliente MCP, configure o comando `node` com o caminho absoluto para `src/mcp/server.js`. Exemplo ilustrativo de configuração:

```json
{
  "mcpServers": {
    "geo-explorer": {
      "command": "node",
      "args": ["CAMINHO_ABSOLUTO/Geo-Explorer/src/mcp/server.js"]
    }
  }
}
```

Substitua o caminho ilustrativo pelo caminho real da pasta no seu computador. O cliente MCP também precisa ter acesso à pasta do projeto e às dependências instaladas.

## Melhorias e decisões do projeto

- Organização em módulos para separar interface, comandos, serviços, dados e integração MCP.
- Base de dados JSON com cinco tecnologias e três níveis de aprendizagem.
- Validação de entradas e mensagens de erro para tecnologias ou níveis desconhecidos.
- Geração de certificados em Markdown com aviso explícito de que são fictícios.
- Testes automatizados para os fluxos principais.
- Documentação de arquitetura e estratégia de testes.

## O que foi praticado

- Organização de um projeto Node.js com módulos ES;
- leitura e manipulação de dados JSON;
- criação de comandos e separação de responsabilidades;
- validação de parâmetros e tratamento de erros;
- testes automatizados;
- conceitos de integração entre ferramentas por meio do Model Context Protocol (MCP).

## Ideias para evoluções futuras

- adicionar novas tecnologias, trilhas e desafios;
- permitir desafios aleatórios ou personalizados;
- exportar certificados em PDF com layout próprio;
- criar uma interface web;
- armazenar o progresso em banco de dados;
- adicionar autenticação e histórico de aprendizagem.

## Autor

Projeto desenvolvido como atividade prática de portfólio no contexto do desafio Geo-Explorer da DIO.
