import { AppShell } from "@/components/app/app-shell";
import { requireUserContext } from "@/lib/auth/session";

export default async function ProductLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireUserContext();

  return (
    <div className="min-h-screen">
      <AppShell
        user={{
          name: user.name,
          email: user.email,
          role: user.role
        }}
      >
        {children}
      </AppShell>
    </div>
  );
}
