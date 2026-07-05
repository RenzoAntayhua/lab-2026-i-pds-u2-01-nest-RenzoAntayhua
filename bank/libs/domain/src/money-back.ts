import { ICreditCard } from './icredit-card.interface';

export class MoneyBack implements ICreditCard {
  public GetCardType(): string {
    return 'MoneyBack';
  }
  public GetCreditLimit(): number {
    return 15000;
  }
  public GetAnnualCharge(): number {
    return 500;
  }
}
