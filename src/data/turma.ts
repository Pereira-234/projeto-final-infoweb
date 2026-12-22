export interface Aluno {
  id: string;
  nome: string;
  vulgo: string;
  descricaoCurta: string;
  bioCompleta: string;
  foto: string;
  fraseMarcante: string;
  momentoFavorito: string;
  projetoDestaque: string;
  habilidades: string[];
  instagram?: string;
  github?: string;
}

export interface FotoGaleria {
  id: string;
  titulo: string;
  legenda: string;
  ano: string;
  categoria: "Turma" | "Eventos" | "Sala & Lab" | "Aventuras";
  arquivo: string;
  destaque?: boolean;
}

export interface Projeto {
  id: string;
  titulo: string;
  ano: string;
  categoria: string;
  resumo: string;
  autores: string;
  tecnologias: string[];
  imagem: string;
}

export interface ProfessorHomenageado {
  id: string;
  nome: string;
  disciplina: string;
  tituloCarinho: string;
  foto: string;
  mensagem: string;
  fraseQueNuncaEsquecemos: string;
  destaque: string;
}

export interface MarcoLinhaTempo {
  ano: string;
  titulo: string;
  descricao: string;
  foto: string;
}

/**
 * ============================================================
 * CONFIGURAÇÕES GERAIS DO SITE
 * Troque textos, links e a foto principal (hero) aqui.
 * ============================================================
 */
export const SITE_CONFIG = {
  marca: "INFOWEB",
  turma: "INFOWEB 2023.1",
  instituicao: "IFRN — Campus Natal-Central",
  heroSubtituloTopo: "Nós somos",
  heroTitulo: "INFOWEB",
  heroDescricao:
    "Uma turma e irmandade do Instituto Federal do Rio Grande do Norte, unida desde 2023, com visão e projetos para o futuro.",
  // 👉 Para mudar a foto circular principal da capa:
  // coloque sua imagem em public/images/turma/ e altere o caminho abaixo:
  heroFoto: "/images/turma/hero-pedra.png",
  heroFotoAlt: "Turma Infoweb 2023.1 reunida na trilha da pedra",

  curso: {
    titulo: "O que é?",
    descricao:
      "O Curso Técnico Integrado em Informática para Internet, presencial, tem como objetivo geral capacitar profissionais no desenvolvimento de programas de computador para a internet. Isso inclui seguir especificações e paradigmas da lógica de programação e das linguagens de programação, além de utilizar ferramentas de desenvolvimento de sistemas. O curso visa construir soluções para auxiliar na criação de interfaces e aplicativos utilizados no comércio e marketing eletrônicos, bem como no desenvolvimento e manutenção de sites e portais na internet e intranet.",
    cargaHoraria: "3.995 horas",
    duracao: "4 anos",
    comoEntrar:
      "Inscreva-se no exame de seleção e escolha o curso Infoweb, depois, passe na prova.",
    atuacoes: [
      "Desenvolvedor Web",
      "Analista de Sistemas Web",
      "Designer de Interfaces (UI/UX)",
      "Programador Full Stack",
    ],
    fonte: "DIATINF",
  },

  redes: {
    instagram: "https://instagram.com",
    github: "https://github.com",
    email: "mailto:infoweb2023@ifrn.edu.br",
  },

  copyright: "Copyright © 2026 | Infoweb 2023.1 — IFRN",
};

/**
 * ============================================================
 * LISTA DE ALUNOS
 * 👉 PARA COLOCAR A FOTO REAL DE CADA ALUNO:
 * 1. Salve a foto em: public/images/alunos/nome-do-aluno.jpg (ou .png)
 * 2. Altere o campo `foto` abaixo para: "/images/alunos/nome-do-aluno.jpg"
 * 3. Atualize nome, vulgo, descrição e frase marcante.
 * ============================================================
 */
export const ALUNOS: Aluno[] = [
  {
    id: "afonso-paiva",
    nome: "Afonso Paiva de Aquino",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: entre commits de última hora, café e risadas, ajudou a marcar esses 4 anos de IF.",
    bioCompleta:
      "Edite em src/data/turma.ts com a história real de Afonso Paiva de Aquino: a chegada ao IFRN em 2023.1, os perrengues nos laboratórios da DIATINF, os projetos em grupo e o que leva dessa jornada de 4 anos.",
    foto: "/images/alunos/avatares/afonso-paiva.svg",
    fraseMarcante: "“Só mais um commit antes do prazo acabar!”",
    momentoFavorito: "O primeiro São João da turma reunida na arquibancada.",
    projetoDestaque: "Sistema Web Integrado de Projetos — 2026",
    habilidades: ["HTML & CSS", "React", "UI/UX"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "amanda-lara",
    nome: "Amanda Lara Duarte da Costa",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: presença garantida nas memórias da turma, nos trabalhos em grupo e nas boas risadas.",
    bioCompleta:
      "Edite em src/data/turma.ts com a história real de Amanda Lara Duarte da Costa: as matérias favoritas, curiosidades, projetos desenvolvidos e planos para o futuro depois do técnico.",
    foto: "/images/alunos/avatares/amanda-lara.svg",
    fraseMarcante: "“Deixa que eu ajeito a paleta de cores.”",
    momentoFavorito: "As tardes inteiras criando protótipos no laboratório.",
    projetoDestaque: "Portal Cultural da Turma — 2025",
    habilidades: ["Figma", "CSS", "Front-end"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "ana-alice",
    nome: "Ana Alice da Costa Silva",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: sempre contribuindo com organização, criatividade e boas histórias nos corredores do IF.",
    bioCompleta:
      "Espaço dedicado para contar a trajetória completa de Ana Alice da Costa Silva durante o Ensino Médio Integrado em Informática para Internet no IFRN.",
    foto: "/images/alunos/avatares/ana-alice.svg",
    fraseMarcante: "“Gente, bora tirar uma foto antes que acabe a aula?”",
    momentoFavorito: "As selfies no intervalo da farda verde e branca.",
    projetoDestaque: "Galeria Digital Infoweb — 2026",
    habilidades: ["HTML5", "Design", "Conteúdo"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "analy-souza",
    nome: "Analy Souza de Lima",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: pronta para encarar qualquer prazo e comemorar cada nota 10 com a galera.",
    bioCompleta:
      "Edite em src/data/turma.ts com o depoimento, curiosidades e momentos marcantes de Analy Souza de Lima nos 4 anos de curso.",
    foto: "/images/alunos/avatares/analy-souza.svg",
    fraseMarcante: "“Mandei o resumo lá no grupo.”",
    momentoFavorito: "Os abraços e risadas na formatura de 2026.",
    projetoDestaque: "Documentação & Pesquisa Web — 2026",
    habilidades: ["Pesquisa", "HTML", "Acessibilidade"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "arthur-medeiros",
    nome: "Arthur Medeiros Pinheiro",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: especialista oficial em entregar trabalho às 23h58 e dizer que deu tudo certo.",
    bioCompleta:
      "Edite em src/data/turma.ts com as histórias reais de Arthur Medeiros Pinheiro no IFRN, projetos favoritos e recados para a turma.",
    foto: "/images/alunos/avatares/arthur-medeiros.svg",
    fraseMarcante: "“Na minha máquina funcionava perfeitamente!”",
    momentoFavorito: "A aula de campo e a foto clássica na pedra.",
    projetoDestaque: "API de Agendamento Escolar — 2025",
    habilidades: ["TypeScript", "Next.js", "Banco de Dados"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "caio-henrique",
    nome: "Caio Henrique Cruz da Silva",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: sempre pronto para uma pose épica no campo e para ajudar o colega a debugar.",
    bioCompleta:
      "Substitua por uma homenagem divertida e verdadeira de Caio Henrique Cruz da Silva, relembrando os anos de convivência no campus.",
    foto: "/images/alunos/avatares/caio-henrique.svg",
    fraseMarcante: "“Calma, faltou só um ponto e vírgula.”",
    momentoFavorito: "A foto histórica com a camisa preta e dourada no campo.",
    projetoDestaque: "App de Monitoria de Algoritmos — 2024",
    habilidades: ["JavaScript", "Node.js", "Git"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "carolina-lucena",
    nome: "Carolina Lucena de Oliveira",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: garante o visual impecável dos slides e a leveza nos dias corridos de prova.",
    bioCompleta:
      "Personalize em src/data/turma.ts a história, as memórias com os professores e os projetos de Carolina Lucena de Oliveira.",
    foto: "/images/alunos/avatares/carolina-lucena.svg",
    fraseMarcante: "“Alinha esse título que fica perfeito.”",
    momentoFavorito: "As reuniões de projeto no pátio depois da aula.",
    projetoDestaque: "Identidade Visual Infoweb — 2025",
    habilidades: ["UI/UX", "Figma", "CSS3"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "clara-teodosio",
    nome: "Clara Teodósio de Morais",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: energia boa em sala, criatividade nos projetos e parceria garantida com a turma.",
    bioCompleta:
      "Personalize em src/data/turma.ts os detalhes da trajetória de Clara Teodósio de Morais na turma Infoweb 2023.1.",
    foto: "/images/alunos/avatares/clara-teodosio.svg",
    fraseMarcante: "“Vai dar tudo certo, confia!”",
    momentoFavorito: "O arraiá da turma na arquibancada.",
    projetoDestaque: "Portal Interativo Escolar — 2025",
    habilidades: ["HTML5", "JavaScript", "Design"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "danilo-correira",
    nome: "Danilo Correira Dantas",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: movido a café da cantina, fone de ouvido e vontade de resolver erro de build.",
    bioCompleta:
      "Personalize em src/data/turma.ts a história real de Danilo Correira Dantas ao longo dos 4 anos no IFRN.",
    foto: "/images/alunos/avatares/danilo-correira.svg",
    fraseMarcante: "“Alguém trouxe o carregador?”",
    momentoFavorito: "A comemoração no pátio depois das provas finais.",
    projetoDestaque: "Dashboard Acadêmico — 2025",
    habilidades: ["Next.js", "TypeScript", "Linux"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "ermesson-andrade",
    nome: "Ermesson Andrade Belarmino",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: aparece nos melhores momentos com uma ideia mirabolante que vira nota 10.",
    bioCompleta:
      "Espaço pronto para contar a trajetória, memórias e planos futuros de Ermesson Andrade Belarmino.",
    foto: "/images/alunos/avatares/ermesson-andrade.svg",
    fraseMarcante: "“Eu tenho uma ideia, confia!”",
    momentoFavorito: "A última aula na sala com os professores.",
    projetoDestaque: "Jogo Educativo em Web — 2024",
    habilidades: ["JavaScript", "Canvas", "Lógica"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "gabriel-carrilho",
    nome: "Gabriel Carrilho da Silva",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: resenha garantida nos intervalos e dedicação firme quando o código aperta.",
    bioCompleta:
      "Edite em src/data/turma.ts com as memórias, piadas internas e projetos marcantes de Gabriel Carrilho da Silva.",
    foto: "/images/alunos/avatares/gabriel-carrilho.svg",
    fraseMarcante: "“Deixa comigo que eu testo essa rota.”",
    momentoFavorito: "Os jogos e fotos da turma na quadra à noite.",
    projetoDestaque: "Sistema de Eventos do Campus — 2025",
    habilidades: ["Node.js", "TypeScript", "Git"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "heitor-franca",
    nome: "Heitor de França Barboza",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: calma no meio do caos, lógica afiada e parceria certa nos laboratórios.",
    bioCompleta:
      "Edite em src/data/turma.ts com a trajetória e as lembranças de Heitor de França Barboza no técnico em Informática para Internet.",
    foto: "/images/alunos/avatares/heitor-franca.svg",
    fraseMarcante: "“Bora debugar com calma que sai.”",
    momentoFavorito: "As tardes de código nos laboratórios da DIATINF.",
    projetoDestaque: "Plataforma de Exercícios Web — 2025",
    habilidades: ["Algoritmos", "Python", "TypeScript"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "igor-batista",
    nome: "Igor Batista Marques da Silva",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: sempre ligado nas novidades, nas brincadeiras da turma e nos desafios de código.",
    bioCompleta:
      "Edite em src/data/turma.ts com as histórias e conquistas de Igor Batista Marques da Silva nos 4 anos de IFRN.",
    foto: "/images/alunos/avatares/igor-batista.svg",
    fraseMarcante: "“Partiu dar git push e ir lanchar?”",
    momentoFavorito: "A foto com a turma vestindo a camisa azul e branca.",
    projetoDestaque: "Guia Digital da DIATINF — 2025",
    habilidades: ["JavaScript", "React", "APIs"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "joao-pedro-araujo",
    nome: "João Pedro Araujo de Medeiros",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: presença leve na sala, bom humor na certa e mão na massa nos projetos.",
    bioCompleta:
      "Edite em src/data/turma.ts com a história real e os destaques de João Pedro Araujo de Medeiros durante o curso.",
    foto: "/images/alunos/avatares/joao-pedro-araujo.svg",
    fraseMarcante: "“Tô subindo a alteração agora!”",
    momentoFavorito: "As viagens e selfies da galera reunida.",
    projetoDestaque: "Portal de Notícias Acadêmicas — 2025",
    habilidades: ["HTML", "CSS", "JavaScript"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "joao-pedro-nascimento",
    nome: "João Pedro Nascimento da Silva",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: sempre pronto para somar ideias, resolver bugs e fortalecer a irmandade.",
    bioCompleta:
      "Edite em src/data/turma.ts com o depoimento, curiosidades e planos de João Pedro Nascimento da Silva.",
    foto: "/images/alunos/avatares/joao-pedro-nascimento.svg",
    fraseMarcante: "“Aqui já tá funcionando no localhost!”",
    momentoFavorito: "As confraternizações depois do fim do semestre.",
    projetoDestaque: "Catálogo Digital de Projetos — 2026",
    habilidades: ["Full Stack", "SQL", "Next.js"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "juliana-beatriz",
    nome: "Juliana Beatriz de Lima Araújo",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: criatividade em alta, cuidado nos detalhes e sorriso que marca cada registro.",
    bioCompleta:
      "Edite em src/data/turma.ts com as memórias e conquistas de Juliana Beatriz de Lima Araújo nos 4 anos de IF.",
    foto: "/images/alunos/avatares/juliana-beatriz.svg",
    fraseMarcante: "“Salva uma cópia antes de mudar tudo!”",
    momentoFavorito: "O primeiro São João com a turma completa.",
    projetoDestaque: "Acervo de Memórias Infoweb — 2026",
    habilidades: ["UI/UX", "HTML5", "CSS3"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "lucas-cassio",
    nome: "Lucas Cássio Araújo Oliveira",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: fone no ouvido, foco no código e risada garantida quando a turma se junta.",
    bioCompleta:
      "Edite em src/data/turma.ts com a trajetória real e curiosidades de Lucas Cássio Araújo Oliveira.",
    foto: "/images/alunos/avatares/lucas-cassio.svg",
    fraseMarcante: "“Vou dar só uma refatorada rápida.”",
    momentoFavorito: "As resenhas na arquibancada entre as aulas.",
    projetoDestaque: "App de Tarefas da Turma — 2025",
    habilidades: ["React", "TypeScript", "Git"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "luis-felipe",
    nome: "Luis Felipe Rodrigues Freire",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: parceria fiel nos trabalhos integradores e energia boa pelos corredores da escola.",
    bioCompleta:
      "Edite em src/data/turma.ts com os detalhes reais da jornada de Luis Felipe Rodrigues Freire no IFRN.",
    foto: "/images/alunos/avatares/luis-felipe.svg",
    fraseMarcante: "“Hoje a entrega sai redondinha!”",
    momentoFavorito: "A aula de campo e a trilha na pedra.",
    projetoDestaque: "Sistema Web de Controle — 2025",
    habilidades: ["JavaScript", "Banco de Dados", "Back-end"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "luis-gustavo",
    nome: "Luis Gustavo Pereira Benicio",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: anima o ambiente, topa qualquer desafio e deixa boas histórias por onde passa.",
    bioCompleta:
      "Edite em src/data/turma.ts com o texto personalizado sobre Luis Gustavo Pereira Benicio na turma Infoweb 2023.1.",
    foto: "/images/alunos/avatares/luis-gustavo.svg",
    fraseMarcante: "“Bora resolver isso antes do sinal bater!”",
    momentoFavorito: "O racha noturno na quadra do campus.",
    projetoDestaque: "Plataforma Esportiva Escolar — 2025",
    habilidades: ["Lógica", "HTML & CSS", "JavaScript"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "marco-antonio",
    nome: "Marco Antonio Cavalcanti da Silva",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: mente inquieta, humor afiado e sempre pronto para colaborar com o grupo.",
    bioCompleta:
      "Edite em src/data/turma.ts com as histórias marcantes de Marco Antonio Cavalcanti da Silva no IFRN.",
    foto: "/images/alunos/avatares/marco-antonio.svg",
    fraseMarcante: "“Manda o link do repositório aí.”",
    momentoFavorito: "As fotos oficiais com a camisa da turma.",
    projetoDestaque: "API REST Acadêmica — 2025",
    habilidades: ["Node.js", "TypeScript", "Linux"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "maria-paula",
    nome: "Maria Paula Félix dos Santos Cunha",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: atenção aos detalhes, dedicação nos estudos e carinho nas lembranças da sala.",
    bioCompleta:
      "Edite em src/data/turma.ts com as memórias e planos de Maria Paula Félix dos Santos Cunha depois do técnico.",
    foto: "/images/alunos/avatares/maria-paula.svg",
    fraseMarcante: "“Gente, não esqueçam da apresentação!”",
    momentoFavorito: "Os registros em sala com os professores.",
    projetoDestaque: "Biblioteca Web de Estudos — 2025",
    habilidades: ["Design", "Acessibilidade", "Front-end"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "pedro-davi",
    nome: "Pedro Davi de Lima Fernandes",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: companheirismo certo nas aulas práticas e boas piadas para aliviar o TCC.",
    bioCompleta:
      "Edite em src/data/turma.ts com a trajetória e memórias de Pedro Davi de Lima Fernandes na Infoweb 2023.1.",
    foto: "/images/alunos/avatares/pedro-davi.svg",
    fraseMarcante: "“Dá um refresh pra ver se foi.”",
    momentoFavorito: "O pôr do sol no campo com os colegas.",
    projetoDestaque: "Painel de Monitoramento Web — 2025",
    habilidades: ["JavaScript", "CSS", "Git"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "pedro-lucas",
    nome: "Pedro Lucas Oliveira de Sousa",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: bom papo, disposição para ajudar e presença certa nos projetos da turma.",
    bioCompleta:
      "Edite em src/data/turma.ts com a história completa de Pedro Lucas Oliveira de Sousa durante os 4 anos de curso.",
    foto: "/images/alunos/avatares/pedro-lucas.svg",
    fraseMarcante: "“Só faltou testar no celular!”",
    momentoFavorito: "A selfie da galera unida na piscina do IF.",
    projetoDestaque: "Site Responsivo de Portfólio — 2025",
    habilidades: ["HTML5", "CSS3", "React"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "rafaela-rebeca",
    nome: "Rafaela Rebeca Oliveira de Lima",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: brilho próprio nos projetos, organização no grupo e ótimas memórias no campus.",
    bioCompleta:
      "Edite em src/data/turma.ts com o depoimento e lembranças de Rafaela Rebeca Oliveira de Lima.",
    foto: "/images/alunos/avatares/rafaela-rebeca.svg",
    fraseMarcante: "“Vou deixar esse layout bem lindo.”",
    momentoFavorito: "As festas juninas e fotos na arquibancada.",
    projetoDestaque: "Portal Cultural Digital — 2025",
    habilidades: ["Figma", "UI/UX", "HTML & CSS"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "raica-dandara",
    nome: "Raica Dandara Granjeiro de Queiroz",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: criatividade marcante, presença inspiradora e amizade que fica para além da escola.",
    bioCompleta:
      "Edite em src/data/turma.ts com as conquistas, curiosidades e recados de Raica Dandara Granjeiro de Queiroz.",
    foto: "/images/alunos/avatares/raica-dandara.svg",
    fraseMarcante: "“Confere as fontes e o contraste!”",
    momentoFavorito: "A união da turma na reta final de 2026.",
    projetoDestaque: "Projeto Integrador Multimídia — 2026",
    habilidades: ["Design", "Conteúdo", "Front-end"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "renato-richard",
    nome: "Renato Richard Câmara da Silva",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: foco nos desafios técnicos, espírito colaborativo e presença garantida nas resenhas.",
    bioCompleta:
      "Edite em src/data/turma.ts com a história real de Renato Richard Câmara da Silva na Infoweb 2023.1.",
    foto: "/images/alunos/avatares/renato-richard.svg",
    fraseMarcante: "“Deixa que eu configuro o ambiente.”",
    momentoFavorito: "As tardes de projeto com a turma reunida.",
    projetoDestaque: "Sistema de Gestão Escolar — 2025",
    habilidades: ["TypeScript", "Next.js", "SQL"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "samuel-andrey",
    nome: "Samuel Andrey Teixeira Rigo",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: energia contagiante, curiosidade técnica e parceria firme em qualquer grupo.",
    bioCompleta:
      "Edite em src/data/turma.ts com as histórias e projetos marcantes de Samuel Andrey Teixeira Rigo.",
    foto: "/images/alunos/avatares/samuel-andrey.svg",
    fraseMarcante: "“Roda o build aí pra ver a mágica!”",
    momentoFavorito: "As fotos sincronizadas no campo do IFRN.",
    projetoDestaque: "Aplicação Web Interativa — 2025",
    habilidades: ["JavaScript", "React", "APIs"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "sarah-medeiros",
    nome: "Sarah Medeiros dos Santos",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: capricho nas entregas, sorriso sincero e parceria constante ao longo dos 4 anos.",
    bioCompleta:
      "Edite em src/data/turma.ts com o texto personalizado sobre Sarah Medeiros dos Santos na Infoweb 2023.1.",
    foto: "/images/alunos/avatares/sarah-medeiros.svg",
    fraseMarcante: "“Já revisei os slides, tá tudo pronto!”",
    momentoFavorito: "As memórias com os amigos no pátio do campus.",
    projetoDestaque: "Guia Interativo para Calouros — 2025",
    habilidades: ["HTML5", "CSS3", "Design"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
  {
    id: "tales-souza",
    nome: "Tales de Souza Lourenço",
    vulgo: "apelido",
    descricaoCurta:
      "Integrante da Infoweb 2023.1: criatividade na resolução de problemas e bom humor que torna cada aula mais leve.",
    bioCompleta:
      "Edite em src/data/turma.ts com a trajetória e memórias de Tales de Souza Lourenço nos 4 anos de IFRN.",
    foto: "/images/alunos/avatares/tales-souza.svg",
    fraseMarcante: "“Bora deixar isso ainda melhor!”",
    momentoFavorito: "A última foto da turma completa no campus.",
    projetoDestaque: "Memorial Digital Infoweb — 2026",
    habilidades: ["Next.js", "JavaScript", "UI/UX"],
    instagram: "https://instagram.com",
    github: "https://github.com",
  },
];

/**
 * ============================================================
 * GALERIA DE FOTOS REAIS DA TURMA
 * Todas as 23 imagens únicas copiadas para public/images/turma/
 * ============================================================
 */
export const GALERIA_FOTOS: FotoGaleria[] = [
  {
    id: "patio-infoweb",
    titulo: "Unidos no Pátio",
    legenda:
      "A turma reunida com camisas azuis e brancas da Infoweb ao lado do professor no pátio do campus.",
    ano: "2025",
    categoria: "Turma",
    arquivo: "/images/turma/turma-patio.png",
    destaque: true,
  },
  {
    id: "hero-pedra",
    titulo: "Aventuras na Pedra",
    legenda:
      "A foto icônica da trilha que virou capa do nosso memorial — amizade dentro e fora da sala de aula.",
    ano: "2024",
    categoria: "Aventuras",
    arquivo: "/images/turma/hero-pedra.png",
    destaque: true,
  },
  {
    id: "turma-professora",
    titulo: "Turma Completa em Sala",
    legenda:
      "Farda verde e branca, quadro cheio de ideias e a presença querida da professora marcando mais um ano.",
    ano: "2024",
    categoria: "Sala & Lab",
    arquivo: "/images/turma/turma-professora.png",
    destaque: true,
  },
  {
    id: "turma-campo-ginyu",
    titulo: "Esquadrão Infoweb",
    legenda:
      "Camisa preta e dourada no campo do IFRN: criatividade, resenha e pose sincronizada digna de prêmio.",
    ano: "2026",
    categoria: "Aventuras",
    arquivo: "/images/turma/turma-campo-ginyu.png",
    destaque: true,
  },
  {
    id: "turma-lab",
    titulo: "Energia no Laboratório",
    legenda:
      "Entre exercícios, projetos e muitos óculos escuros improvisados, a gente sempre achava motivo para rir.",
    ano: "2023",
    categoria: "Sala & Lab",
    arquivo: "/images/turma/turma-lab.png",
  },
  {
    id: "sao-joao-selfie",
    titulo: "Selfie de São João",
    legenda:
      "Xadrez, sorriso largo e a turma inteira junta na arquibancada comemorando o São João do IF.",
    ano: "2024",
    categoria: "Eventos",
    arquivo: "/images/turma/turma-sao-joao-selfie.png",
  },
  {
    id: "sao-joao-grupo",
    titulo: "Arraiá da 2023.1",
    legenda:
      "Chapéu de palha, camisa xadrez e muita animação: um dos eventos mais marcantes desses 4 anos.",
    ano: "2024",
    categoria: "Eventos",
    arquivo: "/images/turma/turma-sao-joao-grupo.png",
  },
  {
    id: "turma-sala-professor",
    titulo: "Mais um Registro na Sala",
    legenda:
      "As cadeiras verdes, o projetor acima e mais uma memória especial com o professor e a turma.",
    ano: "2025",
    categoria: "Sala & Lab",
    arquivo: "/images/turma/turma-sala-professor.png",
  },
  {
    id: "turma-piscina",
    titulo: "Tarde na Piscina",
    legenda:
      "Medalha no peito, farda verde e branca, óculos estiloso e sorriso largo na piscina do campus.",
    ano: "2024",
    categoria: "Eventos",
    arquivo: "/images/turma/turma-piscina.png",
  },
  {
    id: "turma-sala-infoweb-azul",
    titulo: "Família de Camisa Azul",
    legenda:
      "Mais um registro inesquecível em sala com o uniforme oficial da Infoweb e o professor reunindo a galera.",
    ano: "2025",
    categoria: "Sala & Lab",
    arquivo: "/images/turma/turma-sala-infoweb-azul.png",
  },
  {
    id: "turma-caretas-arquibancada",
    titulo: "Caretas na Arquibancada",
    legenda:
      "Maturidade passou longe nesse clique épico na arquibancada — mas a risada valeu demais!",
    ano: "2025",
    categoria: "Turma",
    arquivo: "/images/turma/turma-caretas-arquibancada.png",
  },
  {
    id: "turma-selfie-campus",
    titulo: "Joinha no Campus",
    legenda:
      "Fim de tarde arborizado no IFRN, uniformes de várias gerações da turma e energia lá em cima.",
    ano: "2025",
    categoria: "Turma",
    arquivo: "/images/turma/turma-selfie-campus.png",
  },
  {
    id: "turma-sala-professores",
    titulo: "Turma e Mestres em Sala",
    legenda:
      "Corações com a mão, risadas e mais um registro especial ao lado dos professores que nos acompanharam.",
    ano: "2024",
    categoria: "Sala & Lab",
    arquivo: "/images/turma/turma-sala-professores.png",
  },
  {
    id: "turma-campo-gravatas",
    titulo: "Executivos no Pôr do Sol",
    legenda:
      "Notebook aberto, gravata improvisada e pôr do sol cinematográfico no campo — puro espírito Infoweb.",
    ano: "2025",
    categoria: "Aventuras",
    arquivo: "/images/turma/turma-campo-gravatas.png",
  },
  {
    id: "turma-selfie-zoeira",
    titulo: "Caos & Resenha em Grupo",
    legenda:
      "Óculos escuros, bigode de filtro e cara de susto: a síntese exata dos nossos intervalos.",
    ano: "2025",
    categoria: "Turma",
    arquivo: "/images/turma/turma-selfie-zoeira.png",
  },
  {
    id: "turma-elevador",
    titulo: "Bonde do Elevador",
    legenda:
      "Pose maromba improvisada no espelho do elevador — saindo da escola, mas sem perder o estilo.",
    ano: "2025",
    categoria: "Aventuras",
    arquivo: "/images/turma/turma-elevador.png",
  },
  {
    id: "turma-quadra-noite",
    titulo: "Racha Noturno na Quadra",
    legenda:
      "Refletor aceso, bola na mão e a galera inteira unida até de noite depois das aulas.",
    ano: "2025",
    categoria: "Eventos",
    arquivo: "/images/turma/turma-quadra-noite.png",
  },
  {
    id: "turma-festa-professores",
    titulo: "Noite de Festa Junina",
    legenda:
      "Bandeirinhas lá em cima, luz dourada e encontro especial com os professores fora da sala de aula.",
    ano: "2025",
    categoria: "Eventos",
    arquivo: "/images/turma/turma-festa-professores.png",
  },
  {
    id: "turma-campo-torre",
    titulo: "Formação Infoweb no Campo",
    legenda:
      "A coreografia milimetricamente calculada no gramado do IF com a camisa preta e dourada.",
    ano: "2026",
    categoria: "Aventuras",
    arquivo: "/images/turma/turma-campo-torre.png",
  },
  {
    id: "turma-meme-sextou",
    titulo: "#SEXTOU (R$ 0,00)",
    legenda:
      "A montagem lendária que resume a sexta-feira universitária e técnica da turma inteira.",
    ano: "2025",
    categoria: "Turma",
    arquivo: "/images/turma/turma-meme-sextou.png",
  },
  {
    id: "turma-medalhas-noite",
    titulo: "Orgulho & Medalhas",
    legenda:
      "Sorriso de dever cumprido segurando as medalhas no campus à noite — mais uma conquista coletiva.",
    ano: "2025",
    categoria: "Eventos",
    arquivo: "/images/turma/turma-medalhas-noite.png",
  },
  {
    id: "turma-van",
    titulo: "Aventura na Van",
    legenda:
      "Aperto na van, polegar para cima e a certeza de que qualquer deslocamento vira memória boa.",
    ano: "2025",
    categoria: "Aventuras",
    arquivo: "/images/turma/turma-van.png",
  },
  {
    id: "turma-mesa-confraternizacao",
    titulo: "Confraternização na Mesa",
    legenda:
      "A pausa merecida depois da correria: celular na mão, risadas e boas histórias para recordar.",
    ano: "2025",
    categoria: "Aventuras",
    arquivo: "/images/turma/turma-mesa-confraternizacao.png",
  },
];

/**
 * ============================================================
 * PROJETOS DA TURMA (Vitrine de Conclusão / "Ver Projetos")
 * 👉 Para adicionar capas próprias, salve em public/images/projetos/
 * ============================================================
 */
export const PROJETOS: Projeto[] = [
  {
    id: "memorial-infoweb",
    titulo: "Memorial Digital Infoweb 2023.1",
    ano: "2026",
    categoria: "Projeto de Conclusão",
    resumo:
      "Aplicação web desenvolvida em Next.js, TypeScript, JavaScript, HTML5 e CSS3 para registrar a trajetória de 4 anos da turma no IFRN.",
    autores: "Turma Infoweb 2023.1",
    tecnologias: ["Next.js", "TypeScript", "JavaScript", "CSS3", "HTML5"],
    imagem: "/images/turma/turma-patio.png",
  },
  {
    id: "portal-diatinf",
    titulo: "Guia de Sobrevivência DIATINF",
    ano: "2025",
    categoria: "Desenvolvimento Web",
    resumo:
      "Protótipo de portal voltado aos calouros do curso, reunindo grade curricular, dicas de disciplinas, laboratórios e oportunidades.",
    autores: "Equipes de Autoria Web",
    tecnologias: ["HTML5", "CSS3", "JavaScript", "UI/UX"],
    imagem: "/images/turma/turma-lab.png",
  },
  {
    id: "arquivo-eventos",
    titulo: "Arquivo Fotográfico & Eventos IF",
    ano: "2024",
    categoria: "Design de Interfaces",
    resumo:
      "Acervo visual que celebra os jogos, feiras de ciências, projetos integradores, aulas de campo e o tradicional São João.",
    autores: "Comissão de Memórias",
    tecnologias: ["React", "Figma", "CSS Modules"],
    imagem: "/images/turma/turma-sao-joao-grupo.png",
  },
  {
    id: "plataforma-turma",
    titulo: "Sistema Integrador de Projetos",
    ano: "2025",
    categoria: "Full Stack",
    resumo:
      "Plataforma conceito para centralizar entregas acadêmicas, apresentações e feedbacks entre alunos e orientadores.",
    autores: "Infoweb 2023.1",
    tecnologias: ["Next.js", "TypeScript", "API REST"],
    imagem: "/images/turma/turma-campo-ginyu.png",
  },
];

/**
 * ============================================================
 * LINHA DO TEMPO DOS 4 ANOS (2023 - 2026)
 * ============================================================
 */
export const LINHA_DO_TEMPO: MarcoLinhaTempo[] = [
  {
    ano: "2023",
    titulo: "O Início da Irmandade",
    descricao:
      "Primeiros dias de farda verde e branca, primeiros 'Hello World', descoberta dos laboratórios da DIATINF e amizades que logo viraram família.",
    foto: "/images/turma/turma-lab.png",
  },
  {
    ano: "2024",
    titulo: "Aventuras, São João e Cumplicidade",
    descricao:
      "Aulas de campo, trilha na pedra, camisa xadrez na arquibancada e a certeza de que a gente tinha construído algo raro dentro da escola.",
    foto: "/images/turma/turma-sao-joao-selfie.png",
  },
  {
    ano: "2025",
    titulo: "Uniforme Próprio e Projetos Maiores",
    descricao:
      "As camisas azul e branca da turma, código ficando sério, projetos integradores e professores sempre acreditando no nosso potencial.",
    foto: "/images/turma/turma-patio.png",
  },
  {
    ano: "2026",
    titulo: "4 Anos Concluídos & Gratidão Eterna",
    descricao:
      "Fechamos o ciclo como técnicos em Informática para Internet — mas o maior projeto mesmo sempre foi o que vivemos juntos.",
    foto: "/images/turma/turma-campo-ginyu.png",
  },
];

/**
 * ============================================================
 * 🎓 ÁREA SECRETA: PROFESSORES HOMENAGEADOS
 * 👉 PARA COLOCAR A FOTO REAL DE CADA PROFESSOR:
 * 1. Salve a foto em: public/images/professores/nome-professor.jpg (ou .png)
 * 2. Atualize o campo `foto` abaixo para: "/images/professores/nome-professor.jpg"
 * 3. Personalize nome, disciplina, título de carinho e a mensagem da turma!
 * ============================================================
 */
export const PROFESSORES_HOMENAGEADOS: ProfessorHomenageado[] = [
  {
    id: "professor-1",
    nome: "Prof. (Nome do Homenageado 1)",
    disciplina: "Disciplina / Área",
    tituloCarinho: "Mestre da Paciência & Inspiração",
    foto: "/images/professores/professor-placeholder.svg",
    mensagem:
      "Obrigado por nunca desistir da nossa turma, mesmo nos dias mais agitados. Cada aula, cada conselho e cada puxão de orelha fez a gente crescer não só como desenvolvedores, mas como pessoas.",
    fraseQueNuncaEsquecemos: "“Coloque aqui uma frase clássica desse professor(a)!”",
    destaque: "Paraninfo(a) / Homenageado(a) Especial",
  },
  {
    id: "professor-2",
    nome: "Profa. (Nome da Homenageada 2)",
    disciplina: "Disciplina / Área",
    tituloCarinho: "Exemplo de Carinho & Dedicação",
    foto: "/images/professores/professor-placeholder.svg",
    mensagem:
      "Você transformou a sala de aula em um lugar onde a gente queria estar. Muito obrigado por acolher, escutar e comemorar cada pequena vitória da Infoweb 2023.1.",
    fraseQueNuncaEsquecemos: "“Coloque aqui o bordão favorito dessa professora!”",
    destaque: "Professora Homenageada",
  },
  {
    id: "professor-3",
    nome: "Prof. (Nome do Homenageado 3)",
    disciplina: "Disciplina / Área",
    tituloCarinho: "Referência Técnica & Parceiro de Resenha",
    foto: "/images/professores/professor-placeholder.svg",
    mensagem:
      "Entre códigos que quebravam, prazos apertados e risadas no pátio, o senhor sempre esteve lá estendendo a mão. Esse site inteiro só existe porque o senhor nos ensinou a construir.",
    fraseQueNuncaEsquecemos: "“Coloque aqui aquela frase que toda a turma imita!”",
    destaque: "Professor Homenageado",
  },
];

export const MENSAGEM_FINAL_SURPRESA = {
  etiqueta: "A verdade sobre este projeto...",
  titulo: "A gente precisava fazer uma surpresa à altura!",
  subtitulo:
    "Sim, professor(a)... este “projeto de conclusão” era só o nosso jeito de chamar vocês aqui e dizer o quanto vocês mudaram os nossos 4 anos de IFRN.",
  textoPrincipal:
    "Ao longo de 2023, 2024, 2025 e 2026, aprendemos HTML, CSS, JavaScript, TypeScript, banco de dados e sistemas inteiros. Mas nenhuma linguagem de programação ensina o que vocês nos ensinaram todos os dias: coragem para errar, humildade para aprender, união para caminhar junto e orgulho de ser INFOWEB. O nosso muito obrigado — de coração — por terem feito parte da melhor fase das nossas vidas.",
  assinatura: "Com todo amor e gratidão, Turma INFOWEB 2023.1 💙💛",
};
