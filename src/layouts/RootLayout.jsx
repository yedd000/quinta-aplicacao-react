import { Outlet } from 'react-router-dom';
import { Navbar } from '../components/Navbar';

export function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 pt-24 pb-12">
        <Outlet />
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-400">
        Projeto SPA com React Router & Tailwind CSS
      </footer>
    </div>
  );
}