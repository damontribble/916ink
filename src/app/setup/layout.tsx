"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Rocket, Bot, LayoutGrid, FileText } from "lucide-react";

const navItems = [
  { href: "/setup", label: "Setup Guide", icon: Rocket },
  { href: "/setup/ai-demo", label: "AI Demo", icon: Bot },
  { href: "/setup/components", label: "Components", icon: LayoutGrid },
  { href: "/setup/form-demo", label: "Form Demo", icon: FileText },
];

export default function SetupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-14 max-w-6xl items-center px-6">
          <Link href="/setup" className="mr-8 flex items-center space-x-2">
            <span className="text-lg font-bold">Starter Template</span>
          </Link>
          <nav className="flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground",
                  pathname === item.href
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{item.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="container mx-auto max-w-6xl px-6 py-8">
        {children}
      </main>
    </>
  );
}
