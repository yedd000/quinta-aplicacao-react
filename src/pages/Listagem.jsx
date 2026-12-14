import { Link } from 'react-router-dom';
import { items } from '../data/items';

export function Listagem() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold text-white">
        Listagem de Itens
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => (
          <article
            key={item.id}
            className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
                {item.categoria}
              </span>
              <h2 className="text-lg font-semibold text-white">{item.titulo}</h2>
              <p className="text-slate-400 text-sm">{item.preco}</p>
            </div>

            <Link
              to={`/item/${item.id}`}
              className="text-center bg-slate-800 hover:bg-indigo-600 text-white text-sm font-medium py-2.5 px-4 rounded-lg transition-colors"
            >
              Ver Detalhes
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}