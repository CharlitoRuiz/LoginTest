const { I } = inject();

export = {

  // insert your locators and methods here
    fields :{
    txtUser: '#username',
    txtPass: '#password'
  },
  btnLogin: {css:'#login > button > i'},

  enterCredentials(username, password){
    I.fillField(this.fields.txtUser, username)
    I.fillField(this.fields.txtPass, password)
    I.saveScreenshot('form.png');
    I.click(this.btnLogin)
  }
}