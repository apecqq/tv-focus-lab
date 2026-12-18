import {chromium} from 'playwright-core'
import assert from 'node:assert/strict'
const browser=await chromium.launch({channel:'chrome'})
console.log('Chrome',browser.version())
try{
for(const [width,height] of [[1920,1080],[1280,720],[681,720],[680,720],[390,844],[320,640]]){
 const page=await browser.newPage({viewport:{width,height}})
 await page.goto(new URL('index.html',import.meta.url).href)
 const cards=page.locator('section button'),cols=width>680?3:2
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('section button')].every(e=>e.scrollWidth<=e.clientWidth&&e.scrollHeight<=e.clientHeight)))
 const check=async n=>assert.equal(await page.evaluate(()=>[...document.querySelectorAll('section button')].indexOf(document.activeElement)),n)
 await check(0)
 for(let i=0;i<6;i++){
  for(const [key,step] of Object.entries({Left:i%cols?-1:0,Right:i%cols<cols-1?1:0,Down:cols,Up:-cols})){
   await cards.nth(i).focus()
   await page.keyboard.press('Arrow'+key)
   await check(i+step>=0&&i+step<6?i+step:i)
  }
  await cards.nth(i).focus()
  await page.keyboard.press('Enter')
  await page.locator('dialog').waitFor()
  await page.keyboard.press('Escape')
  await page.locator('dialog').waitFor({state:'hidden'})
  await page.waitForFunction(i=>document.querySelector('#result').textContent.includes('開啟 '+i+' → 返回 '+i),i+1,{timeout:2000})
  await check(i)
 }
 const mode=page.locator('#bug')
 await mode.check()
 for(let i=0;i<6;i++){
   await cards.nth(i).click()
   await page.locator('dialog button').click()
   await page.waitForFunction(n=>document.querySelector('#result').textContent.includes('開啟 '+n+' → 返回 1'),i+1,{timeout:2000})
   await check(0)
   assert.equal(await page.locator('#result').getAttribute('data-ok'),String(i===0))
 }
 await mode.uncheck()
 await cards.nth(5).click()
 await page.setViewportSize({width:width>680?390:1280,height:800})
 await page.keyboard.press('Escape')
 await page.waitForFunction(()=>document.querySelector('#result').textContent.includes('開啟 6 → 返回 6'),null,{timeout:2000})
 await check(5)
 await page.keyboard.press('ArrowUp')
 await check(width>680?3:2)
 console.log(width,height,'24 arrows, 6 returns, 6 fault-mode cases, resize and up, overflow checks PASS')
 await page.close()
}
}finally{await browser.close()}
