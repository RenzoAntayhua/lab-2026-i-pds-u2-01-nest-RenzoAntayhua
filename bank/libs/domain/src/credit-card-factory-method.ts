import { ICreditCard } from './icredit-card.interface';

export abstract class CreditCardFactoryMethod {
  protected abstract MakeProduct(): ICreditCard;
  public CreateProduct(): ICreditCard {
    //Call the MakeProduct which will create and return the appropriate object
    const creditCard: ICreditCard = this.MakeProduct();
    //Return the Object to the Client
    return creditCard;
  }
}
