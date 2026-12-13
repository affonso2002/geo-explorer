#!/usr/bin/env node
import { executarTrilha } from './commands/trilha.js';
import { formatarDesafio, gerarDesafio } from './commands/desafio.js';
import { gerarCertificado } from './commands/certificado.js';
import { salvarCertificado } from './services/arquivoService.js';

function mostrarAjuda() {
  return [
    'GEO-EXPLORER | Explorador de trilhas de aprendizagem',
    '',
    'Comandos:',
    '  npm start -- trilha',
    '  npm start -- trilha <tecnologia> [nível]',
    '  npm start -- desafio <tecnologia> <nível>',
    '  npm start -- certificado <tecnologia> <nível> --nome "Nome completo"',
    '',
    'Tecnologias: JavaScript, Python, Node.js, React e SQL.',
    'Níveis: iniciante, intermediario e avancado.',
    '',
    'Exemplos:',
    '  npm start -- trilha JavaScript iniciante',
    '  npm start -- desafio Python intermediario',
    '  npm start -- certificado React iniciante --nome "Seu Nome"'
  ].join('\n');
}

function obterOpcao(args, nomeOpcao) {
  const indice = args.indexOf(nomeOpcao);
  if (indice === -1) return undefined;
  return args[indice + 1];
}

async function main() {
  const [comando, ...args] = process.argv.slice(2);

  try {
    if (!comando || comando === 'ajuda' || comando === '--help' || comando === '-h') {
      console.log(mostrarAjuda());
      return;
    }

    if (comando === 'trilha') {
      console.log(executarTrilha(args[0], args[1]));
      return;
    }

    if (comando === 'desafio') {
      if (args.length < 2) throw new Error('Informe a tecnologia e o nível do desafio.\n\n' + mostrarAjuda());
      console.log(formatarDesafio(gerarDesafio(args[0], args[1])));
      return;
    }

    if (comando === 'certificado') {
      const [tecnologia, nivel] = args;
      const nome = obterOpcao(args, '--nome');
      if (!tecnologia || !nivel || !nome) {
        throw new Error('Informe tecnologia, nível e --nome "Nome completo".\n\n' + mostrarAjuda());
      }
      const certificado = gerarCertificado(nome, tecnologia, nivel);
      const caminho = await salvarCertificado(certificado.conteudo);
      console.log(certificado.conteudo);
      console.log(`\nArquivo criado em: ${caminho}`);
      return;
    }

    throw new Error(`Comando desconhecido: ${comando}.\n\n${mostrarAjuda()}`);
  } catch (erro) {
    console.error(`\nErro: ${erro.message}`);
    process.exitCode = 1;
  }
}

await main();
