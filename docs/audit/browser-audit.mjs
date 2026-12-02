import { chromium } from 'file:///C:/Users/ADMIN/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs';
import fs from 'node:fs';
const data=JSON.parse(fs.readFileSync('docs/audit/data-audit.json','utf8'));
const browser=await chromium.launch({headless:true,executablePath:'C:/Users/ADMIN/AppData/Local/ms-playwright/chromium-1248/chrome-win64/chrome.exe'});
const page=await browser.newPage({viewport:{width:1440,height:1000}});
await page.addInitScript(()=>sessionStorage.setItem('bimal-global-enquiry-popup-seen','true'));
const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error' && /hydration|Minified React/.test(m.text())) errors.push(m.text())});
const widths=[320,375,425,768,1024,1440,1920], failures=[],metadata=[],links=new Set();let checks=0;
for(const route of data.routes){
 await page.goto('http://127.0.0.1:4173'+route);await page.locator('main h1').waitFor();
 await page.waitForTimeout(250);
 metadata.push(await page.evaluate(()=>({path:location.pathname,title:document.title,h1:document.querySelectorAll('main h1').length,canonical:document.querySelector('link[rel=canonical]')?.href,descriptions:document.querySelectorAll('meta[name=description]').length})));
 for(const link of await page.locator('a[href]').evaluateAll(els=>els.map(el=>el.getAttribute('href'))))links.add(link);
 for(const width of widths){
  await page.setViewportSize({width,height:900});
  for(const theme of data.themes){
   await page.evaluate(theme=>document.documentElement.dataset.theme=theme,theme);
   const overflow=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth}));
   checks++;if(overflow.scroll>width+1) failures.push({route,width,theme,...overflow});
  }
 }
 console.log('Checked',route);
}
const targets=[['home','/'],['blogs','/blogs'],['article','/blogs/ai-automation-for-small-business'],['contact','/contact']];
for(const [name,route] of targets){
 await page.goto('http://127.0.0.1:4173'+route);await page.locator('main h1').waitFor();
 for(const width of [375,1440]){await page.setViewportSize({width,height:1000});for(const theme of data.themes){
 await page.evaluate(t=>{document.documentElement.dataset.theme=t;document.documentElement.classList.toggle('dark',!['clean-corporate','warm-editorial'].includes(t));},theme);await page.waitForTimeout(350);await page.screenshot({path:`docs/audit/after-${name}-${theme}-${width}.png`,fullPage:true});
 }}
}
fs.writeFileSync('docs/audit/browser-results.json',JSON.stringify({checks,failures,errors,metadata,links:[...links]},null,2));
console.log(JSON.stringify({checks,failures,errors},null,2));await browser.close();
