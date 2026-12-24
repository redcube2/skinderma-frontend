// Run with Playwright available, from the project root.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const url=process.argv[2]||require('node:url').pathToFileURL(process.cwd()+'/public/katalog.html').href
;(async()=>{
 const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME}:{})
 try{
 const p=await b.newPage({hasTouch:true,viewport:{width:1024,height:768}})
 p.setDefaultTimeout(5000)
 let errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await p.goto(url)
 const nad=await p.evaluate(()=>products.find(p=>p.sku==='SKD-3190624'))
 assert.equal(nad.volume,30)
 assert.equal(nad.inci,'Aqua, Phenoxyethanol, Galactomyces Ferment Filtrate, Dimethylaminoethanol Tartrate, Sodium Hyaluronate, Nicotinamide Adenine Dinucleotide, Tranexamic Acid, 1,2-Hexanediol, Resveratrol, Butylene Glycol, Sodium Chloride, Ethylhexylglycerin.')
 for(const locale of ['sk','cs','hu']){
  assert.match(nad[locale][4],/Galactomyces/)
  assert.match(nad[locale][5],/6 (mesiacov|měsíců|hónap)/)
  assert.doesNotMatch(nad[locale].join(' '),/PDRN|DNA|polynuk/i)
 }
 const packs=await p.evaluate(()=>products.filter(p=>['SKD 1148','SKD 1029'].includes(p.sku)))
 assert.equal(packs.find(p=>p.sku==='SKD 1029').name,'Advanced Body Slim Cream')
 const sunage=packs.find(p=>p.sku==='SKD 1148')
 for(const lang of ['sk','cs','hu']) assert.match(sunage[lang][4],/asz?tax/i)
 const tap=s=>p.locator(s).first().tap()
 const snap=async name=>{
   await p.locator('#photo').evaluate(el=>el.decode())
   await p.locator('#photo').waitFor({state:'visible'})
   await p.screenshot({path:'screenshots/'+name+'.png'})
  }
 await tap('#menu')
 let total=await p.locator('[data-id]').count()
 assert(total>=30,'expected expanded range, got '+total)
 await tap('[data-filter=serum]')
 assert((await p.locator('[data-id]').count())>=7)
 await snap('filter')
 await tap('[data-id]')
 await tap('#next')
 assert.equal(await p.evaluate(()=>products[current].group),'serum')
 await tap('#more');await tap('[data-filter=all]');await snap('more')
 await tap('[data-id="0"]')
 await tap('#search');await p.fill('input','peptide serum')
 await tap('[data-id]')
 assert.match(await p.textContent('h1'),/Peptide/)
 await tap('#info');await tap('summary');assert.match(await p.innerText('details p'),/Aqua/);await snap('info');await tap('#close')
 await tap('#zoom');await tap('#large');assert(await p.locator('#large.big').count());await tap('#close')
 if(url.startsWith('http')){
  for(let lang of ['sk','cs','hu']){
   await tap('#language');await tap('[data-lang='+lang+']')
   await tap('#next')
   assert.equal(await p.getAttribute('html','lang'),lang)
  }
  await snap('live')
 }
 for(const [w,h] of (url.startsWith('http')?[[1024,768]]:[[1194,834],[1024,768],[1280,720],[960,600],[390,844]])){
  await p.setViewportSize({width:w,height:h})
  let issues=await p.evaluate(async()=>{
    const issues=[]
    const keys=new Set(products.map(p=>p.sku))
    if(keys.size!==products.length)throw Error('duplicate SKU')
    for(lang of ['sk','cs','hu']){
     for(current=0;current<products.length;current++){
      render()
      const photo=document.querySelector('#photo')
      await photo.decode()
      if(photo.getAttribute('src')!==products[current].image||!photo.naturalWidth||document.documentElement.scrollWidth>innerWidth||(innerWidth>700&&document.documentElement.scrollHeight>innerHeight+1))
       issues.push([products[current].name,lang,document.documentElement.scrollHeight])
      openPanel('info')
      if(/undefined|\[object|€/.test(modal.innerHTML))throw Error(products[current].name)
      modal.close()
     }
     current=0
    }
    lang='sk';render()
    return issues
  })
  console.log(w,total,issues.length,issues.slice(0,6))
  if(issues.length)errors.push(w)
  await snap('start'+w)
  await tap('#next');await snap('next'+w)
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
