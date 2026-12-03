import Link from "next/link";
import {
  LayoutDashboard,
  Grid3X3,
  ArrowUpAZ,
  X,
  Building2,
  ExternalLink,
} from "lucide-react";

interface SidebarProps {
  isMobile?: boolean;
  onNavigate?: () => void;
}

const menuItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/subjects", label: "Subjects", icon: Grid3X3 },
  { href: "/roadmap", label: "Roadmap", icon: ArrowUpAZ },
  { href: "/companies", label: "Companies", icon: ExternalLink },
];

export function Sidebar({ isMobile = false, onNavigate }: SidebarProps) {
  return (
    <nav
      className={`fixed left-0 top-0 h-screen w-64 bg-background border-r border-border shadow-lg z-50 transition-transform duration-300 ${
        isMobile ? "transform translate-x-[-260px]" : "transform translate-x-0"
      }`}
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h2 className="text-xl font-bold">Placement Prep</h2>
        {isMobile && (
          <button
            onClick={onNavigate}
            className="p-2 rounded hover:bg-muted"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <ul className="p-2 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted group-hover:text-foreground transition-colors"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                <span className="hidden md:inline">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-8 pt-8 border-t border-border text-center text-xs text-muted-foreground px-4">
        <p className="mb-2">Local progress is stored in your browser.</p>
        <p className="text-xs font-medium">Placement preparation platform</p>
      </div>
    </nav>
  );
}
