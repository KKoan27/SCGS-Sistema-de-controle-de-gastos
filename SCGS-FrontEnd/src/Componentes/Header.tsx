import React from 'react';
import '../ComponentesStyle/Header.css'
interface HeaderProps {
    abaAtual: string;
    mudarAba: (novaAba: 'pessoas' | 'transacoes' | 'categorias') => void;
}

export const Header: React.FC<HeaderProps> = ({ abaAtual, mudarAba }) => {
    return (
        <header >
            <h1>SCGS Financeiro</h1>
            <nav>
                <button disabled={abaAtual === 'pessoas'} onClick={() => mudarAba('pessoas')}>Pessoas</button>
                <button disabled={abaAtual === 'categorias'} onClick={() => mudarAba('categorias')}>Categorias</button>
                <button disabled={abaAtual === 'transacoes'} onClick={() => mudarAba('transacoes')}>Transações</button>
            </nav>
        </header>
    );
};