namespace Categorias
{
    public enum Finalidade
    {
        Despesa = 0,
        Receita = 1,
        Ambas = 2
    }

    public class Categoria
    {
        public int Id { get; set; }
        public required string Descricao { get; set; }
        public Finalidade Finalidade { get; set; }
    }
}