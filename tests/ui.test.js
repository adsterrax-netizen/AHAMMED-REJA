// A lightweight DOM event harness tests app.js state transitions without a browser.
// It does not test rendering, clipboard permissions, CSS, or browser download behavior.
const test=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs'),path=require('node:path'),E=require('../src/engine.js');
const src=fs.readFileSync(path.join(__dirname,'../src/app.js'),'utf8');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function start(storage=new Map()){
  class Node{
    constructor(tag='div'){this.tag=tag;this.children=[];this.listeners={};this.attrs={};this.value='';this.disabled=false;this.checked=false;this.dataset={};this.files=[];}
    append(...items){this.children.push(...items)} replaceChildren(){this.children=[]}
    setAttribute(key,val){this.attrs[key]=val} addEventListener(name,fn){this.listeners[name]=fn}
    fire(name){return this.listeners[name]?.({preventDefault(){}})} click(){if(!this.disabled)return this.fire('click')}
  }
  const ids=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new Node()]));
  for(const id of ['generate','export','review','copy','download'])ids[id].disabled=true;
  const tabs=['video','storyboard','upload','handoff'].map(name=>Object.assign(new Node('button'),{dataset:{tab:name}}));
  const doc={getElementById:id=>ids[id],querySelectorAll:q=>q==='[data-tab]'?tabs:[],createElement:tag=>new Node(tag)};
  const ctx={document:doc,window:{ReelEngine:E},localStorage:{setItem:(k,v)=>storage.set(k,v),getItem:k=>storage.get(k)},console};
  vm.runInNewContext(src,ctx);
  return {ids,tabs,storage}
}
test('example generation, tab switching, approval gate, revision and reload',()=>{
 const {ids,tabs,storage}=start();ids.example.click();assert.equal(ids.timeline.children.length,6);assert.equal(ids.generate.disabled,false);
 ids.generate.click();assert.match(ids.output.value,/Exactly 15 seconds/);assert.equal(ids.download.disabled,true);
 ids.review.checked=true;ids.review.fire('change');assert.equal(ids.download.disabled,false);
 ids.output.value='Updated';ids.output.fire('input');assert.equal(ids.download.disabled,true);
 tabs[1].click();assert.match(ids.output.value,/6 numbered panels/);assert.equal(ids.review.checked,false);
 ids.review.checked=true;ids.review.fire('change');assert.equal(ids.copy.disabled,false);
 const reopened=start(storage).ids;assert.equal(reopened.timeline.children.length,6);assert.match(reopened.output.value,/6 numbered panels/);assert.equal(reopened.copy.disabled,true);
});
test('invalid timeline blocks pack and edits invalidate prior approved output',()=>{
 const {ids}=start();ids.example.click();ids.generate.click();ids.review.checked=true;ids.review.fire('change');
 const sec=ids.timeline.children[0].children[0].children[0];sec.value='9';sec.fire('input');assert.equal(ids.generate.disabled,true);assert.equal(ids.copy.disabled,true);
 sec.value='3';sec.fire('input');assert.equal(ids.generate.disabled,false);assert.equal(ids.output.value,'');
});
test('edited brief cannot be silently bypassed by timeline changes',()=>{
 const {ids}=start();ids.example.click();ids.idea.value='New idea';ids.idea.fire('input');assert.equal(ids.generate.disabled,true);
 const sec=ids.timeline.children[0].children[0].children[0];sec.value='3';sec.fire('input');assert.equal(ids.generate.disabled,true);
 ids.brief.fire('submit');assert.equal(ids.generate.disabled,false);ids.generate.click();assert.match(ids.output.value,/New idea/);
});
test('import rejects invalid JSON and restores valid reusable projects',async()=>{
 const {ids}=start();
 ids.import.files=[{size:3,text:async()=>'{'}];await ids.import.fire('change');assert.match(ids.status.textContent,/Import failed/);
 const p=E.create({idea:'A lantern',duration:12,count:4,genre:'makeover'});ids.import.files=[{size:200,text:async()=>JSON.stringify(p)}];await ids.import.fire('change');assert.equal(ids.timeline.children.length,4);assert.equal(ids.idea.value,'A lantern');assert.equal(ids.export.disabled,false);
});
