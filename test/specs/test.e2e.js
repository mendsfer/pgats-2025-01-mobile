import { driver, expect } from '@wdio/globals'
import LoginPage from '../pageobjects/login.page.js'
import APISettingsPage from '../pageobjects/apiSettings.page.js'
import WelcomePage from '../pageobjects/welcome.page.js'
import CheckoutPage from '../pageobjects/checkout.page.js'
import CheckoutConfirmationPage from '../pageobjects/checkoutConfirmation.page.js'

describe('Checkout', () => {
    beforeEach(async () => {
        await LoginPage.openAPISettings();
        await APISettingsPage.changeAPIServerIP(process.env.API_SERVER)
    })

    it('should do checkout when using valid credentials', async () => {
        await LoginPage.doLogin('john@example.com', 'password123');
        await WelcomePage.GoToCheckout();
        await CheckoutPage.doCheckout(1, 'Laptop $999.99', 'Credit Card');

        expect(await CheckoutConfirmationPage.getCheckoutConfirmationInfo()).toEqual({
            isCheckoutMessageDisplayed: true,
            paymentMethod: 'Credit Card',
            subtotal: '999.99',
            discount: '0.00',
            total: '999.99',
            status: 'Completed'
        });
    })
})