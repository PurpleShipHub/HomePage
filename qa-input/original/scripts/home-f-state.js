(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports) module.exports=api;
  else root.PurpleShipFGallery=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const valid=(c,id)=>c.find(p=>p.id===id);
const wrap=(n,len)=>((n%len)+len)%len;
function catalog(items,dimensions){
  return items.map(p=>{
    const seen=new Set();
    let shots=p.shots.filter(shot=>{
      if(seen.has(shot.src)||!Object.prototype.hasOwnProperty.call(dimensions,shot.src))return false;
      seen.add(shot.src);return true;
    });
    if(!shots.length)throw Error('no available screenshots: '+p.id);
    // Match approved F first scene for Mural; all other real shots follow.
    const preferred=['p04_mural_meow_android_shot1.png','p04_mural_meow_android_shot4.png','p04_mural_meow_android_shot5.png'];
    if(p.id==='mural'&&shots.some(s=>s.src.endsWith(preferred[0]))){
      shots=[...preferred.map(name=>shots.find(s=>s.src.endsWith(name))).filter(Boolean),
          ...shots.filter(s=>!preferred.some(name=>s.src.endsWith(name)))];
    }
    return {...p,shots};
  });
}
function initial(c,id='mural'){if(!c.length)throw Error('no entries');return {id:(valid(c,id)||c[0]).id,shot:0}}
function select(c,s,id){if(!valid(c,id)||s.id===id)return s;return {id,shot:0}}
function move(c,s,n){const p=valid(c,s.id);if(!p||!Number.isInteger(n))return s;return {...s,shot:wrap(s.shot+n,p.shots.length)}}
function cycle(c,s,n){if(!Number.isInteger(n)||!c.length)return s;return select(c,s,c[wrap(c.findIndex(p=>p.id===s.id)+n,c.length)].id)}
function visible(c,s){const p=valid(c,s.id);if(!p)return [];return Array.from({length:Math.min(3,p.shots.length)},(_,i)=>p.shots[wrap(s.shot+i,p.shots.length)])}
return {catalog,initial,select,move,cycle,visible};
});
