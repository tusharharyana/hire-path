"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description?: ReactNode;
  action?: ReactNode;
  breadcrumb?: ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  action,
  breadcrumb,
  className,
}: PageHeaderProps) {
  return (
    <header className={cn("mb-6 md:mb-8 flex flex-col gap-2 md:flex-row md:items-start md:justify-between", className)}>
      <div className="flex flex-col gap-1">
        {breadcrumb && (
          <nav className="flex items-center gap-1.5 text-sm text-muted-foreground" aria-label="Breadcrumb">
            {breadcrumb}
          </nav>
        )}
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="text-muted-foreground text-sm md:text-base">{description}</p>}
      </div>
      {action && <div className="mt-4 md:mt-0 md:ml-4 flex-shrink-0">{action}</div>}
    </header>
  );
}

export function BreadcrumbItem({ href, children, isActive = false }: { href?: string; children: ReactNode; isActive?: boolean }) {
  if (isActive) {
    return <span className="text-primary font-medium" aria-current="page">{children}</span>;
  }
  if (href) {
    return <a href={href} className="hover:text-primary transition-colors">{children}</a>;
  }
  return <span>{children}</span>;
}

export function BreadcrumbSeparator() {
  return <span className="text-muted-foreground" aria-hidden="true">/</span>;
}