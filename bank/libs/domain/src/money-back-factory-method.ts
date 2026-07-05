import { CreditCardFactoryMethod } from './credit-card-factory-method';
import { ICreditCard } from './icredit-card.interface';
import { MoneyBack } from './money-back';

export class MoneyBackFactoryMethod extends CreditCardFactoryMethod {
  protected override MakeProduct(): ICreditCard {
    const product: ICreditCard = new MoneyBack();
    return product;
  }
}
