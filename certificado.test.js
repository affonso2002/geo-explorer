import test from 'node:test';
import assert from 'node:assert/strict';
import { gerarCertificado } from '../src/commands/certificado.js';

test('gera certificado fictício com dados da trilha', () => {
  const certificado = gerarCertificado('mariana de souza', 'React', 'iniciante', new Date('2026-12-13T12:00:00.000Z'));
  assert.equal(certificado.nome, 'Mariana De Souza');
  assert.equal(certificado.tecnologia, 'React');
  assert.equal(certificado.dataEmissao, '13/12/2026');
  assert.match(certificado.conteudo, /CERTIFICADO FICTÍCIO/);
  assert.match(certificado.conteudo, /Não comprova participação em curso real/);
});

test('exige nome de participante', () => {
  assert.throws(() => gerarCertificado(' ', 'React', 'iniciante'), /Informe o nome/);
});

test('rejeita data inválida', () => {
  assert.throws(() => gerarCertificado('Pessoa Teste', 'React', 'iniciante', new Date('data inválida')), /data de emissão/);
});
