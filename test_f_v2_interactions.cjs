const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const stateApi=require('./site/scripts/home-f-state.js');
const root=path.join(__dirname,'site');
const scriptSrc=fs.readFileSync(path.join(root,'scripts/home-cd.js'),'utf8');

class MockClassList{
  constructor(){this.set=new Set()}
  add(...xs){xs.forEach(x=>this.set.add(x))}
  remove(...xs){xs.forEach(x=>this.set.delete(x))}
  toggle(x,force){if(force===undefined){if(this.set.has(x))this.set.delete(x);else this.set.add(x)}else if(force)this.set.add(x);else this.set.delete(x)}
  contains(x){return this.set.has(x)}
}

class MockElement{
  constructor(attr={}){
    this.attr={...attr};
    this.listeners={};
    this.hidden=false;
    this.parentElement={hidden:false};
    this.classList=new MockClassList();
    this.vars={};
    this.style={setProperty:(k,v)=>{this.vars[k]=String(v)}};
    this.textContent='';
    this.focused=false;
    this.captured=new Set();
  }
  setAttribute(k,v){this.attr[k]=String(v)}
  getAttribute(k){return Object.prototype.hasOwnProperty.call(this.attr,k)?this.attr[k]:null}
  removeAttribute(k){delete this.attr[k];if(k==='src')delete this.src;if(k==='href')delete this.href}
  addEventListener(k,fn){(this.listeners[k]=this.listeners[k]||[]).push(fn)}
  fire(k,o={}){(this.listeners[k]||[]).forEach(fn=>fn({preventDefault(){},...o}))}
  focus(){this.focused=true}
  scrollIntoView(){}
  setPointerCapture(id){this.captured.add(id)}
  releasePointerCapture(id){this.captured.delete(id)}
  hasPointerCapture(id){return this.captured.has(id)}
}

function mount(opts={}){
  const reduced=!!opts.reducedMotion;
  const dir=opts.dir||'ltr';
  const lang=opts.lang||'ko';
  const names=['cinemaHero','fGallery','fShot0','fShot1','fShot2','fPrev','fNext','stageTitle','stageKind','stageVersion','stageDesc','fCurrentNumber','fWorkCount','fSceneNumber','fSceneCaption','fSceneProgress','stageIos','stageAndroid','stageDetail','fLive'];
  const e=Object.fromEntries(names.map(n=>[n,new MockElement()]));
  const ids=['squadron','mural','movit','stampit','lifecodex','imrich'];
  const tabs=ids.map(id=>new MockElement({'data-stage-pick':id}));
  const offs=[1,2].map(i=>new MockElement({'data-f-offset':String(i)}));
  const rail=new MockElement();
  const localized=new MockElement({'data-home-i18n':'f.tagline'});
  e.cinemaHero.querySelectorAll=(s)=>s==='[data-stage-pick]'?tabs:offs;
  e.cinemaHero.querySelector=()=>rail;
  const doc=new MockElement();
  doc.readyState='complete';
  doc.documentElement=new MockElement({lang,dir});
  doc.getElementById=(k)=>e[k]||null;
  doc.querySelectorAll=(s)=>s==='[data-home-i18n]'?[localized,...Object.values(e).filter(x=>x.getAttribute('data-home-i18n'))]:[];
  let timers=[];
  const fakeSetTimeout=(fn,ms)=>{const id=timers.length+1;timers.push({id,fn,ms,cleared:false});return id};
  const fakeClearTimeout=(id)=>{const t=timers.find(x=>x.id===id);if(t)t.cleared=true};
  const ctx={
    window:{PurpleShipFGallery:stateApi,matchMedia:()=>({matches:reduced}),i18n:{getCurrentLanguage:()=>lang}},
    document:doc,
    requestAnimationFrame:fn=>fn(),
    setTimeout:fakeSetTimeout,
    clearTimeout:fakeClearTimeout,
    Date
  };
  vm.createContext(ctx);
  vm.runInContext(scriptSrc,ctx);
  const flushTimers=()=>{timers.forEach(t=>{if(!t.cleared){t.cleared=true;t.fn()}})};
  return {e,tabs,offs,rail,doc,ids,flushTimers};
}

let passed=0;
function check(label,fn){fn();passed++;console.log('PASS',label)}

check('pure helpers progress, workIndex, and wrap-aware direction',()=>{
  const products=[
    {id:'squadron',shots:[{src:'s1'},{src:'s2'}]},
    {id:'mural',shots:[{src:'m1'},{src:'m2'},{src:'m3'},{src:'m4'},{src:'m5'}]},
    {id:'movit',shots:[{src:'v1'}]},
    {id:'stampit',shots:[{src:'t1'}]},
    {id:'lifecodex',shots:[{src:'l1'}]},
    {id:'imrich',shots:[{src:'r1'}]}
  ];
  const dims=Object.fromEntries(['s1','s2','m1','m2','m3','m4','m5','v1','t1','l1','r1'].map(k=>[k,[333,592]]));
  const c=stateApi.catalog(products,dims);
  const s0=stateApi.initial(c,'mural');
  assert.equal(stateApi.workIndex(c,s0),1);
  assert.equal(stateApi.workIndex(c,{id:'unknown',shot:0}),-1);
  assert.deepEqual(stateApi.progress(c,s0),{index:0,total:5,ratio:0.2});
  assert.deepEqual(stateApi.progress(c,{id:'mural',shot:4}),{index:4,total:5,ratio:1});
  assert.deepEqual(stateApi.progress(c,{id:'movit',shot:0}),{index:0,total:1,ratio:1});
  assert.deepEqual(stateApi.progress(c,{id:'bad',shot:0}),{index:0,total:0,ratio:0});
  assert.equal(stateApi.direction(c,s0,{id:'mural',shot:1}),'next');
  assert.equal(stateApi.direction(c,s0,{id:'mural',shot:4}),'prev');
  assert.equal(stateApi.direction(c,{id:'mural',shot:4},s0),'next');
  assert.equal(stateApi.direction(c,s0,s0),'none');
  assert.equal(stateApi.direction(c,s0,{id:'movit',shot:0}),'work-next');
  assert.equal(stateApi.direction(c,s0,{id:'squadron',shot:0}),'work-prev');
  assert.equal(stateApi.direction(c,{id:'squadron',shot:0},{id:'imrich',shot:0}),'work-prev');
  assert.equal(stateApi.direction(c,{id:'imrich',shot:0},{id:'squadron',shot:0}),'work-next');
});

check('directional choreography data-f-transition, data-f-dir, progress bar, and classes',()=>{
  const {e,tabs,flushTimers}=mount({reducedMotion:false});
  assert.equal(e.cinemaHero.getAttribute('data-f-transition'),'idle');
  assert.equal(e.fGallery.getAttribute('data-f-transition'),'idle');
  assert.equal(e.fSceneProgress.vars['--f-scene-progress'],'0.2');
  e.fNext.fire('click');
  assert.equal(e.cinemaHero.getAttribute('data-f-transition'),'scene');
  assert.equal(e.cinemaHero.getAttribute('data-f-dir'),'next');
  assert.equal(e.fGallery.getAttribute('data-f-transition'),'scene');
  assert.equal(e.fGallery.getAttribute('data-f-dir'),'next');
  assert.ok(e.fGallery.classList.contains('f-scene-next'));
  assert.ok(!e.fGallery.classList.contains('f-scene-prev'));
  assert.equal(e.fSceneProgress.vars['--f-scene-progress'],'0.4');
  e.fPrev.fire('click');
  assert.equal(e.cinemaHero.getAttribute('data-f-transition'),'scene');
  assert.equal(e.cinemaHero.getAttribute('data-f-dir'),'prev');
  assert.equal(e.fGallery.getAttribute('data-f-dir'),'prev');
  assert.ok(e.fGallery.classList.contains('f-scene-prev'));
  assert.equal(e.fSceneProgress.vars['--f-scene-progress'],'0.2');
  tabs[2].fire('click');
  assert.equal(e.cinemaHero.getAttribute('data-f-transition'),'work');
  assert.equal(e.cinemaHero.getAttribute('data-f-dir'),'next');
  assert.ok(e.cinemaHero.classList.contains('f-work-switch'));
  assert.equal(e.stageTitle.textContent,'Movit.');
  tabs[0].fire('click');
  assert.equal(e.cinemaHero.getAttribute('data-f-transition'),'work');
  assert.equal(e.cinemaHero.getAttribute('data-f-dir'),'prev');
  assert.equal(e.stageTitle.textContent,'Squadron Rush.');
  flushTimers();
  assert.equal(e.cinemaHero.getAttribute('data-f-transition'),'idle');
  assert.ok(!e.cinemaHero.classList.contains('f-work-switch'));
});

check('pointerdown -> pointermove -> pointercancel resets --f-drag-x cleanly with no scene jump',()=>{
  const {e}=mount({reducedMotion:false});
  const before=e.fShot0.src;
  e.fGallery.fire('pointerdown',{button:0,pointerType:'touch',pointerId:7,clientX:200,clientY:100,target:{closest:()=>null}});
  e.fGallery.fire('pointermove',{pointerId:7,clientX:120,clientY:104});
  assert.equal(e.fGallery.vars['--f-drag-x'],'-36px');
  assert.ok(e.fGallery.classList.contains('f-dragging'));
  e.fGallery.fire('pointercancel',{pointerId:7});
  assert.equal(e.fGallery.vars['--f-drag-x'],'0px');
  assert.ok(!e.fGallery.classList.contains('f-dragging'));
  assert.equal(e.fShot0.src,before);
});

check('pointerdown -> pointermove -> lostpointercapture resets --f-drag-x cleanly with no scene jump',()=>{
  const {e}=mount({reducedMotion:false});
  const before=e.fShot0.src;
  e.fGallery.fire('pointerdown',{button:0,pointerType:'touch',pointerId:9,clientX:100,clientY:100,target:{closest:()=>null}});
  e.fGallery.fire('pointermove',{pointerId:9,clientX:300,clientY:102});
  assert.equal(e.fGallery.vars['--f-drag-x'],'48px');
  e.fGallery.fire('lostpointercapture',{pointerId:9});
  assert.equal(e.fGallery.vars['--f-drag-x'],'0px');
  assert.ok(!e.fGallery.classList.contains('f-dragging'));
  assert.equal(e.fShot0.src,before);
});

check('vertical drag is ignored without hijacking scroll or advancing scene',()=>{
  const {e}=mount({reducedMotion:false});
  const before=e.fShot0.src;
  e.fGallery.fire('pointerdown',{button:0,pointerType:'touch',pointerId:11,clientX:180,clientY:100,target:{closest:()=>null}});
  e.fGallery.fire('pointermove',{pointerId:11,clientX:195,clientY:220});
  assert.equal(e.fGallery.vars['--f-drag-x'],'0px');
  assert.ok(!e.fGallery.classList.contains('f-dragging'));
  e.fGallery.fire('pointerup',{pointerId:11,clientX:100,clientY:260});
  assert.equal(e.fShot0.src,before);
});

check('horizontal swipe advances scene and resets --f-drag-x',()=>{
  const {e}=mount({reducedMotion:false});
  const before=e.fShot0.src;
  e.fGallery.fire('pointerdown',{button:0,pointerType:'touch',pointerId:12,clientX:240,clientY:100,target:{closest:()=>null}});
  e.fGallery.fire('pointermove',{pointerId:12,clientX:100,clientY:105});
  assert.equal(e.fGallery.vars['--f-drag-x'],'-48px');
  e.fGallery.fire('pointerup',{pointerId:12,clientX:100,clientY:105});
  assert.equal(e.fGallery.vars['--f-drag-x'],'0px');
  assert.notEqual(e.fShot0.src,before);
  assert.equal(e.fGallery.getAttribute('data-f-dir'),'next');
});

check('Home and End jump first/last on both gallery and work rail with roving focus',()=>{
  const {e,tabs}=mount({reducedMotion:false});
  e.fGallery.fire('keydown',{key:'End'});
  assert.equal(e.fSceneNumber.textContent,'05 / 05');
  assert.equal(e.fSceneProgress.vars['--f-scene-progress'],'1');
  e.fGallery.fire('keydown',{key:'Home'});
  assert.equal(e.fSceneNumber.textContent,'01 / 05');
  assert.equal(e.fSceneProgress.vars['--f-scene-progress'],'0.2');
  tabs[1].fire('keydown',{key:'End'});
  assert.equal(e.stageTitle.textContent,"I'm Rich.");
  assert.equal(tabs[5].getAttribute('aria-pressed'),'true');
  assert.equal(tabs[5].getAttribute('tabindex'),'0');
  assert.equal(tabs.filter(b=>b.getAttribute('tabindex')==='0').length,1);
  assert.ok(tabs[5].focused);
  tabs[5].fire('keydown',{key:'Home'});
  assert.equal(e.stageTitle.textContent,'Squadron Rush.');
  assert.equal(tabs[0].getAttribute('aria-pressed'),'true');
  assert.equal(tabs[0].getAttribute('tabindex'),'0');
  assert.ok(tabs[0].focused);
});

check('RTL arrow reversal on gallery and work rail',()=>{
  const {e,tabs}=mount({reducedMotion:false,dir:'rtl',lang:'ar'});
  const shot0=e.fShot0.src;
  e.fGallery.fire('keydown',{key:'ArrowLeft'});
  assert.equal(e.fSceneNumber.textContent,'02 / 05');
  assert.equal(e.fGallery.getAttribute('data-f-dir'),'next');
  e.fGallery.fire('keydown',{key:'ArrowRight'});
  assert.equal(e.fSceneNumber.textContent,'01 / 05');
  assert.equal(e.fShot0.src,shot0);
  assert.equal(e.fGallery.getAttribute('data-f-dir'),'prev');
  tabs[1].fire('keydown',{key:'ArrowLeft'});
  assert.equal(e.stageTitle.textContent,'Movit.');
  assert.equal(e.cinemaHero.getAttribute('data-f-dir'),'next');
  tabs[2].fire('keydown',{key:'ArrowRight'});
  assert.equal(e.stageTitle.textContent,'Mural Meow.');
  assert.equal(e.cinemaHero.getAttribute('data-f-dir'),'prev');
});

check('localized #fSceneCaption and #fLive across all 11 languages and all 6 works',()=>{
  const {e,tabs,doc,ids}=mount({reducedMotion:false});
  const langs=['ko','en','zh','ja','es','fr','de','ru','ar','hi','vi'];
  const captionsByLang={};
  for(const language of langs){
    doc.documentElement.setAttribute('lang',language);
    doc.documentElement.setAttribute('dir',language==='ar'?'rtl':'ltr');
    doc.fire('i18n:applied',{detail:{language}});
    captionsByLang[language]=[];
    for(let i=0;i<ids.length;i++){
      tabs[i].fire('click');
      assert.ok(e.fSceneCaption.textContent.length>2,'empty caption for '+language+' '+ids[i]);
      assert.ok(e.fLive.textContent.includes(e.fSceneCaption.textContent),'fLive missing caption for '+language+' '+ids[i]);
      captionsByLang[language].push(e.fSceneCaption.textContent);
    }
  }
  const enCaps=captionsByLang.en;
  for(const language of langs.filter(l=>l!=='en')){
    const sameCount=captionsByLang[language].filter((val,idx)=>val===enCaps[idx]).length;
    assert.equal(sameCount,0,'language '+language+' fell back to English captions');
  }
});

check('reduced motion suppresses animation classes and live drag transform',()=>{
  const {e,tabs}=mount({reducedMotion:true});
  const before=e.fShot0.src;
  e.fNext.fire('click');
  assert.notEqual(e.fShot0.src,before);
  assert.ok(!e.cinemaHero.classList.contains('f-changing'));
  assert.ok(!e.fGallery.classList.contains('f-scene-next'));
  assert.ok(!e.fGallery.classList.contains('f-scene-prev'));
  tabs[0].fire('click');
  assert.equal(e.stageTitle.textContent,'Squadron Rush.');
  assert.ok(!e.cinemaHero.classList.contains('f-work-switch'));
  e.fGallery.fire('pointerdown',{button:0,pointerType:'touch',pointerId:20,clientX:200,clientY:100,target:{closest:()=>null}});
  e.fGallery.fire('pointermove',{pointerId:20,clientX:120,clientY:102});
  assert.equal(e.fGallery.vars['--f-drag-x'],'0px');
  assert.ok(!e.fGallery.classList.contains('f-dragging'));
});

check('store links and detail link visibility across all 6 works',()=>{
  const {e,tabs,ids}=mount({reducedMotion:false});
  const expectIos=[true,true,true,true,false,false];
  const expectDetail=[null,null,'/movit/','/stampit/',null,null];
  for(let i=0;i<ids.length;i++){
    tabs[i].fire('click');
    assert.equal(e.stageIos.hidden,!expectIos[i]);
    if(expectIos[i]) assert.match(e.stageIos.href,/^https:\/\/apps\.apple\.com\//);
    else assert.equal(e.stageIos.href,undefined);
    assert.equal(e.stageAndroid.hidden,false);
    assert.match(e.stageAndroid.href,/^https:\/\/play\.google\.com\/store\/apps\/details\?id=/);
    if(expectDetail[i]){
      assert.equal(e.stageDetail.hidden,false);
      assert.equal(e.stageDetail.href,expectDetail[i]);
    }else{
      assert.equal(e.stageDetail.hidden,true);
      assert.equal(e.stageDetail.href,undefined);
    }
  }
});

console.log('PASS',passed,'F-v2 interaction checks complete. Pure CPU DOM only, no browser.');
