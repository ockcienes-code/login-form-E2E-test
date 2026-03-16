/// <reference types="cypress" />

describe("Login Form Testleri", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173/");
  });

  it("Tüm bilgiler doğru ve terms işaretlendi → submit", () => {
    cy.get('input[name="email"]').type("enestest@gmail.com"); 
    cy.get('input[name="password"]').type("123Asd*/"); 
    cy.get('input[name="terms"]').check();

    cy.get("button[type='submit']").should("not.be.disabled"); 
    cy.get("button[type='submit']").click();

    cy.url().should("include", "/success");  
    cy.contains("Başarılı!").should("be.visible");
  });

  it("Email yanlış, password doğru, terms işaretlendi", () => {
    cy.get('input[name="email"]').type("enes@");      
    cy.get('input[name="password"]').type("123Asd*/");    
    cy.get('input[name="terms"]').check();            

    cy.get("button[type='submit']").should("be.disabled"); 
    cy.get("p").should("have.length", 1);      
    cy.contains("Please enter a valid email address.").should("be.visible");  
  });

  it("Email ve password yanlış, terms işaretlendi", () => {
    cy.get('input[name="email"]').type("enes@ma"); 
    cy.get('input[name="password"]').type("12345"); 
    cy.get('input[name="terms"]').check();

    cy.get("button[type='submit']").should("be.disabled"); 
    cy.get("p").should("have.length", 2);               
    cy.contains("Please enter a valid email address.").should("be.visible");
    cy.contains("Please enter at least 8 characters, using both uppercase and lowercase letters and symbols.").should("be.visible");
  });

  it("Email ve password doğru ama terms işaretlenmedi", () => {
    cy.get('input[name="email"]').type("enestest@gmail.com"); 
    cy.get('input[name="password"]').type("123Asd*/"); 
    cy.get("button[type='submit']").should("be.disabled");
    cy.get('input[name="terms"]').check();
    cy.get('input[name="terms"]').uncheck(); 
    cy.get("p").should("have.length", 1);               
    cy.contains("Please check the term of service box.").should("be.visible");
  });
});