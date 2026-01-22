import { $ } from '@wdio/globals';

class CheckoutConfirmationPage {

    get checkoutMessage() {
        return $('android=new UiSelector().text("Checkout Successful!")');
    }

    get paymentMethodLabel() {
        return $('//android.widget.TextView[@text="Payment Method:"]/following-sibling::android.widget.TextView');
    }

    get subtotalLabel() {
        return $('//android.widget.TextView[@text="Subtotal:"]/following-sibling::android.widget.TextView');
    }

    get discountLabel() {
        return $('//android.widget.TextView[@text="Discount:"]/following-sibling::android.widget.TextView');
    }

    get totalLabel() {
        return $('//android.widget.TextView[@text="Total:"]/following-sibling::android.widget.TextView');
    }

    get statusLabel() {
        return $('//android.widget.TextView[@text="Status:"]/following-sibling::android.widget.TextView');
    }

    async getCheckoutConfirmationInfo() {
        return {
            isCheckoutMessageDisplayed: await this.checkoutMessage.isDisplayed(),
            paymentMethod: await this.paymentMethodLabel.getText(),
            subtotal: await this.subtotalLabel.getText(),
            discount: await this.discountLabel.getText(),
            total: await this.totalLabel.getText(),
            status: await this.statusLabel.getText()
        };
    }
}

export default new CheckoutConfirmationPage();