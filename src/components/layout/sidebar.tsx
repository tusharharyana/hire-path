"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Grid3X3, ArrowUpAZ, ChevronLeft, ChevronRight, BookOpen, Building2, Heart, FileText, Code2 } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isMobile?: boolean;
  onNavigate?: () => void;
}

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/domains", label: "Domains", icon: Grid3X3 },
  { href: "/roadmap", label: "Roadmap", icon: ArrowUpAZ },
  { href: "/questions", label: "Questions", icon: FileText },
  { href: "/resources", label: "Resources", icon: BookOpen },
  { href: "/companies", label: "Companies", icon: Building2 },
  { href: "/feedback", label: "Feedback", icon: Heart },
  { href: "/hackerrank-preparation", label: "HackerRank Preparation", icon: Code2 },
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
        "flex flex-col h-full border-r border-sidebar-border bg-sidebar transition-all duration-200",
        isMobile ? "w-[280px]" : "sticky top-0 h-screen",
        !isMobile && collapsed ? "w-16" : "w-64",
      )}
      aria-label="Main navigation"
    >
      {/* Header */}
      <div className="flex min-h-[76px] items-center justify-between px-4 py-3 border-b border-sidebar-border">
        <div className={cn("flex items-center gap-2", collapsed && !isMobile && "justify-center")}>
          <Logo className={cn("h-20 w-auto shrink-0", collapsed && !isMobile && "hidden")} />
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
      <ul className="flex-1 py-5 space-y-1.5 overflow-y-auto px-3" role="navigation">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "relative flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all group",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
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
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-primary" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Footer */}
      {!isMobile && (
        <div className={cn("p-4 border-t border-sidebar-border", collapsed ? "hidden" : "block")}>
          <div className="rounded-xl bg-background/70 p-3">
            <p className="text-xs font-medium text-foreground">Why to use HirePath?</p>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              We'll <b>guide</b> you on your path to success.
            </p>          </div>
        </div>
      )}
    </nav>
  );
}

export default Sidebar;
