export default class loginPage {
  inputDni() {
    return cy.get("#dni_usuario");
  }

  inputPassword() {
    return cy.get("#password");
  }

  buttonSubmitLogin() {
    return cy.get('button[class*="buttonLogin"]');
  }

  linkRegistrarse() {
    return cy.get('a[href="/register"]').contains("Registrarse");
  }
}
