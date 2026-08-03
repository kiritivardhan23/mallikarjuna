import { Given, Then, When } from "@cucumber/cucumber"
import { Browser, expect, firefox, Page } from "@playwright/test"


let browse:Browser;
let page: Page;

Given('Open the firefox browser', async ()=> {
browse =  await firefox.launch({headless: false});
page = await browse.newPage();
});

Given('navigate the application', async ()=> {
  await page.goto ("http://127.0.0.1/orangehrm-2.5.0.2/login.php");
});

When('enter the Username {string}', async (Username:string)=> {

    await page.locator ("xpath=//input[@name='txtUserName']").fill(Username);
    console.log ("enter the usernamer");
  
});

When('enter the Password {string}', async (Password:string)=> {
  await page.locator ("xpath=//input[@name='txtPassword']").fill(Password);
  console.log ("enter the password");
});

When('user click the Login button', async ()=> {
    
    await page.locator("xpath=//input[@name='Submit']").click();
    console.log ("login successfully");

});

Then('verify the welcome page', async ()=> {
    let welcometext: string | null=  await page.locator("xpath=//li[text()='Welcome vardhan']").textContent(); 
    expect(welcometext).toBe("Welcome vardhan");
    console.log ("verified welocome successfully");

  
});

When('click on logout', async ()=> {
    await page.getByText("Logout").click();
  
});

When('close the browser', async ()=> {

    await browse.close();
  
});
