import { test, expect } from '@playwright/test'

test.describe("Login Functionality", () => {

    test("valid credentials", async ({ page }) => {

        await page.goto("https://www.saucedemo.com/");
        await page.locator("#user-name").fill("standard_user");
        await page.locator("#password").fill("secret_sauce");
        await page.locator("#login-button").click();
        await page.waitForSelector(".title")
        await expect(page.locator(".title")).toHaveText("Products");

    })
    test("Invalid credentials", async ({ page }) => {

        await page.goto("https://www.saucedemo.com/");
        await page.locator("#user-name").fill("standard_user1");
        await page.locator("#password").fill("secret_sauce");
        await page.locator("#login-button").click();
        await page.waitForSelector("h3[data-test='error']")
        await expect(page.locator("h3[data-test='error']")).toContainText("do not match");

    })
})

test.describe("Product Page Functionality", () => {

    test("add product to cart", async ({ page }) => {

        await page.goto("https://www.saucedemo.com/");
        await page.locator("#user-name").fill("standard_user");
        await page.locator("#password").fill("secret_sauce");
        await page.locator("#login-button").click();
        await page.waitForSelector(".title")
        await expect(page.locator(".title")).toHaveText("Products");
        await page.locator("#add-to-cart-sauce-labs-backpack").click();

    })
})

test.describe("Cart Page Functionality", () => {

    test("Validate Cart Page", async ({ page }) => {
        await page.goto("https://www.saucedemo.com/");
        await page.locator("#user-name").fill("standard_user");
        await page.locator("#password").fill("secret_sauce");
        await page.locator("#login-button").click();
        await page.waitForSelector(".title")
        await expect(page.locator(".title")).toHaveText("Products");
        await page.locator("#add-to-cart-sauce-labs-backpack").click();
        await page.locator(".shopping_cart_link").click();
        await page.waitForSelector(".title");
        await expect(page.locator(".title")).toHaveText("Your Cart");

    })
    test("Validate Checkout Text", async ({ page }) => {
        
            await page.goto("https://www.saucedemo.com/");
            await page.locator("#user-name").fill("standard_user");
            await page.locator("#password").fill("secret_sauce");
            await page.locator("#login-button").click();
            await page.waitForSelector(".title")
            await expect(page.locator(".title")).toHaveText("Products");
            await page.locator("#add-to-cart-sauce-labs-backpack").click();
            await page.locator(".shopping_cart_link").click();
            await page.waitForSelector("#checkout");
            await expect(page.locator("#checkout")).toHaveText("Checkout");

        })
    })

