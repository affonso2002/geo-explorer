import { consultarTrilha, listarTrilhas } from '../services/trilhasService.js';

/** Formata a consulta de uma trilha para leitura no terminal. */
export function executarTrilha(tecnologia, nivel) {
  if (!tecnologia) {
    const opcoes = listarTrilhas().map((trilha) => `- ${trilha.tecnologia}: ${trilha.descricao}`).join('\n');
    return `Trilhas disponíveis:\n${opcoes}\n\nInforme uma tecnologia para consultar seu plano de estudos.`;
  }

  const trilha = consultarTrilha(tecnologia, nivel);
  const linhas = [
    `TRILHA DE APRENDIZAGEM: ${trilha.tecnologia}`,
    trilha.descricao
  ];

  const niveis = nivel ? [[trilha.nivel, trilha]] : Object.entries(trilha.niveis);
  for (const [nomeNivel, conteudo] of niveis) {
    linhas.push('', `Nível: ${nomeNivel}`, `Objetivo: ${conteudo.objetivo}`, 'Módulos:');
    conteudo.modulos.forEach((modulo, indice) => linhas.push(`  ${indice + 1}. ${modulo}`));
  }

  linhas.push('', 'Observação: esta trilha é um plano didático fictício para fins de estudo.');
  return linhas.join('\n');
}
