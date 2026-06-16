export default class homePage {
  logoLink() {
    return cy.get('img[alt="Logo Liberty Finance"]');
  }

  buttonHomeLink() {
    return cy.get('a[href="/"]').contains("Home");
  }

  buttonNuestroEquipoLink() {
    return cy.get('a[href="/nuestro-equipo"]').contains("Nuestro Equipo");
  }

  buttonContactenosLink() {
    return cy.get('a[href="/contactenos"]').contains("Contactenos");
  }

  buttonLoginLink() {
    return cy.get('a[href="/login"]').contains("Login");
  }

  buttonPerfilLink() {
    return cy.get('a[href="/dashboard"]');
  }

  buttonRegistrarseLink() {
    return cy.get('a[href="/register"]').contains("Registrarse");
  }

  buttonFooterTerminosYCondiciones() {
    return cy
      .get('footer a[href="/terminos-y-condiciones"]')
      .contains("Términos y condiciones");
  }

  buttonFooterDescargoDeResponsabilidad() {
    return cy
      .get('footer a[href="/descargo-de-responsabilidad"]')
      .contains("Descargo de responsabilidad");
  }

  buttonFooterDerechosReservados() {
    return cy
      .get('footer a[href="/derechos-reservados"]')
      .contains("Derechos reservados");
  }

  buttonFooterFAQ() {
    return cy.get('footer a[href="/faq"]').contains("FAQ");
  }

  buttonFAQSobrePlataforma() {
    return cy.get(":nth-child(2) > summary");
  }

  buttonFAQSobreRegistro() {
    return cy.get(":nth-child(3) > summary");
  }

  buttonFAQSobreNiveles() {
    return cy.get(":nth-child(4) > summary");
  }

  buttonFAQSobreInversiones() {
    return cy.get(":nth-child(5) > summary");
  }

  buttonFAQSobreTest() {
    return cy.get(":nth-child(6) > summary");
  }

  buttonModalTest() {
    return cy.get('button[class*="buttonTest"]');
  }

  testButtonSiguiente() {
    return cy.get('button[class*="btnNav"]').contains("Siguiente");
  }

  testButtonAnterior() {
    return cy.get('button[class*="btnNav"]').contains("Anterior");
  }

  testButtonVerResultados() {
    return cy.get('button[class*="btnFinish"]').contains("Ver Resultados");
  }

  buttonCloseModal() {
    return cy.get('button[class*="botonCerrar"]').contains("Cerrar");
  }

  testOptionA() {
    return cy.get('div[class*="optionsGrid"] button:nth-child(1)');
  }

  testOptionB() {
    return cy.get('div[class*="optionsGrid"] button:nth-child(2)');
  }

  testOptionC() {
    return cy.get('div[class*="optionsGrid"] button:nth-child(3)');
  }

  testOptionD() {
    return cy.get('div[class*="optionsGrid"] button:nth-child(4)');
  }
}
