import { Link, useParams } from 'react-router-dom';
import { items } from '../data/items';

export function Detalhes() {
  const { id } = useParams();
  const item = items.find((registro) => registro.id === id);

  return (
    <section className="space-y-6 max-w-2xl">
      <div className="inline-flex items-center gap-2 bg-indigo-950/60 border border-indigo-700/50 text-indigo-300 px-3 py-1.5 rounded-md text-sm">
        <span>ID capturado da URL:</span>
        <strong className="font-mono text-white">{id}</strong>
      </div>

      {item ? (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-400">
            {item.categoria}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">
            {item.titulo}
          </h1>
          <p className="text-xl font-semibold text-emerald-400">{item.preco}</p>
          <p className="text-slate-300 leading-relaxed">{item.descricao}</p>
        </div>
      ) : (
        <div className="bg-slate-900 border border-rose-900/60 rounded-xl p-6 space-y-2">
          <h1 className="text-xl font-bold text-rose-400">Item não encontrado</h1>
          <p className="text-slate-400 text-sm">
            Nenhum registro corresponde ao ID <strong>{id}</strong>.
          </p>
        </div>
      )}

      <Link
        to="/listagem"
        className="inline-block text-sm text-indigo-400 hover:text-indigo-300 font-medium"
      >
        ← Voltar para a Listagem
      </Link>
    </section>
  );
}