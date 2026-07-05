import { ICreditCard } from "./icredit-card.interface";
import { MoneyBack } from "./money-back";
import { Platinum } from "./platinum";
import { Titanium } from "./titanium";

export class CreditCardFactory {
    /**
     * Metodo de Fabrica de Tarjetas de Crédito
     * @param cardType Tipo de Tarjeta de credito
     * @returns una nueva instancia de la interfaz ICreditCard
     */
    public static GetCreditCard(cardType: string): ICreditCard {
        let cardDetails: ICreditCard = null;
        if (cardType == "MoneyBack")
        {
            cardDetails = new MoneyBack();
        }
        else if (cardType == "Titanium")
        {
            cardDetails = new Titanium();
        }
        else if (cardType == "Platinum")
        {
            cardDetails = new Platinum();
        }
        return cardDetails;         
    }
}
