import {test,expect} from '@playWright/test';


test('Test Case 10: Verify Subscription in home page',async({page})=>{

await page.goto("https://automationexercise.com/");

await expect(page.getByRole('img',{name :'Website for automation practice'})).toBeVisible();

await page.locator("//div[@class='single-widget']").scrollIntoViewIfNeeded();

await expect(page.locator('#footer')).toBeVisible();

await expect(page.locator("//div[@class='single-widget']")).toBeVisible();
await page.getByPlaceholder('Your email address').fill("sagisanjayvarma@gmail.com");

await page.locator("//i[@class='fa fa-arrow-circle-o-right']").click();
await expect(page.getByText('You have been successfully subscribed!')).toBeVisible();
console.log('Test case has been passed 9');


});