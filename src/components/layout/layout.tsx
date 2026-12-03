import { Sidebar } from "./sidebar";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar - always visible on desktop, toggleable on mobile */}
      <Sidebar isMobile={false} />

      {/* Main content area */}
      <div className="flex-1 w-full overflow-x-hidden p-4 md:p-6">
        {children}
      </div>
    </div>
  );
}
