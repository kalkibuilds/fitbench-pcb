'use strict';
const {readFileSync}=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const test=require('node:test');
const file=readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const script=/<script>([\s\S]*?)<\/script>/.exec(file)[1];
const {calculate,state}=vm.runInNewContext(script.split('const $=')[0]+';({calculate,state})');
const base={bw:60,bd:40,growth:.1,thick:1.7,top:10,standoff:5,cw:62,cd:42,shrink:.3,zh:21,x:.1,y:0,pos:.03};
const rounded=(n)=>Number(n.toFixed(6));
test('demo worst-case edges, lid, and mount agree with the worked example',()=>{
 const r=calculate(base,[{hx:4,hy:4,hd:3.4,px:4.05,py:4,pd:3}]);
 assert.equal(r.side[0],'right');
 assert.equal(rounded(r.side[1]),.7);
 assert.equal(rounded(r.lid),4.3);
 assert.equal(rounded(r.minimum),.12);
 assert.equal(state(r.minimum,.1),'pass');
});
test('both axes contribute to screw centre mismatch',()=>{
 const {mounts:[m]}=calculate(base,[{hx:4,hy:4,hd:3.4,px:4.12,py:4.16,pd:3}]);
 assert.equal(rounded(m.offset),.2);
 assert.equal(rounded(m.margin),-.03);
 assert.equal(state(m.margin,.1),'fail');
});
test('negative offset pinches left/front and a low lid independently fails',()=>{
 const r=calculate({...base,x:-.95,y:-1.2,zh:16.5},[]);
 assert.equal(rounded(r.edges.left),-.15);
 assert.equal(rounded(r.edges.front),-.4);
 assert.equal(rounded(r.lid),-.2);
 assert.equal(rounded(r.minimum),-.4);
});
test('no holes leaves only XY and Z in the minimum',()=>{
 const r=calculate(base,[]);
 assert.equal(r.mounts.length,0);
 assert.equal(rounded(r.minimum),.7);
});
test('zero contact fails and positive under-target clearance is called out',()=>{
 assert.equal(state(0,0),'fail');
 assert.equal(state(.03,.05),'margin');
 assert.equal(state(.05,.05),'pass');
});
