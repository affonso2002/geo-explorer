import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { normalizarTexto } from './texto.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const caminhoDados = resolve(__dirname, '../../data/trilhas.json');
const dados = JSON.parse(readFileSync(caminhoDados, 'utf8'));

const APELIDOS = new Map([
  ['js', 'javascript'],
  ['javascript', 'javascript'],
  ['py', 'python'],
  ['python', 'python'],
  ['node', 'nodejs'],
  ['nodejs', 'nodejs'],
  ['reactjs', 'react'],
  ['react', 'react'],
  ['sql', 'sql']
]);

export const NIVEIS = ['iniciante', 'intermediario', 'avancado'];

/** Retorna as trilhas disponíveis na base fictícia do projeto. */
export function listarTrilhas() {
  return dados.trilhas.map(({ id, tecnologia, descricao }) => ({ id, tecnologia, descricao }));
}

/** Busca uma trilha e, opcionalmente, limita o resultado a um nível. */
export function consultarTrilha(tecnologia, nivel) {
  const chave = normalizarTexto(tecnologia);
  const id = APELIDOS.get(chave) ?? chave;
  const trilha = dados.trilhas.find((item) => item.id === id || normalizarTexto(item.tecnologia) === id);

  if (!trilha) {
    const disponiveis = dados.trilhas.map((item) => item.tecnologia).join(', ');
    throw new Error(`Tecnologia não encontrada. Opções disponíveis: ${disponiveis}.`);
  }

  if (!nivel) return structuredClone(trilha);

  const nivelNormalizado = normalizarTexto(nivel);
  if (!NIVEIS.includes(nivelNormalizado)) {
    throw new Error(`Nível inválido. Utilize: ${NIVEIS.join(', ')}.`);
  }

  return {
    id: trilha.id,
    tecnologia: trilha.tecnologia,
    descricao: trilha.descricao,
    nivel: nivelNormalizado,
    ...structuredClone(trilha.niveis[nivelNormalizado])
  };
}
