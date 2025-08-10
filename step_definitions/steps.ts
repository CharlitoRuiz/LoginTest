const { I, login_page } = inject();
const loginData = require('../data/login.json');

Given('I am on the login page', () => {
  I.amOnPage('/login');
  I.saveScreenshot('startpage.png');
});

When('I enter username {string} and password {string}', (username, password) => {
  login_page.enterCredentials(username, password);
});

Then('I should see the message {string}', (expectedMessage) => {
  I.saveScreenshot('result.png');
  I.see(expectedMessage);
});
