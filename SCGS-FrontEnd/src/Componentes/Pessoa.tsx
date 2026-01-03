import React, { useEffect, useState } from 'react';
import { api } from '../ServiceApi';
// Import type para evitar o erro do verbatimModuleSyntax
import type { Pessoa } from '../types';
import '../ComponentesStyle/Pessoas.css'; // Importando o CSS que criamos acima

export const PessoaScreen = () => {
    // Estados para armazenar dados
    const [lista, setLista] = useState<Pessoa[]>([]);
    const [nome, setNome] = useState('');
    const [idade, setIdade] = useState<string>(''); // String para facilitar input vazio
    const [erro, setErro] = useState('');

    // Busca as pessoas assim que a tela abre
    useEffect(() => {
        carregarPessoas();
    }, []);

    const carregarPessoas = async () => {
        try {
            const dados = await api.getPessoas();
            setLista(dados);
        } catch (error) {
            setErro('Erro ao carregar lista de pessoas.');
        }
    };

    const handleSalvar = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');

        if (!nome || !idade) {
            setErro('Preencha todos os campos.');
            return;
        }

        try {
            await api.createPessoa({
                nome,
                idade: Number(idade)
            });

            // Limpa o formulário
            setNome('');
            setIdade('');

            // Atualiza a tabela
            carregarPessoas();
            alert('Pessoa cadastrada com sucesso!');
        } catch (error) {
            console.error(error);
            setErro('Erro ao salvar pessoa. Verifique se a idade é válida.');
        }
    };

    const handleExcluir = async (id: number) => {
        if (!window.confirm('Tem certeza? Todas as transações dessa pessoa serão apagadas!')) return;

        try {
            await api.deletePessoa(id);
            carregarPessoas();
        } catch (error) {
            setErro('Erro ao excluir pessoa.');
        }
    };

    return (
        <div className="pessoa-container">
            <h2 className="pessoa-titulo">Gestão de Pessoas</h2>

            {/* Exibe mensagem de erro se houver */}
            {erro && <div className="msg-erro">{erro}</div>}

            {/* Formulário de Cadastro */}
            <form className="pessoa-form" onSubmit={handleSalvar}>
                <div className="input-group">
                    <label>Nome Completo</label>
                    <input
                        type="text"
                        placeholder="Ex: Maria Silva"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />
                </div>

                <div className="input-group">
                    <label>Idade</label>
                    <input
                        type="number"
                        placeholder="Ex: 30"
                        value={idade}
                        onChange={(e) => setIdade(e.target.value)}
                        style={{ width: '80px' }}
                    />
                </div>

                <button type="submit" className="btn-salvar">
                    + Adicionar
                </button>
            </form>

            {/* Tabela de Listagem */}
            <table className="pessoa-tabela">
                <thead>
                    <tr>
                        <th style={{ width: '50px' }}>ID</th>
                        <th>Nome</th>
                        <th style={{ width: '80px' }}>Idade</th>
                        <th style={{ width: '100px' }}>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {lista.length === 0 ? (
                        <tr>
                            <td colSpan={4} style={{ textAlign: 'center', color: '#888' }}>
                                Nenhuma pessoa cadastrada.
                            </td>
                        </tr>
                    ) : (
                        lista.map((pessoa) => (
                            <tr key={pessoa.id}>
                                <td>{pessoa.id}</td>
                                <td>{pessoa.nome}</td>
                                <td>{pessoa.idade} anos</td>
                                <td>
                                    <button
                                        className="btn-excluir"
                                        onClick={() => handleExcluir(pessoa.id!)}
                                    >
                                        Excluir
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};