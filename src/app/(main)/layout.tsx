import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobile-nav";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <Sidebar />
      <main className="md:pl-64">
        <div className="mx-auto max-w-4xl px-4 py-6 pb-20 md:px-8 md:py-8 md:pb-8">
          {children}
        </div>
      </main>
      <MobileNav />
    </div>
  );
}
