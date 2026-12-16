import { test, expect } from '@playwright/test';
test("Playwright locators", async ({ page }) => {
    await page.goto("https://sdetqa.vercel.app/pw-locators-demo-app.html ")

    // 1) getByRole() - Find by semantic role and accessible name
    /* Role locators include buttons, checkboxes, headings, links, lists, tables, 
         and many more    */

    // role link       
    const projectsLink = page.getByRole('link', { name: 'Projects' })
    await expect(projectsLink).toBeVisible()

    // role button
    const signInbtn = page.getByRole('button', { name: 'Sign In' })
    await expect(signInbtn).toBeVisible()
    await signInbtn.click()

    // role heading
    const titleHeading = page.getByRole('heading', { name: 'Welcome to the Dashboard' })
    await expect(titleHeading).toBeVisible()

    // role table
    const table = page.getByRole('table')
    // kiểm tra tiêu đề cột
    await expect(table.getByRole('columnheader')).toHaveText([/name/i, /status/i, /score/i, /action/i])


    // 2) getByText() - Match visible text content on the page
    // Use this locator to find non-interactive elements like div, span, p, etc. 
    // For interactive elements like button, a, input, etc. use role locators.
    const welcomeText = page.getByText('Welcome, John! 👋')   // Exact mathch / exact string
    await expect(welcomeText).toBeVisible()

    const latestbuildText = page.getByText('Latest Build')
    await expect(latestbuildText).toBeVisible()

    // 3) getByLabel() - Locate a form field using its label text
    // When to use: Ideal for form fields with visible labels.

    const firstnameLabel = page.getByLabel('First Name')
    await expect(firstnameLabel).toBeVisible()
    await firstnameLabel.fill('Phan')

    const lastnameLabel = page.getByLabel('Last Name')
    await expect(lastnameLabel).toBeVisible()
    await lastnameLabel.fill('Trang')

    const emailLabel = page.getByLabel('Email Address')
    await expect(emailLabel).toBeVisible()
    await emailLabel.fill("phantrang@gmail.com")

    const phoneLabel = page.getByLabel('Phone Number')
    await expect(phoneLabel).toBeVisible()
    await phoneLabel.fill("0888888888")

    const countryLabel = page.getByLabel('Country')
    await expect(countryLabel.getByRole('option')).toHaveText(['Select a country', 'India', 'United States', 'United Kingdom', 'Australia'])

    // 4) getByPlaceholder() - Locate an input by placeholder text
    // Best for inputs without a label but having a placeholder
    const searchPlaceholder = page.getByPlaceholder('Search tests...')
    await expect(searchPlaceholder).toBeVisible()
    await searchPlaceholder.click()
    await searchPlaceholder.fill("Hello")

    const namePlaceholder = page.getByPlaceholder('Enter your username')
    await expect(namePlaceholder).toBeVisible()
    await namePlaceholder.click()
    await namePlaceholder.fill("Nguyễn")

    // 5) getByAltText() - Locate an image by its alt attribute text
    //identifies images (and similar elements) based on the alt attribute.
    // Use this locator when your element supports alt text such as img and area elements.


    await expect(page.getByAltText('Playwright logo')).toBeVisible()
    await expect(page.getByAltText('Ant carrying food')).toBeVisible()
    await expect(page.getByAltText('Red apple fruit')).toBeVisible()
    await expect(page.getByAltText('Puppy on a boat')).toBeVisible()

    // 6) getByTitle() - Locate an element using its title attribute
    // When to use: When your element has a meaningful title attribute.
    await expect(page.getByTitle('Total test runs')).toBeVisible()
    await expect(page.getByTitle('Tests passed today')).toBeVisible()
    await expect(page.getByTitle('Tests failed today')).toBeVisible()
    await expect(page.getByTitle('Tests skipped today')).toBeVisible()

    // 7) getByTestId() - Locate elements using the data-testid attribute
    //Locate an element based on its data-testid attribute (other attributes can be configured)
    // When to use: When text or role-based locators are unstable or not suitable.

    const proPlanButton = page.getByTestId('add-to-cart-pro')
    await expect(proPlanButton).toBeVisible()
    await proPlanButton.click()


    const searchButton = page.getByTestId('search-button')
    await expect(searchButton).toBeVisible()
    await searchButton.click()

})

