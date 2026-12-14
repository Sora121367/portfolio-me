import type { CodeToken, CodeTone } from '@/data/profile';

const TONES: Record<CodeTone, string> = {
  plain: '',
  keyword: 'text-iris',
  string: 'text-mint',
  number: 'text-peach',
  comment: 'text-white/40',
};

export function CodeWindow({ filename, lines }: { filename: string; lines: CodeToken[][] }) {
  return (
    <div className="flex size-full flex-col bg-[#16161a] font-mono">
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[11px] text-white/60">{filename}</span>
      </div>
      <pre className="flex-1 overflow-hidden p-4 text-[11px] leading-6 text-white/90 sm:text-[13px] lg:text-[15px] lg:leading-7">
        <code>
          {lines.map((line, i) => (
            <span key={i} className="block whitespace-pre">
              {line.map((t, j) => (<span key={j} className={TONES[t.tone ?? 'plain']}>{t.text}</span>))}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
