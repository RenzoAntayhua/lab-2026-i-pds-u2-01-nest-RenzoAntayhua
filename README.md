[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/hNjd33ii)
[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=24192057)
# SESION DE LABORATORIO N° 01: PATRONES DE DISEÑO CREACIONALES

#### Nombre: 

## OBJETIVOS
  * Comprender el funcionamiento de algunos patrones de diseño de software del tipo creacional.

## REQUERIMIENTOS
  * Conocimientos: 
    - Conocimientos básicos de Bash (powershell).
    - Conocimientos básicos de Contenedores (Docker).
  * Hardware:
    - Virtualization activada en el BIOS..
    - CPU SLAT-capable feature.
    - Al menos 4GB de RAM.
  * Software:
    - Windows 10 64bit: Pro, Enterprise o Education (1607 Anniversary Update, Build 14393 o Superior)
    - Docker Desktop 
    - Powershell versión 7.x
    - Node versión 21.x.x o superior
    - Visual Studio Code

## CONSIDERACIONES INICIALES
  * Clonar el repositorio mediante git para tener los recursos necesarios

## DESARROLLO

### PARTE I: Factory Design Pattern

![image](https://github.com/UPT-FAING-EPIS/SI889_PDS/assets/10199939/f810f99d-efe2-4ec8-a04c-83dee3872787)

1. Iniciar la aplicación Powershell o Windows Terminal en modo administrador. Redirigirse a una ubicación que no sea del sistema.
2. En el terminal, ejecutar el siguiente comando para instalar las herramientas necesarias para el laboratorio
```
npm i -g @nestjs/cli
npm i -g tsuml2
npm i -g @compodoc/compodoc
```
3. En el terminal, ejecutar el siguiente comando para crear una aplicación.
```
nest new Bank -p npm -g
```
4. En el terminal, ejecutar los siguientes comandos para acceder a la carpeta del proyecto y crear una nueva libreria de clases y adicionarla a la aplicación actual.
```
cd Bank
nest g lib domain
```
> Cuando realice la pregunta de configuración, presionar Enter para aceptar el valor por defecto

5. En el terminal, ejecutar el siguiente comando para crear los archivos necesarios para el laboratorio.
```
nest g itf ICreditCard -p domain --flat --no-spec
nest g cl MoneyBack -p domain --flat --no-spec
nest g cl Titanium -p domain --flat --no-spec
nest g cl Platinum -p domain --flat --no-spec
```
5. Iniciar Visual Studio Code (VS Code) abriendo el folder de la solución como proyecto. En el proyecto Bank, si existe un archivo app.controller.spec.ts proceder a eliminarlo. 

6. En VS Code, en el proyecto Bank.Domain proceder a modificar el archivo el archivo icredit-card.interface.ts e introducir el siguiente código:
```TS
/**
 * Representa la interfaz de Tarjeta de Credito
 */
export interface ICreditCard {
  GetCardType(): string;
  GetCreditLimit(): number;
  GetAnnualCharge(): number;
}
```
7. En VS Code, en el proyecto Bank.Domain proceder a crear las implementaciones de a interfaz creada en el paso previo para eso modificamos los archivos los archivos:
> money-back.ts
```TS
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
```
> platinum.ts
```TS
import { ICreditCard } from './icredit-card.interface';

export class Platinum implements ICreditCard {
  public GetCardType(): string {
    return 'Platinum Plus';
  }
  public GetCreditLimit(): number {
    return 3500;
  }
  public GetAnnualCharge(): number {
    return 2000;
  }
}
```
> titanium.ts
```TS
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

```
8. En VS Code, luego en el proyecto Bank.Domain modificar el archivo domain.service.spec.ts e introducir el siguiente código:
```TS
import { ICreditCard } from './icredit-card.interface';
import { MoneyBack } from './money-back';
import { Platinum } from './platinum';
import { Titanium } from './titanium';

describe('GivenCreditTypeSelected_WhenRequestCreditCard_ThenNewValidCreditCard', () => {
  let crediCard: ICreditCard;

  beforeEach(async () => {
    const cardType = 'MoneyBack';
    if (cardType == 'MoneyBack') {
      crediCard = new MoneyBack();
    } else if (cardType == 'Titanium') {
      crediCard = new Titanium();
    } else if (cardType == 'Platinum') {
      crediCard = new Platinum();
    }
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
```
9. En el terminal, ahora necesitamos comprobar las pruebas contruidas y ejecutar los comandos:
```Bash
npm run test:cov
```
10. Si las pruebas se ejecutaron correctamente debera aparcer un resultado similar al siguiente:
```Bash
Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
```
11. Funciona pero ¿es correcta la implementación del código? ¿Qué problemas tiene esta implementación?
* Primero tenemos un problema de Alto Acoplamiento entre la clase de prueba y las clases productos (MoneyBack, Titanium y Platinum). Asi que cuando hay un cambio en una d elas clases todas las demàs deberan ser cambiadas.
* Segundo, si se adiciona un nuevo tipo de tarjeta de crédito, necesitamos hacer cambios en la lògica de creación que se encuentra en el metod de prueba, adicionando una nueva condición IF-ELSE lo cual no solo complica el desarrollo, sino también el proceso pruebas.
  
12. Para solucionar los problemas anteriores mencionados utilizaremos el patrón de diseño FABRICA, para lo cual en el terminal, ejecutar el siguiente comando
```Bash
nest g cl CreditCardFactory -p domain --flat --no-spec
```
13. En el VS Code, en el proyecto Bank.Domain proceder a modificar el archivo credit-card-factory.ts con el siguiente código:
```TS
import { ICreditCard } from "./icredit-card.interface";
import { MoneyBack } from "./money-back";
import { Platinum } from "./platinum";
import { Titanium } from "./titanium";

export class CreditCardFactory {
    /**
     * Metodo de Fabrica de Tarjetas de Crédito
     * @param cardType Tipo de Tarjeta de credito
     * @returns una nueva instancia de la interfaz ICreditCard
     */
    public static GetCreditCard(cardType: string): ICreditCard {
        let cardDetails: ICreditCard = null;
        if (cardType == "MoneyBack")
        {
            cardDetails = new MoneyBack();
        }
        else if (cardType == "Titanium")
        {
            cardDetails = new Titanium();
        }
        else if (cardType == "Platinum")
        {
            cardDetails = new Platinum();
        }
        return cardDetails;         
    }
}
```
14. En el VS Code, adicionalmente modificar la clase de pruebas domain.service.spec.ts, con el siguiente código:
```TS
import { CreditCardFactory } from './credit-card-factory';
import { ICreditCard } from './icredit-card.interface';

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
```
15. Al ejecutar nuevamente el paso 9 deberia seguir funcionando correctamente.

16. En el terminal, ejecutar el siguiente comando para generar el diagrama de clases respectivo
```Bash
tsuml2 --glob "./libs/**/*.ts" --outMermaidDsl "./class_diagram.md"
Add-Content -Path .\class_diagram.md -Value '```'
```

17. En el VS Code, modificar el archivo class_diagram.md y adicionar "```mermaid" al inicio del archivo

18. Con esto se aplicado el patrón de diseño FABRICA de la siguiente manera:
![image](https://github.com/UPT-FAING-EPIS/SI889_PDS/assets/10199939/bae74678-32e7-454f-96dc-bf4f357c676c)

> Pero con este patrón se ha solucionado parcialmente los problemas indicados en el punto 11, en especifico solo se ha reducido en cierto porcentaje el Alto Acoplamiento.


### PARTE II: Factory Method Design Pattern

![image](https://github.com/UPT-FAING-EPIS/SI889_PDS/assets/10199939/09109954-6f0f-4db3-8449-c82b4abcfa4d)

1. Utilizando el proyecto de la primera parte proceder a crear las clases necesarias, en el terminal, ejecutar el siguiente comando:
```Bash 
nest g cl CreditCardFactoryMethod -p domain --flat --no-spec
nest g cl MoneyBackFactoryMethod -p domain --flat --no-spec
nest g cl CreditCardFactoryMethod -p domain --flat --no-spec
```

2. En el VS Code, en el proyecto Bank.Domain modificar el archivo credit-card-factory-method.ts con el siguiente contenido 
```TS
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
```
3. En el VS Code, ahora proceder a crear las implementaciones de la clase abstracta anterior para cada producto, modificar los siguientes archivos en el proyecto Bank.Domain:
> money-back-factory-method.ts
```TS
import { CreditCardFactoryMethod } from './credit-card-factory-method';
import { ICreditCard } from './icredit-card.interface';
import { MoneyBack } from './money-back';

export class MoneyBackFactoryMethod extends CreditCardFactoryMethod {
  protected override MakeProduct(): ICreditCard {
    const product: ICreditCard = new MoneyBack();
    return product;
  }
}
```
> platinum-factory-method.ts
```TS
import { CreditCardFactoryMethod } from './credit-card-factory-method';
import { ICreditCard } from './icredit-card.interface';
import { Platinum } from './platinum';

export class PlatinumFactoryMethod extends CreditCardFactoryMethod {
  protected override MakeProduct(): ICreditCard {
    const product: ICreditCard = new Platinum();
    return product;
  }
}
```
> titanium-factory-method.ts
```TS
import { CreditCardFactoryMethod } from './credit-card-factory-method';
import { ICreditCard } from './icredit-card.interface';
import { Titanium } from './titanium';

export class TitaninumFactoryMethod extends CreditCardFactoryMethod {
  protected override MakeProduct(): ICreditCard {
    const product: ICreditCard = new Titanium();
    return product;
  }
}
```
4. En el VS Code, para probar esta implementacón, modificar el archivo de pruebas domain.service.spec.ts y adicionar los siguientes métodos:
```C#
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
```
5. Ejecutar nuevamente el paso 9 (Parte I) para lo cual se obtendra una respuesta similar a la siguiente:
```Bash
Test Suites: 1 passed, 1 total
Tests:       12 passed, 12 total
```
6. Finalmente podemos confirmar con este patròn un desacoplamiento de la clase que lo ejecuta, asimismo la reglas de creación ya no dependen de las clausula IF-ELSE, por lo que para crear un nuevo tipo de tarjeta solo será necesario crear una nueva clase basada en la clase abstracta de CreditCardFactoryMethod:

![image](https://github.com/UPT-FAING-EPIS/SI889_PDS/assets/10199939/bbad4ef3-4f18-4db3-85c0-c7f4f28e5ef0)

7. En el terminal, ejecutar el siguiente comando para generar el diagrama de clases respectivo
```Bash
tsuml2 --glob "./libs/**/*.ts" --outMermaidDsl "./class_diagram.md"
```

8. En el VS Code, modificar el archivo class_diagram.md y adicionar "```mermaid" al inicio del archivo y al final del archivo añadir '```'

9. En el terminal, ejecutar el siguiente comando para generar la documentación del proyecto, esta se creara en la carpeta documentation
```Bash
npx @compodoc/compodoc -p tsconfig.json -s
```
---
## Actividades Encargadas
1. Completar la documentación de todas las clases, metodos, propiedades y generar una automatizaciòn .github/workflows/publish_docs.yml (Github Workflow) utilizando compodoc y publicar el site de documentaciòn generado en Github Pages.
2. Generar una automatización de nombre .github/workflows/package_npm.yml (Github Workflow) que ejecute:
  * Pruebas unitarias y reporte de pruebas automatizadas
  * Realice el analisis con SonarCloud.
  * Contruya el paquete con nombre bank_domain_[apellido] a partir del proyecto Bank.Domain y lo publique como un Paquete de Github
3. Generar una automatización de nombre .github/workflows/release_version.yml (Github Workflow) que contruya la version (release) del paquete y publique en Github Releases.
