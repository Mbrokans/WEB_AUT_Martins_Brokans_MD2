import { BasePage } from "./BasePage";

  export class mainPage extends BasePage {
  static get url() {
    return "/#/";
  }
  static get makeAppoitment(){
    return cy.get('#btn-make-appointment')
  }
}