import { NavLink } from 'react-router-dom';

export function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? 'bg-indigo-600 text-white'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-slate-800">
      <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <span className="text-white font-bold text-lg tracking-tight">
          CatalogoSPA
        </span>

        <div className="flex items-center gap-2 sm:gap-4">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/listagem" className={linkClass}>
            Listagem
          </NavLink>
          <NavLink to="/item/1" className={linkClass}>
            Detalhes (Ex: #1)
          </NavLink>
        </div>
      </nav>
    </header>
  );
}