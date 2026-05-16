// src/App.jsx
import { useState } from 'react';
import './App.css';
import './index.css';
import Navbar from './components/Navbar';
import ProdukSkincare from './pages/Produk Skincare';
import KandunganBahan from './pages/Kandungan Bahan';
import JenisKulit from './pages/Jenis Kulit';

function App() {
  const [activePage, setActivePage] = useState('produk');

  return (
    <div>
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      {activePage === 'produk'     && <ProdukSkincare setActivePage={setActivePage} />}
      {activePage === 'kandungan'  && <KandunganBahan setActivePage={setActivePage} />}
      {activePage === 'jeniskulit' && <JenisKulit     setActivePage={setActivePage} />}
    </div>
  );
}

export default App;