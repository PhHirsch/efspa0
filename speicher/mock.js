const fs=require('fs'),http=require('http'),vm=require('vm');
class Range{constructor(sh,r,c,nr,nc){Object.assign(this,{sh,r,c,nr:nr||1,nc:nc||1})}
 setValue(v){this.sh.set(this.r,this.c,v);return this}
 setValues(vs){vs.forEach((row,i)=>row.forEach((v,j)=>this.sh.set(this.r+i,this.c+j,v)));return this}
 setNumberFormat(){return this} setFontWeight(){return this} getValue(){const r=this.sh.d[this.r-1];return r?(r[this.c-1]??''):''}
 getValues(){const o=[];for(let i=0;i<this.nr;i++){const r=this.sh.d[this.r-1+i]||[];o.push(Array.from({length:this.nc},(_,j)=>r[this.c-1+j]??''))}return o}}
class Sheet{constructor(n){this.name=n;this.d=[]}
 set(r,c,v){while(this.d.length<r)this.d.push([]);const row=this.d[r-1];while(row.length<c)row.push("");row[c-1]=v}
 getLastRow(){return this.d.length} appendRow(a){this.d.push(a.slice())}
 getRange(r,c,nr,nc){if(typeof r==="string")return new Range(this,1,1);return new Range(this,r,c,nr,nc)}
 getDataRange(){const w=Math.max(...this.d.map(r=>r.length),0);return{getValues:()=>this.d.map(r=>{const x=r.slice();while(x.length<w)x.push("");return x})}}
 setFrozenRows(){} setColumnWidth(){} setFrozenColumns(){} clearContents(){this.d=[]}}
const ss={sheets:{},getSheetByName(n){return this.sheets[n]||null},insertSheet(n){return this.sheets[n]=new Sheet(n)},getSheets(){return Object.values(this.sheets)},deleteSheet(s){delete this.sheets[s.name]}};
const _c={},_p={};const ctx={UrlFetchApp:{fetch:()=>({getResponseCode:()=>200,getContentText:()=>fs.readFileSync('/home/claude/efspa0/shop.json','utf8')})},CacheService:{getScriptCache:()=>({get:k=>_c[k]||null,put:(k,v)=>{_c[k]=v},remove:k=>{delete _c[k]}})},PropertiesService:{getScriptProperties:()=>({getProperty:k=>_p[k]||null,setProperty:(k,v)=>{_p[k]=v}})},Logger:{log:console.log},SpreadsheetApp:{getActive:()=>ss},LockService:{getScriptLock:()=>({waitLock(){},releaseLock(){}})},
 Utilities:{formatDate:(d,tz,f)=>{const p=n=>String(n).padStart(2,'0');return f.replace('yyyy',d.getFullYear()).replace('MM',p(d.getMonth()+1)).replace('dd',p(d.getDate())).replace(/^M$/,String(d.getMonth()+1)).replace('u',String(d.getDay()||7)).replace('H',String(d.getHours()))}},ContentService:{MimeType:{JSON:1},createTextOutput:t=>({t,setMimeType(){return this}})},Date,Math,JSON,String,Number,Object};
vm.createContext(ctx);vm.runInContext(fs.readFileSync('Code.gs','utf8'),ctx);
ctx.einrichten();
const sp=ss.getSheetByName("Spieler");sp.d[1][1]="1234";sp.d[2][1]="0456";sp.d[1][2]=500; // Nr1 PIN 123 with 500 coins
if(process.env.SEED){const er=ss.getSheetByName("Ergebnisse");const D=k=>new Date(Date.now()-k*864e5);
 er.appendRow([D(3),1,"numeros",0,3,40,1,600,40]);er.appendRow([D(2),1,"posesivos",2,3,40,1,600,45]);er.appendRow([D(1),1,"daily",1,3,15,1,100,10]);
 for(let i=0;i<300;i++)er.appendRow([D(5+i%20),2+(i%20),"hay-estar",1,3,40,1,500,20]);}
if(process.env.SEED){const cat=JSON.parse(fs.readFileSync('catalog.json','utf8')),shop=JSON.parse(fs.readFileSync('../shop.json','utf8')).house;let q=7;const R=n=>(q=(q*16807)%2147483647)%n,pk=a=>a[R(a.length)];
 for(let i=2;i<25;i++){const e={},h={};["skin","eyes","hairstyle","haircolor","top","hat","glasses"].forEach(s=>e[s]=pk(cat.filter(c=>c.slot===s)).id);Object.keys(shop.default).forEach(s=>{const f=s.startsWith("yard")?"yard":s.startsWith("roofx")?"roofx":s;h[s]=pk(Object.keys(shop.items).filter(k=>shop.items[k][0]===f))});const r=sp.d[i];while(r.length<12)r.push("");r[4]=JSON.stringify(e);r[9]=JSON.stringify(h);const er=ss.getSheetByName("Ergebnisse"),G=["a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w"];for(let k=0;k<i;k++)er.appendRow([new Date(Date.now()-9e8),i,"spiel-"+G[k],1,3,40,1,100,20]);}
 sp.d[1][10]=JSON.stringify(["la mudanza","el ruido","el armario"]);}
http.createServer((req,res)=>{let b="";req.on("data",c=>b+=c);req.on("end",()=>{
 res.setHeader("Access-Control-Allow-Origin","*");
 if(req.method==="POST"){const o=ctx.doPost({postData:{contents:b}});res.end(o.t)}
 else if(req.url==="/pin30"){res.end(JSON.stringify(sp.d.find(r=>String(r[0])==="30")[1]))}
 else if(req.url==="/dump"){res.end(JSON.stringify({st:(ss.getSheetByName("Statistik")||{d:[]}).d,sn:(ss.getSheetByName("Stadtname")||{d:[]}).d,sp:sp.d.slice(0,4),er:ss.getSheetByName("Ergebnisse").d,ub:ss.getSheetByName("Übersicht").d.slice(0,4)},null,1))}
 else res.end(ctx.doGet().t)})}).listen(8787,()=>console.log("up"));
