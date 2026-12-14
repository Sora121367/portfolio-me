import type { Accent, Lead } from '@/data/profile';
import { accents } from '@/lib/accents';
import { Arrow } from './decor/Arrow';
import { HandNote } from './decor/HandNote';
import { IconBadge } from './decor/Icon';

type Props = { id: string; lead: Lead; from: Accent; to: Accent };

export function Connector({ id, lead, from, to }: Props) {
  const left = lead.noteSide === 'left';
  const fromC = accents[from].color;
  const toC = accents[to].color;
  return (
    <>
      <div className="relative mx-auto hidden h-[460px] max-w-[1440px] lg:block">
        <HandNote accent={to} className={`absolute ${left ? 'left-[10%] top-[34%] max-w-[460px]' : 'right-[10%] top-[38%] max-w-[380px]'}`}>
          {lead.note}
        </HandNote>
        <div className={`absolute top-4 ${left ? 'left-[46%]' : 'left-[12%]'}`}>
          <Arrow id={id} variant={lead.arrow} from={fromC} to={toC} flip={lead.flipArrow} />
        </div>
        {lead.badge && (
          <div className={`absolute ${left ? 'left-[40%] top-[52%]' : 'left-[30%] top-[60%]'}`}>
            <IconBadge name={lead.badge} accent={to} />
          </div>
        )}
      </div>
      <div className="flex flex-col items-center gap-4 px-5 py-16 text-center lg:hidden">
        {lead.badge && <IconBadge name={lead.badge} accent={to} />}
        <HandNote accent={to}>{lead.note}</HandNote>
        <span aria-hidden="true" className={`h-16 border-l-2 border-dashed ${accents[to].border}`} />
      </div>
    </>
  );
}
