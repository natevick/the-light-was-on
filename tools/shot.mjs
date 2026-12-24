import fs from 'fs';import zlib from 'zlib';
const [,,wasm,lvl,prefix='shot',passes=16]=process.argv;
const e=(await WebAssembly.instantiate(fs.readFileSync(wasm),{})).instance.exports;e.__wasm_call_ctors?.();
const A=n=>{const p=e.blood_alloc(n,16)>>>0;if(!p)throw 'oom';return p};
const s=A(20);e.moth_sizes(s,5);const Z=[...new Uint32Array(e.memory.buffer,s,5)];console.log('sizes',Z);
const lp=A(40);e.moth_level(+lvl,lp,5);const [b,w,d,st]=new BigUint64Array(e.memory.buffer,lp,5);
const B=A(Z[0]*64),L=A(Z[1]*18),F=A(28*32*18*4),nb=e.moth_furnish(b,w,Number(d),B,64,L,18);
let t=performance.now();const T=n=>{const x=performance.now();console.log(n,(x-t).toFixed(1)+'ms');t=performance.now()};
e.moth_bake(B,nb,L,18,F,28*32*18);T('bake');
const W=480,H=464,so=A(W*H*16),la=A(W*H*72),out=A(W*H*4),on=A(72),off=A(72),m=A(Z[2]);
for(let i=0;i<passes;i++)e.moth_develop(B,nb,L,18,F,28*32*18,W,H,0,H,i,so,W*H*4,la,W*H*18);T(passes+' passes');
const no=A(20000*Z[3]),ta=A(Z[4]);t=performance.now();e.moth_foresee(b,w,Number(d),Number(st),no,20000,ta,1);T('fate');
{const v=new DataView(e.memory.buffer,ta);console.log('states',v.getUint32(0,true),'saved',v.getUint32(4,true),'flights',v.getFloat64(8,true),'safe',v.getFloat64(16,true),'whole',v.getUint32(24,true))}
function png(px,w,h){const crcT=[...Array(256)].map((_,n)=>{let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;return c>>>0});const crc=b=>{let c=~0;for(const x of b)c=crcT[(c^x)&255]^(c>>>8);return ~c>>>0};const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(8+b.length);o.writeUInt32BE(d.length);b.copy(o,4);o.writeUInt32BE(crc(b),4+b.length);return o};const r=Buffer.alloc(h*(w*4+1));for(let y=0;y<h;y++)Buffer.from(px.buffer,px.byteOffset+y*w*4,w*4).copy(r,y*(w*4+1)+1);const ih=Buffer.alloc(13);ih.writeUInt32BE(w);ih.writeUInt32BE(h,4);ih[8]=8;ih[9]=6;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',ih),ch('IDAT',zlib.deflateSync(r)),ch('IEND',Buffer.alloc(0))])}
function frame(name,offs,doorOn,now){const o=new Float32Array(e.memory.buffer,on,18),f=new Float32Array(e.memory.buffer,off,18);o.fill(-10);f.fill(1e9);o[16]=doorOn?-10:1e9;for(const i of offs)f[i]=0;
const v=new DataView(e.memory.buffer,m);v.setFloat32(0,now,true);v.setUint32(4,Number(st),true);v.setUint32(8,Number(st),true);v.setFloat32(12,0,true);v.setFloat32(16,0,true);v.setUint32(20,255,true);v.setBigUint64(24,[0,1,2,3].map(k=>e.moth_sees(b,w,Number(d),Number(st),255,k)>>>0).filter(x=>x<56).reduce((a,x)=>a|1n<<BigInt(x),0n),true);v.setFloat32(32,1,true);
t=performance.now();e.moth_expose(L,18,on,18,off,18,m,1,W,H,0,H,passes,so,W*H*4,la,W*H*18,out,W*H*4);T('frame '+name);
fs.writeFileSync(`${prefix}-${name}.png`,png(new Uint8Array(e.memory.buffer,out,W*H*4),W,H))}
frame('all',[],false,3.2);frame('few',[0,1,2,3,4,5,6,7,8,9],false,3.32);frame('door',[...Array(16).keys()],true,8.4);
