using System.Text.Json.Serialization;

namespace Pessoas
{
    public class Pessoa
    {
        public int Id { get; set; }
        public required string Nome { get; set; }
        public int Idade { get; set; }

        // Relacionamento para o EF Core saber que uma pessoa tem várias transações
        // JsonIgnore evita ciclo infinito ao serializar
        [JsonIgnore]
        public List<Transacoes.Transacao> Transacoes { get; set; } = new();
    }
}