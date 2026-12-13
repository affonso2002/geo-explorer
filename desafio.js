import { normalizarTexto } from '../services/texto.js';
import { NIVEIS, consultarTrilha } from '../services/trilhasService.js';

const DESAFIOS = {
  javascript: {
    iniciante: {
      titulo: 'Validador de faixa etária',
      contexto: 'Uma aplicação precisa classificar pessoas de acordo com a idade informada.',
      tarefa: 'Crie uma função classificarIdade(idade) que retorne "menor de idade" para valores abaixo de 18 e "maior de idade" para valores a partir de 18. Rejeite valores negativos ou que não sejam números.',
      criterios: ['Tratar valores válidos e inválidos.', 'Utilizar condicionais.', 'Retornar mensagens consistentes.'],
      dica: 'Utilize Number.isFinite() para verificar se a idade é um número finito.'
    },
    intermediario: {
      titulo: 'Carrinho de compras',
      contexto: 'Uma loja virtual precisa calcular o valor final de um carrinho de compras.',
      tarefa: 'Implemente calcularTotal(itens), recebendo um array de objetos com nome, preco e quantidade. Retorne a soma de preço multiplicado pela quantidade e aplique 10% de desconto quando o subtotal for igual ou superior a 500.',
      criterios: ['Validar a estrutura dos itens.', 'Calcular subtotal e desconto corretamente.', 'Não modificar o array original.'],
      dica: 'Os métodos reduce() e every() podem ajudar na solução.'
    },
    avancado: {
      titulo: 'Fila de tarefas assíncronas',
      contexto: 'Um sistema precisa processar tarefas assíncronas respeitando um limite de concorrência.',
      tarefa: 'Implemente processarFila(tarefas, limite), que execute funções assíncronas mantendo no máximo limite tarefas simultâneas e retorne os resultados na ordem original.',
      criterios: ['Respeitar o limite de concorrência.', 'Preservar a ordem dos resultados.', 'Tratar rejeições sem interromper indevidamente toda a fila.'],
      dica: 'Considere Promise.all() e um índice compartilhado entre os trabalhadores.'
    }
  },
  python: {
    iniciante: {
      titulo: 'Analisador de notas',
      contexto: 'Uma escola deseja calcular a média de notas de uma turma.',
      tarefa: 'Crie uma função calcular_media(notas) que receba uma lista de números e retorne a média. A função deve rejeitar listas vazias e valores fora do intervalo de 0 a 10.',
      criterios: ['Percorrer ou agregar os valores da lista.', 'Validar a entrada.', 'Retornar a média com precisão adequada.'],
      dica: 'Use sum() e len() depois de validar a lista.'
    },
    intermediario: {
      titulo: 'Gerenciador de despesas',
      contexto: 'Uma pessoa quer organizar despesas por categoria.',
      tarefa: 'Implemente resumir_despesas(despesas), recebendo uma lista de dicionários com categoria e valor. Retorne um dicionário com o total gasto em cada categoria e o total geral.',
      criterios: ['Agrupar corretamente as categorias.', 'Validar valores numéricos não negativos.', 'Separar a lógica em funções quando fizer sentido.'],
      dica: 'O método dict.get() pode simplificar a acumulação dos totais.'
    },
    avancado: {
      titulo: 'Processador de logs',
      contexto: 'Uma aplicação precisa analisar arquivos de log e contar ocorrências por nível.',
      tarefa: 'Crie uma função analisar_logs(linhas) que receba linhas de texto no formato "DATA NÍVEL mensagem" e retorne a quantidade de ocorrências de cada nível, ignorando linhas malformadas.',
      criterios: ['Tratar linhas inválidas sem encerrar o processamento.', 'Contabilizar cada nível corretamente.', 'Criar testes para entradas variadas.'],
      dica: 'Use split(maxsplit=2) para separar data, nível e mensagem.'
    }
  },
  nodejs: {
    iniciante: {
      titulo: 'API de tarefas em memória',
      contexto: 'Uma equipe precisa de uma API simples para consultar tarefas.',
      tarefa: 'Crie um servidor HTTP nativo com uma rota GET /tarefas que retorne um array JSON de tarefas armazenadas em memória.',
      criterios: ['Responder com status HTTP adequado.', 'Definir Content-Type como application/json.', 'Retornar uma lista válida em JSON.'],
      dica: 'Utilize os módulos node:http e JSON.stringify().' 
    },
    intermediario: {
      titulo: 'API REST de catálogo',
      contexto: 'Um catálogo precisa permitir consulta e cadastro de itens.',
      tarefa: 'Implemente uma API com GET /itens e POST /itens. Valide o corpo recebido, gere um identificador para cada item e mantenha os dados em memória.',
      criterios: ['Implementar os dois métodos HTTP.', 'Validar dados e lidar com JSON inválido.', 'Retornar status 201 após cadastro.'],
      dica: 'Organize rotas, validação e armazenamento em módulos separados.'
    },
    avancado: {
      titulo: 'Fila de processamento',
      contexto: 'Um serviço recebe tarefas que precisam ser processadas em segundo plano.',
      tarefa: 'Desenvolva um módulo de fila com inclusão, consulta de estado e processamento assíncrono com limite de concorrência e tratamento de falhas.',
      criterios: ['Controlar estados pendente, em execução, concluído e falhou.', 'Evitar processamento duplicado.', 'Registrar erros de forma rastreável.'],
      dica: 'Modele cada tarefa com identificador único e transições explícitas de estado.'
    }
  },
  react: {
    iniciante: {
      titulo: 'Lista de tarefas',
      contexto: 'Uma pessoa deseja marcar atividades como concluídas.',
      tarefa: 'Construa uma interface React que apresente uma lista de tarefas e permita adicionar uma nova tarefa por formulário.',
      criterios: ['Criar componentes funcionais.', 'Utilizar useState para controlar os dados.', 'Atualizar a lista sem recarregar a página.'],
      dica: 'Use um formulário controlado e a função de atualização de estado.'
    },
    intermediario: {
      titulo: 'Catálogo com filtros',
      contexto: 'Um catálogo de livros precisa permitir pesquisa e filtro por categoria.',
      tarefa: 'Crie uma tela que liste livros, tenha um campo de busca por título e um filtro por categoria. Os dados podem vir de uma API ou de um conjunto local.',
      criterios: ['Gerenciar os campos com estado.', 'Derivar a lista filtrada sem alterar a fonte original.', 'Apresentar estado vazio quando não houver resultados.'],
      dica: 'Combine filter() com includes() e normalize os textos antes da comparação.'
    },
    avancado: {
      titulo: 'Painel com paginação e busca',
      contexto: 'Um painel administrativo precisa exibir muitos registros de forma eficiente.',
      tarefa: 'Implemente uma tela com busca, paginação e carregamento de dados assíncrono, incluindo estados de carregamento e erro.',
      criterios: ['Evitar respostas antigas sobrescreverem pesquisas novas.', 'Manter paginação coerente com filtros.', 'Separar componentes e lógica de acesso aos dados.'],
      dica: 'Considere useEffect com limpeza e um hook personalizado para a consulta.'
    }
  },
  sql: {
    iniciante: {
      titulo: 'Consultas de biblioteca',
      contexto: 'Uma biblioteca deseja consultar seus livros cadastrados.',
      tarefa: 'Considere uma tabela livros(id, titulo, autor, ano, categoria). Escreva consultas para listar todos os livros, filtrar uma categoria e ordenar os resultados pelo ano de publicação.',
      criterios: ['Utilizar SELECT e WHERE.', 'Ordenar com ORDER BY.', 'Selecionar somente as colunas necessárias.'],
      dica: 'Use ORDER BY ano DESC para mostrar primeiro os livros mais recentes.'
    },
    intermediario: {
      titulo: 'Relatório de vendas',
      contexto: 'Uma loja precisa consolidar vendas por cliente.',
      tarefa: 'Considere tabelas clientes(id, nome) e vendas(id, cliente_id, valor, data). Escreva uma consulta que apresente o nome do cliente e o total comprado por ele, incluindo apenas clientes com total superior a 1000.',
      criterios: ['Relacionar tabelas com JOIN.', 'Agrupar os resultados por cliente.', 'Filtrar agregações com HAVING.'],
      dica: 'A função SUM() pode ser combinada com GROUP BY e HAVING.'
    },
    avancado: {
      titulo: 'Análise de retenção',
      contexto: 'Uma plataforma deseja identificar a recorrência de atividade de seus usuários.',
      tarefa: 'Considere uma tabela eventos(usuario_id, data_evento). Crie uma consulta que ordene os eventos por usuário e calcule a data do evento anterior usando uma função de janela.',
      criterios: ['Utilizar PARTITION BY e ORDER BY.', 'Aplicar LAG() corretamente.', 'Explicar como a consulta apoia uma análise de recorrência.'],
      dica: 'A função LAG(data_evento) OVER (PARTITION BY usuario_id ORDER BY data_evento) retorna o evento anterior.'
    }
  }
};

/** Seleciona um desafio fictício com base na tecnologia e no nível informados. */
export function gerarDesafio(tecnologia, nivel) {
  const trilha = consultarTrilha(tecnologia, nivel);
  const tecnologiaId = normalizarTexto(trilha.tecnologia).replace(/[^a-z0-9]/g, '');
  const desafio = DESAFIOS[tecnologiaId]?.[trilha.nivel];

  if (!desafio || !NIVEIS.includes(trilha.nivel)) {
    throw new Error('Não existe um desafio cadastrado para essa combinação.');
  }

  return {
    tecnologia: trilha.tecnologia,
    nivel: trilha.nivel,
    ...structuredClone(desafio)
  };
}

/** Converte o desafio em um texto legível no terminal. */
export function formatarDesafio(desafio) {
  return [
    `DESAFIO: ${desafio.titulo}`,
    `Tecnologia: ${desafio.tecnologia} | Nível: ${desafio.nivel}`,
    `Contexto: ${desafio.contexto}`,
    `\nTarefa: ${desafio.tarefa}`,
    '\nCritérios de avaliação:',
    ...desafio.criterios.map((criterio, indice) => `  ${indice + 1}. ${criterio}`),
    `\nDica: ${desafio.dica}`,
    '\nObservação: desafio fictício para prática de aprendizagem.'
  ].join('\n');
}
