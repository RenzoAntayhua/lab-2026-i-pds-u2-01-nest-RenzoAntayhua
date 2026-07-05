import { ICreditCard } from './icredit-card.interface';

export class Platinum implements ICreditCard {
  public GetCardType(): string {
    return 'Platinum Plus';
  }
  public GetCreditLimit(): number {
    return 35000;
  }
  public GetAnnualCharge(): number {
    return 2000;
  }
}
