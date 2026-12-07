import { ExternalLink, GitBranch } from 'lucide-react';
import { Brick, SectionTitle } from '@/components/Brick';
import { Reveal } from '@/components/Reveal';
import { projects, type Project } from '@/data/portfolio';

const statusColors: Record<Project['status'], string> = {
  'EM PRODUÇÃO': 'text-brick-green',
  'BUILD PASSING': 'text-brick-cyan',
  'EM DESENVOLVIMENTO': 'text-brick-orange',
};

const tagColors: Record<Project['color'], string> = {
  red: 'text-brick-red border-brick-red/40',
  orange: 'text-brick-orange border-brick-orange/40',
  yellow: 'text-brick-yellow border-brick-yellow/40',
  green: 'text-brick-green border-brick-green/40',
  blue: 'text-brick-blue border-brick-blue/40',
  cyan: 'text-brick-cyan border-brick-cyan/40',
};

const barColors: Record<Project['color'], string> = {
  red: 'bg-brick-red',
  orange: 'bg-brick-orange',
  yellow: 'bg-brick-yellow',
  green: 'bg-brick-green',
  blue: 'bg-brick-blue',
  cyan: 'bg-brick-cyan',
};

function ProjectCard({ project }: { project: Project }) {
  return (
    <Brick color={project.color} className="flex flex-col p-0">
      <div className={`h-2 w-full ${barColors[project.color]}`} aria-hidden="true" />
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="flex items-center gap-2 font-screen text-[11px] tracking-widest text-slate-500">
            <GitBranch className={`h-4 w-4 ${tagColors[project.color].split(' ')[0]}`} />
            main · {project.version}
          </span>
          <a
            href="#projetos"
            aria-label={`Ver ${project.title}`}
            className="border border-transparent p-1.5 text-slate-500 transition-colors hover:border-black hover:bg-ink-700 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <h3 className="mt-4 font-screen text-lg font-bold tracking-wide text-white">
          {project.title}
        </h3>
        <p className="mt-2 font-screen text-[10px] tracking-widest">
          <span className="text-slate-600" aria-hidden="true">●</span>{' '}
          <span className={statusColors[project.status]}>{project.status}</span>
        </p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={`border px-2.5 py-1 font-body text-xs font-medium ${tagColors[project.color]}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Brick>
  );
}

export function Projects() {
  return (
    <section id="projetos" className="scroll-mt-24 bg-ink-900/40 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionTitle color="green">{'// PROJETOS EM DESTAQUE'}</SectionTitle>
        <p className="mt-4 max-w-lg text-slate-400">
          Repositórios em produção — cada projeto versionado, testado e
          entregue do primeiro commit ao deploy.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 120} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
