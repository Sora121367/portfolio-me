import type { Accent, Project } from '@/data/profile';
import { accents } from '@/lib/accents';

export function ProjectCard({ project, accent }: { project: Project; accent: Accent }) {
  const a = accents[accent];
  const slug = project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  return (
    <section id={slug} aria-labelledby={`${slug}-name`} className="mt-10 rounded-[20px] bg-card p-6 lg:mt-14 lg:p-8">
      <p className={`font-hand text-lg ${a.text}`}>Project</p>
      <h4 id={`${slug}-name`} className={`mt-1 font-mono text-2xl font-bold lg:text-[32px] ${a.text}`}>{project.name}</h4>
      <p className="mt-1 text-sm text-white/60">{project.context}</p>
      <p className="mt-4 text-base leading-7 text-white/90 lg:text-lg lg:leading-8">{project.tagline}</p>
      <dl className="mt-5 text-sm lg:text-base">
        <dt className="font-semibold text-white">Role</dt>
        <dd className="text-white/80">{project.role}</dd>
      </dl>
      <ul className={`mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-white/90 ${a.marker}`}>
        {project.bullets.map((b) => (<li key={b}>{b}</li>))}
      </ul>
      <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tech.map((t) => (<li key={t} className="rounded-full border border-white/20 px-3 py-1 text-sm text-white/80">{t}</li>))}
      </ul>
    </section>
  );
}
