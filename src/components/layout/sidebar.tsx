"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Grid3X3, ArrowUpAZ, ChevronLeft, ChevronRight, BookOpen, Building2, Heart, FileText } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isMobile?: boolean;
  onNavigate?: () => void;
}

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/subjects", label: "Subjects", icon: Grid3X3 },
  { href: "/roadmap", label: "Roadmap", icon: ArrowUpAZ },
  { href: "/questions", label: "Questions", icon: FileText },
  { href: "/resources", label: "Resources", icon: BookOpen },
  { href: "/companies", label: "Companies", icon: Building2 },
  { href: "/feedback", label: "Feedback", icon: Heart },
] as const;

export function Sidebar({ isMobile = false, onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav
      className={cn(
        "flex flex-col h-full border-r border-border bg-background transition-all duration-200",
        isMobile ? "w-[280px]" : "fixed left-0 top-0 h-screen",
        !isMobile && collapsed ? "w-16" : "w-64",
      )}
      aria-label="Main navigation"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className={cn("flex items-center gap-2", collapsed && !isMobile && "justify-center")}>
          <Logo className={cn("h-7 w-auto shrink-0", collapsed && !isMobile && "hidden")} />
        </div>
        {!isMobile && (
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="inline-flex items-center justify-center rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        )}
      </div>

      {/* Navigation */}
      <ul className="flex-1 py-3 space-y-1 overflow-y-auto px-2" role="navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors group",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  collapsed && !isMobile && "justify-center px-2",
                )}
                aria-current={active ? "page" : undefined}
                onClick={onNavigate}
                title={collapsed && !isMobile ? item.label : undefined}
              >
                <Icon className={cn("h-5 w-5 flex-shrink-0", active && "text-primary")} aria-hidden="true" />
                {(!collapsed || isMobile) && <span>{item.label}</span>}
                {active && !collapsed && !isMobile && (
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 h-1.5 w-1.5 rounded-full bg-primary" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Footer */}
      {!isMobile && (
        <div className={cn("p-4 border-t border-border text-center", collapsed ? "hidden" : "block")}>
          <p className="text-xs text-muted-foreground">Local progress is stored in your browser.</p>
          <p className="mt-1 text-[11px] font-medium text-muted-foreground">HirePath — Placement preparation platform</p>
        </div>
      )}
    </nav>
  );
}

export default Sidebar;