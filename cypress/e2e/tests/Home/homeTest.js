/**

 * Suite= conjunto de pruebas
 * Suite = describe
 * Describe = agrupa pruebas

 * Test= prueba individual
 * Test = it
 * It = define una prueba

 */

import homePage from "../../page/Home/homePage";

const BASE_URL = "http://localhost:5173";

describe("Home - Botones interactivos", () => {
  const home = new homePage();

  it("Interacciones en la página principal", () => {
    cy.visit(BASE_URL + "/contactenos");
    cy.wait(400);
    home.logoLink().click();
    cy.wait(400);
    home.buttonNuestroEquipoLink().click();
    cy.wait(400);
    home.buttonContactenosLink().click();
    cy.wait(400);
    home.buttonLoginLink().click();
    cy.wait(400);
    home.buttonRegistrarseLink().click();
    cy.wait(400);
    home.buttonHomeLink().click();
    cy.wait(400);
    home.buttonFooterTerminosYCondiciones().click();
    cy.wait(400);
    home.buttonFooterDescargoDeResponsabilidad().click();
    cy.wait(400);
    home.buttonFooterDerechosReservados().click();
    cy.wait(400);
    home.buttonFooterFAQ().click();
    cy.wait(400);
    home.buttonFAQSobrePlataforma().click();
    cy.wait(400);
    home.buttonFAQSobrePlataforma().click();
    cy.wait(400);
    home.buttonFAQSobreRegistro().click();
    cy.wait(400);
    home.buttonFAQSobreRegistro().click();
    cy.wait(400);
    home.buttonFAQSobreNiveles().click();
    cy.wait(400);
    home.buttonFAQSobreNiveles().click();
    cy.wait(400);
    home.buttonFAQSobreInversiones().click();
    cy.wait(400);
    home.buttonFAQSobreInversiones().click();
    cy.wait(400);
    home.buttonFAQSobreTest().click();
    cy.wait(400);
    home.buttonFAQSobreTest().click();
    cy.wait(400);
  });
});
