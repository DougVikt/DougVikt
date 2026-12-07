export type Project = {
  title: string;
  version: string;
  status: 'EM PRODUÇÃO' | 'BUILD PASSING' | 'EM DESENVOLVIMENTO';
  description: string;
  tags: string[];
  color: 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'cyan';
  year: string;
};

export type Skill = {
  name: string;
  level: number;
  color: 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'cyan';
};

export const profile = {
  name: 'ALEX BRICK',
  role: 'ENGENHEIRO DE SOFTWARE FULL-STACK',
  tagline: 'Arquitetura de sistemas, código limpo e entregas que escalam — um commit por vez.',
  location: 'São Paulo, BR',
  email: 'ola@alexbrick.dev',
  about:
    'Engenheiro de software há 6 anos, projetando e construindo sistemas distribuídos do banco de dados à interface. Trato cada projeto como uma montagem: arquitetura bem planejada, componentes desacoplados e testes que garantem que tudo continue encaixado conforme o sistema cresce.',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
  },
};

export const achievements = [
  { icon: 'code', label: 'CLEAN CODE ADVOCATE' },
  { icon: 'git', label: '12K COMMITS' },
  { icon: 'rocket', label: '32 DEPLOYS' },
  { icon: 'trophy', label: '4 HACKATHONS' },
] as const;

export const skills: Skill[] = [
  { name: 'React / TypeScript', level: 95, color: 'blue' },
  { name: 'Node.js / APIs REST & GraphQL', level: 90, color: 'green' },
  { name: 'Arquitetura de Sistemas', level: 82, color: 'orange' },
  { name: 'PostgreSQL / Redis', level: 85, color: 'yellow' },
  { name: 'CI/CD · Docker · Cloud', level: 74, color: 'cyan' },
  { name: 'Testes (unit · e2e · carga)', level: 78, color: 'red' },
];

export const projects: Project[] = [
  {
    title: 'BrickCommerce',
    version: 'v3.2.0',
    status: 'EM PRODUÇÃO',
    description:
      'E-commerce headless com arquitetura de microsserviços, checkout idempotente e painel em tempo real.',
    tags: ['React', 'Node.js', 'Stripe', 'K8s'],
    color: 'blue',
    year: '2025',
  },
  {
    title: 'PixelBoard',
    version: 'v2.0.1',
    status: 'EM PRODUÇÃO',
    description:
      'Quadro kanban colaborativo com sync via WebSockets, CRDT para conflitos e latência < 100ms.',
    tags: ['TypeScript', 'WebSockets', 'Postgres'],
    color: 'green',
    year: '2024',
  },
  {
    title: 'Stackly',
    version: 'v1.8.3',
    status: 'BUILD PASSING',
    description:
      'App de finanças com metas gamificadas, sync offline-first e criptografia local dos dados.',
    tags: ['React Native', 'Expo', 'Supabase'],
    color: 'orange',
    year: '2024',
  },
  {
    title: 'ModularCMS',
    version: 'v4.1.0',
    status: 'EM PRODUÇÃO',
    description:
      'CMS de arquitetura em blocos: conteúdo composto por componentes com preview instantâneo e API GraphQL.',
    tags: ['Next.js', 'GraphQL', 'Redis'],
    color: 'yellow',
    year: '2023',
  },
  {
    title: 'TelemetryX',
    version: 'v2.4.2',
    status: 'EM PRODUÇÃO',
    description:
      'Observabilidade com ingestão de 50k eventos/s, alertas inteligentes e dashboards de métricas em tempo real.',
    tags: ['Vue', 'Go', 'TimescaleDB'],
    color: 'cyan',
    year: '2023',
  },
  {
    title: 'DevQuests',
    version: 'v0.9.0-beta',
    status: 'EM DESENVOLVIMENTO',
    description:
      'Plataforma de estudos gamificada: trilhas estilo skill tree, conquistas por XP e ranking da comunidade.',
    tags: ['React', 'Fastify', 'Prisma'],
    color: 'red',
    year: '2022',
  },
];

export const marqueeItems = [
  'REACT',
  'TYPESCRIPT',
  'NODE.JS',
  'POSTGRESQL',
  'TAILWIND',
  'NEXT.JS',
  'SUPABASE',
  'DOCKER',
  'GRAPHQL',
  'CLEAN ARCHITECTURE',
];
