import { UserRole } from "@prisma/client";

import { CommandPalette } from "@/components/app/command-palette";
import { LanguageSwitcher } from "@/components/app/language-switcher";
import { SidebarNav } from "@/components/app/sidebar-nav";
import { ThemeToggle } from "@/components/app/theme-toggle";
import { UserMenu } from "@/components/app/user-menu";

export function AppShell({
  children,
  user
}: {
  children: React.ReactNode;
  user: {
    name: string;
    email: string;
    role: UserRole;
  };
}) {
  return (
    <div className="mx-auto grid min-h-screen max-w-[1720px] gap-6 px-4 py-4 lg:grid-cols-[280px_1fr] lg:px-6">
      <div className="hidden lg:block">
        <SidebarNav isAdmin={user.role === UserRole.ADMIN} />
      </div>
      <div className="min-w-0">
        <div className="mb-6 flex flex-col gap-4 rounded-[32px] border border-white/10 bg-slate-950/55 px-5 py-4 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <CommandPalette />
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <ThemeToggle />
            <UserMenu name={user.name} email={user.email} role={user.role} />
          </div>
        </div>
        <main className="pb-12">{children}</main>
      </div>
    </div>
  );
}
