export function SkillChip({ label }: { label: string }) {
  return (
    <li className="rounded-full bg-linear-to-r from-iris to-lilac p-[2.5px] lg:p-[3px]">
      <span className="block rounded-full bg-ink px-4 py-1.5 lg:px-7 lg:py-2.5">
        <span className="bg-linear-to-r from-mint to-butter bg-clip-text text-sm font-semibold text-transparent lg:text-[22px]">{label}</span>
      </span>
    </li>
  );
}
