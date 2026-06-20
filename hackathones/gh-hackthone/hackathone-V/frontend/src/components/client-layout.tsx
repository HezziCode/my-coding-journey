"use client";

import { usePathname } from "next/navigation";
import { AnimatedBackground } from "@/components/animated-background";
import { Sidebar, MobileNav } from "@/components/nav";

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <AnimatedBackground />
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 min-w-0">
          <MobileNav />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </div>
        </main>
      </div>
    </>
  );
}
