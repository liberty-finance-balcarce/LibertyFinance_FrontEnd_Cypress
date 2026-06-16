export default class registerPage {
  inputNombre() {
    return cy.get("#nombre");
  }

  inputApellido() {
    return cy.get("#apellido");
  }

  inputMail() {
    return cy.get("#mail");
  }

  inputContraseña() {
    return cy.get("#contraseña");
  }

  inputCodArea() {
    return cy.get('input[class*="codArea"]');
  }

  inputTelefono() {
    return cy.get('input[class*="telNumber"]');
  }

  inputFechaNacimiento() {
    return cy.get("#fecha_nacimiento");
  }

  inputDni() {
    return cy.get("#dni");
  }

  selectProvincia() {
    return cy.get("#provincia");
  }

  inputLocalidad() {
    return cy.get("#localidad");
  }

  checkTerminos() {
    return cy.get("#terminos");
  }

  buttonMostrarOcultarContraseña() {
    return cy.get('button[class*="btnPassword"]');
  }

  buttonCrearCuenta() {
    return cy.get('button[class*="btnSubmit"]');
  }

  buttonVolver() {
    return cy.get('button[class*="btnVolver"]');
  }
}
