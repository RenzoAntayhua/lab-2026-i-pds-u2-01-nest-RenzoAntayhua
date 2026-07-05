import { ICreditCard } from './icredit-card.interface';

export class Titanium implements ICreditCard {
  public GetCardType(): string {
    return 'Titanium Edge';
  }
  public GetCreditLimit(): number {
    return 25000;
  }
  public GetAnnualCharge(): number {
    return 1500;
  }
}
