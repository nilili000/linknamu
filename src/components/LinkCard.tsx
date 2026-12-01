import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count?: number;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  // mailto: 링크는 새 탭 없이 메일 앱을 바로 열고, 나머지는 새 탭으로 연다
  const isMailto = link.url.startsWith("mailto:");
  const showCount = count !== undefined;

  return (
    <a
      href={link.url}
      target={isMailto ? undefined : "_blank"}
      rel={isMailto ? undefined : "noopener noreferrer"}
      onClick={onClick}
      className="group flex min-h-[3.75rem] w-full items-center gap-3 rounded-[1.25rem] border border-white/70 bg-white/45 px-5 text-[0.9875rem] font-semibold text-slate-800 shadow-[0_8px_28px_-12px_rgba(60,80,130,0.28),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl transition duration-300 ease-out hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-[0_14px_32px_-14px_rgba(60,80,130,0.36),inset_0_1px_0_rgba(255,255,255,0.8)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300/70 active:translate-y-0 active:scale-[0.99] dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-100 dark:shadow-[0_8px_28px_-12px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] dark:hover:bg-white/[0.1]"
    >
      {/* 오른쪽 클릭 수와 균형을 맞춰 제목이 정확히 가운데 오도록 하는 빈 칸 */}
      {showCount && <span aria-hidden className="min-w-[2.5rem]" />}
      {link.icon && (
        <span aria-hidden className="text-xl">
          {link.icon}
        </span>
      )}
      <span className="flex-1 text-center tracking-tight">{link.title}</span>
      {showCount && (
        <span
          className="min-w-[2.5rem] text-right text-xs font-medium tabular-nums text-slate-400 dark:text-slate-500"
          title="클릭 수"
        >
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}
