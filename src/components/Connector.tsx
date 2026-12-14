import type { Accent, Lead } from '@/data/profile';
import { accents } from '@/lib/accents';
import { Arrow, arrowGeometry } from './decor/Arrow';
import { HandNote } from './decor/HandNote';
import { IconBadge } from './decor/Icon';

// Desktop layout (lg+): chapters are a two-column grid with 80px side padding; the right column's title starts at
// 50% + 60px of the container. The arrow is drawn heading left, so a title on the right mirrors it. Its tip is
// anchored ~30px inside the next title's left edge and ~40px above its top edge, and the badge rides the curve.
const TIP_INSET = 30;
const BADGE_RADIUS = 40;

type Props = { id: string; lead: Lead; from: Accent; to: Accent; titleSide: 'left' | 'right' };

export function Connector({ id, lead, from, to, titleSide }: Props) {
  const toRight = titleSide === 'right';
  const fromC = accents[from].color;
  const toC = accents[to].color;
  const { w, head, pt } = arrowGeometry(lead.arrow);
  // Horizontal offset of the tip / badge inside the svg, after the optional mirror.
  const tipX = toRight ? w - head.x : head.x;
  const base = toRight ? '50%' : '0px';
  const titleX = toRight ? 60 : 80;
  const arrowOffset = titleX + TIP_INSET - tipX;
  const badgeX = pt ? (toRight ? w - pt.x : pt.x) : 0;
  return (
    <>
      <div className="relative mx-auto hidden h-[460px] max-w-[1440px] lg:block">
        <HandNote accent={to} className={`absolute top-10 ${toRight ? 'right-20 max-w-[380px]' : 'left-20 max-w-[420px]'}`}>
          {lead.note}
        </HandNote>
        <Arrow id={id} variant={lead.arrow} from={fromC} to={toC} flip={toRight} className="absolute top-0" style={{ left: `calc(${base} + ${arrowOffset}px)` }} />
        {lead.badge && pt && (
          <div className="absolute" style={{ left: `calc(${base} + ${arrowOffset + badgeX - BADGE_RADIUS}px)`, top: pt.y - BADGE_RADIUS }}>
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
