describe('OrangeHRM - Security Testing', () => {
    const baseUrl = 'https://opensource-demo.orangehrmlive.com';
    it('Verify application uses HTTPS', () => {
        expect(baseUrl).to.match(/^https:\/\//);
        cy.request(baseUrl).then((response) => {
            expect(response.status).to.be.oneOf([200, 301, 302]);
        });
    });
    it('Verify important security headers', () => {
        cy.request({
            url: '/web/index.php/auth/login',
            failOnStatusCode: false
        }).then((response) => {
            const headers = response.headers;
            const securityHeaders = [
                'strict-transport-security',
                'content-security-policy',
                'x-frame-options',
                'x-content-type-options',
                'referrer-policy'
            ];
            securityHeaders.forEach((header) => {
                expect(
                    headers,
                    `Missing security header: ${header}` 
                ).to.have.property(header);
            });
        });
    });
    it('Verify session cookie security attributes', () => {
        cy.request({
            url: '/web/index.php/auth/login',
            failOnStatusCode: false
        }).then((response) => {
            const cookies = response.headers['set-cookie'] || [];
            expect(cookies.length, 'Cookies should be present').to.be.greaterThan(0);
            const sessionCookies = cookies.filter(cookie =>
                /session|php|orangehrm/i.test(cookie)
            );
            expect(sessionCookies.length).to.be.greaterThan(0);
            sessionCookies.forEach(cookie => {
                expect(cookie).to.match(/httponly/i);
                expect(cookie).to.match(/secure/i);
                expect(cookie).to.match(/samesite/i);
            });
        });
    });
    it('Verify application rejects invalid credentials', () => {
        cy.visit('/web/index.php/auth/login');
        cy.get('input[name="username"]').type('InvalidUser123');
        cy.get('input[name="password"]').type('WrongPassword123');
        cy.get('button[type="submit"]').click();
        cy.url().should('include', '/auth/login');
        cy.get('body').should('contain.text', 'Invalid');
    });
    it('Verify login is protected against SQL Injection', () => {
        cy.visit('/web/index.php/auth/login');
        cy.get('input[name="username"]')
            .type("' OR '1'='1");
        cy.get('input[name="password"]')
            .type("' OR '1'='1");
        cy.get('button[type="submit"]').click();
        cy.url().should('include', '/auth/login');
        cy.get('body').should('contain.text', 'Invalid');
    });
    it('Verify login input does not execute XSS payloads', () => {
        let alertTriggered = false;
        cy.on('window:alert', () => {
            alertTriggered = true;
        });
        cy.visit('/web/index.php/auth/login');
        cy.get('input[name="username"]')
            .type('<script>alert(1)</script>');
        cy.get('input[name="password"]')
            .type('InvalidPassword123');
        cy.get('button[type="submit"]').click();
        cy.then(() => {
            expect(alertTriggered).to.equal(false);
        });
        cy.url().should('include', '/auth/login');
    });
    it('Verify Employee API rejects unauthenticated requests', () => {
        cy.request({
            method: 'GET',
            url: '/web/index.php/api/v2/pim/employees?limit=50&offset=0',
            failOnStatusCode: false,
            followRedirect: false
        }).then((response) => {
            expect(response.status).to.be.oneOf([
                401,
                403,
                302
            ]);
        });
    });
});
