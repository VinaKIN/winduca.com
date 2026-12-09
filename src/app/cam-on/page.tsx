import type { Metadata } from "next";
import { Suspense } from "react";
import { CamOn } from "@/components/CamOn";
import { L } from "@/lib/lang";

export const metadata: Metadata = { title: L("Cảm ơn | GERTIO", "Thank you | GERTIO") };

export default function CamOnPage() {
  return (
    <Suspense fallback={<div className="min-h-[60svh] bg-than-chi" />}>
      <CamOn />
    </Suspense>
  );
}
