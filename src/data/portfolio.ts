import type { ImageMetadata } from "astro";
import cblolzImage from "../assets/cblolz.webp";
import lcsImage from "../assets/lcs.webp";
import portfolioImage from "../assets/portfolio.webp";
import scribblesImage from "../assets/scribbles-vs-sketches.webp";
import threeDSortImage from "../assets/3d-sort.webp";

export type Locale = "en" | "pt";

export const toLocale = (value: string | undefined): Locale =>
  value === "pt" ? "pt" : "en";

/** The address search engines should index for each language. */
export const homePath: Record<Locale, string> = { en: "/", pt: "/pt/" };

export const me = {
  name: "Marcelo Schreiber",
  initials: "MS",
  domain: "marcelo-schreiber.com",
  email: "marcelorissette15@gmail.com",
  github: "https://github.com/marcelo-schreiber",
  linkedin: "https://www.linkedin.com/in/marcelo-sch",
  company: { name: "Vidya Technology", url: "https://vidyatec.com" },
  image: "https://avatars.githubusercontent.com/u/64107011?s=210",
};

export const copy = {
  en: {
    role: "Full-Stack Developer",
    description:
      "I'm a full-stack developer at Vidya Technology in Curitiba, Brazil, with a Computer Science degree from UFPR. If you think I can lend a hand, get in touch!",
    previewAlt: "A 3D laptop with Marcelo Schreiber's portfolio on its screen.",
    skipScene: "Skip the 3D",
    zoomOut: "Zoom out (Esc)",
    loading: "Loading",
    home: "Home",
    work: "Work",
    about: "About",
    contact: "Contact",
    intro: "Hi, I'm Marcelo.",
    introAccent: "I build neat software.",
    introBody:
      "A full-stack developer. I build web apps, and I like working close to the systems.",
    workCta: "Some of my work",
    cv: "CV (PDF)",
    cvPath: "/marcelo-schreiber-CV-en-us.pdf",
    experienceHeading: "What I've done at Vidya.",
    aboutCta: "About me",
    current: "Currently",
    building: "Building at",
    workHeading: "A few things I've made.",
    allWork: "More on GitHub",
    aboutHeading: "Full-stack, all-rounder.",
    aboutBody:
      "I enjoy working across different parts of a system. I've worked with web development, 3D, game development, low-level programming, and DevOps. I currently work with React, Vue, Three.js, Java, PostgreSQL, AWS, and Docker at Vidya Technology. I graduated in Computer Science from UFPR in 2026.",
    basedIn: "Based in Curitiba, Brazil",
    since: "Working professionally since 2023",
    talk: "Wanna talk?",
    contactHeading: "Let's build something",
    neat: "neat.",
    emailLabel: "Your email",
    messageLabel: "Your message",
    emailPlaceholder: "name@email.com",
    messagePlaceholder: "Leave a message...",
    send: "Send message",
    success: "Thanks, your message was sent.",
    error: `Your message wasn't sent. Try again, or email me at ${me.email}.`,
    sending: "Sending...",
    display: "Display",
    darkMode: "Dark mode",
    close: "Close",
    readme: `Hello there!

If you're interested in this portfolio website, you can find it on GitHub at:

Repo: github.com/marcelo-schreiber/portfolio
`,
  },
  pt: {
    role: "Desenvolvedor Full-Stack",
    description:
      "Sou desenvolvedor full-stack na Vidya Technology, em Curitiba, formado em Ciência da Computação pela UFPR. Se eu puder ajudar, entre em contato!",
    previewAlt:
      "Um notebook 3D com o portfólio de Marcelo Schreiber na tela.",
    skipScene: "Pular o 3D",
    zoomOut: "Afastar (Esc)",
    loading: "Carregando",
    home: "Início",
    work: "Trabalho",
    about: "Sobre",
    contact: "Contato",
    intro: "Me chamo Marcelo.",
    introAccent: "Faço uns softwares.",
    introBody:
      "Desenvolvedor full-stack na Vidya Technology. Crio aplicações web, trabalhando próximo dos sistemas.",
    workCta: "Alguns projetos",
    cv: "Currículo (PDF)",
    cvPath: "/marcelo-schreiber-CV-pt-br.pdf",
    experienceHeading: "O que já fiz na Vidya.",
    aboutCta: "Sobre mim",
    current: "Atualmente",
    building: "Trabalhando na",
    workHeading: "Algumas coisas que fiz.",
    allWork: "Mais no GitHub",
    aboutHeading: "Full-stack, generalista.",
    aboutBody:
      "Gosto de trabalhar em diferentes partes de um sistema, do front-end à infra. Já trabalhei com desenvolvimento web, 3D, jogos, programação de baixo nível e DevOps. Hoje atuo com React, Vue, Three.js, Java, PostgreSQL, AWS e Docker na Vidya Technology. Me formei em Ciência da Computação pela UFPR em 2026.",
    basedIn: "Moro em Curitiba",
    since: "Trabalhando profissionalmente desde 2023",
    talk: "Vamos conversar?",
    contactHeading: "Vamos trabalhar",
    neat: "juntos.",
    emailLabel: "Seu e-mail",
    messageLabel: "Sua mensagem",
    emailPlaceholder: "nome@email.com",
    messagePlaceholder: "Deixe uma mensagem...",
    send: "Enviar mensagem",
    success: "Obrigado pelo contato!",
    error: `Não foi possível enviar sua mensagem. Tente de novo ou escreva para ${me.email}.`,
    sending: "Enviando...",
    display: "Tela",
    darkMode: "Modo escuro",
    close: "Fechar",
    readme: `Olá!

Se você gostou desse portfólio, ele está disponível no GitHub:

Repo: github.com/marcelo-schreiber/portfolio
`,
  },
} satisfies Record<Locale, Record<string, string>>;

export type Copy = (typeof copy)[Locale];

export interface Role {
  title: string;
  period: string;
  results: string[];
}

export const experience: Record<Locale, Role[]> = {
  en: [
    {
      title: "Full-Stack Developer",
      period: "June 2025 – Present",
      results: [
        "Cut an API that returns every 3D element of an oil platform from 10 minutes to 1, with a better PostgreSQL query, indexes and compression.",
        "Built the Next.js front end of ASPA, a Petrobras predictive maintenance platform that classifies more than 40,000 service notes. I was the only front-end developer on a team of about five.",
        "Added multi-factor authentication for more than 300 users, at clients like Shell, SLB and Petrobras.",
        "Wrote an algorithm that corrects the orientation of 360° panoramas, which saved taking more than 1,000 photos again.",
      ],
    },
    {
      title: "Full-Stack Developer Intern",
      period: "June 2023 – June 2025",
      results: [
        "Built an image labeling system with Vue, Java and AWS S3, used to annotate more than 2,000 photos for AI training.",
        "Brought chart queries down from 10 seconds to 0.2 with materialized views.",
        "Built Street View-style navigation for more than 20 offshore assets.",
      ],
    },
  ],
  pt: [
    {
      title: "Desenvolvedor Full-Stack",
      period: "Junho de 2025 – hoje",
      results: [
        "Reduzi de 10 minutos para 1 a resposta de uma API que retorna todos os elementos 3D de uma plataforma de petróleo, com uma query PostgreSQL melhor, índices e compressão.",
        "Construí o front-end em Next.js do ASPA, plataforma de manutenção preditiva da Petrobras que classifica mais de 40 mil notas de serviço. Fui o único desenvolvedor front-end em um time de cerca de cinco pessoas.",
        "Implementei autenticação multifator para mais de 300 usuários, em clientes como Shell, SLB e Petrobras.",
        "Escrevi um algoritmo que corrige a orientação de panoramas 360° e evitou tirar mais de mil fotos de novo.",
      ],
    },
    {
      title: "Estagiário Full-Stack",
      period: "Junho de 2023 – junho de 2025",
      results: [
        "Criei um sistema de rotulagem de imagens com Vue, Java e AWS S3, usado para anotar mais de 2 mil fotos para treinar IA.",
        "Reduzi queries de gráficos de 10 segundos para 0,2 com views materializadas.",
        "Desenvolvi uma navegação estilo Street View para mais de 20 ativos offshore.",
      ],
    },
  ],
};

export interface Project {
  title: string;
  meta: string;
  summary: string;
  /** Only the featured projects tell the longer story. */
  story?: { label: string; text: string }[];
  links: { label: string; href: string }[];
  image?: ImageMetadata;
  /** Shown in place of an image when the project has no interface. */
  snippet?: string;
}

const repo = (name: string) => `${me.github}/${name}`;

const runUserCodeSnippet = `POST /run/python
{ "code": "print('Hello, World!')" }

200 OK
{ "message": "Hello, World!\\r\\n" }`;

export const projects: Record<
  Locale,
  { featured: Project[]; others: Project[] }
> = {
  en: {
    featured: [
      {
        title: "cblolz",
        meta: "Personal project | Java + Spring Boot, Vue, DuckDB",
        summary:
          "Ask a question about CBLOL, the Brazilian League of Legends league, and get a short answer with the data behind it, plus a chart or a replay of the game.",
        story: [
          {
            label: "How it works",
            text: "An LLM turns the question into SQL, which runs over more than 2,000 games, with every kill, item and player position.",
          },
          {
            label: "The hard part",
            text: "I treat that SQL as if a stranger wrote it. A validator checks it, then it runs read-only in its own process, with a memory limit and no network.",
          },
          {
            label: "Result",
            text: "It gets about 85% of its 38 test questions right, at about US$ 0.0001 each, on a free server with 512 MB of RAM.",
          },
        ],
        links: [
          { label: "Try it", href: "https://cblolz.netlify.app/" },
          { label: "Code", href: repo("cblolz") },
        ],
        image: cblolzImage,
      },
      {
        title: "This portfolio",
        meta: "Personal project | Astro, React Three Fiber, Tailwind CSS",
        summary:
          "A 3D laptop that opens up and runs this site on its own screen.",
        story: [
          {
            label: "How it works",
            text: "The laptop's screen is the real page, not a picture of it, so you can scroll, click and send me a message from inside the 3D scene.",
          },
          {
            label: "The hard part",
            text: "Not locking anyone out. Phones, and browsers without WebGL or JavaScript, get the same content as a plain page and never download the 3D.",
          },
        ],
        links: [{ label: "Code", href: repo("portfolio") }],
        image: portfolioImage,
      },
    ],
    others: [
      {
        title: "3D Sort",
        meta: "Personal project | React + Three.js",
        summary:
          "Watch six sorting algorithms run in 3D, at the speed you choose. It installs as an app and works offline.",
        links: [
          { label: "Try it", href: "https://3dsort.marcelo-schreiber.com/" },
          { label: "Code", href: repo("3d-sort") },
        ],
        image: threeDSortImage,
      },
      {
        title: "LCS Parallel",
        meta: "University project | C + OpenMP + MPI",
        summary:
          "Finds the longest common subsequence of two strings, split across threads and machines. On 100,000 characters, 16 processes on two computers ran 7.86 times faster. On 10,000, the network cost more than it saved.",
        links: [{ label: "Code", href: repo("lcs-parallel") }],
        image: lcsImage,
      },
      {
        title: "Run User Code",
        meta: "Personal project | TypeScript + Docker",
        summary:
          "An API that runs Python, JavaScript and Ruby sent by strangers. Each request gets its own container, with no network, a read-only disk and 3 seconds to finish.",
        links: [{ label: "Code", href: repo("run-user-code") }],
        snippet: runUserCodeSnippet,
      },
      {
        title: "Scribbles Vs. Sketches",
        meta: "Two-person project | Python + Pygame",
        summary:
          "A Bomberman-style game with local multiplayer, four levels and power-ups like kicking bombs.",
        links: [
          {
            label: "Code",
            href: "https://github.com/Gustan13/ScribblesXSketches",
          },
        ],
        image: scribblesImage,
      },
    ],
  },
  pt: {
    featured: [
      {
        title: "cblolz",
        meta: "Projeto pessoal | Java + Spring Boot, Vue, DuckDB",
        summary:
          "Pergunte algo sobre o CBLOL, a liga brasileira de League of Legends, e receba uma resposta curta com os dados usados, além de um gráfico ou do replay do jogo.",
        story: [
          {
            label: "Como funciona",
            text: "Um LLM transforma a pergunta em SQL, que roda sobre mais de 2 mil jogos, com cada abate, item e posição dos jogadores.",
          },
          {
            label: "A parte difícil",
            text: "Trato esse SQL como se um estranho tivesse escrito. Um validador confere a consulta, que roda só para leitura em um processo separado, com limite de memória e sem rede.",
          },
          {
            label: "Resultado",
            text: "Acerta cerca de 85% das 38 perguntas de teste, por cerca de US$ 0,0001 cada, em um servidor gratuito com 512 MB de RAM.",
          },
        ],
        links: [
          { label: "Testar", href: "https://cblolz.netlify.app/" },
          { label: "Código", href: repo("cblolz") },
        ],
        image: cblolzImage,
      },
      {
        title: "Este portfólio",
        meta: "Projeto pessoal | Astro, React Three Fiber, Tailwind CSS",
        summary:
          "Um notebook 3D que se abre e roda este site na própria tela.",
        story: [
          {
            label: "Como funciona",
            text: "A tela do notebook é a página de verdade, não uma imagem dela. Dá para rolar, clicar e me mandar mensagem de dentro da cena 3D.",
          },
          {
            label: "A parte difícil",
            text: "Não deixar ninguém de fora. Celulares e navegadores sem WebGL ou JavaScript recebem o mesmo conteúdo em uma página simples e nem baixam o 3D.",
          },
        ],
        links: [{ label: "Código", href: repo("portfolio") }],
        image: portfolioImage,
      },
    ],
    others: [
      {
        title: "3D Sort",
        meta: "Projeto pessoal | React + Three.js",
        summary:
          "Veja seis algoritmos de ordenação rodando em 3D, na velocidade que você escolher. Pode ser instalado como app e funciona offline.",
        links: [
          { label: "Testar", href: "https://3dsort.marcelo-schreiber.com/" },
          { label: "Código", href: repo("3d-sort") },
        ],
        image: threeDSortImage,
      },
      {
        title: "LCS Parallel",
        meta: "Projeto da universidade | C + OpenMP + MPI",
        summary:
          "Encontra a maior subsequência comum entre dois textos, dividindo o trabalho entre threads e máquinas. Com 100 mil caracteres, 16 processos em dois computadores rodaram 7,86 vezes mais rápido. Com 10 mil, a rede custou mais do que economizou.",
        links: [{ label: "Código", href: repo("lcs-parallel") }],
        image: lcsImage,
      },
      {
        title: "Run User Code",
        meta: "Projeto pessoal | TypeScript + Docker",
        summary:
          "Uma API que executa Python, JavaScript e Ruby enviados por estranhos. Cada requisição ganha seu próprio contêiner, sem rede, com disco só para leitura e 3 segundos para terminar.",
        links: [{ label: "Código", href: repo("run-user-code") }],
        snippet: runUserCodeSnippet,
      },
      {
        title: "Scribbles Vs. Sketches",
        meta: "Projeto em dupla | Python + Pygame",
        summary:
          "Um jogo no estilo Bomberman com multiplayer local, quatro fases e power-ups, como chutar bombas.",
        links: [
          {
            label: "Código",
            href: "https://github.com/Gustan13/ScribblesXSketches",
          },
        ],
        image: scribblesImage,
      },
    ],
  },
};
