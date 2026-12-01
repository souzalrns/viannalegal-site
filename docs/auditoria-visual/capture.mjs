import { chromium } from 'playwright-core';
import fs from 'fs';
const BASE = process.env.BASE || 'http://127.0.0.1:4173';
const PUBLIC = process.env.PUBLIC_BASE || 'https://viannalegal.com.br';
const OUT = process.env.OUT || '/tmp/aud2/shots';
const EXE = process.env.CHROME || '/usr/bin/google-chrome';
const LOCAL_FONTS = process.env.LOCAL_FONTS !== '0';
fs.mkdirSync(OUT,{recursive:true});
const pages = JSON.parse(fs.readFileSync(new URL('./pages.json', import.meta.url)));
const VPS = { desktop:{width:1440,height:900}, mobile:{width:390,height:844} };
const b64=f=>fs.readFileSync(f).toString('base64');
let fontCss='';
if (LOCAL_FONTS){
  const d='./node_modules/@fontsource/';
  for (const w of [400,500,600]) fontCss+=`@font-face{font-family:'Inter';font-style:normal;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64(d+`inter/files/inter-latin-${w}-normal.woff2`)}) format('woff2');}`;
  for (const w of [600,700]) fontCss+=`@font-face{font-family:'Playfair Display';font-style:normal;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64(d+`playfair-display/files/playfair-display-latin-${w}-normal.woff2`)}) format('woff2');}`;
}
const browser = await chromium.launch({ executablePath: EXE, args:['--no-sandbox'] });
const meta=[];
for (const [vpName,vp] of Object.entries(VPS)){
  const ctx = await browser.newContext({ viewport:vp, deviceScaleFactor:1, isMobile: vpName==='mobile', hasTouch: vpName==='mobile', locale:'pt-BR' });
  await ctx.route('**/*', r=>{
    const u=new URL(r.request().url());
    if (LOCAL_FONTS && u.hostname==='fonts.googleapis.com') return r.fulfill({status:200,contentType:'text/css',body:fontCss});
    if (LOCAL_FONTS && u.hostname==='fonts.gstatic.com') return r.abort();
    if (LOCAL_FONTS && u.hostname!=='127.0.0.1' && u.hostname!=='localhost') return r.abort();
    return r.continue();
  });
  for (const p of pages){
    const page = await ctx.newPage();
    const url = BASE + p.path;
    const resp = await page.goto(url,{waitUntil:'load',timeout:60000}).catch(e=>null);
    await page.waitForTimeout(800);
    // percorre a página para ativar animações/lazy-load, depois volta ao topo
    const h0 = await page.evaluate(()=>document.documentElement.scrollHeight);
    await page.evaluate(async()=>{ const step=Math.max(300,innerHeight*0.6); const max=Math.min(document.documentElement.scrollHeight,30000); for(let y=0;y<max;y+=step){scrollTo(0,y);await new Promise(r=>setTimeout(r,120));} scrollTo(0,document.documentElement.scrollHeight); await new Promise(r=>setTimeout(r,300)); scrollTo(0,0); });
    await page.evaluate(()=>document.fonts.ready);
    await page.evaluate(async()=>{ await Promise.all([...document.images].map(i=>i.complete?1:new Promise(r=>{i.onload=i.onerror=r;}))); });
    await page.waitForLoadState('networkidle',{timeout:8000}).catch(()=>{});
    await page.waitForTimeout(700);
    const info = await page.evaluate(()=>({h:document.documentElement.scrollHeight,title:document.title,fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family+' '+f.weight),imgsBroken:[...document.images].filter(i=>!i.naturalWidth).length}));
    const MAXH = p.maxHeight||16000;
    const file=`${OUT}/${p.id}-${vpName}.png`;
    let truncated=false;
    if (info.h<=MAXH) await page.screenshot({path:file,fullPage:true,animations:'allow'});
    else { truncated=true; await page.screenshot({path:file,fullPage:true,clip:{x:0,y:0,width:vp.width,height:MAXH},animations:'allow'}); }
    meta.push({id:p.id,label:p.label,layout:p.layout,path:p.path,url:PUBLIC+p.path,viewport:vpName,height:info.h,truncated,maxHeight:MAXH,status:resp?resp.status():null,title:info.title,brokenImgs:info.imgsBroken,fontsLoaded:info.fonts});
    await page.close();
    console.log(vpName,p.id,info.h,truncated?'(cortada)':'');
  }
  await ctx.close();
}
fs.writeFileSync(OUT+'/meta.json',JSON.stringify(meta,null,1));
await browser.close();
