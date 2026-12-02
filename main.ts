// Tiny spreadsheet evaluator — rebuilt fresh in the in-window session (2026-12-02).
import{mkdirSync as m,readdirSync as l,readFileSync as r,writeFileSync as w}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const[D,V,R,N,A,U,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(s=>({e:s}));
const X=v=>v?.e,Y=x=>Number.isFinite(x)?x:U,T=new Date;
const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const P=s=>{
const t=[];let i=0,x;K.lastIndex=0;
while(K.lastIndex<s.length&&(x=K.exec(s)))t.push(x);
const o=v=>t[i]!==void 0&&t[i][5]==v;
const u=(n,a)=>()=>{let x=n();while(t[i]!==void 0&&a.includes(t[i][5]))x=['b',t[i++][5],x,n()];return x;};
const q=()=>{
const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,c=a]=x[3].replaceAll('$','').split(':').map(y=>[y.charCodeAt(0)-64,+y.slice(1)]);return['g',{c1:Math.min(a[0],c[0]),r1:Math.min(a[1],c[1]),c2:Math.max(a[0],c[0]),r2:Math.max(a[1],c[1])},a==c];}
if(x[4]){const y=x[4].toUpperCase();if(o('(')){const a=[];for(i++;!o(')');o(',')&&i++)a.push(d());i++;return['f',y,a];}return y=='TRUE'?['l',!0]:y=='FALSE'?['l',!1]:['x'];}
const y=d();i++;return y;
};
const h=()=>o('-')||o('+')?['n',t[i++][5],h()]:q();
const z=()=>{let x=h();for(;o('%');i++)x=['p',x];return x;};
const d=u(u(u(u(u(z,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return d();
};
const W=s=>{
const M=new Map,o=[];
for(const line of s.split('\n')){
if(!line)continue;
const q=line.indexOf('\t'),f=line.slice(0,q),v=line.slice(q+1),c=f.charCodeAt(0)-64,r=+f.slice(1),x={f:null,v:void 0,circ:!1};
if(v[0]=='='){x.f=P(v.slice(1));o.push([f,c,r]);}
else x.v=v[0]=="'"?v.slice(1):v=='TRUE'?!0:v=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(v)?+v:v;
M.set(r*32+c,x);
}
const a=[...M.values()].filter(x=>x.f),dp=new Map();
for(const f of a){
const s=new Set();
const y=n=>{
if(!Array.isArray(n))return;
if(n[0]=='g'){const q=n[1];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++){const y=M.get(r*32+c);if(y&&y.f)s.add(y);}return;}
for(const x of n)y(x);
};
y(f.f);dp.set(f,[...s]);
}
for(const f of a){
const s=new Set([f]),q=[f];
while(q.length&&!f.circ){
const y=q.pop();
for(const d of dp.get(y)){
if(d==f){f.circ=!0;break;}
if(!s.has(d)){s.add(d);q.push(d);}
}
}
}
const g=(c,r)=>{
const x=M.get(r*32+c);
if(!x)return null;
if(!x.f)return x.v;
if(x.circ)return C;
if(x.v===void 0)x.v=e(x.f)??0;
return x.v;
};
const p=v=>{
if(typeof v=='number')return v;
if(v==null)return 0;
if(X(v))return v;
if(typeof v=='boolean')return v?1:0;
const q=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);
return q?q[2]=='%'?+q[1]/100:+q[1]:V;
};
const t=v=>typeof v=='string'?v:v==null?'':X(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const B=v=>typeof v=='boolean'?v:X(v)?v:v==null?!1:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?!0:v=='FALSE'?!1:V;
const k=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const j=(a,b)=>{
if(a==null)a=typeof b=='number'?0:typeof b=='string'?'':!1;
if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':!1;
const x=k(a),y=k(b);
if(x!=y)return x<y?-1:1;
if(x==1){a=a.toLowerCase();b=b.toLowerCase();}
return a<b?-1:a>b?1:0;
};
const S=(a,b)=>a!=null&&b!=null&&!X(a)&&!X(b)&&k(a)==k(b);
const Q=n=>n[0]=='g'?n[1]:null;
const G=q=>{const o=[];for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)o.push(g(c,r));return o;};
const n=a=>{const o=[];for(const x of a){const q=Q(x);if(q){for(const v of G(q)){if(X(v))return v;if(typeof v=='number')o.push(v);}}else{const v=p(e(x));if(X(v))return v;o.push(v);}}return o;};
const sm=a=>{const x=n(a);if(X(x))return x;let s=0;for(const v of x)s+=v;return[s,x.length];};
const mm=(a,h)=>{const x=n(a);if(X(x))return x;let y=x.length?x[0]:0;for(const v of x)if(h?v>y:v<y)y=v;return y;};
const L=(v,l,t)=>{let f=-1;for(let y=0;y<l.length;y++){const x=l[y];if(!S(x,v))continue;const o=j(x,v);if(t===0){if(o===0)return y;}else if(t===1?o<=0:o>=0)f=y;else break;}return f;};
const H=v=>X(v)?v:Math.trunc(v);
const h=(a,l)=>{if(a.length<1||a.length>2)return V;const s=t(e(a[0]));if(X(s))return s;const n=a.length==2?H(p(e(a[1]))):1;if(X(n))return n;if(n<0)return V;return l?s.slice(0,n):n?s.slice(-n):'';};
const E=(a,y)=>{if(a.length!=1)return V;let n=p(e(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;T.setTime((n-25569)*864e5);return[T.getUTCFullYear(),T.getUTCMonth()+1,T.getUTCDate()][y];};
const F={
SUM:a=>{const y=sm(a);return X(y)?y:Y(y[0]);},
AVERAGE:a=>{const y=sm(a);return X(y)?y:y[1]?Y(y[0]/y[1]):D;},
MIN:a=>mm(a,0),MAX:a=>mm(a,1),
COUNT:a=>{let y=0;for(const x of a){const q=Q(x);if(q){for(const v of G(q))if(typeof v=='number')y++;}else{const v=e(x);if(typeof v=='number')y++;else if(typeof v=='boolean'||(typeof v=='string'&&!X(p(v))))y++;}}return y;},
IF:a=>{if(a.length<2||a.length>3)return V;const c=B(e(a[0]));if(X(c))return c;return c?e(a[1]):a.length==3?e(a[2]):!1;},
VLOOKUP:a=>{if(a.length<3||a.length>4)return V;const v=e(a[0]);if(X(v))return v;if(v==null)return A;const q=Q(a[1]);if(!q)return V;const c=H(p(e(a[2])));if(X(c))return c;const y=a.length==4?B(e(a[3])):!0;if(X(y))return y;if(c<1)return V;if(c>q.c2-q.c1+1)return R;const z=L(v,G({c1:q.c1,r1:q.r1,c2:q.c1,r2:q.r2}),y?1:0);if(z<0)return A;return g(q.c1+c-1,q.r1+z);},
INDEX:a=>{if(a.length<2||a.length>3)return V;const q=Q(a[0]);if(!q)return V;let r=H(p(e(a[1])));if(X(r))return r;let c=1;if(a.length==3){c=H(p(e(a[2])));if(X(c))return c;}else if(q.r1==q.r2&&q.c2>q.c1){c=r;r=1;}if(r<1||c<1)return V;if(r>q.r2-q.r1+1||c>q.c2-q.c1+1)return R;return g(q.c1+c-1,q.r1+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return V;const v=e(a[0]);if(X(v))return v;if(v==null)return A;const q=Q(a[1]);if(!q)return V;let y=1;if(a.length==3){y=H(p(e(a[2])));if(X(y))return y;y=Math.sign(y);}if(q.r1!=q.r2&&q.c1!=q.c2)return A;const z=L(v,G(q),y);return z<0?A:z+1;},
CONCAT:a=>{let s='';for(const x of a){const q=Q(x);for(const v of q?G(q):[e(x)]){const y=t(v);if(X(y))return y;s+=y;}}return s;},
LEFT:a=>h(a,!0),RIGHT:a=>h(a,!1),
LEN:a=>{if(a.length!=1)return V;const y=t(e(a[0]));return X(y)?y:y.length;},
DATE:a=>{if(a.length!=3)return V;const q=[];for(const x of a){const v=H(p(e(x)));if(X(v))return v;q.push(v);}const[y,mo,d]=q;if(y<1900||y>9999)return U;const s=Date.UTC(y,mo-1,d)/864e5+25569;return s<61||s>2958465||s!=s?U:s;},
YEAR:a=>E(a,0),MONTH:a=>E(a,1),DAY:a=>E(a,2),
};
const e=x=>{
switch(x[0]){
case'l':return x[1];
case'x':return N;
case'g':return x[2]?g(x[1].c1,x[1].r1):V;
case'n':{const v=e(x[2]);if(x[1]=='+')return v;const y=p(v);return X(y)?y:y===0?0:-y;}
case'p':{const y=p(e(x[1]));return X(y)?y:y/100;}
case'f':{const f=F[x[1]];return f?f(x[2]):N;}
default:return b(x);
}
};
const b=x=>{
const o=x[1],a=e(x[2]),c=e(x[3]);
if(o=='&'){const s=t(a);if(X(s))return s;const y=t(c);return X(y)?y:s+y;}
if('=<>'.includes(o[0])){
if(X(a))return a;if(X(c))return c;
const y=j(a,c);
return o=='='?y==0:o=='<>'?y!=0:o=='<'?y<0:o=='>'?y>0:o=='<='?y<=0:y>=0;
}
const y=p(a);if(X(y))return y;const z=p(c);if(X(z))return z;
if(o=='+')return Y(y+z);
if(o=='-')return Y(y-z);
if(o=='*')return Y(y*z);
if(o=='/')return z==0?D:Y(y/z);
if(y==0&&z==0)return U;
if(y==0&&z<0)return D;
const v=Math.pow(y,z);
return Number.isNaN(v)?U:Y(v);
};
return o.map(([a,c,r])=>{const v=g(c,r);return a+'\t'+(typeof v=='string'?JSON.stringify(v):X(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(v===0?0:v))+'\n';}).join('');
};
for(const i of l(I).sort()){m(O+'/'+i,{recursive:!0});w(O+'/'+i+'/values.txt',W(r(I+'/'+i+'/workbook.txt','utf8')));}
