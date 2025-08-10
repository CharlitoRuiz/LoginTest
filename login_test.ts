const login_data = require('../LoginTest/data/login.json');

Feature('login succesful');

Before(({ I }) => {
  I.amOnPage('/login')
})

Scenario('users correct credentials',  ({ I, login_page }) => {
  login_page.enterCredentials(login_data.username, login_data.password)
  I.see(login_data.expected)
});
