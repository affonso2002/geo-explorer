import test from 'node:test';
import assert from 'node:assert/strict';
import { formatarDesafio, gerarDesafio } from '../src/commands/desafio.js';

test('gera desafio conforme tecnologia e nível', () => {
  const desafio = gerarDesafio('Python', 'intermediario');
  assert.equal(desafio.tecnologia, 'Python');
  assert.equal(desafio.nivel, 'intermediario');
  assert.equal(desafio.titulo, 'Gerenciador de despesas');
  assert.ok(desafio.criterios.length >= 2);
});

test('formata desafio para exibição', () => {
  const texto = formatarDesafio(gerarDesafio('SQL', 'avancado'));
  assert.match(texto, /Análise de retenção/);
  assert.match(texto, /Critérios de avaliação/);
  assert.match(texto, /LAG/);
});

test('rejeita tecnologia desconhecida ou combinação inválida', () => {
  assert.throws(() => gerarDesafio('Ruby', 'iniciante'), /Tecnologia não encontrada/);
  assert.throws(() => gerarDesafio('React', 'especialista'), /Nível inválido/);
});
