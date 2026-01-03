
const API_URL = "http://localhost:5289";

export const api = {
    // Pessoas
    getPessoas: () => fetch(`${API_URL}/pessoas`).then(r => r.json()),
    createPessoa: (data: any) => fetch(`${API_URL}/pessoas`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),

    deletePessoa: (id: number) => fetch(`${API_URL}/pessoas/${id}`, { method: 'DELETE' }),

    // Transacoes 
    getTransacoes: () => fetch(`${API_URL}/transacoes`).then(r => r.json()),
    createTransacao: (data: any) => fetch(`${API_URL}/transacoes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(async res => {
        if (!res.ok) throw await res.text(); // Pega msg de erro do Backend (ex: menor de idade)
        return res.json();
    }),


    // Categorias
    getCategorias: () => fetch(`${API_URL}/categorias`).then(r => r.json()),

    createCategoria: (data: any) => fetch(`${API_URL}/categorias`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }),
};