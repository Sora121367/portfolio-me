import type { Chapter as ChapterData } from '@/data/profile';
import { accents } from '@/lib/accents';
import { NoteCard } from './NoteCard';
import { ProjectCard } from './ProjectCard';
import { ChapterVisual } from './visuals/ChapterVisual';
import { StickyNotes } from './visuals/StickyNotes';

export function Chapter({ chapter: c, index }: { chapter: ChapterData; index: number }) {
  const a = accents[c.accent];
  const visualFirst = index % 2 === 0;
  return (
    <article
      id={c.id}
      aria-labelledby={`${c.id}-title`}
      className="mx-auto grid max-w-[1440px] gap-12 px-5 py-10 sm:px-10 lg:grid-cols-2 lg:items-start lg:gap-x-30 lg:px-20 lg:py-16"
    >
      <div className={visualFirst ? 'lg:order-2' : 'lg:order-1'}>
        <h3 id={`${c.id}-title`} className={`w-fit text-balance bg-linear-to-r ${a.title} bg-clip-text font-mono text-[clamp(2.5rem,5.5vw,5rem)] font-bold leading-[1.05] tracking-tight text-transparent`}>{c.title}</h3>
        <p className={`mt-4 text-2xl font-medium lg:text-[32px] ${a.text}`}>{c.period}</p>
        {c.meta && <p className="mt-2 text-base text-white/60 lg:text-lg">{c.meta}</p>}
        <div className="mt-10 space-y-6 text-lg font-medium leading-8 lg:mt-12 lg:space-y-10 lg:text-2xl lg:leading-10">
          {c.paragraphs.map((p) => (<p key={p}>{p}</p>))}
        </div>
        {c.notes && (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:gap-10">
            {c.notes.map((n) => (<li key={n}><NoteCard>{n}</NoteCard></li>))}
          </ul>
        )}
        {c.project && <ProjectCard project={c.project} accent={c.accent} />}
      </div>
      <div className={`relative flex flex-col items-center lg:pt-12 ${visualFirst ? 'lg:order-1' : 'lg:order-2'}`}>
        <ChapterVisual visual={c.visual} accent={c.accent} id={c.id} />
        {c.stickies && <StickyNotes items={c.stickies} />}
      </div>
    </article>
  );
}
