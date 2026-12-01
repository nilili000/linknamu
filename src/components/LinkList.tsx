"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모든 카드가 0회로 보이고, 받으면 실제 값으로 갱신된다
  const [counts, setCounts] = useState<Record<string, number>>({});

  useEffect(() => {
    // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져온다
    fetch("/api/clicks")
      .then((res) => res.json())
      .then((data: { counts?: Record<string, number> }) => {
        const server = data.counts ?? {};
        // 응답이 오기 전에 이미 누른 카드가 있으면 화면 값이 줄어들지 않도록 큰 값을 유지
        setCounts((prev) => {
          const merged: Record<string, number> = { ...server };
          for (const [id, n] of Object.entries(prev)) {
            merged[id] = Math.max(merged[id] ?? 0, n);
          }
          return merged;
        });
      })
      .catch(() => {
        // 불러오기에 실패하면 0회 표시를 그대로 둔다
      });
  }, []);

  const handleClick = (id: string) => {
    // 화면에는 즉시 +1 하고, 서버에는 페이지 이동과 상관없이 전송
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    const body = JSON.stringify({ id });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
    } else {
      fetch("/api/clicks", { method: "POST", body, keepalive: true });
    }
  };

  return (
    <ul className="flex w-full flex-col gap-4 sm:gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            link={link}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
