"use client";

import { useState } from "react";
import { NoticeHero } from "./1. NoticeHero";
import { NoticeList } from "./NoticeList";

export function NoticePageClient() {
  const [search, setSearch] = useState("");

  return (
    <main>
      <NoticeHero search={search} onSearchChange={setSearch} />
      <NoticeList search={search} onSearchChange={setSearch} />
    </main>
  );
}
