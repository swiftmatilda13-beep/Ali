import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';

export default function Layout() {
  return (
    <div className="min-h-screen bg-[#0A1628]">
      <Sidebar />
      <main className="md:ml-[240px] min-h-screen relative">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-bl from-[#D4A853]/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 p-4 md:p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
}