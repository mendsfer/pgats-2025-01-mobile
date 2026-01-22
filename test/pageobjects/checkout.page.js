import { $ } from '@wdio/globals';

class CheckoutPage {
    get comboProduct() {
        return $('//android.widget.TextView[@text="Product:"]/following-sibling::android.widget.Spinner');
    }

    selectProductOption(productName) {
        return $('android=new UiSelector().textStartsWith("' + productName + '")');
    }

    get fieldQuantity() {
        return $('//android.widget.TextView[@text="Quantity:"]/following-sibling::android.widget.EditText');
    }

    get comboPaymentMethod() {
        return $('//android.widget.TextView[@text="Payment Method:"]/following-sibling::android.widget.Spinner');
    }

    selectPaymentMethodOption(paymentMethod) {
        return $('android=new UiSelector().text("' + paymentMethod + '")');
    }

    get buttonCheckout() {
        return $('~CHECKOUT');
    }

    async doCheckout(quantity, productName, paymentMethod) {
        await this.comboProduct.click();
        await this.selectProductOption(productName).click();
        await this.fieldQuantity.setValue(quantity);
        await this.comboPaymentMethod.click();
        await this.selectPaymentMethodOption(paymentMethod).click();
        await this.buttonCheckout.click();
    }
}

export default new CheckoutPage();


// Laptop $999.99 (50) Credit Card