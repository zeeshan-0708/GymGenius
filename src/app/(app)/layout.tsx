
import { BottomNav } from '@/components/layout/bottom-nav';
import { AuthGuard } from '@/components/layout/auth-guard';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
      <AuthGuard>
        <div className="flex min-h-screen w-full flex-col bg-background">
          <main className="flex-1 pb-20">
            {children}
          </main>
          <BottomNav />
        </div>
      </AuthGuard>
  );
}
