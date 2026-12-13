import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const diretorioSaida = resolve(__dirname, '../../output');

/** Salva um certificado em Markdown dentro da pasta output/. */
export async function salvarCertificado(conteudo, agora = new Date()) {
  await mkdir(diretorioSaida, { recursive: true });
  const marcaTempo = agora.toISOString().replace(/[:.]/g, '-');
  const caminho = resolve(diretorioSaida, `certificado-${marcaTempo}.md`);
  await writeFile(caminho, conteudo, { encoding: 'utf8', flag: 'wx' });
  return caminho;
}
