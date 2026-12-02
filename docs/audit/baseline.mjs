import { chromium } from 'file:///C:/Users/ADMIN/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
const browser = await chromium.launch({headless:true, executablePath:"C:/Users/ADMIN/AppData/Local/ms-playwright/chromium-1248/chrome-win64/chrome.exe"});
const page = await browser.newPage({viewport:{width:1440,height:1000}});
await page.addInitScript(()=>sessionStorage.setItem('bimal-global-enquiry-popup-seen','true'));
for(const [name,url] of [['home','/'],['blogs','/blogs'],['article','/blogs/ai-automation-for-small-business'],['contact','/contact']]) {
 await page.goto('http://127.0.0.1:4173'+url); await page.waitForTimeout(700); await page.screenshot({path:`docs/audit/before-${name}.png`,fullPage:true});
}
await page.setViewportSize({width:320,height:800}); await page.goto('http://127.0.0.1:4173/contact'); await page.screenshot({path:'docs/audit/before-contact-mobile.png',fullPage:true});
console.log('Baseline screenshots saved'); await browser.close();


