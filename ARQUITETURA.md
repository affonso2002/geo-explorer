# Arquitetura do Geo-Explorer

O Geo-Explorer foi organizado em módulos pequenos para separar os comandos, as regras de negócio, os dados e a comunicação pelo protocolo MCP.

## Componentes

- `data/trilhas.json`: base local e fictícia de tecnologias, níveis, objetivos e módulos.
- `src/commands/`: implementação dos três comandos principais — trilha, desafio e certificado.
- `src/services/`: leitura da base de trilhas, normalização de textos e gravação de certificados.
- `src/cli.js`: interface de linha de comando que recebe os argumentos e apresenta os resultados.
- `src/mcp/server.js`: servidor MCP que disponibiliza as mesmas funcionalidades como ferramentas para clientes compatíveis.
- `tests/`: testes automatizados com o módulo nativo `node:test`.
- `output/`: destino local dos certificados Markdown gerados pelo comando de certificado.

## Fluxo de execução

1. A pessoa informa o comando e seus parâmetros no terminal ou por uma ferramenta MCP.
2. A camada de entrada valida os parâmetros básicos.
3. Os comandos acionam os serviços e consultam a base JSON.
4. O resultado é apresentado como texto; certificados gerados pela CLI também são gravados em `output/`.

## Integração MCP

O servidor usa o SDK oficial `@modelcontextprotocol/server` e o transporte stdio. Ele publica três ferramentas: `consultar_trilha`, `gerar_desafio` e `gerar_certificado`. O canal padrão de saída é reservado às mensagens do protocolo; avisos de inicialização são enviados para stderr.

## Limitações intencionais

- Os dados são fictícios e ficam em um arquivo JSON local.
- O projeto não autentica usuários nem mantém histórico de progresso.
- O certificado é apenas demonstrativo e não tem validade acadêmica ou profissional.
- Não há banco de dados ou interface gráfica nesta versão.
