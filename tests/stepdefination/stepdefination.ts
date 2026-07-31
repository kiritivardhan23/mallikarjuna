
import {Given,When,Then} from "@cucumber/cucumber";
import { Browser, firefox, Page, webkit} from "playwright";

let browser: Browser;
let page:Page;

Given('Open the webkit browser', async() =>{
browser= await webkit.launch({headless: false});
page= await browser.newPage();
  
});

Given('navigate the application', async() => {
 
    await page.goto("http://127.0.0.1/orangehrm-2.5.0.2/login.php"); 
    
});

When('enter the Username', async() => {
    await page.locator("xpath=//input[@name ='txtUserName']").fill("vardhan");
    console.log("dsu");
    console.log("laptop");

});

When('enter the Password', async() => {
  await page.locator("xpath=//input[@name='txtPassword']").fill("keerthi@123");
  
});

When('user click the Login button', async() => {
await page.locator("xpath=//input[@name='Submit']").click();
});

Then('verify the welcome page', async() => {

  
});   
When('click on logout', async() => {
  
    
});

When('close the browser', async() => {
  
  
});