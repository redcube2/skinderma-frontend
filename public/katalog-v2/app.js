'use strict'
const $ = s => document.querySelector(s)

const formulas=products.map(p=>p.inci)
for(const locale of Object.keys(copy)){
 const originals=copy[locale].items
 copy[locale].items=products.map(p=>p[locale]||originals[p.original])
}
const checkLabel={
 sk:'Pred použitím skontrolujte aktuálne zloženie na obale.',
 cs:'Před použitím zkontrolujte aktuální složení na obalu.',
 hu:'Használat előtt ellenőrizze az összetevőket a csomagoláson.'
}
let active='all', browsing='all'
const matches=(p,key)=>key==='all'||p.group===key
const paths={
 menu:'M2 6H22M2 12H22M2 18H22',
 search:'M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0M16 16l6 6',
 close:'M5 5L19 19M5 19L19 5',plus:'M3 12H21M12 3V21',
 down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',
 drop:'M12 2C10 5 5 11 5 15a7 7 0 0 0 14 0C19 11 14 5 12 2Z',
 skin:'M1 8Q6 5 12 8T23 8M1 12Q6 9 12 12T23 12M3 15h.2M7 15h.2M11 16h.2M15 17h.2M20 17h.2M5 18h.2M9 19h.2M13 20h.2M18 20h.2',
 shine:'M11 1Q11 7 5 7Q11 7 11 13Q11 7 17 7Q11 7 11 1ZM18 12Q18 16 14 16Q18 16 18 20Q18 16 22 16Q18 16 18 12ZM6 14Q6 18 2 18Q6 18 6 22Q6 18 10 18Q6 18 6 14Z',
 layers:'M2 7l10-5 10 5-10 5zM2 11l10 5 10-5M2 15l10 5 10-5M2 19l10 4 10-4',
 face:'M6 4Q10 1 16 3C20 5 16 8 20 12L18 13Q18 18 15 18L12 17V22M6 4C1 11 9 11 5 21M13 9h2',
 shield:'M12 2L4 5V11Q4 18 12 22Q20 18 20 11V5ZM8 12l3 3 5-6',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2V4M12 20V22M2 12H4M20 12H22M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5'
}
paths.lock='M5 10H19V21H5ZM8 10V7a4 4 0 0 1 8 0V10M12 14V17'
paths.zoom=paths.search+'M6 10h8M10 6v8'
const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'
const modal=$('dialog')
const codes={sk:'SK',cs:'CZ',hu:'HU'}
let lang='sk', current=0, professional=location.hash==='#pro'||document.body.hasAttribute('data-pro')
const pairing=['SKD 1024','SKD 1130'].map(sku=>products.findIndex(p=>p.sku===sku))
function selectCollection(pro){
 professional=pro
 render()
 window.scrollTo(0,0)
}
$('#home').onclick=()=>selectCollection(false)
$('#pro').onclick=()=>selectCollection(true)
$('#routine').onclick=e=>{
 const choice=e.target.closest('[data-home]')
 if(!choice)return
 current=Number(choice.dataset.index)
 active='all'
 selectCollection(false)
}
function renderCollection(){
 const t=salon[lang]
 document.body.classList.toggle('professional',professional)
 $('#home').textContent=t.home
 $('#home').setAttribute('aria-pressed',!professional)
 $('#pro').setAttribute('aria-pressed',professional)
 $('#info').hidden=$('#more').hidden=professional
 $('#routine').hidden=$('#staff').hidden=!professional
 if(!professional)return
 $('#staff').innerHTML=icon('layers')+t.staff+icon('up')
 $('#routine').innerHTML='<b>'+t.next+'</b>'+pairing.map((index,i)=>{
  const p=products[index]
  return '<button data-index="'+index+'" data-home="'+(i?'Cream':'Serum')+'"><img alt="" src="'+p.image+'"><span>'+t.labels[i]+'<small>'+p.volume+' ml</small></span>'+icon('right')+'</button>'
 }).join('')
}
function render(){
 const {ui,items}=copy[lang]
 const p=professional?mask:products[current]
 const [category,audience,text,benefits]=professional?salon[lang].card:items[current]
 renderCollection()
 document.documentElement.lang=lang
 document.title=p.name+' · SKINDERMA'
 for(const [id,index,symbol] of [['menu',0,'menu'],['search',1,'search'],['previous',6,'left'],['next',7,'right'],['close',8,'close']]){
  const el=$('#'+id)
  el.innerHTML=icon(symbol)
  el.setAttribute('aria-label',ui[index])
 }
 $('#language').innerHTML=codes[lang]+icon('down')
 $('#language').setAttribute('aria-label',ui[2]+' '+codes[lang])
 const photo=$('#photo')
 if(photo.getAttribute('src')!==p.image){
  photo.style.visibility='hidden'
  photo.onload=()=>{if(photo.complete&&photo.naturalWidth)photo.style.visibility='visible'}
  photo.src=p.image
 }
 photo.alt=p.name
 photo.style.setProperty('--pack-scale',p.scale||1)
 $('.stage').classList.toggle('cream',!professional&&current===0)
 $('#zoomLabel').innerHTML=icon('zoom')+ui[3]
 $('#category').textContent=category.toLocaleUpperCase(lang)+'　/　'+p.volume+' ml'
 $('h1').textContent=p.name
 $('h1').classList.toggle('spf',p.name.length>=17)
 $('h1').classList.toggle('long',p.name.length>20)
 const single=professional||products.filter(row=>matches(row,active)).length===1
 $('#previous').hidden=$('#next').hidden=single
 $('#for').textContent=audience
 $('#description').textContent=text
 $('ul').innerHTML=benefits.map((item,i)=>'<li>'+icon(p.icons[i])+item+'</li>').join('')
 $('#info').innerHTML=ui[4]+icon('plus')
 $('#more').innerHTML=ui[5]+icon('up')
}
function move(delta){
 if(professional)return
 do{current=(current+delta+products.length)%products.length}while(!matches(products[current],active))
 render()
}
const norm=value=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'')
function list(query=''){
 const {ui,items}=copy[lang]
 const words=query.split(/\s+/)
 const t=salon[lang]
 const match=norm([mask.sku,mask.name,mask.volume+'ml',t.card,t.format,'SKINDERMA PRO Argireline Matrixil'].join(' '))
 const result=modal.className==='search'&&browsing==='all'&&words.every(word=>match.includes(norm(word)))?
  '<button data-mask aria-current="'+professional+'"><img alt="" src="'+mask.image+'"><span>SKINDERMA PRO · '+mask.volume+' ml<b>'+mask.name+'</b></span>'+icon('right')+'</button>':''
 $('#results').innerHTML=result+products.map((p,i)=>{
  if(!matches(p,browsing))return ''
  const terms=norm([p.sku,p.name,p.volume+'ml',formulas[i],items[i]].join(' '))
  if(!words.every(word=>terms.includes(norm(word))))return ''
  return '<button data-id="'+i+'" aria-current="'+(!professional&&i===current)+'"><img style="--pack-scale:'+ (p.scale||1) +'" loading="lazy" alt="" src="'+p.image+'"><span>'+items[i][0]+' · '+p.volume+' ml<b>'+p.name+'</b></span>'+icon('right')+'</button>'
 }).join('')||'<p>'+ui[13]+'</p>'
}
function filterList(){
 $('#filters').innerHTML=Object.entries(filters[lang]).map(([key,title])=>
  '<button data-filter="'+key+'" aria-pressed="'+(key===browsing)+'">'+title+' <small>'+products.filter(p=>matches(p,key)).length+'</small></button>').join('')
 list()
}
function openPanel(mode){
 browsing=mode==='search'||professional?'all':active
 const {ui,items}=copy[lang]
 const p=professional?mask:products[current]
 const body=$('#content')
 modal.className=mode
 $('#heading').textContent=({menu:ui[0],language:ui[2],search:ui[1],more:ui[5]})[mode]||p.name
 if(mode==='language'){
  body.innerHTML=Object.keys(codes).map(key=>'<button data-lang="'+key+'" lang="'+key+'" aria-current="'+(key===lang)+'">'+({sk:'Slovenčina',cs:'Čeština',hu:'Magyar'})[key]+icon('right')+'</button>').join('')
 }else if(mode==='staff'){
  const t=salon[lang]
  $('#heading').textContent=t.staff
  body.innerHTML='<small>'+mask.name+' · '+mask.sku+'</small><p>'+t.format+'</p><h3>'+t.actives+'</h3>Argireline · Matrixil<h3>'+icon('lock')+t.locked+'</h3><p>'+t.note+'</p>'
 }else if(mode==='info'){
  body.innerHTML='<small>'+items[current][0]+' · '+p.volume+' ml</small><h3>'+ui[9]+'</h3>'+items[current][4]+'<h3>'+ui[10]+'</h3>'+items[current][5]+'<p>'+checkLabel[lang]+'</p>'+(p.inci?'<details><summary>'+ui[11]+' (INCI)</summary><p>'+formulas[current]+'</p></details>':'')
 }else if(mode==='zoom'){
  body.innerHTML='<div class="pan"><button id="large" class="'+(!professional&&current===0?"cream":"")+'" aria-pressed="false"><img style="--pack-scale:'+ (p.scale||1) +'" src="'+p.image+'" alt="'+p.name+'"></button></div>'
  $('#large').onclick=e=>{
   const box=e.currentTarget,area=$('.pan'),r=box.getBoundingClientRect()
   const big=box.classList.toggle('big')
   box.setAttribute('aria-pressed',big)
   if(big){
    area.scrollLeft=(e.detail?(e.clientX-r.left)/r.width:0.5)*box.offsetWidth-area.clientWidth/2
    area.scrollTop=(e.detail?(e.clientY-r.top)/r.height:0.5)*box.offsetHeight-area.clientHeight/2
   }
  }
 }else{
  body.innerHTML=(mode==='search'?'<input type="search" aria-label="'+ui[1]+'" placeholder="'+ui[12]+'">':'<nav id="filters"></nav>')+'<div id="results"></div>'
  if(mode!=='search')filterList()
  else list()
  if(mode==='search')$('input').oninput=e=>list(e.target.value)
 }
 modal.showModal()
 modal.scrollTop=0
 if(mode==='search')$('input').focus()
}
function outsidePanel(e){
 const r=modal.getBoundingClientRect()
 return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom
}
modal.onclick=e=>{
 const button=e.target.closest('button')
 if(button?.dataset.filter){browsing=button.dataset.filter;filterList();modal.scrollTop=0;return}
 if(button?.dataset.lang){lang=button.dataset.lang;modal.close();render()}
 else if(button?.hasAttribute('data-mask')){modal.close();selectCollection(true)}
 else if(button?.hasAttribute('data-id')){professional=false;active=browsing;current=Number(button.dataset.id);modal.close();render()}
 else if(button?.id==='close'||(e.target===modal&&outsidePanel(e)))modal.close()
}
for(const mode of ['staff','language','search','menu','info','zoom','more'])$('#'+mode).onclick=()=>openPanel(mode)
$('#previous').onclick=()=>move(-1)
$('#next').onclick=()=>move(1)
document.onkeydown=e=>{
 if(!modal.open&&['ArrowLeft','ArrowRight'].includes(e.key))move(e.key==='ArrowRight'?1:-1)
}
let start
$('main').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null})
$('main').addEventListener('touchend',e=>{
 if(!start||e.touches.length||window.visualViewport?.scale>1)return
 const dx=e.changedTouches[0].clientX-start.clientX
 const dy=e.changedTouches[0].clientY-start.clientY
 if(Math.abs(dx)>65&&Math.abs(dx)>2*Math.abs(dy)){
  if(e.cancelable)e.preventDefault()
  move(dx<0?1:-1)
 }
 start=null
},{passive:false})
render()
