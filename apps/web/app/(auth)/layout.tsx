import { LanguageSwitcher } from "@/components/app/language-switcher";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-transparent">
      <div className="absolute inset-0 bg-mesh-radial opacity-80" />
      <div className="glass-grid absolute inset-0 opacity-20" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-16">
        <div className="absolute right-6 top-6">
          <LanguageSwitcher />
        </div>
        {children}
      </div>
    </div>
  );
}
