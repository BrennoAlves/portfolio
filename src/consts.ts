export const TITULO_SITE = "Brenno Alves";
export const DESCRICAO_SITE = "Portfólio de Brenno Alves. Dados, automação e gestão de projetos de desenvolvimento.";

type Projeto = {
  url: string;
  descricao: string;
};

export const projetos: Record<string, Projeto> = {
  "Analisador Fiscal OCR": {
    url: "https://github.com/BrennoAlves/reembolsinho-amazon-q",
    descricao: "Lê canhoto de maquininha com AWS Textract, extrai os dados fiscais e categoriza a despesa sozinho."
  },
  "Corretor de Localidades": {
    url: "https://github.com/BrennoAlves/corretor-localidade",
    descricao: "Corrige erro em nome de bairro e cidade por similaridade de cosseno, com o modelo all-MiniLM-L6-v2."
  },
  "WebScraping Rua CEP": {
    url: "https://github.com/BrennoAlves/webscraping-Rua-cep",
    descricao: "Extrai nomes de bairros do site ruacep.com.br, para arrumar base de endereço."
  },
  "Preenchedor Forms": {
    url: "https://github.com/BrennoAlves/preenchedor",
    descricao: "Preenche Google Forms sozinho, aleatório ou com dados definidos. Bom para testar formulário sem perder a tarde."
  },
  "CLI Tools": {
    url: "https://github.com/BrennoAlves/cli-tools",
    descricao: "Linha de comando em Python para as tarefas chatas do dia a dia."
  }
};

// o que tem artigo aqui no site, com a frase que aparece embaixo da capa
export const feitos: { id: string; url: string; titulo: string; frase: string; tags: string[]; home?: boolean }[] = [
  {
    id: "usebusao",
    url: "/projetos/usebusao",
    titulo: "usebusao.com",
    frase: "Os horários de ônibus de São João del-Rei em um lugar só. Meu primeiro projeto feito inteiro com IA.",
    tags: ["Feito com IA", "Scraping", "Utilidade pública"]
  },
  {
    id: "bolao",
    url: "/projetos/bolao",
    titulo: "Bolão",
    frase: "Um mês de Poisson e Monte Carlo para apostar contra os amigos na Copa. Fiquei em terceiro.",
    tags: ["Estatística", "Modelagem Preditiva", "Automação"]
  },
  {
    id: "cc",
    url: "/projetos/cc",
    titulo: "cc",
    frase: "Fica calado no servidor e só aparece no Telegram para dar notícia ruim. Igual à C.C. de Code Geass.",
    tags: ["Go", "DevOps", "Telegram"]
  },
  {
    id: "pink",
    url: "/projetos/pink",
    titulo: "Pink",
    frase: "Um rato na barra de menu do Mac que anota o que eu esqueço e alimenta a memória dos meus agentes.",
    tags: ["Swift", "macOS", "Agentes"]
  },
  {
    id: "enem-renda-mg",
    url: "/pesquisas/enem-renda-mg",
    titulo: "Renda e nota no ENEM",
    frase: "116 mil alunos mineiros e uma pergunta simples. O dinheiro da família aparece na nota?",
    tags: ["Educação", "Data Science", "Python"]
  },
  {
    id: "distribuicao-mcmv",
    url: "/pesquisas/distribuicao-mcmv",
    titulo: "Minha Casa, Minha Vida no Sudeste",
    frase: "Para onde foram 3,5 milhões de unidades, e por que Paraty quase não viu nenhuma.",
    tags: ["Política Pública", "Data Science", "Python"]
  },
  {
    id: "educa-mg",
    url: "/pesquisas/educa-mg",
    titulo: "Minha primeira regressão",
    frase: "Meu primeiro projeto de pesquisa, de 2020. Reli o notebook seis anos depois, com erro de digitação e tudo.",
    tags: ["Educação", "Economia", "Python"],
    home: false
  }
];
