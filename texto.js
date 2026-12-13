/** Normaliza textos para permitir buscas sem diferença de maiúsculas ou acentos. */
export function normalizarTexto(valor) {
  return String(valor ?? '')
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

/** Capitaliza a primeira letra de cada palavra para exibição. */
export function formatarNome(valor) {
  return String(valor ?? '')
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/(^|\s)\p{L}/gu, (letra) => letra.toLocaleUpperCase('pt-BR'));
}
