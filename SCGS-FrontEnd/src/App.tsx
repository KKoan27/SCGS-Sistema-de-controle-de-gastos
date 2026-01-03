// src/App.tsx
import { useState } from 'react';
import { Header } from './Componentes/Header';
import { Footer } from './Componentes/Footer';
import { TransacoesScreen } from './Componentes/Transacoes';
import { PessoaScreen } from './Componentes/Pessoa';
import { CategoriaScreen } from './Componentes/Categorias';
import './App.css';



type Abas = 'pessoas' | 'categorias' | 'transacoes';

function App() {
  const [abaAtiva, setAbaAtiva] = useState<Abas>('transacoes');

  return (
    <div className="App">

      {/* 1. Header Estático */}
      <Header abaAtual={abaAtiva} mudarAba={setAbaAtiva} />

      {/* 2. Main Dinâmico (Renderização Condicional) */}
      <main >
        {abaAtiva === 'pessoas' && < PessoaScreen />}
        {abaAtiva === 'categorias' && <CategoriaScreen />}
        {abaAtiva === 'transacoes' && <TransacoesScreen />}
      </main>

      {/* 3. Footer Estático */}
      <Footer />

    </div>
  );
}

export default App;