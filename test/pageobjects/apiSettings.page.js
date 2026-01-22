import { $ } from '@wdio/globals';

class APISettingsPage {
    get fieldIP () {
        return $('//android.widget.TextView[@text="Base URL:"]/following-sibling::android.widget.EditText');
    }

    get buttonSave () {
        return $('~Save');
    }

    async changeAPIServerIP(ip) {
        await this.fieldIP.clearValue();
        await this.fieldIP.setValue(ip);
        await this.buttonSave.click();
    }
}

export default new APISettingsPage();
