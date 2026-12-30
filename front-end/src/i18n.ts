import { createContext, useContext } from 'react'

const pt = {
  title: 'Arthur R. Caldonho | Software Developer',
  nav: { sobre: 'Sobre', competencias: 'Competências', projetos: 'Projetos', certificados: 'Certificações', experiencia: 'Experiência', contato: 'Contato' },
  ui: {
    skip: 'Pular para o conteúdo', mainNav: 'Navegação principal', home: 'Início', search: 'Buscar', openMenu: 'Abrir menu', close: 'Fechar',
    toLight: 'Mudar para o tema claro', toDark: 'Mudar para o tema escuro', language: 'Idioma', newTab: 'abre em nova aba',
    copyEmail: 'Copiar e-mail', copied: 'Copiado!', copyFailed: 'Não foi possível copiar', backToTop: 'Voltar ao topo',
  },
  hero: {
    available: 'Disponível para projetos', hello: 'Olá, eu sou', words: ['JavaScript', 'Node.js', 'React Native', 'IA aplicada'],
    text: 'Desenvolvo sites e aplicativos para problemas reais, com foco em inteligência artificial aplicada.',
    projects: 'Ver projetos', resume: 'Baixar currículo', talk: 'Fale comigo', photo: 'Foto de Arthur R. Caldonho', social: 'Redes sociais',
  },
  marqueeAi: 'IA',
  about: {
    heading: 'Sobre & Competências', degree: 'Sistemas de Informação', graduated: 'Formado',
    text: 'Sou formado em Sistemas de Informação e desenvolvedor de software, com foco em JavaScript, Node.js, React Native e IA aplicada. Trabalho com suporte técnico e redes em um provedor de internet e desenvolvo projetos próprios e para clientes, do site da Clareia ao Wayback, meu aplicativo de localização.',
    featured: 'Projetos em destaque', place: 'Colatina, ES - Brasil', stack: 'Stack', ai: 'IA aplicada',
  },
  skillsHeading: 'Competências Técnicas',
  skills: {
    js: ['JavaScript', 'Interatividade dinâmica, manipulação do DOM e lógica de apps.'],
    node: ['Node.js', 'Back-end e APIs com JavaScript.'],
    rn: ['React Native', 'Aplicativos móveis para Android e iOS.'],
    react: ['React', 'Interfaces web com componentes reutilizáveis.'],
    html: ['HTML', 'Construção de layouts semânticos e estruturados para web.'],
    css: ['CSS', 'Estilos responsivos, animações suaves e design moderno.'],
    python: ['Python', 'Automação, scripts e lógica de back-end com clareza de código.'],
    git: ['Git & GitHub', 'Controle de versão e colaboração em projetos.'],
    ai: ['IA aplicada', 'Uso de inteligência artificial no desenvolvimento de soluções.'],
    playwright: ['Playwright', 'Testes automatizados de interface web e API.'],
  },
  projects: {
    heading: 'Projetos', intro: 'Projetos que desenvolvi para resolver problemas reais.', techs: 'Tecnologias',
    testing: 'Em testes', live: 'No ar', site: 'Ver site', code: 'Ver código',
    wayback: 'Aplicativo móvel que salva locais importantes, como onde você estacionou o carro, e ajuda a voltar até eles.',
    features: ['Funciona sem internet', 'Pontos com nome, foto e nota', 'Histórico automático de localização', 'Visualização no mapa e por bússola', 'Aviso ao desconectar o Bluetooth do carro'],
    compass: 'Bússola', map: 'Mapa', screens: 'Telas do Wayback',
    compassAlt: 'Tela do Wayback com a bússola apontando para o carro, a 291 metros', mapAlt: 'Tela do Wayback com o carro marcado no mapa',
    mapCredit: 'Mapa: © colaboradores do OpenStreetMap',
    clareia: 'Landing page de uma assessoria de estudos para estudantes do ENEM e do ensino médio, com apresentação do método, dos planos e dos canais de contato.',
    clareiaAlt: 'Página inicial do site da Clareia',
  },
  certs: {
    heading: 'Certificações', intro: 'Certificados que mostram minha formação prática e técnica.', view: 'Ver certificado',
    prev: 'Anterior', next: 'Próximo', zoomIn: 'Ampliar', zoomOut: 'Reduzir', pdf: 'Abrir PDF', alt: 'Certificado',
    items: [
      ['Arquitetura Web e IA', 'Certificado Imersão Alura — mostra fundamentos de arquitetura web, APIs e integração com inteligência artificial.'],
      ['Git & GitHub', 'Certificado Fernanda Kipper Dev — cobre controle de versão, colaboração e fluxo de trabalho no GitHub.'],
      ['JavaScript: APIs', 'Certificado Alura — consumindo e tratando dados de uma API com JavaScript.'],
      ['JavaScript: DOM', 'Certificado Alura — manipulação do DOM na web com JavaScript.'],
      ['JavaScript: Arrays', 'Certificado Alura — fundamentos e manipulação de arrays em JavaScript.'],
      ['Lógica de Programação', 'Certificado Alura — lógica de programação com JavaScript.'],
      ['Começando em Programação', 'Certificado Alura — carreira e primeiros passos em programação.'],
    ],
  },
  experience: {
    heading: 'Experiência Profissional',
    items: [
      ['Suporte Técnico e Redes de Internet', 'Emprego Atual (Desde 6 de abril de 2026)', 'Atuação direta no suporte técnico ao cliente e solução de problemas de conexão. Experiência prática na configuração de antenas de transmissão, roteadores e infraestrutura de rede local.'],
      ['Desenvolvedor Web Freelancer', 'Atividade Recorrente', 'Desenvolvimento e arquitetura de aplicações web modernas com foco em design responsivo, performance e SEO. Criação de landing pages e sistemas sob demanda para clientes de diversos setores.'],
    ],
  },
  contact: {
    heading: 'Vamos conversar', name: 'Nome', email: 'E-mail', message: 'Mensagem', send: 'Enviar mensagem', sending: 'Enviando…',
    nameError: 'Informe seu nome.', emailError: 'Informe um e-mail válido.', messageError: 'Escreva uma mensagem com pelo menos 10 caracteres.',
    sent: 'Mensagem enviada!', sentText: 'Obrigado pelo contato.', another: 'Enviar outra mensagem',
    failed: 'Não foi possível enviar. Tente de novo ou escreva para', subject: 'Contato - Landing Page',
    draft: 'Seu programa de e-mail deve abrir com a mensagem pronta. Se não abrir, escreva para',
  },
  footer: { rights: 'Todos os direitos reservados.' },
  palette: { title: 'Paleta de comandos', placeholder: 'Digite um comando ou busque…', empty: 'Nenhum resultado.', go: 'Ir para', actions: 'Ações', open: 'Abrir', theme: 'Alternar tema', lang: 'Mudar idioma para inglês' },
}

export type Dict = typeof pt

const en: Dict = {
  title: 'Arthur R. Caldonho | Software Developer',
  nav: { sobre: 'About', competencias: 'Skills', projetos: 'Projects', certificados: 'Certificates', experiencia: 'Experience', contato: 'Contact' },
  ui: {
    skip: 'Skip to content', mainNav: 'Main navigation', home: 'Home', search: 'Search', openMenu: 'Open menu', close: 'Close',
    toLight: 'Switch to light theme', toDark: 'Switch to dark theme', language: 'Language', newTab: 'opens in a new tab',
    copyEmail: 'Copy email', copied: 'Copied!', copyFailed: 'Could not copy', backToTop: 'Back to top',
  },
  hero: {
    available: 'Available for projects', hello: "Hi, I'm", words: ['JavaScript', 'Node.js', 'React Native', 'Applied AI'],
    text: 'I build websites and apps for real problems, with a focus on applied artificial intelligence.',
    projects: 'View projects', resume: 'Download résumé', talk: 'Get in touch', photo: 'Photo of Arthur R. Caldonho', social: 'Social links',
  },
  marqueeAi: 'AI',
  about: {
    heading: 'About & Skills', degree: 'Information Systems', graduated: 'Graduate',
    text: 'I have a degree in Information Systems and work as a software developer focused on JavaScript, Node.js, React Native and applied AI. I work in technical support and networking at an internet provider, and I build my own projects and client work, from the Clareia website to Wayback, my location app.',
    featured: 'Featured projects', place: 'Colatina, ES - Brazil', stack: 'Stack', ai: 'Applied AI',
  },
  skillsHeading: 'Technical Skills',
  skills: {
    js: ['JavaScript', 'Dynamic interactivity, DOM manipulation and app logic.'],
    node: ['Node.js', 'Back end and APIs with JavaScript.'],
    rn: ['React Native', 'Mobile apps for Android and iOS.'],
    react: ['React', 'Web interfaces with reusable components.'],
    html: ['HTML', 'Semantic, well-structured layouts for the web.'],
    css: ['CSS', 'Responsive styles, smooth animations and modern design.'],
    python: ['Python', 'Automation, scripts and back-end logic with clear code.'],
    git: ['Git & GitHub', 'Version control and project collaboration.'],
    ai: ['Applied AI', 'Using artificial intelligence to develop solutions.'],
    playwright: ['Playwright', 'Automated testing of web interfaces and APIs.'],
  },
  projects: {
    heading: 'Projects', intro: 'Projects I built to solve real problems.', techs: 'Technologies',
    testing: 'In testing', live: 'Live', site: 'View site', code: 'View code',
    wayback: 'Mobile app that saves important places, such as where you parked your car, and helps you find your way back.',
    features: ['Works offline', 'Places with name, photo and note', 'Automatic location history', 'Map and compass views', 'Alert when the car Bluetooth disconnects'],
    compass: 'Compass', map: 'Map', screens: 'Wayback screens',
    compassAlt: 'Wayback screen with the compass pointing to the car, 291 meters away', mapAlt: 'Wayback screen with the car marked on the map',
    mapCredit: 'Map: © OpenStreetMap contributors',
    clareia: 'Landing page for a study coaching service aimed at ENEM and high school students, presenting its method, plans and contact channels.',
    clareiaAlt: 'Home page of the Clareia website',
  },
  certs: {
    heading: 'Certificates', intro: 'Certificates that show my practical and technical training.', view: 'View certificate',
    prev: 'Previous', next: 'Next', zoomIn: 'Zoom in', zoomOut: 'Zoom out', pdf: 'Open PDF', alt: 'Certificate',
    items: [
      ['Web Architecture and AI', 'Alura Immersion certificate — covers the fundamentals of web architecture, APIs and integration with artificial intelligence.'],
      ['Git & GitHub', 'Fernanda Kipper Dev certificate — covers version control, collaboration and GitHub workflow.'],
      ['JavaScript: APIs', 'Alura certificate — consuming and handling API data with JavaScript.'],
      ['JavaScript: DOM', 'Alura certificate — DOM manipulation on the web with JavaScript.'],
      ['JavaScript: Arrays', 'Alura certificate — array fundamentals and manipulation in JavaScript.'],
      ['Programming Logic', 'Alura certificate — programming logic with JavaScript.'],
      ['Getting Started in Programming', 'Alura certificate — career and first steps in programming.'],
    ],
  },
  experience: {
    heading: 'Work Experience',
    items: [
      ['Technical Support and Internet Networks', 'Current job (since April 6, 2026)', 'Direct technical support to customers and troubleshooting of connection issues. Hands-on experience configuring transmission antennas, routers and local network infrastructure.'],
      ['Freelance Web Developer', 'Ongoing work', 'Development and architecture of modern web applications focused on responsive design, performance and SEO. Landing pages and custom systems for clients in various industries.'],
    ],
  },
  contact: {
    heading: "Let's talk", name: 'Name', email: 'Email', message: 'Message', send: 'Send message', sending: 'Sending…',
    nameError: 'Enter your name.', emailError: 'Enter a valid email.', messageError: 'Write a message with at least 10 characters.',
    sent: 'Message sent!', sentText: 'Thanks for getting in touch.', another: 'Send another message',
    failed: 'Could not send. Try again or write to', subject: 'Contact - Landing Page',
    draft: 'Your email app should open with the message ready. If it does not, write to',
  },
  footer: { rights: 'All rights reserved.' },
  palette: { title: 'Command palette', placeholder: 'Type a command or search…', empty: 'No results.', go: 'Go to', actions: 'Actions', open: 'Open', theme: 'Toggle theme', lang: 'Switch language to Portuguese' },
}

export const dicts = { pt, en }
export type Lang = keyof typeof dicts

export interface AppState {
  t: Dict
  lang: Lang
  setLang: (lang: Lang) => void
  theme: 'dark' | 'light'
  toggleTheme: () => void
  copyEmail: () => void
}

export const AppContext = createContext<AppState | null>(null)

export function useApp() {
  const value = useContext(AppContext)
  if (!value) throw new Error('useApp fora do AppContext')
  return value
}
