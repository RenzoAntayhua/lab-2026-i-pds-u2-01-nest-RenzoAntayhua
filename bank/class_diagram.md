```mermaid
classDiagram
  class ICreditCard {
    <<interface>>
    +GetCardType() string
    +GetCreditLimit() number
    +GetAnnualCharge() number
  }
  class MoneyBack {
    +GetCardType() string
    +GetCreditLimit() number
    +GetAnnualCharge() number
  }
  class Platinum {
    +GetCardType() string
    +GetCreditLimit() number
    +GetAnnualCharge() number
  }
  class Titanium {
    +GetCardType() string
    +GetCreditLimit() number
    +GetAnnualCharge() number
  }
  class CreditCardFactory {
    +GetCreditCard(cardType: string) ICreditCard
  }
  class CreditCardFactoryMethod {
    <<abstract>>
    #MakeProduct() ICreditCard
    +CreateProduct() ICreditCard
  }
  class MoneyBackFactoryMethod {
    #MakeProduct() ICreditCard
  }
  class PlatinumFactoryMethod {
    #MakeProduct() ICreditCard
  }
  class TitaninumFactoryMethod {
    #MakeProduct() ICreditCard
  }

  ICreditCard <|.. MoneyBack
  ICreditCard <|.. Platinum
  ICreditCard <|.. Titanium

  CreditCardFactoryMethod <|-- MoneyBackFactoryMethod
  CreditCardFactoryMethod <|-- PlatinumFactoryMethod
  CreditCardFactoryMethod <|-- TitaninumFactoryMethod

  MoneyBackFactoryMethod ..> MoneyBack : creates
  PlatinumFactoryMethod ..> Platinum : creates
  TitaninumFactoryMethod ..> Titanium : creates
```
