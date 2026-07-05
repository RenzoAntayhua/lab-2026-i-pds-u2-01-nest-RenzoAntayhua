/**
 * Representa la interfaz de Tarjeta de Credito
 */
export interface ICreditCard {
  GetCardType(): string;
  GetCreditLimit(): number;
  GetAnnualCharge(): number;
}
