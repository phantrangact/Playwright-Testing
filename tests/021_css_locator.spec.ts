/*
Types of CSS Locators
-------------------------------------------
1) Absolute CSS Locator  (Not commonly used)
2) Relative CSS Locator  (Most commonly used)

Absolute CSS (Never prefer):
html > body > div:nth-of-type(4) > div > div > div:nth-of-type(3) > form > input[id="small-searchterms"]
Common CSS Selector Patterns
-------------------------------------------
In Playwright Syntax:
page.locator("css_selector")
- Khi nào nên dùng: 
+ Dev tự code bằng <div>/<span> thuần (không có role, không có <label>, không có data-testid)-> không dùng Built-in Locators (getByRole, getByLabel) được
+ Thao tác với các phần tử không có ngữ nghĩa (non-semantic): icon SVG, mũi tên dropdown, nút đóng hình dấu × không có text hay aria-label.
+ Truy vấn theo cấu trúc DOM phức tạp: Khi cần định vị một phần tử dựa vào mối quan hệ với phần tử khác 
(ví dụ: tìm thẻ cha, thẻ anh/em liền kề) hoặc lọc theo các thuộc tính HTML đặc thù như href, src, data-*, value.
- Khuyến khích built-in locator, sau đó thì xpath, css ngắn nma chậm hơn, không flexible bằng, khó đọc hơn xpath

-------------------------------------------
*/
import { test, expect } from '@playwright/test';
// The describe block groups all login tests together

test.describe('CSS Locators', () => {

    const URL = "https://demowebshop.tricentis.com/"
    test.beforeEach(async ({ page }) => {
        await page.goto(URL);
    })

    test.afterEach(async ({ page }) => {
        await page.close()
    })


    test('1. CSS with ID', async ({ page }) => {
        //await page.goto(URL);

        // tag with id    or   id
        //const searchbox_with_id= page.locator("input#small-searchterms")
        const searchbox_with_id = page.locator("#small-searchterms") // id dùng #
        await searchbox_with_id.fill("14.1-inch Laptop")
        await page.locator('[value="Search"]').click() // CSS Attribute
        //  await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")
        await expect(page.locator("h2.product-title")).toHaveText("14.1-inch Laptop")


    })


    test('2. CSS with Class', async ({ page }) => {
        //await page.goto(URL);

        const searchbox_with_class = page.locator(".search-box-text") // class dùng .

        await searchbox_with_class.fill("14.1-inch Laptop")
        await page.locator('[value="Search"]').click() // clicking on Search button  used 'Tag'

        //  await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")
        await expect(page.locator("h2.product-title a")).toHaveText("14.1-inch Laptop")

    })


    test('3. CSS with Attribute', async ({ page }) => {
        //await page.goto(URL);

        // single attribute :   [name="q"]  Tìm phần tử có 1 thuộc tính khớp chính xác.
        // multiple attributes:   //[name="q"][value="Search store"] Kết hợp nhiều điều kiện AND

        const searchbox_with_attr = page.locator('[value="Search store"]') // CSS Attribute

        await searchbox_with_attr.fill("14.1-inch Laptop")
        await page.locator('[value="Search"]').click()
        await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")

    })

    test('4. CSS with Class+Attribute', async ({ page }) => {
        //await page.goto(URL);

        const searchbox = page.locator('.search-box-text[name="q"]') // CSS Attribute + class

        await searchbox.fill("14.1-inch Laptop")
        await page.locator('[value="Search"]').click()
        await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")

    })

    // [attribute*='partial']  -> Selects elements where attribute contains a partial value.

    test('5. Contians usig "*" ', async ({ page }) => {
        //await page.goto(URL);

        const searchbox = page.locator('[id*="searchterms"]')  // thuộc tính id chứa chuỗi "searchterms" ở bất kỳ vị trí nào (đầu, giữa, hoặc cuối)
        await searchbox.fill("14.1-inch Laptop")
        await page.locator('[value="Search"]').click() // clicking on Search button  used 'Tag'
        await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")
    })


    //  [attribute^='start']  -> Selects elements where attribute starts with a value. 
    test('6. Starts With usig ^', async ({ page }) => {
        //await page.goto(URL);

        const searchbox = page.locator('[id^="small"]')  // Tìm phần tử có thuộc tính id bắt đầu bằng chữ "small" (ví dụ: id="small-searchterms")
        await searchbox.fill("14.1-inch Laptop")
        await page.locator('[value="Search"]').click() // clicking on Search button  used 'Tag'
        await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")
    })


    //  [attribute$='end']   -> Selects elements where attribute ends with a value.

    test('7. Ends With usig $', async ({ page }) => {

        const searchbox = page.locator('[id$="terms"]')  //id value ends with 'terms'
        await searchbox.fill("14.1-inch Laptop")
        await page.locator('[value="Search"]').click()
        await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")
    })


    //Child Selector (parent > child)
    // Element is a direct child

    test('8. Child selector using > ', async ({ page }) => {
        const searchbox = page.locator('form>input').nth(0) //  Tìm tất cả các thẻ <input> là con trực tiếp của thẻ <form> (đúng 1 cấp).
        await searchbox.fill("14.1-inch Laptop")
        await page.locator('[value="Search"]').click()
        await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")
    })


    test('9. Descendant Selector using SPACE ', async ({ page }) => {
        const searchbox = page.locator('form input').nth(0)  //Tìm tất cả các thẻ <input> nằm bên trong thẻ <form>, không quan trọng nó là con trực tiếp hay cháu/chắt (dù có bị bọc qua 1 hay nhiều thẻ <div>, <span> ở giữa thì vẫn tìm thấy).
        await searchbox.fill("14.1-inch Laptop")
        await page.locator('[value="Search"]').click() // clicking on Search button  used 'Tag'
        await expect(page.locator("h2[class='product-title'] a")).toHaveText("14.1-inch Laptop")
    })

    // Trong thực tế, Descendant Selector (dấu cách) thường được ưu tiên hơn > vì không bị gãy khi Dev chỉnh sửa cấu trúc thẻ <div> bọc ngoài
});