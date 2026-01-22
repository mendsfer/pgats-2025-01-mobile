import { $ } from '@wdio/globals'

class LoginPage {
    get buttonAPISettings() {
        return $('android=new UiSelector().description("API Settings")');
    }

    get inputEmail() {
        return $('android=new UiSelector().className("android.widget.EditText").text("Email")');
    }

    get inputPassword() {
        return $('android=new UiSelector().className("android.widget.EditText").text("Password")');
    }

    get buttonLogin() {
        return $('android=new UiSelector().className("android.widget.Button").description("LOGIN")');
    }

    async openAPISettings() {
        await this.buttonAPISettings.click();
    }

    async doLogin(email, password) {
        await this.inputEmail.setValue(email);
        await this.inputPassword.setValue(password);
        await this.buttonLogin.click();
    }
}

export default new LoginPage();