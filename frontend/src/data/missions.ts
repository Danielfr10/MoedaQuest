export type MissionQuestion = {
  id: string;
  prompt: string;
  options: readonly [string, string, string];
  correctIndex: 0 | 1 | 2;
  correctFeedback: string;
  wrongHint: string;
};

export type MissionDefinition = {
  id: string;
  order: number;
  title: string;
  rewardCoins: number;
  rewardStars: number;
  badgeTitle: string;
  completionMessage: string;
  questions: readonly [MissionQuestion, MissionQuestion, MissionQuestion];
};

export const missions = [
  {
    id: 'money-origin',
    order: 1,
    title: 'De onde vem o dinheiro?',
    rewardCoins: 30,
    rewardStars: 1,
    badgeTitle: 'Explorador do Trabalho',
    completionMessage:
      'Você descobriu como o trabalho e o esforço geram recursos para a família.',
    questions: [
      {
        id: 'money-origin-1',
        prompt: 'Como os adultos costumam ganhar dinheiro no dia a dia?',
        options: [
          'Trabalhando e ajudando outras pessoas',
          'Encontrando em árvores no parque',
          'Pedindo para a televisão',
        ],
        correctIndex: 0,
        correctFeedback: 'Isso! O trabalho transforma esforço e habilidades em renda.',
        wrongHint:
          'Pense no que os pais ou responsáveis fazem durante a semana para receber salário.',
      },
      {
        id: 'money-origin-2',
        prompt: 'Para que serve o dinheiro que uma família ganha?',
        options: [
          'Apenas para comprar brinquedos',
          'Para pagar contas, comida e realizar planos',
          'Para guardar embaixo do tapete para sempre',
        ],
        correctIndex: 1,
        correctFeedback:
          'Muito bem! Ele ajuda a cuidar da casa e planejar o futuro.',
        wrongHint:
          'Lembre-se das coisas importantes de casa, como alimentação, luz e água.',
      },
      {
        id: 'money-origin-3',
        prompt:
          'Quando você recebe uma mesada ou presente em dinheiro, o que ele representa?',
        options: [
          'Um valor limitado que precisa ser bem cuidado',
          'Dinheiro infinito que nunca acaba',
          'Algo que não tem utilidade',
        ],
        correctIndex: 0,
        correctFeedback:
          'Perfeito! Cuidar bem das suas moedas faz toda a diferença.',
        wrongHint:
          'O dinheiro tem limite; se gastarmos tudo de uma vez, ele acaba.',
      },
    ],
  },
  {
    id: 'smart-choices',
    order: 2,
    title: 'Escolhas inteligentes',
    rewardCoins: 30,
    rewardStars: 1,
    badgeTitle: 'Guardião das Metas',
    completionMessage: 'Você fez escolhas inteligentes.',
    questions: [
      {
        id: 'smart-choices-1',
        prompt:
          'Você está na loja e vê dois lanches parecidos, mas um custa bem menos. Qual é a escolha mais inteligente?',
        options: [
          'Comprar o mais caro sem olhar o preço',
          'Comparar os preços e escolher o que vale mais a pena',
          'Comprar os dois e jogar um fora',
        ],
        correctIndex: 1,
        correctFeedback:
          'Isso! Comparar preços faz suas moedas renderem mais.',
        wrongHint:
          'Olhar e comparar preços ajuda você a economizar sem deixar de aproveitar.',
      },
      {
        id: 'smart-choices-2',
        prompt: 'Você recebeu 10 moedas. O que ajuda a alcançar uma meta?',
        options: ['Gastar tudo agora', 'Guardar uma parte', 'Perder as moedas'],
        correctIndex: 1,
        correctFeedback: 'Isso! Guardar uma parte aproxima você da meta.',
        wrongHint:
          'Pense no que deixa algumas moedas disponíveis para o futuro.',
      },
      {
        id: 'smart-choices-3',
        prompt:
          'Antes de gastar suas moedas em algo novo, qual pergunta vale a pena fazer?',
        options: [
          'Eu realmente preciso disso agora ou posso esperar?',
          'Como faço para gastar mais rápido?',
          'Será que consigo quebrar isso hoje?',
        ],
        correctIndex: 0,
        correctFeedback:
          'Excelente! Pensar antes de comprar evita arrependimentos.',
        wrongHint:
          'Fazer uma pausa antes de gastar ajuda a tomar decisões melhores.',
      },
    ],
  },
  {
    id: 'first-budget',
    order: 3,
    title: 'Meu primeiro orçamento',
    rewardCoins: 30,
    rewardStars: 1,
    badgeTitle: 'Mestre do Planejamento',
    completionMessage:
      'Você aprendeu a organizar e dividir suas moedas com sabedoria.',
    questions: [
      {
        id: 'first-budget-1',
        prompt: 'O que significa fazer um orçamento simples?',
        options: [
          'Gastar todas as moedas no primeiro dia',
          'Planejar quanto você tem e como vai dividir',
          'Esconder as moedas e esquecer onde estão',
        ],
        correctIndex: 1,
        correctFeedback:
          'Isso! Orçamento é organizar suas moedas antes de gastar.',
        wrongHint:
          'Pense em como dividir o que você tem entre gastar e guardar.',
      },
      {
        id: 'first-budget-2',
        prompt:
          'Se você tem 20 moedas e guarda 8 no cofrinho, quantas moedas sobram para usar agora?',
        options: ['12 moedas', '20 moedas', '28 moedas'],
        correctIndex: 0,
        correctFeedback: 'Na mosca! 20 menos 8 é igual a 12 moedas.',
        wrongHint:
          'Faça a conta: tire as 8 moedas guardadas do total de 20.',
      },
      {
        id: 'first-budget-3',
        prompt:
          'Por que acompanhar suas moedas no Cofrinho Virtual ajuda tanto?',
        options: [
          'Para saber quanto falta para realizar seu plano',
          'Para diminuir suas moedas',
          'Para deixar o cofrinho sempre vazio',
        ],
        correctIndex: 0,
        correctFeedback:
          'Isso mesmo! Ver o progresso motiva você a continuar.',
        wrongHint:
          'Acompanhar a barra de progresso mostra o quanto falta para a meta.',
      },
    ],
  },
  {
    id: 'need-or-want',
    order: 4,
    title: 'Preciso ou só quero?',
    rewardCoins: 30,
    rewardStars: 1,
    badgeTitle: 'Caçador de Necessidades',
    completionMessage:
      'Você já sabe diferenciar necessidades essenciais de desejos.',
    questions: [
      {
        id: 'need-or-want-1',
        prompt: 'Qual destes itens é uma necessidade básica do dia a dia?',
        options: [
          'Comida saudável e água',
          'Um adesivo brilhante extra',
          'Um jogo novo toda semana',
        ],
        correctIndex: 0,
        correctFeedback:
          'Correto! Alimentação e água são essenciais para nossa saúde.',
        wrongHint:
          'Necessidade é aquilo de que precisamos para viver bem todos os dias.',
      },
      {
        id: 'need-or-want-2',
        prompt: 'O que é um desejo de consumo?',
        options: [
          'Algo legal que queremos ter, mas podemos esperar para juntar',
          'Material escolar obrigatório',
          'Remédio quando ficamos doentes',
        ],
        correctIndex: 0,
        correctFeedback:
          'Muito bem! Desejos podem virar metas no seu cofrinho.',
        wrongHint:
          'Desejos não são urgentes e são ótimos objetivos para poupar.',
      },
      {
        id: 'need-or-want-3',
        prompt:
          'Você precisa de um caderno para a escola, mas também quer um brinquedo. O que fazer primeiro?',
        options: [
          'Garantir o caderno e guardar moedas para o brinquedo depois',
          'Comprar o brinquedo e ficar sem caderno',
          'Jogar as moedas fora',
        ],
        correctIndex: 0,
        correctFeedback:
          'Ótima decisão! Primeiro as necessidades, depois os desejos.',
        wrongHint:
          'Cuidar primeiro do que é necessário evita problemas na escola.',
      },
    ],
  },
  {
    id: 'saving-dream',
    order: 5,
    title: 'Guardando para um sonho',
    rewardCoins: 30,
    rewardStars: 1,
    badgeTitle: 'Sonhador Realizador',
    completionMessage:
      'Você completou toda a trilha e dominou a arte de poupar!',
    questions: [
      {
        id: 'saving-dream-1',
        prompt:
          'Qual é o segredo para conquistar uma meta grande, como um kit de desenho?',
        options: [
          'Guardar um pouco de cada vez com paciência',
          'Desistir no primeiro dia',
          'Gastar todas as moedas em doces',
        ],
        correctIndex: 0,
        correctFeedback:
          'Isso! Pequenos passos levam a grandes conquistas.',
        wrongHint:
          'Guardar um pouco de cada vez torna metas grandes mais possíveis.',
      },
      {
        id: 'saving-dream-2',
        prompt:
          'Se faltam 20 moedas para sua meta e você ganha 10 hoje, quanto falta agora?',
        options: ['10 moedas', '30 moedas', '0 moedas'],
        correctIndex: 0,
        correctFeedback: 'Perfeito! Agora falta só a metade.',
        wrongHint:
          'Subtraia as 10 moedas novas das 20 que ainda faltavam.',
      },
      {
        id: 'saving-dream-3',
        prompt:
          'Quando você junta todas as moedas e realiza sua meta, o que você aprende?',
        options: [
          'Que planejar e poupar transforma sonhos em realidade',
          'Que guardar moedas não funciona',
          'Que nunca mais deve ter metas',
        ],
        correctIndex: 0,
        correctFeedback:
          'Parabéns! Você concluiu toda a jornada do MoedaQuest!',
        wrongHint:
          'Pense no orgulho de conquistar algo com seu próprio planejamento.',
      },
    ],
  },
] as const satisfies readonly MissionDefinition[];

export function getMissionDefinition(missionId: string) {
  return missions.find((mission) => mission.id === missionId);
}
