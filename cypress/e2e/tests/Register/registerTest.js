import registerPage from "../../page/Register/registerPage";
import loginPage from "../../page/Login/loginPage";
import homePage from "../../page/Home/homePage";

const BASE_URL = "http://localhost:5173/";

describe("Registro - Creación de cuenta", () => {
  const register = new registerPage();
  const login = new loginPage();
  const home = new homePage();

  it("Ingreso de datos para crear cuenta", () => {
    cy.visit(BASE_URL);
    cy.wait(400);
    home.buttonLoginLink().click();
    cy.wait(400);
    login.linkRegistrarse().click();
    cy.wait(400);
    register.inputNombre().should("be.visible").clear().type("Jorge Anibal");
    cy.wait(400);
    register.inputApellido().should("be.visible").clear().type("Sardón");
    cy.wait(400);
    register.inputMail().should("be.visible").clear().type("elmejorQAA@gmail.com");
    cy.wait(400);
    register.inputContraseña().should("be.visible").clear().type("Pass1234*");
    cy.wait(400);
    register.buttonMostrarOcultarContraseña().click();
    cy.wait(400);
    register.buttonMostrarOcultarContraseña().click();
    cy.wait(400);
    register.buttonMostrarOcultarContraseña().click();
    cy.wait(400);
    register.inputCodArea().should("be.visible").clear().type("2266");
    cy.wait(400);
    register.inputTelefono().should("be.visible").clear().type("531109");
    cy.wait(400);
    register.inputFechaNacimiento().should("be.visible").clear().type("1982-04-25");
    cy.wait(400);
    register.inputDni().should("be.visible").clear().type("88899977");
    cy.wait(400);
    register.selectProvincia().should("be.visible").select("Buenos Aires");
    cy.wait(400);
    register.inputLocalidad().should("be.visible").clear().type("Tandil");
    cy.wait(400);
    register.checkTerminos().should("not.be.checked").check();
    cy.wait(400);
    register.checkTerminos().should("be.checked").uncheck();
    cy.wait(400);
    register.checkTerminos().should("not.be.checked").check();
    cy.wait(400);
    register.buttonCrearCuenta().should("not.be.disabled").click();
  });
});
