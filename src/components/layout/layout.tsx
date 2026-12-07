"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Sidebar from "@/components/layout/sidebar";
import { Logo } from "@/components/layout/logo";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname() ?? "";

  // Admin pages (including the login) render without the student layout/sidebar.
  if (pathname.startsWith("/admin")) {
    return <div className="min-h-screen bg-background">{children}</div>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Mobile top bar */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 flex h-14 items-center justify-between px-4 border-b border-border/80 bg-background/90 backdrop-blur-xl shadow-sm">
        <div className="flex items-center gap-2">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <button
                className="inline-flex items-center justify-center rounded-xl p-2 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                aria-label="Open navigation menu"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[280px] p-0 shadow-xl">
              <Sidebar isMobile onNavigate={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>
        </div>
        <Logo className="h-14 w-auto" />
      </div>

      <div className="flex min-h-screen min-w-0 flex-1">
        {/* Desktop sidebar */}
        <div className="hidden shrink-0 md:block">
          <Sidebar isMobile={false} />
        </div>

        <main className="min-w-0 flex-1 pt-14 md:pt-0">
          {children}
        </main>
      </div>
    </div>
  );
}
