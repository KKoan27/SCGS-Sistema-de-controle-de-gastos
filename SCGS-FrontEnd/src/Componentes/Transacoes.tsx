import React, { useEffect, useState } from 'react';
import { api } from '../ServiceApi';
import type { Transacao, Pessoa, Categoria } from '../types';
import '../ComponentesStyle/Transacoes.css';
import { useErroModal } from '../Componentes/Modal';

export const TransacoesScreen = () => {
    const [lista, setLista] = useState<Transacao[]>([]);
    const [pessoas, setPessoas] = useState<Pessoa[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);

    // Form states
    const [descricao, setDescricao] = useState('');
    const [valor, setValor] = useState<string>('');
    const [tipo, setTipo] = useState<'Despesa' | 'Receita'>('Despesa');
    const [pessoaId, setPessoaId] = useState<number>(0);
    const [categoriaId, setCategoriaId] = useState<number>(0);
    const { mostrarErro, ModalComponent } = useErroModal();
    // Estados para controlar o Popup

    useEffect(() => {
        carregarTudo();
    }, []);

    const carregarTudo = () => {
        api.getTransacoes().then(setLista);
        api.getPessoas().then(setPessoas);
        api.getCategorias().then(setCategorias);
    };


    const handleSalvar = async (e: React.FormEvent) => {
        e.preventDefault();

        // --- ETAPA DE VALIDAÇÃO ---
        if (!descricao.trim()) {
            mostrarErro("Por favor, preencha a descrição.");
            return;
        }

        const valorNumerico = parseFloat(valor.replace(',', '.'));
        if (isNaN(valorNumerico) || valorNumerico <= 0) {
            mostrarErro("O valor deve ser um número positivo.");
            return;
        }

        if (pessoaId === 0) {
            mostrarErro("Selecione uma Pessoa para a transação.");
            return;
        }

        if (categoriaId === 0) {
            mostrarErro("Selecione uma Categoria.");
            return;
        }

        try {
            await api.createTransacao({
                descricao,
                valor: valorNumerico,
                tipo,
                pessoaId,
                categoriaId
            });

            alert("Salvo com sucesso!");
            setDescricao('');
            setValor('');
            setPessoaId(0);
            setCategoriaId(0);
            carregarTudo();

        } catch (error: any) {
            console.error("Erro capturado:", error); // Ajuda a ver o erro real no F12

            let msg = "Erro inesperado ao salvar.";

            // Verifica se o erro veio como uma resposta de API (comum no Axios)
            if (error.response && error.response.data) {
                msg = error.response.data;
            }
            // Verifica se o erro é apenas uma string (se sua API lança o texto direto)
            else if (typeof error === 'string') {
                msg = error;
            }
            // Verifica se é um objeto de erro padrão do JS
            else if (error.message) {
                msg = error.message;
            }

            // Limpeza: O .NET as vezes manda a mensagem entre aspas (ex: "Erro"), removemos elas
            if (typeof msg === 'string') {
                msg = msg.replace(/"/g, '');
            }

            // Mostra a mensagem REAL (ex: "Menores de 18 anos...") no modal
            mostrarErro(msg);
        }
    };

    return (
        // 1. Container Principal
        <div className="transacoes-container">
            <h2>Gerenciar Transações</h2>

            <ModalComponent />
            {/* 2. Formulário com a classe correta */}
            <form onSubmit={handleSalvar} className="transacoes-form">

                {/* 3. Grid para organizar os inputs em duas colunas */}
                <div className="form-grid">

                    <input
                        className="input-padrao" /* 4. Classe dos Inputs */
                        placeholder="Descrição"
                        value={descricao}
                        onChange={e => setDescricao(e.target.value)}
                    />

                    <input
                        className="input-padrao"
                        type="number"
                        placeholder="Valor (R$)"
                        step="0.01"
                        value={valor}
                        onChange={e => setValor(e.target.value)}
                    />

                    <select
                        className="input-padrao"
                        value={tipo}
                        onChange={e => setTipo(e.target.value as any)}
                    >
                        <option value="Despesa">Despesa</option>
                        <option value="Receita">Receita</option>
                    </select>

                    <select
                        className="input-padrao"
                        value={pessoaId}
                        onChange={e => setPessoaId(Number(e.target.value))}
                    >
                        <option value={0}>Selecione a Pessoa</option>
                        {pessoas.map(p => <option key={p.id} value={p.id}>{p.nome}</option>)}
                    </select>

                    <select
                        className="input-padrao"
                        value={categoriaId}
                        onChange={e => setCategoriaId(Number(e.target.value))}
                    >
                        <option value={0}>Selecione a Categoria</option>
                        {categorias.map(c => <option key={c.id} value={c.id}>{c.descricao}</option>)}
                    </select>
                </div>

                {/* 5. Botão de salvar */}
                <button type="submit" className="btn-salvar-transacao">Salvar Transação</button>
            </form>

            {/* 6. Tabela */}
            <table className="transacoes-tabela">
                <thead>
                    <tr><th>ID</th><th>Desc</th><th>Valor</th></tr>
                </thead>
                <tbody>
                    {lista.map(t => (
                        <tr key={t.id}>
                            <td>{t.id}</td>
                            <td>{t.descricao}</td>
                            <td style={{ color: t.tipo === 'Receita' ? 'green' : 'red' }}>
                                R$ {t.valor}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};