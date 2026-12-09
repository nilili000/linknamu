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
  icon: keyof typeof icons;
};

export default function LinkCard({ title, url, icon }: LinkCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex w-full items-center gap-4 rounded-2xl border border-neutral-200 bg-white px-5 py-4 font-medium transition duration-200 hover:-translate-y-0.5 hover:border-neutral-300 hover:shadow-lg hover:shadow-black/5 motion-reduce:transform-none motion-reduce:transition-none dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 shrink-0 text-neutral-500 dark:text-neutral-400"
      >
        {icons[icon]}
      </svg>
      <span className="flex-1 text-center">{title}</span>
      <span
        aria-hidden="true"
        className="w-5 shrink-0 text-right text-neutral-400 transition group-hover:translate-x-0.5"
      >
        →
      </span>
    </a>
  );
}
