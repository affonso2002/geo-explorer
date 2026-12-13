import test from 'node:test';
import assert from 'node:assert/strict';
import { consultarTrilha, listarTrilhas } from '../src/services/trilhasService.js';
import { executarTrilha } from '../src/commands/trilha.js';

test('lista as cinco tecnologias disponíveis', () => {
  assert.equal(listarTrilhas().length, 5);
});

test('consulta trilha por tecnologia e nível', () => {
  const trilha = consultarTrilha('javascript', 'iniciante');
  assert.equal(trilha.tecnologia, 'JavaScript');
  assert.equal(trilha.nivel, 'iniciante');
  assert.equal(trilha.modulos.length, 3);
});

test('aceita apelidos e diferenças de acentuação/maiúsculas', () => {
  assert.equal(consultarTrilha('JS', 'intermediário').tecnologia, 'JavaScript');
  assert.equal(consultarTrilha('node.js', 'avancado').tecnologia, 'Node.js');
});

test('rejeita tecnologia e nível inexistentes', () => {
  assert.throws(() => consultarTrilha('Ruby'), /Tecnologia não encontrada/);
  assert.throws(() => consultarTrilha('Python', 'especialista'), /Nível inválido/);
});

test('comando de trilha apresenta os módulos', () => {
  const resultado = executarTrilha('React', 'iniciante');
  assert.match(resultado, /TRILHA DE APRENDIZAGEM: React/);
  assert.match(resultado, /JSX, componentes e propriedades/);
});
