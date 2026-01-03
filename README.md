# 💰 SCGS - Sistema de Controle de Gastos Residenciais

![Status do Projeto](https://img.shields.io/badge/Status-Em_Desenvolvimento-yellow) ![License](https://img.shields.io/badge/License-MIT-blue)

Um sistema web completo para gestão financeira familiar, permitindo o controle de receitas e despesas por pessoa e categoria. Desenvolvido com foco em regras de negócio consistentes e interface amigável.


## 🚀 Tecnologias Utilizadas

### Front-end
* ![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) **React + Vite**
* ![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white) **TypeScript**
* **CSS Modules/Customizado** (Design Responsivo e Modais)

### Back-end
* ![.NET](https://img.shields.io/badge/.NET-512BD4?style=for-the-badge&logo=dotnet&logoColor=white) **.NET 8 (Minimal API)**
* **Entity Framework Core** (ORM)
* **Swagger** (Documentação da API)

### Banco de Dados
* ![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white) **MySQL**

---

## ⚙️ Funcionalidades e Regras de Negócio

O sistema não é apenas um CRUD, ele possui validações inteligentes:

1.  **Gestão de Pessoas:** Cadastro de membros da família.
2.  **Gestão de Categorias:** Classificação de gastos (ex: Alimentação, Salário).
3.  **Lançamento de Transações:**
    * **Regra de Idade:** Pessoas menores de 18 anos **não podem** registrar Receitas, apenas Despesas.
    * **Regra de Categoria:** O sistema valida se a categoria selecionada condiz com o tipo de transação (ex: Não permite lançar "Salário" como "Despesa").
    * **Validação de Valor:** Não aceita valores negativos ou zerados.
4.  **Interface Interativa:** Feedback visual com modais de erro e sucesso, e tabelas com formatação monetária automática.

---

## 🔧 Como Rodar o Projeto

### Pré-requisitos
* [Node.js](https://nodejs.org/) instalado.
* [.NET SDK](https://dotnet.microsoft.com/download) instalado.
* [MySQL](https://www.mysql.com/) rodando.

###  Configurando o Banco de Dados
Certifique-se de que o MySQL está rodando e crie um banco de dados chamado `SCGS` (ou o nome que preferir). 
No arquivo `appsettings.json` do Backend, ajuste a string de conexão:

```json
"ConnectionStrings": {
  "DefaultConnection": "Server=localhost;Port=3306;Database=SCGS;Uid=root;Pwd=sua_senha;"
}
