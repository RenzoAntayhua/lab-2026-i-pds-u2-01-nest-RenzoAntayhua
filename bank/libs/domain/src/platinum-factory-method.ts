import { CreditCardFactoryMethod } from './credit-card-factory-method';
import { ICreditCard } from './icredit-card.interface';
import { Platinum } from './platinum';

export class PlatinumFactoryMethod extends CreditCardFactoryMethod {
  protected override MakeProduct(): ICreditCard {
    const product: ICreditCard = new Platinum();
    return product;
  }
}
