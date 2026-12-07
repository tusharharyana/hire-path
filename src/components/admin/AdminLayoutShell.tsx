"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { LayoutDashboard, Code2, Layers, Briefcase, LogOut } from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { BreadcrumbItem, BreadcrumbSeparator } from "@/components/design/PageHeader";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Sidebar structure. Items marked `disabled` are placeholders for future
// modules (Domains, Companies) and must not link anywhere.
interface NavItem {
  href?: string;
  label: string;
  icon?: any;
  disabled?: boolean;
}

interface NavSection {
  title: string;
  items: NavItem[];
}

const NAV_SECTIONS: NavSection[] = [
  {
    title: "Dashboard",
    items: [{ href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    title: "Learning Management",
    items: [
      { href: "/admin/hackerrank", label: "HackerRank Preparation", icon: Code2 },
      { label: "Domains", icon: Layers, disabled: true },
      { label: "Companies", icon: Briefcase, disabled: true },
    ],
  },
];

function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}


// Derive a simple breadcrumb from the admin pathname.
function getBreadcrumbItems(pathname: string): { label: string; href?: string; isActive: boolean }[] {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length < 2) return [];
  const items: { label: string; href?: string; isActive: boolean }[] = [];
  for (let i = 1; i < parts.length; i++) {
    const seg = parts[i];
    let label = seg;
    if (seg === "dashboard") label = "Dashboard";
    else if (seg === "hackerrank") label = "HackerRank Preparation";
    else if (seg === "domains") label = "Domains";
    else if (seg === "units") label = "Units";
    else if (seg === "topics") label = "Topics";
    items.push({
      label,
      href: `/admin/${parts.slice(1, i + 1).join("/")}`,
      isActive: i === parts.length - 1,
    });
  }
  return items;
}

export default function AdminLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const router = useRouter();

  // The login page renders without the admin sidebar/header.
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  // Derive a simple top-level title for the header.
  const topSegments = pathname.split("/").filter(Boolean);
  const first = topSegments[1];
  const topLevel =
    first === "dashboard"
      ? "Dashboard"
      : first === "hackerrank"
        ? "HackerRank Preparation"
        : first ?? "admin";

  return (
    <div className="flex min-h-screen bg-background">
      {/* Left sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
        <div className="flex min-h-[76px] items-center gap-2 border-b border-sidebar-border px-4 py-3">
          <Logo className="h-10 w-auto" />
          <span className="text-sm font-semibold tracking-tight">Admin</span>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Admin navigation">
          {NAV_SECTIONS.map((section) => (
            <div key={section.title} className="mb-4">
              <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                {section.title}
              </p>
              {section.items.map((item) => {
                if (item.disabled) {
                  return (
                    <span
                      key={item.label}
                      className="flex cursor-not-allowed items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-muted-foreground/60"
                    >
                      {item.icon && <item.icon className="h-5 w-5" aria-hidden="true" />}
                      {item.label}
                      <span className="ml-auto text-[10px]">Coming Soon</span>
                    </span>
                  );
                }
                if (!item.href) return null;
                const href = item.href;
                const active = isActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors",
                      active
                        ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    )}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.icon && <item.icon className="h-5 w-5" aria-hidden="true" />}
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        {/* Sidebar footer: admin profile + logout */}
        <div className="border-t border-sidebar-border p-4">
          <div className="rounded-xl bg-background/70 p-3">
            <p className="text-xs font-medium text-foreground">Admin</p>
            <p className="mt-1 text-[11px] text-muted-foreground">Signed in</p>
            <Button
              variant="outline"
              size="sm"
              className="mt-2 w-full"
              onClick={handleLogout}
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" /> Logout
            </Button>
          </div>
        </div>
      </aside>

      {/* Main column: top header + content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border/80 bg-background/90 px-6 backdrop-blur-xl">
          <div>
            <p className="text-sm font-semibold tracking-tight">{topLevel === "admin" ? "Admin" : topLevel}</p>
            <p className="text-xs text-muted-foreground">HirePath Admin</p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" /> Logout
          </Button>
        </header>
        <main className="flex-1 p-4 md:p-6">
          {(() => {
            const items = getBreadcrumbItems(pathname);
            if (items.length === 0) return null;
            return (
              <nav className="mb-4 flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
                {items.map((item, idx) => (
                  <span key={idx} className="flex items-center gap-1.5">
                    {idx > 0 && <BreadcrumbSeparator />}
                    <BreadcrumbItem isActive={idx === items.length - 1}>{item.label}</BreadcrumbItem>
                  </span>
                ))}
              </nav>
            );
          })()}
          {children}
        </main>
      </div>
    </div>
  );
}
