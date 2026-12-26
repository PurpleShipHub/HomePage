const assert=require('node:assert/strict');
const S=require('./site/scripts/home-f-state.js');
const products=[
{id:'squadron',shots:[{src:'s1'},{src:'missing'},{src:'s2'}]},
{id:'mural',shots:[{src:'m1'},{src:'m2'},{src:'m3'},{src:'m4'},{src:'m5'}]},
{id:'movit',shots:[{src:'v1'}]},
{id:'stampit',shots:[{src:'t1'}]},
{id:'lifecodex',shots:[{src:'l1'}]},
{id:'imrich',shots:[{src:'r1'}]}];
const sizes=Object.fromEntries(['s1','s2','m1','m2','m3','m4','m5','v1','t1','l1','r1'].map(i=>[i,[333,592]]));
const c=S.catalog(products,sizes);let n=0;
function test(label,fn){fn();n++;console.log('PASS',label)}
test('six real product entries; missing screenshots are omitted',()=>{assert.equal(c.length,6);assert.deepEqual(c[0].shots.map(x=>x.src),['s1','s2']);assert.equal(products[0].shots.length,3)});
test('approved default Mural and exact exhibit order',()=>{let s=S.initial(c,'mural');assert.equal(s.id,'mural');assert.deepEqual(S.visible(c,s).map(x=>x.src),['m1','m2','m3'])});
test('rotate next prev and wrap',()=>{let s=S.initial(c,'mural');s=S.move(c,s,-1);assert.equal(s.shot,4);assert.deepEqual(S.visible(c,s).map(x=>x.src),['m5','m1','m2']);s=S.move(c,s,1);assert.equal(s.shot,0)});
test('switch selected work resets scene and does not mutate old state',()=>{let s=S.move(c,S.initial(c,'mural'),2), t=S.select(c,s,'squadron');assert.deepEqual(s,{id:'mural',shot:2});assert.deepEqual(t,{id:'squadron',shot:0});assert.deepEqual(S.visible(c,t).map(x=>x.src),['s1','s2'])});
test('invalid work or move is no-op',()=>{let s=S.initial(c,'mural');assert.equal(S.select(c,s,'other'),s);assert.equal(S.move(c,s,NaN),s)});
test('single scene remains stable without duplicate panels',()=>{let s=S.initial(c,'movit');assert.equal(S.move(c,s,20).shot,0);assert.equal(S.visible(c,s).length,1)});
test('keyboard cycle six works',()=>{let s=S.initial(c,'mural');assert.equal(S.cycle(c,s,-1).id,'squadron');assert.equal(S.cycle(c,S.initial(c,'squadron'),-1).id,'imrich')});
test('catalog fails empty unavailable product',()=>{assert.throws(()=>S.catalog([{id:'no',shots:[{src:'x'}]}],sizes),/no available/)});
console.log(n+' checks pass');
