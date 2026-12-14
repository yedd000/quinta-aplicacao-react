import { Link } from 'react-router-dom';

export function Home() {
  return (
    <section className="space-y-6 py-8">
      <h1 className="text-3xl sm:text-4xl font-bold text-white">
        Bem-vindo à Aplicação Multi-Página (SPA)
      </h1>
      <p className="text-slate-300 max-w-2xl leading-relaxed">
        Navegue entre as rotas sem recarregar o navegador. Explore a listagem de itens
        e clique em qualquer card para visualizar os detalhes dinâmicos via parâmetro de URL.
      </p>
      <Link
        to="/listagem"
        className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-5 py-3 rounded-lg transition-colors"
      >
        Ir para Listagem
      </Link>
    </section>
  );
}