const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const script=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
function element(){
  return {textContent:'',hidden:false,disabled:false,open:false,href:'',innerHTML:'',
    events:{},attrs:{},classes:new Set(),
    addEventListener(type,fn){this.events[type]=fn;},
    setAttribute(key,value){this.attrs[key]=value;},
    classList:{toggle(){}},
    click(){this.events.click?.();}};
}
const ids={};
const get=id=>ids[id]??=element();
const keys=['rnaFact','rnaDidYouKnow'];
for(const prefix of keys)for(const suffix of ['Title','Category','Text','Details','Source','Counter','LearnMore','Next'])get(prefix+suffix);
let day=20811,tick;
const document={getElementById:id=>ids[id]??null,querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}};
vm.runInNewContext(script('learning-tools.js'),{document,Date:{now:()=>day*86400000},setInterval:fn=>{tick=fn;return 1;},clearInterval(){}});
const initialSpot=get('rnaFactTitle').textContent,initialClassic=get('rnaDidYouKnowTitle').textContent;
assert.match(get('rnaFactCategory').textContent,/Dec \d+, 2026/);
assert.match(get('rnaFactSource').href,/^https:\/\/doi.org\//);
get('rnaFactNext').click();
assert.notEqual(get('rnaFactTitle').textContent,initialSpot);
assert.equal(get('rnaDidYouKnowTitle').textContent,initialClassic);
const secondSpot=get('rnaFactTitle').textContent;
get('rnaDidYouKnowNext').click();
assert.notEqual(get('rnaDidYouKnowTitle').textContent,initialClassic);
assert.equal(get('rnaFactTitle').textContent,secondSpot);
const seen=new Set();
for(let i=0;i<16;i++){seen.add(get('rnaFactTitle').textContent);get('rnaFactNext').click();}
assert.equal(seen.size,16);
const classics=new Set();
for(let i=0;i<11;i++){classics.add(get('rnaDidYouKnowTitle').textContent);get('rnaDidYouKnowNext').click();}
assert.equal(classics.size,11);
day+=1;tick();assert.match(get('rnaFactCategory').textContent,/Dec \d+, 2026/);

const nt=Array.from({length:76},element);
for(const id of ['chainGrowth','sequenceReveal','growthCount','growthReplay','growthSkip','growthStatus'])get(id);
const timers=new Map();let token=0;
const ctx=vm.createContext({document:{getElementById:get,querySelectorAll:()=>nt},
  RNA_SEQUENCE:'AGCU'.repeat(19),BASE_COLORS:{A:'red',G:'green',C:'gold',U:'blue'},
  window:{matchMedia:()=>({matches:false})},
  setTimeout:fn=>{timers.set(++token,fn);return token;},
  clearTimeout:id=>timers.delete(id)});
vm.runInContext(script('primary-animation.js'),ctx);
vm.runInContext('playPrimaryAnimation()',ctx);
assert.equal(get('growthCount').textContent,'1 / 76 nucleotides');
assert.equal(timers.size,1);
vm.runInContext('skipPrimaryAnimation()',ctx);
assert.equal(timers.size,0);
assert.equal(get('growthCount').textContent,'76 / 76 nucleotides');
assert.ok(nt.every(n=>!n.disabled&&n.attrs['aria-hidden']==='false'));
assert.equal(get('chainGrowth').hidden,true);
assert.equal(get('sequenceReveal').hidden,false);
assert.equal(get('growthSkip').disabled,true);
vm.runInContext('playPrimaryAnimation()',ctx);
assert.equal(get('chainGrowth').hidden,false);
assert.equal(get('growthSkip').disabled,false);
assert.equal(timers.size,1);
vm.runInContext('skipPrimaryAnimation();enterPrimaryAnimation()',ctx);
assert.equal(timers.size,0);
assert.equal(get('growthCount').textContent,'76 / 76 nucleotides');
console.log('PASS: independent learning and research decks, daily rotation, full skip and replay state.');
