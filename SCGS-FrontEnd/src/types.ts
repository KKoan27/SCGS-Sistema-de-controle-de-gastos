
export interface Pessoa {
    id?: number;
    nome: string;
    idade: number;
}

export interface Categoria {
    id?: number;
    descricao: string;
    finalidade: 'Despesa' | 'Receita' | 'Ambas';
}

export interface Transacao {
    id?: number;
    descricao: string;
    valor: number;
    tipo: 'Despesa' | 'Receita';
    pessoaId: number;
    categoriaId: number;
    pessoa?: Pessoa;
    categoria?: Categoria;
}