describe("saucedemo_login_test", () => {
    it("Should login with valid credentials", () =>{
        cy.visit("https://www.saucedemo.com/"); // website link
        cy.wait(500); // .5 seconds wait
        cy.get(`[data-test="username"]`).type('standard_user'); // username
        cy.wait(500); // .5 seconds wait
        cy.get(`[data-test="password"]`).type('secret_sauce'); // password
        cy.wait(500); // .5 seconds wait
        cy.get(`[data-test="login-button"]`).click(); // login button click
        cy.wait(500); // .5 seconds wait
        
        //add to cart 
        cy.get(`[data-test="add-to-cart-sauce-labs-backpack"]`).click(); //Sauce Labs Backpack
        cy.wait(250);
        cy.get(`[data-test="add-to-cart-sauce-labs-bike-light"]`).click(); //Sauce Labs Bike Light
        cy.wait(250);
        cy.get(`[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]`).click(); //Sauce Labs Bolt T-Shirt
        cy.wait(250);
        cy.get(`[data-test="add-to-cart-sauce-labs-fleece-jacket"]`).click(); //Sauce Labs Fleece Jacket
        cy.wait(250);
        cy.get(`[data-test="add-to-cart-sauce-labs-onesie"]`).click(); //Sauce Labs Onesie
        cy.wait(250);
        cy.get(`[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]`).click(); //Test.allTheThings() T-Shirt (Red)
        cy.wait(250);

        // checkout
        cy.get(`[data-test="shopping-cart-link"]`).click(); 

        //cart checkout
        cy.get(`[data-test="checkout"]`).click();
        
        
        //Checkout: Your Information
        cy.get(`[data-test="firstName"]`).type('Subhendu'); // Firstname
        cy.get(`[data-test="lastName"]`).type('Utsa'); // lastname
        cy.get(`[data-test="postalCode"]`).type('1212') //zipCode

        //checkout confirm
        // cy.get(`[data-test="checkout"]`).click(); // Checkout button click vul
        cy.get('[data-test="continue"]').click();

        //Finish
        cy.get('[data-test="finish"]').click();
        
        //BacktoHome button
        cy.get('[data-test="back-to-products"]').click();
        
        //logout Process
        cy.get('#react-burger-menu-btn').click(); // humbrger menu Click
        cy.wait(500); // .5 seconds wait
        cy.get(`[data-test="logout-sidebar-link"]`).click(); // logout click
        cy.wait(250);


        

        



        

    });
});