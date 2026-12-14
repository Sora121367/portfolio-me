import { Fragment } from 'react';
import { chapters, journey } from '@/data/profile';
import { Arrow } from './decor/Arrow';
import { HandNote } from './decor/HandNote';
import { Sparkles } from './decor/Sparkles';
import { Connector } from './Connector';
import { Chapter } from './Chapter';

export function Journey() {
  return (
    <section id="journey" aria-labelledby="journey-title">
      <div className="hidden justify-center pt-20 md:flex">
        <Arrow id="skills-to-journey" variant="wave-down" from="var(--color-peach)" to="var(--color-iris)" />
      </div>
      <div className="relative mx-auto mt-16 w-fit px-5">
        <h2 id="journey-title" className="text-center font-mono text-3xl font-bold lg:text-5xl">{journey.heading}</h2>
        <Sparkles id="journey-sparkles" className="absolute -right-24 -top-16 hidden w-32 md:block" />
      </div>
      <div className="relative mx-auto hidden h-[480px] max-w-[1440px] lg:block">
        <HandNote accent="blue" className="absolute left-[9%] top-16 max-w-[340px] text-center">{journey.intro.note}</HandNote>
        <Arrow id="intro-drop" variant="drop-left" from="var(--color-sky)" to="var(--color-sky)" className="absolute left-[calc(50%-150px)] top-6" />
        <Arrow id="intro-dash" variant="dash-right" from="var(--color-sky)" to="var(--color-sky)" dashed className="absolute left-[calc(50%+40px)] top-6" />
        <p className="absolute left-[calc(50%+230px)] top-10 max-w-[340px] text-lg leading-8 text-sky">{journey.intro.aside}</p>
      </div>
      <div className="flex flex-col items-center gap-4 px-5 py-14 text-center lg:hidden">
        <HandNote accent="blue">{journey.intro.note}</HandNote>
        <p className="text-lg leading-8 text-sky">{journey.intro.aside}</p>
        <span aria-hidden="true" className="h-16 border-l-2 border-dashed border-sky" />
      </div>
      {chapters.map((c, i) => (
        <Fragment key={c.id}>
          {c.lead && <Connector id={`lead-${c.id}`} lead={c.lead} from={chapters[i - 1].accent} to={c.accent} titleSide={i % 2 === 0 ? 'right' : 'left'} />}
          <Chapter chapter={c} index={i} />
        </Fragment>
      ))}
    </section>
  );
}
