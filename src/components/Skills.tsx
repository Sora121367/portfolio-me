import { skillGroups } from '@/data/profile';
import { accents } from '@/lib/accents';
import { SkillChip } from './SkillChip';

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="px-5 pt-24 lg:pt-36">
      <h2 id="skills-title" className="text-center font-mono text-3xl font-bold lg:text-[40px]">Skills</h2>
      <div className="mx-auto mt-12 flex max-w-[1100px] flex-col gap-10 lg:mt-16 lg:gap-12">
        {skillGroups.map((g) => (
          <div key={g.label}>
            <h3 className={`text-center font-hand text-xl lg:text-2xl ${accents[g.accent].text}`}>{g.label}</h3>
            <ul className="mt-4 flex flex-wrap justify-center gap-3 lg:gap-x-8 lg:gap-y-5">
              {g.items.map((s) => (<SkillChip key={s} label={s} />))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
