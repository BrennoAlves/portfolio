export const TITULO_SITE = "Brenno Alves";
export const DESCRICAO_SITE = "Portfólio de Brenno Alves. Dados, automação e gestão de projetos de desenvolvimento.";

type Projeto = {
  url: string;
  descricao: string;
  tags: string[];
  destaque?: boolean;
};

export const projetos: Record<string, Projeto> = {
  "Analisador Fiscal OCR": {
    url: "https://github.com/BrennoAlves/reembolsinho-amazon-q",
    descricao: "Lê canhoto de maquininha com AWS Textract, extrai os dados fiscais e categoriza a despesa sozinho.",
    tags: ["Python", "AWS Textract", "OCR", "BrasilAPI"],
    destaque: true
  },
  "Corretor de Localidades": {
    url: "https://github.com/BrennoAlves/corretor-localidade",
    descricao: "Corrige erro em nome de bairro e cidade por similaridade de cosseno, com o modelo all-MiniLM-L6-v2.",
    tags: ["Python", "Machine Learning", "NLP", "SentenceTransformer"],
    destaque: true
  },
  "WebScraping Rua CEP": {
    url: "https://github.com/BrennoAlves/webscraping-Rua-cep",
    descricao: "Extrai nomes de bairros do site ruacep.com.br, pra normalizar dado geográfico.",
    tags: ["Python", "Web Scraping", "BeautifulSoup", "Requests"]
  },
  "Preenchedor Forms": {
    url: "https://github.com/BrennoAlves/preenchedor",
    descricao: "Preenche Google Forms sozinho, aleatório ou com dados definidos, pra teste e automação.",
    tags: ["Python", "Selenium", "Automação", "Google Forms"]
  },
  "CLI Tools": {
    url: "https://github.com/BrennoAlves/cli-tools",
    descricao: "Ferramentas de linha de comando em Python pras tarefas chatas do dia a dia.",
    tags: ["Python", "CLI", "Automação", "Ferramentas"]
  }
};

export const projetosDestaque = Object.entries(projetos).filter(([, p]) => p.destaque);
