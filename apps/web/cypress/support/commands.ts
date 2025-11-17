/// <reference types="cypress" />

// Custom Cypress commands

Cypress.Commands.add('visitAndCheckNoErrors', (url: string) => {
  cy.visit(url, {
    onBeforeLoad(win) {
      // Spy on console.error to catch React errors
      cy.spy(win.console, 'error').as('consoleError')
    }
  })

  // Check that the page loaded successfully
  cy.get('body').should('exist')

  // Verify no console errors (excluding known warnings)
  cy.get('@consoleError').should((stub: any) => {
    const calls = stub.getCalls()
    const errors = calls.filter((call: any) => {
      const message = call.args[0]?.toString() || ''
      // Filter out known Next.js warnings
      return !message.includes('Download the React DevTools')
    })
    expect(errors).to.have.length(0)
  })
})

declare global {
  namespace Cypress {
    interface Chainable {
      visitAndCheckNoErrors(url: string): Chainable<void>
    }
  }
}

export {}
