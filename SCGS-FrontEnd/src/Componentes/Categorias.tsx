import React, { useEffect, useState } from 'react';
import { api } from '../ServiceApi';
import type { Categoria } from '../types';
import '../ComponentesStyle/Categoria.css';

export const CategoriaScreen = () => {
    // ESTADOS CORRIGIDOS: Trocamos 'idade' por 'finalidade'
    const [lista, setLista] = useState<Categoria[]>([]);

    // Form States
    const [descricao, setDescricao] = useState('');
    // Inicia como 'Despesa' pois é o mais comum, mas pode ser qualquer um dos 3
    const [finalidade, setFinalidade] = useState<'Despesa' | 'Receita' | 'Ambas'>('Despesa');

    const [erro, setErro] = useState('');

    useEffect(() => {
        carregarCategorias();
    }, []);

    const carregarCategorias = async () => {
        try {
            const dados = await api.getCategorias();
            setLista(dados);
        } catch (error) {
            setErro('Erro ao carregar lista de Categorias.');
        }
    };

    const handleSalvar = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');

        if (!descricao.trim()) {
            setErro('Preencha a descrição da categoria.');
            return;
        }

        try {
            // Envia o payload correto para a API
            await api.createCategoria({
                descricao,
                finalidade // Agora envia a string correta ('Despesa', etc)
            });

            // Limpa o formulário
            setDescricao('');
            setFinalidade('Despesa'); // Reseta para o padrão

            carregarCategorias();
            alert('Categoria cadastrada com sucesso!');
        } catch (error: any) {
            console.error(error);
            setErro('Erro ao salvar. Verifique se o servidor está rodando.');
        }
    };

    // Função auxiliar para renderizar a etiqueta colorida
    const renderBadge = (tipo: string) => {
        let classeCss = '';

        switch (tipo) {
            case 'Receita': classeCss = 'badge-receita'; break;
            case 'Despesa': classeCss = 'badge-despesa'; break;
            default: classeCss = 'badge-ambas'; break;
        }

        return <span className={`badge ${classeCss}`}>{tipo}</span>;
    };

    return (
        <div className="Categoria-container">
            <h2 className="Categoria-titulo">Gestão de Categorias</h2>

            {erro && <div className="msg-erro">{erro}</div>}

            <form className="Categoria-form" onSubmit={handleSalvar}>
                <div className="input-group" style={{ flex: 2 }}>
                    <label>Descrição</label>
                    <input
                        type="text"
                        placeholder="Ex: Alimentação, Salário..."
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                        required
                    />
                </div>

                <div className="input-group" style={{ flex: 1 }}>
                    <label>Finalidade</label>
                    {/* Select substituindo o Input Number */}
                    <select
                        value={finalidade}
                        onChange={(e) => setFinalidade(e.target.value as any)}
                    >
                        <option value="Despesa">Despesa</option>
                        <option value="Receita">Receita</option>
                        <option value="Ambas">Ambas</option>
                    </select>
                </div>

                <button type="submit" className="btn-salvar">
                    + Adicionar
                </button>
            </form>

            <table className="Categoria-tabela">
                <thead>
                    <tr>
                        <th style={{ width: '50px' }}>ID</th>
                        <th>Descrição</th>
                        <th style={{ width: '120px' }}>Finalidade</th>
                    </tr>
                </thead>
                <tbody>
                    {lista.length === 0 ? (
                        <tr>
                            <td colSpan={3} style={{ textAlign: 'center', color: '#888', padding: '20px' }}>
                                Nenhuma Categoria cadastrada.
                            </td>
                        </tr>
                    ) : (
                        lista.map((cat) => (
                            <tr key={cat.id}>
                                <td>{cat.id}</td>
                                <td>{cat.descricao}</td>
                                <td>
                                    {/* Chamada da função visual */}
                                    {renderBadge(cat.finalidade)}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};