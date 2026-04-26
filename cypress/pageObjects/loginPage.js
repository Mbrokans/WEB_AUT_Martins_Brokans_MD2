import { BasePage } from "./basePage";

export class LoginPage extends BasePage{
    static get url(){
        return "/profile.php#login";
    }
    static get loginBotton(){
        return cy.get('#btn-login');
    }
    static get userNameField(){
        return cy.get('#txt-username')
    }
     static get passwordField(){
        return cy.get('#txt-password')
    }
}