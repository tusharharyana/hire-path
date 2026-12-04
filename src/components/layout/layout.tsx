"use client";

import { useState } from "react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Sidebar from "@/components/layout/sidebar";
import { Logo } from "@/components/layout/logo";

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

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

      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <Sidebar isMobile={false} />
      </div>

      {/* Main content — md:ml-64 clears the fixed desktop sidebar */}
      <main className="flex-1 min-w-0 pt-14 md:pt-0 md:ml-64">
        {children}
      </main>
    </div>
  );
}
