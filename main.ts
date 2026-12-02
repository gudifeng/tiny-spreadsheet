import{
readFileSync as t,
writeFileSync as n,
mkdirSync as r,
readdirSync as e
}from"node:fs";
const o="/input/",
s="/output/",
u=["#DIV/0!",
"#VALUE!",
"#REF!",
"#NAME?",
"#N/A",
"#NUM!",
"#CIRC!"],
f=t=>[1,
t],
c=t=>[2,
t],
i=t=>[4,
u[t]],
l=[0],
a=t=>{
const n=[];
let r,
e=0;
const o=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
while(o.lastIndex<t.length&&(r=o.exec(t)))n.push(r);
const s=t=>n[e]?.[5]===t,
u=(t,r)=>()=>{
let o=t();
while(n[e]&&r.includes(n[e][5]))o=["b",
n[e++][5],
o,
t()];
return o
},
f=()=>{
const t=n[e++];
let r;
if(t[1])r=["v",
[1,
+t[1]]];
else if(t[2])r=["v",
[2,
t[2].slice(1,-1).replaceAll('""','"')]];
else if(t[3]){
const[n,
e=n]=t[3].replaceAll("$","").split(":").map(t=>[t.charCodeAt(0)-64,+t.slice(1)]);
r=["g",
[Math.min(n[0],e[0]),
Math.min(n[1],e[1]),
Math.max(n[0],e[0]),
Math.max(n[1],e[1])],
n===e]
}else if(t[4]){
const n=t[4].toUpperCase(),
o=[];
if(s("(")){
for(e++;!s(")");s(",")&&e++)o.push(c());
e++,
r=["f",
n,
o]
}else r=["v",
"TRUE"===n?[3,
1]:"FALSE"===n?[3,
0]:null]
}else"-"===t[5]||"+"===t[5]?r=["u",
t[5],
f()]:(r=c(),e++);
return s("%")?(e++,["u","%",r]):r
},
c=u(u(u(u(u(f,["^"]),["*","/"]),["+","-"]),["&"]),["=","<>","<",">","<=",">="]);
const result = c()
return result
},
h=t=>{
if(t[0]===4||t[0]===1){return t}
if(t[0]===3){return t[1]?[1,1]:[1,0]}
if(t[0]===0){return [1,0]}
let s=t[1].trim()
let core=s.endsWith('%')?s.slice(0,-1):s
if(core&&core.match(/^[0-9\.eE+-]+$/)&&!Number.isNaN(Number(core))){return [1,s.endsWith("%")?parseFloat(core)/100:parseFloat(core)]}
return i(1)},
g=t=>{
if(t[0]===4||t[0]===2){return t}
if(t[0]===3){return t[1]?[2,"TRUE"]:[2,"FALSE"]}
if(t[0]===0){return [2,""]}
return [2,t[1].toPrecision(15).replace(/\.?0+$/,"")]},
p=t=>{
if(t[0]===4||t[0]===3){return t}
if(t[0]===1){return t[1]!==0?[3,true]:[3,false]}
if(t[0]===0){return [3,0]}
let s=t[1].trim().toUpperCase()
if(s==="TRUE"){return [3,1]}
if(s==="FALSE"){return [3,0]}
return i(1)},
E=(t,n,r)=>{
  if(t[0]===4) return t;
  if(n[0]===4) return n;
  const e = (x) => {
    if(x===1) return f(0);
    if(x===2) return c("");
    return [3, 0];
  };
  if(t[0]===0) t = n[0]===0 ? [1, 0] : e(n[0]);
  if(n[0]===0) n=e(t[0]);
  let o = t[0], s = n[0];
  let u = 0;
  if(o!==s) {
  u = o<s ? -1 : 1;
}else if(o===1) u = t[1] < n[1] ? -1 : (t[1] > n[1] ? 1 : 0);else if(o===2) u = t[1].toLowerCase() < n[1].toLowerCase() ? -1 : (t[1].toLowerCase() > n[1].toLowerCase() ? 1 : 0);else u = t[1] === n[1] ? 0 : (t[1] ? 1 : -1);
  return [3, r==='=' ? u===0 : r==='<>' ? u!==0 : r==='<' ? u<0 : r==='>' ? u>0 : r==='<=' ? u<=0 : r==='>=' ? u>=0 : false];
},
d=(t,n,r)=>{
  let result = -1;
  const operator = r === 0 ? '=' : r > 0 ? '<=' : '>=';
  for (let i = 0; i < t.length; i++) {
    const u = t[i];
    if (u[0] === 4 || u[0] === 0 || u[0] !== n[0]) {
      continue;
    }
    if (E(u, n, operator)[1]) {
      if (r === 0) {
        return i;
      }
      result = i;
    } else {
      if (r !== 0) {
        break;
      }
    }
  }
  return result;
},
M=(t,n)=>{
    if (t.length !== 1) return i(1);
    let v = h(R(t[0]));
    if (v[0] !== 1) return v;
    const c = Math.floor(v[1]);
    if (c < 61 || c > 2958465) return i(5);
    const d = new Date((c - 25569) * 86400000);
    const a = [d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()];
    return f(a[n]);
},
A=(t,n,r)=>{
    for (let i of t) {
        let result = F(i);
        if (result) {
            for (let ref of result) {
                let outcome = n(v(ref));
                if (outcome) {
                    return outcome;
                }
            }
        } else {
            let outcome = r(R(i));
            if (outcome) {
                return outcome;
            }
        }
    }
},
C=(t,n)=>{
if(t.length<1||t.length>2)return i(1);
const z=R(t[0]),r=g(z);
if(4===r[0])return r;
let e=f(1);
if(t[1])e=h(R(t[1]));
return 1!==e[0]?e:e[1]<0?i(1):c(n(r[1],e[1]))
},
T=t=>n=>{
let r=0,
e=0,
o=null;
const s=4===t?(A(n,t=>{1===t[0]&&e++},t=>{(1===t[0]||3===t[0]||2===t[0]&&1===h(t)[0])&&e++}),null):((t,n)=>A(t,t=>4===t[0]?t:1===t[0]?(n(t[1]),null):null,t=>{const r=h(t);return 1===r[0]?(n(r[1]),null):r}))(n,n=>{0===t?r+=n:1===t?(r+=n,e++):2===t?(null===o||n<o)&&(o=n):3===t?(null===o||n>o)&&(o=n):e++});
return s||(0===t?f(r):1===t?e?f(r/e):i(0):f(4===t?e:o??0))},U={SUM:T(0),AVERAGE:T(1),MIN:T(2),MAX:T(3),COUNT:T(4),IF:t=>{const n=p(R(t[0]));return 4===n[0]?n:n[1]?R(t[1]):t[2]?R(t[2]):[3,0]},VLOOKUP:t=>{const n=R(t[0]);if(4===n[0])return n;if(0===n[0])return i(4);if("g"!==t[1][0])return i(1);const r=t[1][1],e=h(R(t[2]));if(1!==e[0])return e;const o=Math.trunc(e[1]),s=t[3]?p(R(t[3])):[3,1];if(4===s[0])return s;if(o<1)return i(1);if(o>r[2]-r[0]+1)return i(2);const u=[];for(let t=r[1];t<=r[3];t++)u.push(v(m(r[0],t)));const f=d(u,n,s[1]?1:0);return f<0?i(4):v(m(r[0]+o-1,r[1]+f))},INDEX:t=>{if("g"!==t[0][0])return i(1);const n=t[0][1],r=h(R(t[1]));if(1!==r[0])return r;let e=Math.trunc(r[1]),o=1;if(t.length>=3){const n=h(R(t[2]));if(1!==n[0])return n;o=Math.trunc(n[1])}else n[1]===n[3]&&n[2]>n[0]&&(o=e,e=1);return e<1||o<1?i(1):e>n[3]-n[1]+1||o>n[2]-n[0]+1?i(2):v(m(n[0]+o-1,n[1]+e-1))},MATCH:t=>{const n=R(t[0]);if(4===n[0])return n;if(0===n[0])return i(4);const r=F(t[1]);if(!r?.length)return i(r?4:1);const e=t.length>=3?R(t[2]):l;if(4===e[0])return e;const o=0===e[0]?[1,1]:h(e);if(1!==o[0])return o;const s=Math.sign(Math.trunc(o[1])),u=r.map(v),c=d(u,n,s);return c<0?i(4):f(c+1)},CONCAT:t=>{let n="";const r=t=>4===t[0]?t:(n+=g(t)[1],null);return A(t,r,r)||c(n)},LEFT:t=>C(t,(t,n)=>t.substring(0,n)),RIGHT:t=>C(t,(t,n)=>t.substring(Math.max(0,t.length-n))),LEN:t=>{if(1!==t.length)return i(1);const n=g(R(t[0]));return 4===n[0]?n:f(n[1].length)},DATE:t=>{if(3!==t.length)return i(1);const n=t.map(t=>h(R(t)));for(const t of n)if(1!==t[0])return t;const r=Math.trunc(n[0][1]);if(r<1900||r>9999)return i(5);const e=Date.UTC(r,n[1][1]-1,n[2][1])/864e5+25569;return e<61||e>2958465?i(5):f(e)},YEAR:t=>M(t,0),MONTH:t=>M(t,1),DAY:t=>M(t,2)},m=(t,n)=>String.fromCharCode(64+t)+n,w=(t,n)=>{const r=[];for(let e=t[1];e<=t[3];e++)for(let o=t[0];o<=t[2];o++){const t=m(o,e);n.has(t)&&r.push(t)}return r},L={"+":(t,n)=>t+n,"-":(t,n)=>t-n,"*":(t,n)=>t*n,"/":(t,n)=>t/n,"^":Math.pow};let v,F,N;const R=t=>{const n=t[0];if("v"===n)return t[1]??i(3);if("g"===n)return t[2]?v(m(t[1][0],t[1][1])):i(1);if("u"===n){const n=h(R(t[2]));return 4===n[0]?n:"%"===t[1]?[1,n[1]/100]:"-"===t[1]?[1,-n[1]]:n}if("f"===n)return U[t[1]]?U[t[1]](t[2]):i(3);const r=t[1],e=R(t[2]);if(4===e[0])return e;const o=R(t[3]);if(4===o[0])return o;if("&"===r)return c(g(e)[1]+g(o)[1]);if(L[r]){const t=h(e);if(4===t[0])return t;const n=h(o);if(4===n[0])return n;if("/"===r&&0===n[1])return i(0);if("^"===r&&0===t[1]&&0===n[1])return i(5);const s=L[r](t[1],n[1]);return isFinite(s)?[1,s]:i(5)}return E(e,o,r)},S=(t,n)=>"g"===t[0]?w(t[1],N).forEach(t=>n.add(t)):"f"===t[0]?t[2].forEach(t=>S(t,n)):"b"===t[0]?(S(t[2],n),S(t[3],n)):"u"===t[0]?S(t[2],n):null;for(const u of e(o))try{const e=new Map,f=[];N=e;for(const n of t(o+u+"/workbook.txt","utf8").split("\n")){const t=n.indexOf("\t");if(t<1)continue;const r=n.slice(0,t),o=n.slice(t+1);"="===o[0]?(e.set(r,{a:a(o.slice(1))}),f.push(r)):e.set(r,{v:"'"===o[0]?[2,o.slice(1)]:"TRUE"===o?[3,1]:"FALSE"===o?[3,0]:/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(o)?[1,+o]:[2,o]})}const c=new Set,h=new Map,g=[],p=t=>{h.set(t,1),g.push(t);const n=new Set;S(e.get(t).a,n);for(const t of n){if(!e.get(t)?.a)continue;const n=h.get(t)??0;if(1===n)for(let n=g.indexOf(t);n<g.length;n++)c.add(g[n]);else n||p(t)}g.pop(),h.set(t,2)};for(const[t,n]of e)n.a&&!h.has(t)&&p(t);const E=t=>{const n=e.get(t);if(!n)return l;if(n.v)return n.v;if(c.has(t))return i(6);if(!n.e)try{n.e=R(n.a)}catch{n.e=i(1)}return n.e};v=E,F=t=>"g"!==t[0]?null:w(t[1],e),r(s+u,{recursive:!0}),n(s+u+"/values.txt",f.map(t=>{return t+"\t"+(1===(n=E(t))[0]?n[1]+"":2===n[0]?JSON.stringify(n[1]):3===n[0]?n[1]?"TRUE":"FALSE":4===n[0]?n[1]:"0")+"\n";var n}).join(""))}catch{}