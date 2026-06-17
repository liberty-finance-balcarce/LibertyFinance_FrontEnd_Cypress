import loginPage from "../../page/Login/loginPage";
import homePage from "../../page/Home/homePage";

const BASE_URL = "http://localhost:5173/";

describe("Login - Inicio de sesión", () => {
  const login = new loginPage();
  const home = new homePage();

  it("Ingreso de credenciales e  inicio de sesión", () => {
    cy.visit(BASE_URL + "login");
    cy.wait(400);
    login.inputDni().should("be.visible").clear().type("88899977");
    cy.wait(400);
    login.inputPassword().should("be.visible").clear().type("Pass1234*");
    cy.wait(400);
    login.buttonSubmitLogin().click();
    cy.wait(400);
    home.buttonPerfilLink().click();
  });
});
