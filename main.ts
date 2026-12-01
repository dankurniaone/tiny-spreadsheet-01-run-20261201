import{mkdirSync as k,readdirSync as d,readFileSync as f,writeFileSync as y}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),V=E('#VALUE!'),W=E('#DIV/0!'),X=E('#REF!'),G=E('#NAME?'),N=E('#N/A'),U=E('#NUM!'),Z=E('#CIRC!');
const J=v=>v&&v.e,T=v=>v===null?9:Array.isArray(v)?8:typeof v==='number'?0:typeof v==='string'?1:typeof v==='boolean'?2:3,fi=x=>Number.isFinite(x)?x:U;
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,C=s=>[s.charCodeAt(0)-64,+s.slice(1)],E0=Date.UTC(1899,11,30);
function wb(text){
const S=new Map(),R=[];
let Q;
for(const l of text.split('\n')){
if(!l)continue;
const[ref,s]=l.split('\t'),[c,r]=C(ref),x={c,r,ref};
if(s[0]==='='){Q=[];x.a=P(s.slice(1));x.q=Q;R.push(x)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
S.set(r*32+c,x);
}
const F=[...S.values()].filter(x=>x.a);
const Y=new Set();
for(const f of F){
const s=new Set([f]),q=[];
const ps=v=>{for(const r of v.q)for(const g of F)if(g.c>=r[0]&&g.c<=r[2]&&g.r>=r[1]&&g.r<=r[3])q.push(g)};
ps(f);let v;
while(v=q.pop()){if(v===f){Y.add(f);break}if(s.has(v))continue;s.add(v);ps(v)}
}
const g=(c,r)=>{
const x=S.get(r*32+c);
if(!x)return null;
if(!x.a)return x.v;
if(Y.has(x))return Z;
if(x.v===undefined){const v=x.a();x.v=Array.isArray(v)?V:v??0}
return x.v;
};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,
tn=v=>{
const t=T(v);
if(t===0)return v;
if(t===9)return 0;
if(t===3)return v;
if(t===2)return v?1:0;
const m=NT.exec(v);
return m?+m[1]/(m[2]?100:1):V;
},
tt=v=>{const t=T(v);return t===1?v:t===9?'':t===2?(v?'TRUE':'FALSE'):t===0?String(+v.toPrecision(15)):t===3?v:V},
tb=v=>{
const t=T(v);
if(t===2)return v;
if(t===3)return v;
if(t===9)return false;
if(t===0)return v!==0;
const u=String(v).toUpperCase();
return u==='TRUE'?true:u==='FALSE'?false:V;
},
bl=(v,o)=>v===null?(T(o)===0?0:T(o)===1?'':false):v,
od=(a,b)=>{
a=bl(a,b);b=bl(b,a);
const x=T(a),y=T(b);
if(x!==y)return x<y?-1:1;
if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;
return a<b?-1:a>b?1:0;
},
al=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o},
nu=a=>{
const o=[];
for(const x of a){
if(x[1]){for(const w of al(x[1])){if(J(w))return w;if(T(w)===0)o.push(w)}}
else{const y=tn(x[0]());if(J(y))return y;o.push(y)}
}
return o;
},
lk=(v,l,t)=>{
let f=-1;const y=T(v);
for(let k=0;k<l.length;k++){
const x=l[k];
if(x===null||J(x)||T(x)!==y)continue;
const o=od(x,v);
if(t===0){if(o===0)return k}
else if(t===1?o<=0:o>=0)f=k;
else break;
}
return f;
};
const wh=v=>J(v)?v:Math.trunc(v),ar=(a,l,h)=>a.length<l||a.length>h,
wn=a=>wh(tn(a())),
pa=(a,k)=>{
if(ar(a,1,1))return V;
let n=tn(a[0][0]());if(J(n))return n;
n=Math.floor(n);
if(n<61||n>2958465)return U;
const d=new Date(E0+n*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];
},
si=(a,l)=>{
if(ar(a,1,2))return V;
const t=tt(a[0][0]());if(J(t))return t;
const n=a.length===2?wn(a[1][0]):1;if(J(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n);
},
ag=(a,f)=>{const x=nu(a);return x.e?x:f(x)},
H={
SUM:a=>ag(a,x=>fi(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?fi(x.reduce((s,y)=>s+y,0)/x.length):W),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){if(x[1]){for(const w of al(x[1]))if(T(w)===0)n++}else{const v=x[0]();if(T(v)===0)n++;else if(T(v)===2||(T(v)===1&&!J(tn(v))))n++}}return n},
IF:a=>{if(ar(a,2,3))return V;const c=tb(a[0][0]());if(J(c))return c;return c?a[1][0]():a.length===3?a[2][0]():false},
VLOOKUP:a=>{
if(ar(a,3,4))return V;
const v=a[0][0]();if(J(v))return v;if(v===null)return N;
const q=a[1][1];if(!q)return V;
const c=wn(a[2][0]);if(J(c))return c;
const p=a.length===4?tb(a[3][0]()):true;if(J(p))return p;
if(c<1)return V;
if(c>q[2]-q[0]+1)return X;
const k=lk(v,al([q[0],q[1],q[0],q[3]]),p?1:0);
return k<0?N:g(q[0]+c-1,q[1]+k);
},
INDEX:a=>{
if(ar(a,2,3))return V;
const q=a[0][1];if(!q)return V;
let r=wn(a[1][0]);if(J(r))return r;
let c=1;
if(a.length===3){c=wn(a[2][0]);if(J(c))return c}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return V;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return X;
return g(q[0]+c-1,q[1]+r-1);
},
MATCH:a=>{
if(ar(a,2,3))return V;
const v=a[0][0]();if(J(v))return v;if(v===null)return N;
const q=a[1][1];if(!q)return V;
let t=1;
if(a.length===3){t=wn(a[2][0]);if(J(t))return t;t=Math.sign(t)}
if(q[1]!==q[3]&&q[0]!==q[2])return N;
const k=lk(v,al(q),t);
return k<0?N:k+1;
},
CONCAT:a=>{let s='';for(const x of a){for(const w of x[1]?al(x[1]):[x[0]()]){const t2=tt(w);if(J(t2))return t2;s+=t2}}return s},
LEFT:a=>si(a,1),
RIGHT:a=>si(a,0),
LEN:a=>{if(ar(a,1,1))return V;const t=tt(a[0][0]());return J(t)?t:t.length},
DATE:a=>{
if(ar(a,3,3))return V;
const p=[];
for(const x of a){const v=wn(x[0]);if(J(v))return v;p.push(v)}
const[y,m,d]=p;
if(y<1900||y>9999)return U;
const s=Math.round((Date.UTC(y,m-1,d)-E0)/864e5);
return s<61||s>2958465?U:s;
},
YEAR:a=>pa(a,0),
MONTH:a=>pa(a,1),
DAY:a=>pa(a,2),
};
function bn(op,a,b){
if(op==='&'){const s=tt(a);if(J(s))return s;const t=tt(b);return J(t)?t:s+t}
if(op==='='||op==='<>'||op==='<'||op==='>'||op==='<='||op==='>='){
if(J(a))return a;if(J(b))return b;
if(T(a)===8||T(b)===8)return V;
const o=od(a,b);
return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];
}
const x=tn(a);if(J(x))return x;
const y=tn(b);if(J(y))return y;
if(op==='+')return fi(x+y);
if(op==='-')return fi(x-y);
if(op==='*')return fi(x*y);
if(op==='/')return y?fi(x/y):W;
if(x===0)return y===0?U:y<0?W:0;
return fi(Math.pow(x,y));
}
function P(s){
const t=[];let m;K.lastIndex=0;
while(K.lastIndex<s.length&&(m=K.exec(s)))t.push(m);
let i=0;
const o=v=>t[i]&&t[i][5]===v;
const B=(n,p)=>()=>{
let a=n();
while(t[i]&&p.includes(t[i][5])){
const op=t[i++][5],b=n(),pa=a[0];a=[()=>bn(op,pa(),b[0]()),null];
}
return a;
};
const q=()=>{
const x=t[i++];
if(x[1])return[()=>+x[1],null];
if(x[2])return[()=>x[2].slice(1,-1).replaceAll('""','"'),null];
if(x[3]){
const p=x[3].replaceAll('$','').split(':'),a=C(p[0]),b=C(p[1]||p[0]),r=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];
Q.push(r);
return p[1]?[()=>r,r]:[()=>g(r[0],r[1]),r];
}
if(x[4]){
const w=x[4].toUpperCase();
if(o('(')){
i++;const a=[];
if(!o(')')){a.push(z());while(o(',')){i++;a.push(z())}}
i++;return[()=>Object.hasOwn(H,w)?H[w](a):G,null];
}
return w==='TRUE'||w==='FALSE'?[()=>w==='TRUE',null]:[()=>G,null];
}
const e=z();i++;return e;
};
const u=()=>{
if(o('-')||o('+')){
const op=t[i++][5],a=u();
return[()=>{const v=a[0]();if(op==='+')return v;const x=tn(v);return J(x)?x:x===0?0:-x},null];
}
return q();
};
const c=()=>{
let a=u();
while(o('%')){i++;const b=a;a=[()=>{const x=tn(b[0]());return J(x)?x:x/100},null]}
return a;
};
const z=B(B(B(B(B(c,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return z()[0];
}
const fm=v=>J(v)?v.e:T(v)===2?(v?'TRUE':'FALSE'):T(v)===1?JSON.stringify(v):v===null?'0':v+'';
return R.map(x=>x.ref+'\t'+fm(g(x.c,x.r))+'\n').join('');
}
for(const id of d(I)){k(O+'/'+id,{recursive:true});y(O+'/'+id+'/values.txt',wb(f(I+'/'+id+'/workbook.txt','utf8')))}
