import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RootLayout } from './layouts/RootLayout';
import { Home } from './pages/Home';
import { Listagem } from './pages/Listagem';
import { Detalhes } from './pages/Detalhes';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route path="listagem" element={<Listagem />} />
          <Route path="item/:id" element={<Detalhes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}