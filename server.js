import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio } from '@modelcontextprotocol/server/stdio';
import * as z from 'zod/v4';
import { executarTrilha } from '../commands/trilha.js';
import { formatarDesafio, gerarDesafio } from '../commands/desafio.js';
import { gerarCertificado } from '../commands/certificado.js';

/** Cria o servidor MCP e registra as ferramentas do Geo-Explorer. */
function criarServidor() {
  const servidor = new McpServer({
    name: 'geo-explorer',
    version: '1.0.0'
  });

  servidor.registerTool(
    'consultar_trilha',
    {
      description: 'Consulta o plano de estudos fictício de uma tecnologia. O nível é opcional.',
      inputSchema: z.object({
        tecnologia: z.string().min(1).describe('Tecnologia: JavaScript, Python, Node.js, React ou SQL.'),
        nivel: z.enum(['iniciante', 'intermediario', 'avancado']).optional().describe('Nível desejado; omita para consultar todos os níveis.')
      })
    },
    async ({ tecnologia, nivel }) => {
      try {
        return { content: [{ type: 'text', text: executarTrilha(tecnologia, nivel) }] };
      } catch (erro) {
        return { content: [{ type: 'text', text: erro.message }], isError: true };
      }
    }
  );

  servidor.registerTool(
    'gerar_desafio',
    {
      description: 'Gera um desafio de programação fictício conforme a tecnologia e o nível selecionados.',
      inputSchema: z.object({
        tecnologia: z.string().min(1).describe('Tecnologia do desafio.'),
        nivel: z.enum(['iniciante', 'intermediario', 'avancado']).describe('Nível do desafio.')
      })
    },
    async ({ tecnologia, nivel }) => {
      try {
        return { content: [{ type: 'text', text: formatarDesafio(gerarDesafio(tecnologia, nivel)) }] };
      } catch (erro) {
        return { content: [{ type: 'text', text: erro.message }], isError: true };
      }
    }
  );

  servidor.registerTool(
    'gerar_certificado',
    {
      description: 'Gera o texto de um certificado fictício, sem validade oficial, para uma trilha.',
      inputSchema: z.object({
        nome: z.string().min(1).describe('Nome da pessoa participante.'),
        tecnologia: z.string().min(1).describe('Tecnologia da trilha.'),
        nivel: z.enum(['iniciante', 'intermediario', 'avancado']).describe('Nível da trilha.')
      })
    },
    async ({ nome, tecnologia, nivel }) => {
      try {
        const certificado = gerarCertificado(nome, tecnologia, nivel);
        return { content: [{ type: 'text', text: certificado.conteudo }] };
      } catch (erro) {
        return { content: [{ type: 'text', text: erro.message }], isError: true };
      }
    }
  );

  return servidor;
}

// O stdout é reservado ao protocolo MCP; mensagens de diagnóstico usam stderr.
void serveStdio(criarServidor);
console.error('Geo-Explorer MCP Server iniciado (stdio).');
