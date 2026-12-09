"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { links, type ClickCounts, type LinkId } from "@/lib/links";

export default function LinkList() {
  const [counts, setCounts] = useState<ClickCounts>({});

  // 클릭 수는 늘기만 하므로, 응답 순서가 뒤바뀌어도 큰 값을 남깁니다.
  function merge(next: ClickCounts) {
    setCounts((prev) => {
      const merged = { ...prev };
      for (const { id } of links) {
        merged[id] = Math.max(prev[id] ?? 0, next[id] ?? 0);
      }
      return merged;
    });
  }

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => (res.ok ? res.json() : {}))
      .then(merge)
      .catch(() => {});
  }, []);

  function countClick(id: LinkId) {
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true, // 페이지를 벗어나도 요청을 끝까지 보냅니다.
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data && merge({ [id]: data.count }))
      .catch(() => {});
  }

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            {...link}
            count={counts[link.id] ?? 0}
            onVisit={() => countClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
