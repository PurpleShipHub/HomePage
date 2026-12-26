const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const stateApi=require('./site/scripts/home-f-state.js');
const root=path.join(__dirname,'site');
class E{
 constructor(attr={}){this.attr={...attr};this.listeners={};this.hidden=false;this.parentElement={hidden:false};this.classList={toggle(){},remove(){},add(){}};this.style={setProperty(){}};this.textContent='';this.focused=false;}
 setAttribute(k,v){this.attr[k]=String(v)}
 getAttribute(k){return this.attr[k]??null}
 removeAttribute(k){delete this.attr[k];if(k==='src')delete this.src;if(k==='href')delete this.href}
 addEventListener(k,fn){this.listeners[k]=fn}
 fire(k,o={}){this.listeners[k]?.({preventDefault(){},...o})}
 focus(){this.focused=true} scrollIntoView(){}
}
const names=['cinemaHero','fGallery','fShot0','fShot1','fShot2','fPrev','fNext','stageTitle','stageKind','stageVersion','stageDesc','fCurrentNumber','fWorkCount','fSceneNumber','stageIos','stageAndroid','stageDetail','fLive'];
const e=Object.fromEntries(names.map(n=>[n,new E()]));
const ids=['squadron','mural','movit','stampit','lifecodex','imrich'];
const tabs=ids.map(id=>new E({'data-stage-pick':id}));
const offs=[1,2].map(i=>new E({'data-f-offset':String(i)}));
const rail=new E(),localized=new E({'data-home-i18n':'f.tagline'});
e.cinemaHero.querySelectorAll=(s)=>s==='[data-stage-pick]'?tabs:offs;
e.cinemaHero.querySelector=()=>rail;
const doc=new E();doc.readyState='complete';doc.documentElement=new E({lang:'ko'});
doc.getElementById=(k)=>e[k]||null;
doc.querySelectorAll=(s)=>s==='[data-home-i18n]'?[localized,...Object.values(e).filter(x=>x.getAttribute('data-home-i18n'))]:[];
const ctx={window:{PurpleShipFGallery:stateApi,matchMedia:()=>({matches:true}),i18n:{getCurrentLanguage:()=>'ko'}},document:doc,requestAnimationFrame:fn=>fn(),Date};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'scripts/home-cd.js'),'utf8'),ctx);
assert.equal(e.stageTitle.textContent,'Mural Meow.');
assert.match(e.fShot0.src,/shot1/);assert.match(e.fShot1.src,/shot4/);assert.match(e.fShot2.src,/shot5/);
assert.equal(e.fWorkCount.textContent,'02 / 06');assert.match(e.stageAndroid.href,/muralmeow/);
let checks=1,frames=0;
for(let i=0;i<ids.length;i++){
 tabs[i].fire('click');assert.equal(tabs[i].getAttribute('aria-pressed'),'true');
 assert.equal(tabs.filter(b=>b.getAttribute('aria-pressed')==='true').length,1);
 assert.equal(e.fSceneNumber.textContent.slice(0,2),'01');
 assert.equal(e.stageIos.hidden,i>=4);if(i>=4)assert.equal(e.stageIos.href,undefined);
 assert.equal(e.stageDetail.hidden,i!==2&&i!==3);
 for(let j=0;j<8;j++){
  for(let n of ['fShot0','fShot1','fShot2']){
   let img=e[n];if(!img.parentElement.hidden){assert.ok(img.src&&fs.existsSync(path.join(root,img.src.slice(1))));assert.ok(Number(img.getAttribute('width'))>0);frames++}
  }
  e.fNext.fire('click');
 }
 checks++;
}
tabs[1].fire('click');let before=e.fShot0.src;e.fGallery.fire('keydown',{key:'ArrowRight'});assert.notEqual(e.fShot0.src,before);e.fPrev.fire('click');assert.equal(e.fShot0.src,before);checks++;
e.fGallery.fire('pointerdown',{button:0,pointerType:'touch',pointerId:1,clientX:120,clientY:10,target:{closest:()=>null}});e.fGallery.fire('pointerup',{pointerId:1,clientX:20,clientY:15});assert.notEqual(e.fShot0.src,before);checks++;
tabs[1].fire('keydown',{key:'ArrowRight'});assert.equal(e.stageTitle.textContent,'Movit.');assert.ok(tabs[2].focused);checks++;
let prevState=e.fShot0.src;
const languages=['ko','en','zh','ja','es','fr','de','ru','ar','hi','vi'];
for(const language of languages){doc.fire('i18n:applied',{detail:{language}});assert.ok(localized.textContent.length);assert.equal(e.stageTitle.textContent,'Movit.');assert.equal(e.fShot0.src,prevState);assert.ok(e.fNext.getAttribute('aria-label'));assert.ok(e.fGallery.getAttribute('aria-label'))}
checks++;
console.log('PASS',checks,'entry integration checks;',frames,'real asset frame references;',languages.length,'language swaps. Instrumented DOM only, no browser.');
