import { BasePage } from "./basePage";

export class AppointmentPage extends BasePage{
    static get url() {
        return '/#appointment';
    }
    static get facilityBotton() {
        return cy.get('#combo_facility')
    }
    static get checkbox() {
        return cy.get('#chk_hospotal_readmission')
    }
    static get selectMadicaid() {
        return cy.get('#radio_program_medicare')
    }
    static get monthBotton() {
        return cy.get('#txt_visit_date')
    }
    static get date() {
        return cy.get('.datepicker-days .day:not(.old):not(.new)')
    }
    static get addComment(){
        return cy.get('#txt_comment')
    }
    static get bookAppointment(){
        return cy.get('#btn-book-appointment')
    }
    static get clickMenu(){
        return cy.get('#menu-toggle')
    }
    static get sideBar(){
        return cy.get('#sidebar-wrapper');
    }
    static get clickHistory(){
        return cy.get('.sidebar-nav li a', 'History')
    }
}