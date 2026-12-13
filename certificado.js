import { consultarTrilha } from '../services/trilhasService.js';
import { formatarNome } from '../services/texto.js';

/** Gera o conteúdo de um certificado demonstrativo, sem validade oficial. */
export function gerarCertificado(nome, tecnologia, nivel, dataEmissao = new Date()) {
  const nomeParticipante = formatarNome(nome);
  if (!nomeParticipante) {
    throw new Error('Informe o nome da pessoa participante com --nome.');
  }

  const trilha = consultarTrilha(tecnologia, nivel);
  if (!(dataEmissao instanceof Date) || Number.isNaN(dataEmissao.getTime())) {
    throw new Error('A data de emissão informada é inválida.');
  }

  const dataFormatada = dataEmissao.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
  const conteudo = [
    '# CERTIFICADO FICTÍCIO',
    '',
    '## Geo-Explorer',
    '',
    `Este certificado demonstrativo registra que **${nomeParticipante}** concluiu simbolicamente a trilha de aprendizagem de **${trilha.tecnologia}**, no nível **${trilha.nivel}**.`,
    '',
    `**Data de emissão:** ${dataFormatada}`,
    '',
    '---',
    '',
    '> **AVISO:** Este documento é uma simulação gerada pelo Geo-Explorer para fins educacionais. Não comprova participação em curso real, carga horária, avaliação, qualificação profissional ou certificação oficial.'
  ].join('\n');

  return {
    nome: nomeParticipante,
    tecnologia: trilha.tecnologia,
    nivel: trilha.nivel,
    dataEmissao: dataFormatada,
    conteudo
  };
}
