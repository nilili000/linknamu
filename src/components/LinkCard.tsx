import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count?: number;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="flex w-full items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
    >
      {link.icon && (
        <span aria-hidden className="text-xl">
          {link.icon}
        </span>
      )}
      <span className="flex-1 text-center">{link.title}</span>
      {count !== undefined && (
        <span
          className="min-w-[2.5rem] text-right text-xs text-gray-500 dark:text-gray-400"
          title="클릭 수"
        >
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
