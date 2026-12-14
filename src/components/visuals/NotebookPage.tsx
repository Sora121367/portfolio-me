export function NotebookPage({ lines }: { lines: string[] }) {
  return (
    <div role="img" aria-label={`Notebook page: ${lines.join('. ')}`} className="relative size-full bg-[#fdfcf7] bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_27px,#cfe3f7_27px,#cfe3f7_28px)]">
      <div aria-hidden="true" className="absolute inset-y-0 left-10 w-px bg-rose-300" />
      <div aria-hidden="true" className="pl-14 pr-4 pt-[50px] font-hand text-[18px] leading-[28px] text-[#2b4c9b] lg:text-[21px]">
        {lines.map((l) => (<p key={l}>{l}</p>))}
      </div>
      <div aria-hidden="true" className="absolute bottom-4 right-5 flex items-center gap-3 font-mono text-lg font-bold text-emerald-600">
        <span>&lt;/&gt;</span>
        <span>{'{ }'}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="1.75" className="size-6" focusable="false">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5" />
          <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
        </svg>
      </div>
    </div>
  );
}
