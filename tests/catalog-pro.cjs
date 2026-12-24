const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const url = process.argv[2] || require('node:url').pathToFileURL(process.cwd()+'/public/katalog.html').href
;(async()=>{
 const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{})
 try{
  const p=await b.newPage({hasTouch:true,offline:true})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.goto(url)
  p.setDefaultTimeout(2500)
  const tap=s=>p.locator(s).first().tap()
  assert.equal(await p.locator('#pro').count(),1)
  await tap('#pro')
  for(const lang of ['sk','cs','hu']){
   await tap('#language');await tap('[data-lang='+lang+']')
   assert.equal(await p.innerText('h1'),'Peptide Booster Mask')
   for(const [width,height] of [[1024,768],[1194,834],[1280,720],[960,600],[390,844]]){
    await p.setViewportSize({width,height})
    await p.evaluate(async()=>{for(const i of document.images)if(i.offsetWidth)await i.decode()})
    const issue=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth ||
     (innerWidth>700 && document.documentElement.scrollHeight>innerHeight+1) ||
     /undefined|€/.test(document.body.innerText))
    if(issue)errors.push([width,lang,await p.evaluate(()=>document.documentElement.scrollHeight)])
    if(lang==='sk'||width===960)await p.screenshot({path:'screenshots/pro-'+lang+width+'.png',fullPage:true})
   }
   await p.setViewportSize({width:1024,height:768})
   await tap('#staff')
   assert.match(await p.innerText('dialog'),/SKD 1135/)
   if(lang==='sk')await p.screenshot({path:'screenshots/pro-staff.png'})
   await tap('#close')
   await tap('#zoom');await tap('#large');await tap('#close')
   for(const type of ['Serum','Cream']){
    await tap('[data-home="'+type+'"]')
    assert.equal(await p.innerText('h1'),'Peptide Booster '+type)
    await tap('#pro')
   }
   await tap('#home')
   assert.match(await p.innerText('h1'),/Cream/)
   await tap('#search');await p.fill('input','1135');await tap('[data-mask]')
   assert.equal(await p.innerText('h1'),'Peptide Booster Mask')
  }
  assert.deepEqual(errors,[])
  console.log('PRO 15 layouts, dialogs, zoom, links, search passed')
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
