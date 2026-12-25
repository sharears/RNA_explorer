import assert from "node:assert/strict";
import { chromium } from "playwright";

const base=process.env.RNA_EXPLORER_URL||"http://127.0.0.1:4173/";
const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{} )});
const page=await browser.newPage({viewport:{width:1440,height:1000},reducedMotion:"no-preference"});
const errors=[];
page.on("pageerror",error=>errors.push(String(error)));
try{
  await page.goto(base,{waitUntil:"domcontentloaded"});
  await page.waitForSelector('body[data-page-mode="home"] #rnaDidYouKnowStrip');
  const getText=id=>page.locator("#"+id).textContent();
  assert.match(await getText("rnaFactCategory"),/Dec \d+, 2026/);
  assert.equal(await getText("rnaDidYouKnowLabel"),"Did you know?");
  const originalSpot=await getText("rnaFactTitle"),originalClassic=await getText("rnaDidYouKnowTitle");
  await page.locator("#rnaFactNext").click();
  assert.notEqual(await getText("rnaFactTitle"),originalSpot);
  assert.equal(await getText("rnaDidYouKnowTitle"),originalClassic);
  const secondSpot=await getText("rnaFactTitle");
  await page.locator("#rnaDidYouKnowNext").click();
  assert.notEqual(await getText("rnaDidYouKnowTitle"),originalClassic);
  assert.equal(await getText("rnaFactTitle"),secondSpot);
  await page.locator("#rnaDidYouKnowLearnMore summary").click();
  assert.ok(await page.locator("#rnaDidYouKnowSource").isVisible());
  assert.match(await page.locator("#rnaDidYouKnowSource").getAttribute("href"),/^https:/);
  await page.goto(new URL("?page=journey&scene=primary",base).href,{waitUntil:"domcontentloaded"});
  await page.waitForSelector("#growthSkip");
  assert.equal(await page.locator("#rnaDidYouKnowStrip").isVisible(),false);
  assert.equal(await page.locator("#rnaFactStrip").isVisible(),false);
  assert.equal(await page.locator("#growthSkip").isEnabled(),true);
  const numbers=await page.locator(".scale-step > span").allTextContents();
  assert.deepEqual(numbers,["1","2","3","4","5","6"]);
  for(const width of [1440,1024,768,375,320]){
    await page.setViewportSize({width,height:900});
    const appearance=await page.evaluate(()=>{
      const a=document.querySelector("#growthReplay"),b=document.querySelector("#growthSkip");
      const ra=a.getBoundingClientRect(),rb=b.getBoundingClientRect();
      const sa=getComputedStyle(a),sb=getComputedStyle(b);
      const numbers=[...document.querySelectorAll(".scale-step > span")];
      return {aligned:Math.abs(ra.top-rb.top)<1&&Math.abs(ra.height-rb.height)<1&&rb.left>=ra.right,colors:sa.backgroundColor===sb.backgroundColor&&sa.color===sb.color&&sa.borderColor===sb.borderColor,numberSizes:numbers.every(n=>parseFloat(getComputedStyle(n).fontSize)>=21.5)};
    });
    assert.ok(appearance.aligned&&appearance.colors&&appearance.numberSizes,JSON.stringify({width,appearance}));
  }
  await page.setViewportSize({width:1440,height:1000});
  await page.locator("#growthSkip").click();
  assert.equal(await getText("growthCount"),"76 / 76 nucleotides");
  assert.equal(await page.locator("#primarySequence .nt:enabled").count(),76);
  assert.equal(await page.locator("#chainGrowth").isVisible(),false);
  await page.waitForTimeout(1600);
  assert.equal(await getText("growthCount"),"76 / 76 nucleotides");
  assert.equal(await page.locator("#growthSkip").isEnabled(),false);
  await page.locator("#primarySequence .nt").last().click();
  assert.ok(await page.locator("#primarySequence .nt").last().evaluate(el=>el.classList.contains("selected")));
  for(const width of [1440,1024,768,375,320]){
    await page.setViewportSize({width,height:900});
    const styles=await page.locator(".scale-step").evaluateAll(els=>els.map(el=>{
      const l=el.querySelector("b"),r=l.getBoundingClientRect(),b=el.getBoundingClientRect();
      return {font:parseFloat(getComputedStyle(l).fontSize),labelVisible:r.width>0&&r.height>0,fits:r.left>=b.left-1&&r.right<=b.right+1&&r.bottom<=b.bottom+1};
    }));
    assert.ok(styles.every(s=>s.font>=21.6-0.1&&s.labelVisible&&s.fits),JSON.stringify({width,styles}));
    const markers=await page.evaluate(()=>{
      const first=document.querySelector(".sequence-start"),last=document.querySelector(".sequence-end");
      return [getComputedStyle(first,"::before").bottom,getComputedStyle(last,"::after").top];
    });
    assert.ok(markers.every(v=>parseFloat(v)>0),JSON.stringify(markers));
  }
  await page.setViewportSize({width:1440,height:1000});
  await page.locator("#growthReplay").click();
  assert.equal(await getText("growthCount"),"1 / 76 nucleotides");
  assert.equal(await page.locator("#growthSkip").isEnabled(),true);
  await page.locator("#growthSkip").click();
  await page.locator('.scale-step[data-scene="nucleotide"]').click();
  await page.locator('.scale-step[data-scene="primary"]').click();
  assert.equal(await getText("growthCount"),"76 / 76 nucleotides");
  assert.deepEqual(errors,[]);
  console.log("PASS: independent homepage cards, December rotation, skip/replay, direction markers and responsive tab labels.");
}finally{await browser.close();}
