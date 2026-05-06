interface SectionHeaderProps {
  title: string;
  actionLabel?: string;
  onActionClick?: () => void;
}

export function SectionHeader({
  title,
  actionLabel,
  onActionClick,
}: SectionHeaderProps) {
  return (
    <div className="flex items-baseline justify-between px-5 pb-4 pt-8">
      <h2 className="font-[var(--fn-d)] text-[22px] font-extrabold uppercase tracking-[0.5px]">
        {title}
      </h2>
      {actionLabel ? (
        <button
          className="text-[10px] font-bold uppercase tracking-[2px] text-[var(--orange)]"
          onClick={onActionClick}
          type="button"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
