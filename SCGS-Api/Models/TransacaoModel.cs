using System.ComponentModel.DataAnnotations.Schema; // Adicione isso
using Categorias;
using Pessoas;

namespace Transacoes
{
    public enum TipoTransacao
    {
        Despesa = 1, // Seus ENUMS no banco começam em 1 ou index?
        Receita = 2  // Vamos configurar conversão para texto abaixo
    }

    [Table("Transacoes")] // Garante que o C# ache a tabela 'Transacoes'
    public class Transacao
    {
        [Column("id")] // Mapeia 'Id' do C# para 'id' do banco
        public int Id { get; set; }

        [Column("descricao")]
        public required string Descricao { get; set; }

        [Column("valor")]
        public decimal Valor { get; set; }

        [Column("tipo")]
        public TipoTransacao Tipo { get; set; }

        // Mapeamento EXATO das suas chaves estrangeiras
        [Column("IdCategoria")]
        public int CategoriaId { get; set; }
        public Categoria? Categoria { get; set; }

        [Column("IdPessoa")]
        public int PessoaId { get; set; }
        public Pessoa? Pessoa { get; set; }
    }
}