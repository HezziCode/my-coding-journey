"use client";

import { perfumes } from "@/lib/data";
import PerfumeDetails from "@/components/PerfumeDetails";
import React from "react";

export default function PerfumePage({ params }: { params: { id: string } }) {
  const resolvedParams = React.use(params as unknown as React.Usable<typeof params>);
  const perfume = perfumes.find(p => p.id === Number(resolvedParams.id));

  if (!perfume) {
    return <div className="text-center mt-20 text-2xl">Perfume not found</div>;
  }

  return <PerfumeDetails perfume={perfume} />;
}