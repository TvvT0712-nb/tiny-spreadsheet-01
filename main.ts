import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',X=e=>({e:e}),Y=v=>v&&v.e!==void 0,_=v=>typeof v=='number',Z='#DIV/0! #VALUE! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ');
const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|\$?([A-Z])\$?(\d{1,3})(?::\$?([A-Z])\$?(\d{1,3}))?|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)],Q=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>_(v)?v:v===null?0:Y(v)?v:typeof v=='boolean'?(v?1:0):(m=>m?+m[1]/(m[2]?100:1):X(1))(Q.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':Y(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'';
const B=v=>typeof v=='boolean'?v:Y(v)?v:v===null?false:_(v)?v!==0:{'TRUE':true,'FALSE':false}[v.toUpperCase()]??X(1);
const T=v=>_(v)?0:typeof v=='string'?1:2;
const K2=(v,w)=>v===null?[0,'',false][T(w)]:v;
const H=(a,b)=>{a=K2(a,b);b=K2(b,a);const r=T(a),s=T(b);return r-s||(r===1?(a=a.toLowerCase(),b=b.toLowerCase(),(a<b)-(a>b)):a-b)};
const W=v=>Y(v)?v:Math.trunc(v);
const R=(a,l,h)=>a.length<l||a.length>h;
function P(t){const s=[...t.matchAll(K)],T=[];let i=0;const o=v=>s[i]&&s[i][8]==v,Z=(a,b)=>()=>{let c=a();for(;s[i]&&b.includes(s[i][8]);)c=['b',s[i++][8],c,a()];return c},w=()=>{const t=s[i++];if(!t)return['l',0];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const a=A(t[3]+t[4]),b=t[5]===void 0?a:A(t[5]+t[6]),g=[a[0],a[1],b[0],b[1]];T.push(g);return[t[5]===void 0?'r':'g',...g]}if(t[7]){const x=t[7].toUpperCase();if(o('(')){i++;const a=[];while(!o(')')){a.push(C());if(o(','))i++}i++;return['f',x,a]}return x=='TRUE'||x=='FALSE'?['l',x=='TRUE']:['x',x]}const e=C();i++;return e},U=()=>o('-')?(i++,['n',U()]):o('+')?(i++,U()):w(),G=()=>{let a=U();for(;o('%');i++)a=['b','*',a,['l',.01]];return a},C=Z(Z(Z(Z(Z(G,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);const a=C();a.t=T;return a}
const J=Date.UTC(1899,11,30),D=(y,m,d)=>(Date.UTC(y,m-1,d)-J)/864e5,V=s=>{const t=new Date(J+s*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()]};
function E(s){const c={};for(const l of s.split('\n')){if(!l)continue;const[r,t]=l.split('\t'),[a,d]=A(r),x={c:a,r:d,f:r};if(t[0]=='='){x.q=P(t.slice(1))}else x.v=t[0]=="'"?t.slice(1):t=='TRUE'?true:t=='FALSE'?false:t&&+t==t?+t:t;c[d*32+a]=x}
const f=Object.values(c).filter(x=>x.q);
for(const x of f){const s=new Set;for(const q of x.q.t)for(const y of f)if(y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3])s.add(y);x.d=[...s]}
const z=new Set;for(const x of f){const s=new Set,w=[x];while(w.length){const v=w.pop();if(s.has(v))continue;s.add(v);for(const u of v.d)if(u==x)z.add(x);else w.push(u)}}
const j=x=>isFinite(x)?x:X(5);
const G=(a,r)=>(x=>!x?null:!x.q?x.v:z.has(x)?X(6):x.v==null?((x.v=e(x.q))===null?x.v=0:x.v):x.v)(c[r*32+a]);
const U=q=>q[0]=='g'||q[0]=='r'?q.slice(1):null;
const C=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let a=q[0];a<=q[2];a++)o.push(G(a,r));return o};
const L=(v,l,t)=>{let f=-1;for(const[k,x]of l.entries()){if(x===null||Y(x)||T(x)!==T(v))continue;const o=H(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const d=(a,l)=>R(a,1,2)?X(1):(t=>Y(t)?t:(w=>Y(w)?w:w<0?X(1):l?t.slice(0,w):w===0?'':t.slice(-w))(a.length==2?N(a[1]):1))(S(e(a[0])));
const g=(a,k)=>R(a,1,1)?X(1):(w=>Y(w)?w:(w=Math.floor(w))<61||w>2958465?X(5):V(w)[k])(n(e(a[0])));
const y=(a,f)=>{const o=[];for(const x of a){const q=U(x);if(q){for(const v of C(q)){if(Y(v))return v;if(_(v))o.push(v)}}else{const v=n(e(x));if(Y(v))return v;o.push(v)}}return f(o)},r=x=>j(x.reduce((s,v)=>s+v,0));
const N=a=>W(n(e(a)));
const u={SUM:a=>y(a,r),AVERAGE:a=>y(a,x=>x.length?j(r(x)/x.length):X(0)),MIN:a=>y(a,x=>x.length?Math.min(...x):0),MAX:a=>y(a,x=>x.length?Math.max(...x):0),COUNT:a=>{let k=0;for(const x of a){const q=U(x);if(q){for(const v of C(q))if(_(v))k++;continue}const v=e(x);if(_(v))k++;else if(typeof v=='boolean'||typeof v=='string'&&!Y(n(v)))k++}return k},IF:a=>R(a,2,3)?X(1):(k=>Y(k)?k:k?e(a[1]):a.length==3?e(a[2]):false)(B(e(a[0]))),VLOOKUP:a=>{if(R(a,3,4))return X(1);const v=e(a[0]);if(Y(v))return v;if(v===null)return X(4);const q=U(a[1]);if(!q)return X(1);const k=N(a[2]);if(Y(k))return k;const t=a.length==4?B(e(a[3])):true;if(Y(t))return t;if(k<1)return X(1);if(k>q[2]-q[0]+1)return X(2);const y=L(v,C([q[0],q[1],q[0],q[3]]),t?1:0);return y<0?X(4):G(q[0]+k-1,q[1]+y)},INDEX:a=>{if(R(a,2,3))return X(1);const q=U(a[0]);if(!q)return X(1);let r=N(a[1]);if(Y(r))return r;let k=1;if(a.length==3){k=N(a[2]);if(Y(k))return k}else if(q[1]==q[3]&&q[2]>q[0]){k=r;r=1}if(r<1||k<1)return X(1);if(r>q[3]-q[1]+1||k>q[2]-q[0]+1)return X(2);return G(q[0]+k-1,q[1]+r-1)},MATCH:a=>{if(R(a,2,3))return X(1);const v=e(a[0]);if(Y(v))return v;if(v===null)return X(4);const q=U(a[1]);if(!q)return X(1);let t=a.length==3?N(a[2]):1;if(Y(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return X(4);const k=L(v,C(q),t);return k<0?X(4):k+1},CONCAT:a=>{let s='';for(const x of a){const q=U(x);for(const v of q?C(q):[e(x)]){const t=S(v);if(Y(t))return t;s+=t}}return s},LEFT:a=>d(a,1),RIGHT:a=>d(a,0),LEN:a=>R(a,1,1)?X(1):(t=>Y(t)?t:t.length)(S(e(a[0]))),DATE:a=>{if(R(a,3,3))return X(1);const p=[];for(const x of a){const v=N(x);if(Y(v))return v;p.push(v)}const s=D(p[0],p[1],p[2]);return s<61||s>2958465||s!=s?X(5):s},YEAR:a=>g(a,0),MONTH:a=>g(a,1),DAY:a=>g(a,2)};
const h=(o,a,b)=>o=='&'?(s=>Y(s)?s:(t=>Y(t)?t:s+t)(S(b)))(S(a)):'<=>'.includes(o[0])?Y(a)?a:Y(b)?b:(r=>o=='='?r===0:o=='<>'?r!==0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0)(H(a,b)):(x=>Y(x)?x:(y=>Y(y)?y:o=='+'?j(x+y):o=='-'?j(x-y):o=='*'?j(x*y):o=='/'?y===0?X(0):j(x/y):x===0&&y===0?X(5):x===0&&y<0?X(0):(p=>p!=p?X(5):j(p))(x**y))(n(b)))(n(a));
const e=q=>q[0]=='l'?q[1]:q[0]=='r'?G(q[1],q[2]):q[0]=='g'?X(1):q[0]=='x'?X(3):q[0]=='n'?(v=>(x=>Y(x)?x:x===0?0:-x)(n(v)))(e(q[1])):q[0]=='f'?(u[q[1]]?u[q[1]](q[2]):X(3)):h(q[1],e(q[2]),e(q[3]));
const $=v=>Y(v)?Z[v.e]:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v+'';
return f.map(x=>x.f+'\t'+$(G(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I)){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',E(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
