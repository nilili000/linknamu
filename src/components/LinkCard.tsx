const icons = {
  github: (
    <>
      <path d="m9 18-6-6 6-6" />
      <path d="m15 6 6 6-6 6" />
    </>
  ),
  blog: (
    <>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
};

type LinkCardProps = {
  title: string;
  url: string;
  id: keyof typeof icons;
  count: number;
  onVisit: () => void;
};

export default function LinkCard({
  id,
  title,
  url,
  count,
  onVisit,
}: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onVisit}
      onAuxClick={(event) => event.button === 1 && onVisit()}
      className="group flex w-full items-center gap-4 rounded-3xl border border-white/70 bg-white/45 px-6 py-5 font-medium shadow-[0_8px_24px_-12px_rgba(154,72,40,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/65 motion-reduce:transform-none motion-reduce:transition-none dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/10"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mr-9 h-5 w-5 shrink-0 text-stone-500 dark:text-stone-400"
      >
        {icons[id]}
      </svg>
      <span className="flex-1 text-center">{title}</span>
      <span className="w-14 shrink-0 text-right text-xs font-normal tabular-nums text-stone-500 dark:text-stone-400">
        {count.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
