// Mock data for quizzes and books

export interface Question {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct option (0-4)
}

export interface Quiz {
  id: string;
  title: string;
  subject: string;
  year: string;
  questions: Question[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  coverUrl: string;
  synopsis: string;
}

export interface Subject {
  id: string;
  name: string;
  iconName: string; // Changed from icon emoji to icon name
}

export const subjects: Subject[] = [
  { id: "busca", name: "Algoritmos de Busca", iconName: "Search" },
  { id: "aprendizado", name: "Aprendizado de Máquina", iconName: "BrainCircuit" },
  { id: "redes", name: "Redes Neurais", iconName: "Network" },
  { id: "logica", name: "Lógica e Raciocínio", iconName: "Lightbulb" },
  { id: "agentes", name: "Agentes Inteligentes", iconName: "Target" },
];

export const quizzes: Quiz[] = [
  {
    id: "busca-2023-1",
    title: "Prova 2023.1 - Algoritmos de Busca",
    subject: "busca",
    year: "2023.1",
    questions: [
      {
        id: "q1",
        question: "Qual algoritmo de busca garante encontrar a solução ótima em espaços de estados finitos?",
        options: [
          "Busca em Profundidade",
          "Busca em Largura",
          "Busca Gulosa",
          "Busca de Custo Uniforme",
          "Busca Heurística"
        ],
        correctAnswer: 3
      },
      {
        id: "q2",
        question: "O algoritmo A* é uma combinação de qual estratégia?",
        options: [
          "Busca em profundidade e largura",
          "Busca de custo uniforme e busca gulosa",
          "Busca bidirecional e iterativa",
          "Busca hill-climbing e beam search",
          "Busca aleatória e determinística"
        ],
        correctAnswer: 1
      },
      {
        id: "q3",
        question: "Qual característica NÃO é verdadeira sobre a busca em profundidade?",
        options: [
          "Usa menos memória que busca em largura",
          "Pode ficar presa em loops infinitos",
          "Não é completa em espaços infinitos",
          "Sempre encontra a solução ótima",
          "Pode explorar caminhos muito longos"
        ],
        correctAnswer: 3
      },
      {
        id: "q4",
        question: "Em qual situação a busca bidirecional é mais eficiente?",
        options: [
          "Quando o estado inicial é desconhecido",
          "Quando há múltiplos estados objetivos",
          "Quando conhecemos tanto o estado inicial quanto o objetivo",
          "Quando o espaço de estados é infinito",
          "Quando não há função heurística disponível"
        ],
        correctAnswer: 2
      },
      {
        id: "q5",
        question: "O que caracteriza uma heurística admissível?",
        options: [
          "Sempre superestima o custo real",
          "Nunca superestima o custo real",
          "É computacionalmente cara",
          "Garante completude mas não otimalidade",
          "Só funciona em grafos acíclicos"
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    id: "busca-2022-2",
    title: "Prova 2022.2 - Algoritmos de Busca",
    subject: "busca",
    year: "2022.2",
    questions: [
      {
        id: "q1",
        question: "Qual é a principal vantagem da busca iterativa de aprofundamento?",
        options: [
          "Usa menos memória que busca em profundidade",
          "Combina vantagens de busca em largura e profundidade",
          "É sempre mais rápida que outros algoritmos",
          "Não precisa de função de avaliação",
          "Funciona apenas em árvores binárias"
        ],
        correctAnswer: 1
      },
      {
        id: "q2",
        question: "No contexto de problemas de satisfação de restrições (CSP), o que é backtracking?",
        options: [
          "Um tipo de busca em largura",
          "Uma técnica de poda do espaço de busca",
          "Retornar a estados anteriores quando encontramos inconsistência",
          "Um algoritmo de otimização global",
          "Uma heurística admissível"
        ],
        correctAnswer: 2
      },
      {
        id: "q3",
        question: "Qual propriedade garante que o A* encontre a solução ótima?",
        options: [
          "Heurística consistente e busca completa",
          "Apenas heurística admissível",
          "Espaço de estados finito",
          "Função de custo monotônica",
          "Ausência de ciclos no grafo"
        ],
        correctAnswer: 0
      }
    ]
  },
  {
    id: "aprendizado-2023-1",
    title: "Prova 2023.1 - Aprendizado de Máquina",
    subject: "aprendizado",
    year: "2023.1",
    questions: [
      {
        id: "q1",
        question: "Qual tipo de aprendizado não requer dados rotulados?",
        options: [
          "Aprendizado Supervisionado",
          "Aprendizado Não-Supervisionado",
          "Aprendizado Semi-Supervisionado",
          "Aprendizado por Reforço com Recompensas",
          "Aprendizado Profundo"
        ],
        correctAnswer: 1
      },
      {
        id: "q2",
        question: "O que é overfitting em aprendizado de máquina?",
        options: [
          "Modelo muito simples que não aprende os padrões",
          "Modelo que memoriza os dados de treino e não generaliza",
          "Técnica para aumentar a complexidade do modelo",
          "Método de validação cruzada",
          "Algoritmo de otimização"
        ],
        correctAnswer: 1
      },
      {
        id: "q3",
        question: "Qual métrica é mais apropriada para avaliar classificadores em datasets desbalanceados?",
        options: [
          "Acurácia",
          "F1-Score",
          "Erro quadrático médio",
          "R-quadrado",
          "Variância"
        ],
        correctAnswer: 1
      },
      {
        id: "q4",
        question: "O que são features (características) em aprendizado de máquina?",
        options: [
          "Os rótulos das classes",
          "Os algoritmos de aprendizado",
          "As variáveis de entrada do modelo",
          "As métricas de avaliação",
          "Os hiperparâmetros"
        ],
        correctAnswer: 2
      },
      {
        id: "q5",
        question: "Qual é o objetivo da validação cruzada?",
        options: [
          "Aumentar o tamanho do dataset",
          "Estimar o desempenho do modelo em dados não vistos",
          "Reduzir o tempo de treinamento",
          "Aumentar a complexidade do modelo",
          "Eliminar outliers dos dados"
        ],
        correctAnswer: 1
      }
    ]
  },
  {
    id: "redes-2023-1",
    title: "Prova 2023.1 - Redes Neurais",
    subject: "redes",
    year: "2023.1",
    questions: [
      {
        id: "q1",
        question: "Qual função de ativação é mais comum em camadas ocultas de redes neurais modernas?",
        options: [
          "Sigmoid",
          "Tanh",
          "ReLU",
          "Linear",
          "Step"
        ],
        correctAnswer: 2
      },
      {
        id: "q2",
        question: "O que é o gradiente descendente?",
        options: [
          "Um tipo de rede neural",
          "Uma função de ativação",
          "Um algoritmo de otimização para minimizar a função de perda",
          "Uma técnica de regularização",
          "Um método de inicialização de pesos"
        ],
        correctAnswer: 2
      },
      {
        id: "q3",
        question: "Para que serve a técnica de Dropout?",
        options: [
          "Aumentar a velocidade de treinamento",
          "Prevenir overfitting desativando neurônios aleatoriamente",
          "Inicializar os pesos da rede",
          "Normalizar os dados de entrada",
          "Calcular o gradiente"
        ],
        correctAnswer: 1
      }
    ]
  }
];

export const books: Book[] = [
  {
    id: "1",
    title: "Artificial Intelligence: A Modern Approach",
    author: "Stuart Russell & Peter Norvig",
    isbn: "978-0134610993",
    coverUrl: "",
    synopsis: "O livro mais abrangente e atualizado sobre Inteligência Artificial. Cobrindo agentes inteligentes, resolução de problemas, conhecimento e raciocínio, planejamento, aprendizado de máquina e muito mais. Essencial para estudantes e profissionais da área."
  },
  {
    id: "2",
    title: "Pattern Recognition and Machine Learning",
    author: "Christopher Bishop",
    isbn: "978-0387310732",
    coverUrl: "",
    synopsis: "Uma introdução completa aos métodos de reconhecimento de padrões e aprendizado de máquina. Aborda modelos gráficos probabilísticos, redes neurais, métodos kernel e muito mais, com forte embasamento matemático."
  },
  {
    id: "3",
    title: "Deep Learning",
    author: "Ian Goodfellow, Yoshua Bengio & Aaron Courville",
    isbn: "978-0262035613",
    coverUrl: "",
    synopsis: "O guia definitivo para Deep Learning. Cobre fundamentos matemáticos, redes neurais profundas, CNNs, RNNs, otimização e regularização. Escrito por pioneiros da área."
  },
  {
    id: "4",
    title: "Reinforcement Learning: An Introduction",
    author: "Richard Sutton & Andrew Barto",
    isbn: "978-0262039246",
    coverUrl: "",
    synopsis: "O texto clássico sobre aprendizado por reforço. Explora processos de decisão de Markov, programação dinâmica, métodos Monte Carlo, TD-learning, e aplicações práticas."
  },
  {
    id: "5",
    title: "Machine Learning Yearning",
    author: "Andrew Ng",
    isbn: "978-0999289709",
    coverUrl: "",
    synopsis: "Guia prático focado em como estruturar projetos de Machine Learning. Ensina a diagnosticar erros, priorizar melhorias e construir sistemas de ML eficazes."
  },
  {
    id: "6",
    title: "The Hundred-Page Machine Learning Book",
    author: "Andriy Burkov",
    isbn: "978-1999579500",
    coverUrl: "",
    synopsis: "Introdução concisa e direta aos conceitos fundamentais de Machine Learning. Cobre supervisionado, não-supervisionado, redes neurais e muito mais em apenas 100 páginas."
  },
  {
    id: "7",
    title: "Neural Networks and Deep Learning",
    author: "Michael Nielsen",
    isbn: "978-0000000000",
    coverUrl: "",
    synopsis: "Um livro online gratuito que oferece uma introdução acessível às redes neurais e deep learning, com exemplos práticos e código."
  },
  {
    id: "8",
    title: "Artificial Intelligence: Foundations of Computational Agents",
    author: "David Poole & Alan Mackworth",
    isbn: "978-1107195394",
    coverUrl: "",
    synopsis: "Focado em agentes computacionais e como eles podem agir inteligentemente. Aborda representação de conhecimento, raciocínio, planejamento e aprendizado."
  },
  {
    id: "9",
    title: "Hands-On Machine Learning",
    author: "Aurélien Géron",
    isbn: "978-1492032649",
    coverUrl: "",
    synopsis: "Guia prático para construir sistemas inteligentes usando Scikit-Learn, Keras e TensorFlow. Inclui projetos end-to-end e exemplos de código."
  },
  {
    id: "10",
    title: "Introduction to Statistical Learning",
    author: "Gareth James et al.",
    isbn: "978-1461471370",
    coverUrl: "",
    synopsis: "Introdução acessível ao aprendizado estatístico, com aplicações em R. Cobre regressão, classificação, métodos de reamostragem, seleção de modelos e muito mais."
  }
];

export const getQuizzesBySubject = (subject: string): Quiz[] => {
  return quizzes.filter(q => q.subject === subject);
};

export const getQuizById = (id: string): Quiz | undefined => {
  return quizzes.find(q => q.id === id);
};

export const getBookById = (id: string): Book | undefined => {
  return books.find(b => b.id === id);
};

export const getBooksPaginated = (page: number, perPage: number = 6) => {
  const start = (page - 1) * perPage;
  const end = start + perPage;
  return {
    books: books.slice(start, end),
    total: books.length,
    totalPages: Math.ceil(books.length / perPage),
    currentPage: page,
  };
};