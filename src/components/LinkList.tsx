"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

export default function LinkList({ links }: { links: LinkItem[] }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    fetch("/api/clicks")
      .then((res) => res.json())
      .then((data) => {
        setCounts(data.counts ?? {});
        setEnabled(Boolean(data.enabled));
      })
      .catch(() => setEnabled(false));
  }, []);

  const handleClick = (id: string) => {
    // 화면에는 즉시 반영하고, 서버에는 페이지 이동과 상관없이 전송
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
            count={enabled ? counts[link.id] ?? 0 : undefined}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
