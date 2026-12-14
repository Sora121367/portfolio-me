const CARDS = [
  { bg: 'bg-emerald-100', label: 'Listings' },
  { bg: 'bg-amber-100', label: 'Negotiation' },
  { bg: 'bg-lime-100', label: 'Forward contract' },
  { bg: 'bg-orange-100', label: 'Escrow' },
];
const TABS = ['Summary', 'Quiz', 'Flashcards', 'Tutor'];
const LECTURES = ['Lecture 1', 'Lecture 2', 'Lecture 3'];

export function AppMock({ app, label }: { app: 'marketplace' | 'tutor'; label: string }) {
  return (
    <div role="img" aria-label={label} className="relative flex size-full flex-col bg-white text-[9px] text-neutral-800 sm:text-[10px] lg:text-[11px]">
      <div aria-hidden="true" className="flex items-center gap-1.5 bg-neutral-100 px-2 py-1.5">
        <span className="size-2 rounded-full bg-[#ff5f57]" />
        <span className="size-2 rounded-full bg-[#febc2e]" />
        <span className="size-2 rounded-full bg-[#28c840]" />
        <span className="ml-2 flex-1 rounded bg-white px-2 py-0.5 text-neutral-500">localhost:3000</span>
      </div>
      {app === 'marketplace' ? (
        <div aria-hidden="true" className="flex flex-1 flex-col">
          <div className="flex items-center justify-between border-b border-neutral-200 px-3 py-2">
            <span className="font-bold text-emerald-700">Kasephal</span>
            <span className="flex gap-2"><span className="h-1.5 w-8 rounded bg-neutral-200" /><span className="h-1.5 w-8 rounded bg-neutral-200" /><span className="h-1.5 w-8 rounded bg-neutral-200" /></span>
            <span className="rounded-full bg-emerald-600 px-2 py-0.5 text-white">Sign in</span>
          </div>
          <div className="grid flex-1 grid-cols-2 gap-2 p-3">
            {CARDS.map((c) => (
              <div key={c.label} className="rounded-md border border-neutral-200 p-2">
                <div className={`h-8 rounded lg:h-12 ${c.bg}`} />
                <div className="mt-2 h-1.5 w-3/4 rounded bg-neutral-200" />
                <span className="mt-2 inline-block rounded-full bg-emerald-50 px-1.5 font-semibold text-emerald-700">{c.label}</span>
              </div>
            ))}
          </div>
          <span className="absolute bottom-2 right-2 rounded-full bg-emerald-600 px-2 py-1 text-white">Chat · EN/KH</span>
        </div>
      ) : (
        <div aria-hidden="true" className="flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-1 border-b border-neutral-200 px-3 py-2">
            <span className="font-bold text-violet-700">InsightHub</span>
            <span className="flex gap-1">
              {TABS.map((t) => (
                <span key={t} className={t === 'Tutor' ? 'rounded bg-violet-600 px-1.5 py-0.5 text-white' : 'rounded px-1.5 py-0.5 text-neutral-500'}>{t}</span>
              ))}
            </span>
          </div>
          <div className="grid flex-1 grid-cols-[30%_1fr] gap-2 p-2">
            <div className="flex flex-col gap-1">
              {LECTURES.map((l) => (
                <span key={l} className={l === 'Lecture 3' ? 'rounded bg-violet-100 px-1.5 py-1 text-violet-800' : 'rounded bg-neutral-100 px-1.5 py-1'}>{l}</span>
              ))}
            </div>
            <div className="flex flex-col gap-1.5">
              <span className="ml-auto max-w-[75%] rounded-lg bg-violet-600 px-2 py-1 text-white">What does RAG stand for?</span>
              <span className="max-w-[90%] rounded-lg bg-neutral-100 px-2 py-1">
                Retrieval-Augmented Generation: I find the relevant passages in your lecture notes, then answer from them.
                <br />
                <span className="mt-1 inline-block rounded border border-violet-200 bg-white px-1 text-violet-700">[1] Lecture 3, slide 12</span>
              </span>
              <span className="mt-auto rounded-full border border-neutral-200 px-2 py-1 text-neutral-500">Ask about this lecture…</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
