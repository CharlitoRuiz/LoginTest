exports.config = {
  output: './output',
  helpers: {
    Playwright: {
      browser: 'chromium',
      url: 'https://the-internet.herokuapp.com',
      show: true
    }
  },
  include: {
    I: './steps_file',
    login_page: './pages/login_page.ts'
  },
  mocha: {
  reporterOptions: {
    reportDir: 'output',
    reportFilename: 'report',
    inlineAssets: true
  },
  reporter: 'mochawesome'
},
  bootstrap: null,
  timeout: null,
  teardown: null,
  hooks: [],
  gherkin: {
    features: './features/*.feature',
    steps: ['./step_definitions/steps.ts']
  },
  plugins: {
    screenshotOnFail: {
      enabled: true
    },
    retryFailedStep: {
      enabled: true
    },
    eachElement: {
      enabled: true
    },
    pauseOnFail: {}
  },
  stepTimeout: 0,
  stepTimeoutOverride: [{
      pattern: 'wait.*',
      timeout: 0
    },
    {
      pattern: 'amOnPage',
      timeout: 0
    }
  ],
  tests: './*_test.ts',
  name: 'LoginTest'
}