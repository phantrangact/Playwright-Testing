import { test, expect } from '@playwright/test';
test("Verify Playwright Locators on HTML Page", async ({ page }) => {
    await page.goto("https://sdetqa.vercel.app/pw-locators-practice-app");

    // 1. page.getByRole() to locate by explicit and implicit accessibility attributes.

    await expect(page.getByRole('button', { name: 'Primary Action' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Toggle Button' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Div with button role' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Submit Form' })).toBeVisible()
    await expect(page.getByRole("textbox", { name: 'username' })).toBeVisible()
    await expect(page.getByRole("checkbox", { name: ' Accept terms' })).toBeEditable()

    // await page.getByRole("link", {name: 'Home'}).click() // This is matching with multiple elements.
    await page.getByRole("link", { name: 'Home' }).first().click()
    await page.getByRole("link", { name: 'Products' }).first().click()
    await page.getByRole("link", { name: 'Contact' }).first().click()

    // 2. page.getByText() to locate by text content (non interactive element)

    await expect(page.getByText('This paragraph contains some important text that you might want to locate.')).toBeVisible()
    await expect(page.getByText('important', { exact: true })).toBeVisible()
    await expect(page.getByText('colored text', { exact: true })).toBeVisible()
    await expect(page.getByText('Another paragraph with colored text for demonstration.')).toBeVisible()
    await expect(page.getByText('List item 1', { exact: true })).toBeVisible()
    await expect(page.getByText('List item 2 with link')).toBeVisible()
    await expect(page.getByText('Special: Unique text identifier')).toBeVisible()
    await expect(page.getByText('Click the button above to submit your information.')).toBeVisible()

    // 3. page.getByLabel() to locate form fields by their associated label text

    await page.getByLabel('Email Address:').fill("abc@gmail.com");
    await page.getByLabel('password').fill("testing");
    await page.getByLabel('Your Age:').fill("20");
    await page.getByLabel(' Standard').check();
    await page.getByLabel(' Express').check();

    // 4. page.getByPlaceholder() to locate inputs by their placeholder text

    await page.getByPlaceholder('Enter your full name').fill('Nguyen Thu Trang')
    await page.getByPlaceholder('Phone number').fill('090-123-4567')
    await page.getByPlaceholder('Type your message here...').fill('Hello')
    await page.getByPlaceholder('Search products...').fill('Product ABC')

    // 5. page.getByAltText() to locate images by their alt attribute

    await expect(page.getByAltText('logo image')).toBeVisible()

    // 6. page.getByTitle() to locate elements by their title attribute

    await expect(page.getByTitle('Home page link')).toBeVisible()
    await expect(page.getByTitle('HyperText Markup Language')).toHaveText('HTML')
    await expect(page.getByTitle('Tooltip text')).toBeVisible()
    await page.getByTitle('Click to save your changes').click()

    // 7. page.getByTestId() to locate elements by their data-testid attribute

    await expect(page.getByTestId('profile-name')).toHaveText('John Doe')
    await expect(page.getByTestId('product-card-1')).toContainText('Product A')
    await expect(page.getByTestId('product-card-2')).toContainText('Product B')
    await page.getByTestId('edit-profile-btn').click()
    await page.getByTestId('nav-products').click()
    await page.getByTestId('footer-button').click()

}
)