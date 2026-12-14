import Image from 'next/image';
import type { Accent, Visual } from '@/data/profile';
import { accents } from '@/lib/accents';
import { Arrow } from '../decor/Arrow';
import { HandNote } from '../decor/HandNote';
import { AppMock } from './AppMock';
import { CodeWindow } from './CodeWindow';
import { NotebookPage } from './NotebookPage';
import { Polaroid } from './Polaroid';

export function ChapterVisual({ visual, accent, id }: { visual: Visual; accent: Accent; id: string }) {
  const a = accents[accent];
  switch (visual.kind) {
    case 'photo':
      return (
        <>
          <Polaroid aspect="portrait" caption={visual.caption} tilt={visual.tilt}>
            <Image src={visual.src} alt={visual.alt} width={visual.width} height={visual.height} className="size-full object-cover object-top" />
          </Polaroid>
          {visual.pointerNote && (
            <>
              <div className="absolute -bottom-20 left-0 hidden items-end gap-3 lg:flex">
                <Arrow id={`${id}-ptr`} variant="pointer-up" from={a.color} to={a.color} className="w-14" />
                <HandNote accent={accent}>{visual.pointerNote}</HandNote>
              </div>
              <HandNote accent={accent} className="mt-6 lg:hidden">{visual.pointerNote}</HandNote>
            </>
          )}
        </>
      );
    case 'code':
      return (<Polaroid caption={visual.caption} tilt={visual.tilt}><CodeWindow filename={visual.filename} lines={visual.lines} /></Polaroid>);
    case 'notebook':
      return (<Polaroid caption={visual.caption} tilt={visual.tilt}><NotebookPage lines={visual.lines} /></Polaroid>);
    case 'app':
      return (<Polaroid caption={visual.caption} tilt={visual.tilt}><AppMock app={visual.app} label={visual.label} /></Polaroid>);
  }
}
