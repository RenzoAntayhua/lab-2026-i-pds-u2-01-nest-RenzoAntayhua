import { CreditCardFactoryMethod } from './credit-card-factory-method';
import { ICreditCard } from './icredit-card.interface';
import { Titanium } from './titanium';

export class TitaninumFactoryMethod extends CreditCardFactoryMethod {
  protected override MakeProduct(): ICreditCard {
    const product: ICreditCard = new Titanium();
    return product;
  }
}
