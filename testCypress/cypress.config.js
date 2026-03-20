const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://juliemr.github.io/protractor-demo/',  // default URL for cy.visit('/')
    viewportWidth: 1280,                                  // browser window size
    viewportHeight: 720,
    defaultCommandTimeout: 5000,   // how long cy.get() waits
    video: false,                 // record video during test run
    specPattern: [
      'spec.js',                // matches spec.js at root
      'cypress/e2e/**/*.cy.js'         // matches all .cy.js files in e2e/
    ], 
  }
})
