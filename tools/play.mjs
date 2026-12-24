import {chromium} from 'playwright-core';import fs from 'fs';
const [,,dir,a,z]=process.argv;const e=(await WebAssembly.instantiate(fs.readFileSync(dir+'/moth.wasm'),{})).instance.exports;e.__wasm_call_ctors?.();const lp=e.blood_alloc(40,16)>>>0;
const spot=c=>{const p=[c%7+.5,.72,(c/7|0)+.5],s=Math.sin(62*Math.PI/180),k=Math.cos(62*Math.PI/180),d=[p[0]-3.5,p[1]-13*s,p[2]-4-13*k],q=1.42/(-d[1]*s-d[2]*k);return[.5+d[0]*q,(464*.475/480-(d[1]*k-d[2]*s)*q)*480/464]};
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',headless:true});const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true});
const errs=[];p.on('pageerror',x=>errs.push(x.message));await p.addInitScript(n=>{localStorage.moth??=n;Object.defineProperty(navigator,'hardwareConcurrency',{value:3})},a);
await p.goto('file://'+dir+'/dist/index.html');await p.waitForFunction(()=>document.getElementById('undo').disabled);await p.waitForTimeout(400);let won=0;
for(let n=+a;n<=+z;n++){e.moth_level(n,lp,5);let [B,w,D,s]=new BigUint64Array(e.memory.buffer,lp,5),at=Number(s),last=255,d=Number(D);const box=await p.locator('#room').boundingBox();
while(!(B===0n&&at===d)){const h=e.moth_hint(B,w,d,at,last)>>>0,c=e.moth_sees(B,w,d,at,last,h)>>>0,[x,y]=spot(c);await p.touchscreen.tap(box.x+x*box.width,box.y+y*box.height);B=BigInt.asUintN(64,e.moth_fly(B,w,d,at,last,h));at=c;last=h}
try{await p.waitForSelector(n<60?'#next:not([hidden])':'#watch:disabled',{timeout:15000});won++}catch{console.log('failed',n,await p.textContent('#say'))}
if(n<+z)await p.tap('#next')}
console.log(a+'-'+z,'won',won,'errors',errs,'overflow',await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth));await b.close();
