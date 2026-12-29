// Code fictif, seulement pour faire tourner exemple.json.
public class ServiceRemise
{
    public decimal CalculerTotal(Commande commande)
    {
        decimal total = commande.Lignes.Sum(l => l.Prix * l.Quantite);

        if (commande.Client.EstFidele)
            total -= total * parametres.Lire("REMISE", "FIDELITE");

        return total;
    }
}
