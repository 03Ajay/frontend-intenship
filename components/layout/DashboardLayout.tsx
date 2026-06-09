import Sidebar from '@/components/layout/Sidebar';
import { ReactNode } from 'react';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-bg-primary">
      <Sidebar />
      <main
        className="flex-1 overflow-y-auto pb-20 md:pb-0"
        role="main"
        aria-label="Dashboard content"
      >
        {children}
      </main>
    </div>
  );
}
