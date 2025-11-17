/// <reference types="cypress" />

describe('Template Routes', () => {
  const routes = [
    '/',
    '/about'
  ]

  routes.forEach((route) => {
    it(`should load ${route} without errors`, () => {
      cy.visit(route, {
        failOnStatusCode: true,
        onBeforeLoad(win) {
          // Track console errors
          cy.stub(win.console, 'error').as('consoleError')
        }
      })

      // Wait for page to load
      cy.get('body').should('be.visible')

      // Check for main content (all pages should have some content)
      cy.get('body').should('not.be.empty')

      // Verify page loaded without critical console errors
      cy.get('@consoleError').should((stub: any) => {
        const calls = stub.getCalls()
        const criticalErrors = calls.filter((call: any) => {
          const message = call.args[0]?.toString() || ''
          // Filter out known non-critical warnings
          return !message.includes('Download the React DevTools') &&
                 !message.includes('DevTools') &&
                 !message.includes('Warning: ')
        })
        expect(criticalErrors.length).to.equal(0)
      })

      // Take a screenshot for visual reference
      cy.screenshot(`route-${route.replace(/\//g, '-')}`, { capture: 'viewport' })
    })
  })

  it('should have working navigation from home page', () => {
    cy.visit('/')

    // Check that link to about page exists
    cy.contains('View About Page').should('be.visible')

    // Check header is present
    cy.contains('Next.js AI Template').should('be.visible')
  })

  it('should have working back button on about page', () => {
    cy.visit('/about')
    cy.contains('Back to Home').should('be.visible')
  })
})
