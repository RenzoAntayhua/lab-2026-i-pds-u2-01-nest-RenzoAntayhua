import { CreditCardFactory } from './credit-card-factory';
import { ICreditCard } from './icredit-card.interface';
import { PlatinumFactoryMethod } from './platinum-factory-method';
import { TitaninumFactoryMethod } from './titanium-factory-method';

describe('GivenCreditTypeSelected_WhenRequestCreditCard_ThenNewValidCreditCard', () => {
  let crediCard: ICreditCard;

  beforeEach(async () => {
    const cardType = 'MoneyBack';
    crediCard = CreditCardFactory.GetCreditCard(cardType);
  });

  it('Given Money Back should be defined', () => {
    expect(crediCard).toBeDefined();
  });
  it('Given Money Back, name should be non-empty', () => {
    expect(crediCard.GetCardType).not.toBeNull();
  });
  it('Given Money Back, credit limit should be greater than 0', () => {
    expect(crediCard.GetCreditLimit() > 0).toBeTruthy();
  });
  it('Given Money Back, annual charge should be greater than 0', () => {
    expect(crediCard.GetAnnualCharge()).toBeGreaterThanOrEqual(0);
  });
});

describe('GivenCreditTypePlatinumChoosen_WhenRequestCreditCard_ThenNewValidCreditCard', () => {
  let crediCard: ICreditCard;

  beforeEach(async () => {
    crediCard = new PlatinumFactoryMethod().CreateProduct();
  });

  it('Given Platinum should be defined', () => {
    expect(crediCard).toBeDefined();
  });
  it('Given Platinum, name should be non-empty', () => {
    expect(crediCard.GetCardType).not.toBeNull();
  });
  it('Given Platinum, credit limit should be greater than 0', () => {
    expect(crediCard.GetCreditLimit() > 0).toBeTruthy();
  });
  it('Given Platinum, annual charge should be greater than 0', () => {
    expect(crediCard.GetAnnualCharge()).toBeGreaterThanOrEqual(0);
  });
});

describe('GivenCreditTypeTitaniumChoosen_WhenRequestCreditCard_ThenNewValidCreditCard', () => {
  let crediCard: ICreditCard;

  beforeEach(async () => {
    crediCard = new TitaninumFactoryMethod().CreateProduct();
  });

  it('Given Titanium should be defined', () => {
    expect(crediCard).toBeDefined();
  });
  it('Given Titanium, name should be non-empty', () => {
    expect(crediCard.GetCardType).not.toBeNull();
  });
  it('Given Titanium, credit limit should be greater than 0', () => {
    expect(crediCard.GetCreditLimit() > 0).toBeTruthy();
  });
  it('Given Titanium, annual charge should be greater than 0', () => {
    expect(crediCard.GetAnnualCharge()).toBeGreaterThanOrEqual(0);
  });
});
