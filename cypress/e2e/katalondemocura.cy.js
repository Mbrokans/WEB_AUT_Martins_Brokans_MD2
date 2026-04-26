import { AppointmentPage } from "../pageObjects/appointmentPage";
import { LoginPage } from "../pageObjects/loginPage";
import { mainPage } from "../pageObjects/mainPage";

describe('Katalon medicine scenarios', () => {
    beforeEach(() => {
    mainPage.visit();
    });
    it('Scenario 1 - Make an Appointment', () => {
      mainPage.makeAppoitment.click();
      LoginPage.userNameField.type('John Doe');
      LoginPage.passwordField.type('ThisIsNotAPassword')
      LoginPage.loginBotton.click();

      AppointmentPage.facilityBotton.select('Seoul CURA Healthcare Center');
      AppointmentPage.checkbox.click();
      AppointmentPage.selectMadicaid.click();
      AppointmentPage.monthBotton.click();
      AppointmentPage.date.should('be.visible').contains(30).click();
      AppointmentPage.addComment.click();
      AppointmentPage.addComment.type('CURA Healthcare Service')
      AppointmentPage.bookAppointment.click();
    });
    it('Scenario 2 - Appointment history empty', ()=>{
      mainPage.makeAppoitment.click();
      LoginPage.userNameField.type('John Doe');
      LoginPage.passwordField.type('ThisIsNotAPassword')
      LoginPage.loginBotton.click();

      AppointmentPage.clickMenu.click();
      AppointmentPage.sideBar.should('have.class','active')
      cy.contains('.sidebar-nav li a','History').click();
      cy.contains('No appointment.').should('be.visible')
    });
});