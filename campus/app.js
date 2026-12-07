(()=>{var dm=Object.create;var So=Object.defineProperty;var fm=Object.getOwnPropertyDescriptor;var pm=Object.getOwnPropertyNames;var mm=Object.getPrototypeOf,gm=Object.prototype.hasOwnProperty;var _m=(i,e)=>()=>(i&&(e=i(i=0)),e);var Zn=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),vm=(i,e)=>{for(var t in e)So(i,t,{get:e[t],enumerable:!0})},ku=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of pm(e))!gm.call(i,s)&&s!==t&&So(i,s,{get:()=>e[s],enumerable:!(n=fm(e,s))||n.enumerable});return i};var Bu=(i,e,t)=>(t=i!=null?dm(mm(i)):{},ku(e||!i||!i.__esModule?So(t,"default",{value:i,enumerable:!0}):t,i)),ym=i=>ku(So({},"__esModule",{value:!0}),i);var ls={};vm(ls,{Headers:()=>Fh,Request:()=>Bx,Response:()=>zx,default:()=>Oh,fetch:()=>kx});var Fx,ir,kx,Oh,Fh,Bx,zx,Ni=_m(()=>{"use strict";Fx=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},ir=Fx(),kx=ir.fetch,Oh=ir.fetch.bind(ir),Fh=ir.Headers,Bx=ir.Request,zx=ir.Response});var yf=Zn(Bh=>{"use strict";Object.defineProperty(Bh,"__esModule",{value:!0});var kh=class extends Error{constructor(e){super(e.message),this.name="PostgrestError",this.details=e.details,this.hint=e.hint,this.code=e.code}};Bh.default=kh});var Hh=Zn($r=>{"use strict";var xf=$r&&$r.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty($r,"__esModule",{value:!0});var Vx=xf((Ni(),ym(ls))),Gx=xf(yf()),zh=class{constructor(e){this.shouldThrowOnError=!1,this.method=e.method,this.url=e.url,this.headers=e.headers,this.schema=e.schema,this.body=e.body,this.shouldThrowOnError=e.shouldThrowOnError,this.signal=e.signal,this.isMaybeSingle=e.isMaybeSingle,e.fetch?this.fetch=e.fetch:typeof fetch>"u"?this.fetch=Vx.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=Object.assign({},this.headers),this.headers[e]=t,this}then(e,t){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),this.method!=="GET"&&this.method!=="HEAD"&&(this.headers["Content-Type"]="application/json");let n=this.fetch,s=n(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async r=>{var o,a,c;let h=null,u=null,d=null,p=r.status,f=r.statusText;if(r.ok){if(this.method!=="HEAD"){let m=await r.text();m===""||(this.headers.Accept==="text/csv"||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?u=m:u=JSON.parse(m))}let y=(o=this.headers.Prefer)===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),v=(a=r.headers.get("content-range"))===null||a===void 0?void 0:a.split("/");y&&v&&v.length>1&&(d=parseInt(v[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(u)&&(u.length>1?(h={code:"PGRST116",details:`Results contain ${u.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},u=null,d=null,p=406,f="Not Acceptable"):u.length===1?u=u[0]:u=null)}else{let y=await r.text();try{h=JSON.parse(y),Array.isArray(h)&&r.status===404&&(u=[],h=null,p=200,f="OK")}catch{r.status===404&&y===""?(p=204,f="No Content"):h={message:y}}if(h&&this.isMaybeSingle&&(!((c=h?.details)===null||c===void 0)&&c.includes("0 rows"))&&(h=null,p=200,f="OK"),h&&this.shouldThrowOnError)throw new Gx.default(h)}return{error:h,data:u,count:d,status:p,statusText:f}});return this.shouldThrowOnError||(s=s.catch(r=>{var o,a,c;return{error:{message:`${(o=r?.name)!==null&&o!==void 0?o:"FetchError"}: ${r?.message}`,details:`${(a=r?.stack)!==null&&a!==void 0?a:""}`,hint:"",code:`${(c=r?.code)!==null&&c!==void 0?c:""}`},data:null,count:null,status:0,statusText:""}})),s.then(e,t)}};$r.default=zh});var Gh=Zn(Xr=>{"use strict";var Wx=Xr&&Xr.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Xr,"__esModule",{value:!0});var $x=Wx(Hh()),Vh=class extends $x.default{select(e){let t=!1,n=(e??"*").split("").map(s=>/\s/.test(s)&&!t?"":(s==='"'&&(t=!t),s)).join("");return this.url.searchParams.set("select",n),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(e,{ascending:t=!0,nullsFirst:n,foreignTable:s,referencedTable:r=s}={}){let o=r?`${r}.order`:"order",a=this.url.searchParams.get(o);return this.url.searchParams.set(o,`${a?`${a},`:""}${e}.${t?"asc":"desc"}${n===void 0?"":n?".nullsfirst":".nullslast"}`),this}limit(e,{foreignTable:t,referencedTable:n=t}={}){let s=typeof n>"u"?"limit":`${n}.limit`;return this.url.searchParams.set(s,`${e}`),this}range(e,t,{foreignTable:n,referencedTable:s=n}={}){let r=typeof s>"u"?"offset":`${s}.offset`,o=typeof s>"u"?"limit":`${s}.limit`;return this.url.searchParams.set(r,`${e}`),this.url.searchParams.set(o,`${t-e+1}`),this}abortSignal(e){return this.signal=e,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return this.method==="GET"?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:e=!1,verbose:t=!1,settings:n=!1,buffers:s=!1,wal:r=!1,format:o="text"}={}){var a;let c=[e?"analyze":null,t?"verbose":null,n?"settings":null,s?"buffers":null,r?"wal":null].filter(Boolean).join("|"),h=(a=this.headers.Accept)!==null&&a!==void 0?a:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${o}; for="${h}"; options=${c};`,o==="json"?this:this}rollback(){var e;return((e=this.headers.Prefer)!==null&&e!==void 0?e:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}};Xr.default=Vh});var Ua=Zn(qr=>{"use strict";var Xx=qr&&qr.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(qr,"__esModule",{value:!0});var qx=Xx(Gh()),Wh=class extends qx.default{eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){return this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParams.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),this}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeAllOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(",")}}`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${t.join(",")}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilike.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(all).{${t.join(",")}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.append(e,`ilike(any).{${t.join(",")}}`),this}is(e,t){return this.url.searchParams.append(e,`is.${t}`),this}in(e,t){let n=Array.from(new Set(t)).map(s=>typeof s=="string"&&new RegExp("[,()]").test(s)?`"${s}"`:`${s}`).join(",");return this.url.searchParams.append(e,`in.(${n})`),this}contains(e,t){return typeof t=="string"?this.url.searchParams.append(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join(",")}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}containedBy(e,t){return typeof t=="string"?this.url.searchParams.append(e,`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(",")}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}rangeGt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t){return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.url.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.url.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return typeof t=="string"?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.append(e,`ov.{${t.join(",")}}`),this}textSearch(e,t,{config:n,type:s}={}){let r="";s==="plain"?r="pl":s==="phrase"?r="ph":s==="websearch"&&(r="w");let o=n===void 0?"":`(${n})`;return this.url.searchParams.append(e,`${r}fts${o}.${t}`),this}match(e){return Object.entries(e).forEach(([t,n])=>{this.url.searchParams.append(t,`eq.${n}`)}),this}not(e,t,n){return this.url.searchParams.append(e,`not.${t}.${n}`),this}or(e,{foreignTable:t,referencedTable:n=t}={}){let s=n?`${n}.or`:"or";return this.url.searchParams.append(s,`(${e})`),this}filter(e,t,n){return this.url.searchParams.append(e,`${t}.${n}`),this}};qr.default=Wh});var Xh=Zn(Yr=>{"use strict";var jx=Yr&&Yr.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Yr,"__esModule",{value:!0});var jr=jx(Ua()),$h=class{constructor(e,{headers:t={},schema:n,fetch:s}){this.url=e,this.headers=t,this.schema=n,this.fetch=s}select(e,{head:t=!1,count:n}={}){let s=t?"HEAD":"GET",r=!1,o=(e??"*").split("").map(a=>/\s/.test(a)&&!r?"":(a==='"'&&(r=!r),a)).join("");return this.url.searchParams.set("select",o),n&&(this.headers.Prefer=`count=${n}`),new jr.default({method:s,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(e,{count:t,defaultToNull:n=!0}={}){let s="POST",r=[];if(this.headers.Prefer&&r.push(this.headers.Prefer),t&&r.push(`count=${t}`),n||r.push("missing=default"),this.headers.Prefer=r.join(","),Array.isArray(e)){let o=e.reduce((a,c)=>a.concat(Object.keys(c)),[]);if(o.length>0){let a=[...new Set(o)].map(c=>`"${c}"`);this.url.searchParams.set("columns",a.join(","))}}return new jr.default({method:s,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}upsert(e,{onConflict:t,ignoreDuplicates:n=!1,count:s,defaultToNull:r=!0}={}){let o="POST",a=[`resolution=${n?"ignore":"merge"}-duplicates`];if(t!==void 0&&this.url.searchParams.set("on_conflict",t),this.headers.Prefer&&a.push(this.headers.Prefer),s&&a.push(`count=${s}`),r||a.push("missing=default"),this.headers.Prefer=a.join(","),Array.isArray(e)){let c=e.reduce((h,u)=>h.concat(Object.keys(u)),[]);if(c.length>0){let h=[...new Set(c)].map(u=>`"${u}"`);this.url.searchParams.set("columns",h.join(","))}}return new jr.default({method:o,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}update(e,{count:t}={}){let n="PATCH",s=[];return this.headers.Prefer&&s.push(this.headers.Prefer),t&&s.push(`count=${t}`),this.headers.Prefer=s.join(","),new jr.default({method:n,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}delete({count:e}={}){let t="DELETE",n=[];return e&&n.push(`count=${e}`),this.headers.Prefer&&n.unshift(this.headers.Prefer),this.headers.Prefer=n.join(","),new jr.default({method:t,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}};Yr.default=$h});var bf=Zn(Na=>{"use strict";Object.defineProperty(Na,"__esModule",{value:!0});Na.version=void 0;Na.version="0.0.0-automated"});var Mf=Zn(Oa=>{"use strict";Object.defineProperty(Oa,"__esModule",{value:!0});Oa.DEFAULT_HEADERS=void 0;var Yx=bf();Oa.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${Yx.version}`}});var wf=Zn(Zr=>{"use strict";var Sf=Zr&&Zr.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Zr,"__esModule",{value:!0});var Zx=Sf(Xh()),Jx=Sf(Ua()),Kx=Mf(),qh=class i{constructor(e,{headers:t={},schema:n,fetch:s}={}){this.url=e,this.headers=Object.assign(Object.assign({},Kx.DEFAULT_HEADERS),t),this.schemaName=n,this.fetch=s}from(e){let t=new URL(`${this.url}/${e}`);return new Zx.default(t,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(e){return new i(this.url,{headers:this.headers,schema:e,fetch:this.fetch})}rpc(e,t={},{head:n=!1,get:s=!1,count:r}={}){let o,a=new URL(`${this.url}/rpc/${e}`),c;n||s?(o=n?"HEAD":"GET",Object.entries(t).filter(([u,d])=>d!==void 0).map(([u,d])=>[u,Array.isArray(d)?`{${d.join(",")}}`:`${d}`]).forEach(([u,d])=>{a.searchParams.append(u,d)})):(o="POST",c=t);let h=Object.assign({},this.headers);return r&&(h.Prefer=`count=${r}`),new Jx.default({method:o,url:a,headers:h,schema:this.schemaName,body:c,fetch:this.fetch,allowEmpty:!1})}};Zr.default=qh});var Pf=Zn(an=>{"use strict";var Jr=an&&an.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(an,"__esModule",{value:!0});an.PostgrestBuilder=an.PostgrestTransformBuilder=an.PostgrestFilterBuilder=an.PostgrestQueryBuilder=an.PostgrestClient=void 0;var Ef=Jr(wf());an.PostgrestClient=Ef.default;var Tf=Jr(Xh());an.PostgrestQueryBuilder=Tf.default;var Af=Jr(Ua());an.PostgrestFilterBuilder=Af.default;var Rf=Jr(Gh());an.PostgrestTransformBuilder=Rf.default;var Cf=Jr(Hh());an.PostgrestBuilder=Cf.default;an.default={PostgrestClient:Ef.default,PostgrestQueryBuilder:Tf.default,PostgrestFilterBuilder:Af.default,PostgrestTransformBuilder:Rf.default,PostgrestBuilder:Cf.default}});var Bf=Zn((DM,kf)=>{"use strict";kf.exports=function(){throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")}});var Sh="170",os={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},as={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},xm=0,zu=1,bm=2;var Ta=1,Mm=2,li=3,Di=0,un=1,Pn=2,Ii=0,Hs=1,Hu=2,Vu=3,Gu=4,Sm=5,ji=100,wm=101,Em=102,Tm=103,Am=104,Rm=200,Cm=201,Pm=202,Im=203,Qc=204,el=205,Lm=206,Dm=207,Um=208,Nm=209,Om=210,Fm=211,km=212,Bm=213,zm=214,tl=0,nl=1,il=2,$s=3,sl=4,rl=5,ol=6,al=7,Yd=0,Hm=1,Vm=2,Li=0,Gm=1,Wm=2,$m=3,wh=4,Xm=5,qm=6,jm=7;var Zd=300,Xs=301,qs=302,cl=303,ll=304,Aa=306,hl=1e3,Ji=1001,ul=1002,Gn=1003,Ym=1004;var wo=1005;var Kn=1006,xc=1007;var Ki=1008;var fi=1009,Jd=1010,Kd=1011,Ir=1012,Eh=1013,Qi=1014,hi=1015,Vr=1016,Th=1017,Ah=1018,js=1020,Qd=35902,ef=1021,tf=1022,Vn=1023,nf=1024,sf=1025,Vs=1026,Ys=1027,rf=1028,Rh=1029,of=1030,Ch=1031;var Ph=1033,qo=33776,jo=33777,Yo=33778,Zo=33779,dl=35840,fl=35841,pl=35842,ml=35843,gl=36196,_l=37492,vl=37496,yl=37808,xl=37809,bl=37810,Ml=37811,Sl=37812,wl=37813,El=37814,Tl=37815,Al=37816,Rl=37817,Cl=37818,Pl=37819,Il=37820,Ll=37821,Jo=36492,Dl=36494,Ul=36495,af=36283,Nl=36284,Ol=36285,Fl=36286;var Ko=2300,kl=2301,bc=2302,Wu=2400,$u=2401,Xu=2402;var Zm=3200,Jm=3201;var cf=0,Km=1,Pi="",Qt="srgb",er="srgb-linear",Ra="linear",St="srgb";var Es=7680;var qu=519,Qm=512,eg=513,tg=514,lf=515,ng=516,ig=517,sg=518,rg=519,ju=35044;var Yu="300 es",ui=2e3,Qo=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Zu=1234567,Tr=Math.PI/180,Lr=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]).toLowerCase()}function Gt(i,e,t){return Math.max(e,Math.min(t,i))}function Ih(i,e){return(i%e+e)%e}function og(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ag(i,e,t){return i!==e?(t-i)/(e-i):0}function Ar(i,e,t){return(1-t)*i+t*e}function cg(i,e,t,n){return Ar(i,e,1-Math.exp(-t*n))}function lg(i,e=1){return e-Math.abs(Ih(i,e*2)-e)}function hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fg(i,e){return i+Math.random()*(e-i)}function pg(i){return i*(.5-Math.random())}function mg(i){i!==void 0&&(Zu=i);let e=Zu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gg(i){return i*Tr}function _g(i){return i*Lr}function vg(i){return(i&i-1)===0&&i!==0}function yg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*p,a*h);break;case"YZY":i.set(c*p,a*u,c*d,a*h);break;case"ZXZ":i.set(c*d,c*p,a*u,a*h);break;case"XZX":i.set(a*u,c*x,c*f,a*h);break;case"YXY":i.set(c*f,a*u,c*x,a*h);break;case"ZYZ":i.set(c*x,c*f,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cs={DEG2RAD:Tr,RAD2DEG:Lr,generateUUID:tr,clamp:Gt,euclideanModulo:Ih,mapLinear:og,inverseLerp:ag,lerp:Ar,damp:cg,pingpong:lg,smoothstep:hg,smootherstep:ug,randInt:dg,randFloat:fg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:_g,isPowerOfTwo:vg,ceilPowerOfTwo:yg,floorPowerOfTwo:xg,setQuaternionFromProperEuler:bg,normalize:nn,denormalize:Bs},ye=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class i{constructor(e,t,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h)}set(e,t,n,s,r,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],d=n[7],p=n[2],f=n[5],x=n[8],y=s[0],v=s[3],m=s[6],A=s[1],R=s[4],M=s[7],B=s[2],I=s[5],U=s[8];return r[0]=o*y+a*A+c*B,r[3]=o*v+a*R+c*I,r[6]=o*m+a*M+c*U,r[1]=h*y+u*A+d*B,r[4]=h*v+u*R+d*I,r[7]=h*m+u*M+d*U,r[2]=p*y+f*A+x*B,r[5]=p*v+f*R+x*I,r[8]=p*m+f*M+x*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=u*o-a*h,p=a*c-u*r,f=h*r-o*c,x=t*d+n*p+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=d*y,e[1]=(s*h-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=p*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*c-h*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new ot;function hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mg(){let i=ea("canvas");return i.style.display="block",i}var Ju={};function wr(i){i in Ju||(Ju[i]=!0,console.warn(i))}function Sg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function wg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Eg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var mt={enabled:!0,workingColorSpace:er,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(i.r=di(i.r),i.g=di(i.g),i.b=di(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Pi?Ra:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ku=[.64,.33,.3,.6,.15,.06],Qu=[.2126,.7152,.0722],ed=[.3127,.329],td=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nd=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);mt.define({[er]:{primaries:Ku,whitePoint:ed,transfer:Ra,toXYZ:td,fromXYZ:nd,luminanceCoefficients:Qu,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:Ku,whitePoint:ed,transfer:St,toXYZ:td,fromXYZ:nd,luminanceCoefficients:Qu,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}});var Ts,Bl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ts===void 0&&(Ts=ea("canvas")),Ts.width=e.width,Ts.height=e.height;let n=Ts.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ts}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(di(t[n]/255)*255):t[n]=di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Tg=0,ta=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=tr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sc(s[o].image)):r.push(Sc(s[o]))}else r=Sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ag=0,rn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=Kn,o=Ki,a=Vn,c=fi,h=i.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=tr(),this.name="",this.source=new ta(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ye(0,0),this.repeat=new ye(1,1),this.center=new ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hl:e.x=e.x-Math.floor(e.x);break;case Ji:e.x=e.x<0?0:1;break;case ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hl:e.y=e.y-Math.floor(e.y);break;case Ji:e.y=e.y<0?0:1;break;case ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Zd;rn.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],u=c[4],d=c[8],p=c[1],f=c[5],x=c[9],y=c[2],v=c[6],m=c[10];if(Math.abs(u-p)<.01&&Math.abs(d-y)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+p)<.1&&Math.abs(d+y)<.1&&Math.abs(x+v)<.1&&Math.abs(h+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(h+1)/2,M=(f+1)/2,B=(m+1)/2,I=(u+p)/4,U=(d+y)/4,F=(x+v)/4;return R>M&&R>B?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=I/n,r=U/n):M>B?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=I/s,r=F/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=U/r,s=F/r),this.set(n,s,r,t),this}let A=Math.sqrt((v-x)*(v-x)+(d-y)*(d-y)+(p-u)*(p-u));return Math.abs(A)<.001&&(A=1),this.x=(v-x)/A,this.y=(d-y)/A,this.z=(p-u)/A,this.w=Math.acos((h+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zl=class extends pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new rn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ta(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends zl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},na=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hl=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],p=r[o+0],f=r[o+1],x=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=p,e[t+1]=f,e[t+2]=x,e[t+3]=y;return}if(d!==y||c!==p||h!==f||u!==x){let v=1-a,m=c*p+h*f+u*x+d*y,A=m>=0?1:-1,R=1-m*m;if(R>Number.EPSILON){let B=Math.sqrt(R),I=Math.atan2(B,m*A);v=Math.sin(v*I)/B,a=Math.sin(a*I)/B}let M=a*A;if(c=c*v+p*M,h=h*v+f*M,u=u*v+x*M,d=d*v+y*M,v===1-a){let B=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=B,h*=B,u*=B,d*=B}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o],p=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+u*d+c*f-h*p,e[t+1]=c*x+u*p+h*d-a*f,e[t+2]=h*x+u*f+a*p-c*d,e[t+3]=u*x-a*d-c*p-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),d=a(r/2),p=c(n/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=p*u*d+h*f*x,this._y=h*f*d-p*u*x,this._z=h*u*x+p*f*d,this._w=h*u*d-p*f*x;break;case"YXZ":this._x=p*u*d+h*f*x,this._y=h*f*d-p*u*x,this._z=h*u*x-p*f*d,this._w=h*u*d+p*f*x;break;case"ZXY":this._x=p*u*d-h*f*x,this._y=h*f*d+p*u*x,this._z=h*u*x+p*f*d,this._w=h*u*d-p*f*x;break;case"ZYX":this._x=p*u*d-h*f*x,this._y=h*f*d+p*u*x,this._z=h*u*x-p*f*d,this._w=h*u*d+p*f*x;break;case"YZX":this._x=p*u*d+h*f*x,this._y=h*f*d+p*u*x,this._z=h*u*x-p*f*d,this._w=h*u*d-p*f*x;break;case"XZY":this._x=p*u*d-h*f*x,this._y=h*f*d-p*u*x,this._z=h*u*x+p*f*d,this._w=h*u*d+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],d=t[10],p=n+a+d;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),d=Math.sin((1-t)*u)/h,p=Math.sin(t*u)/h;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=r*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*h+o*d-a*u,this.y=n+c*u+a*h-r*d,this.z=s+c*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wc.copy(this).projectOnVector(e),this.sub(wc)}reflect(e){return this.sub(wc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wc=new D,id=new Wn,es=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,kn):kn.fromBufferAttribute(r,o),kn.applyMatrix4(e.matrixWorld),this.expandByPoint(kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(e.matrixWorld),this.union(Eo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,kn),kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yr),To.subVectors(this.max,yr),As.subVectors(e.a,yr),Rs.subVectors(e.b,yr),Cs.subVectors(e.c,yr),wi.subVectors(Rs,As),Ei.subVectors(Cs,Rs),Hi.subVectors(As,Cs);let t=[0,-wi.z,wi.y,0,-Ei.z,Ei.y,0,-Hi.z,Hi.y,wi.z,0,-wi.x,Ei.z,0,-Ei.x,Hi.z,0,-Hi.x,-wi.y,wi.x,0,-Ei.y,Ei.x,0,-Hi.y,Hi.x,0];return!Ec(t,As,Rs,Cs,To)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,As,Rs,Cs,To))?!1:(Ao.crossVectors(wi,Ei),t=[Ao.x,Ao.y,Ao.z],Ec(t,As,Rs,Cs,To))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},si=[new D,new D,new D,new D,new D,new D,new D,new D],kn=new D,Eo=new es,As=new D,Rs=new D,Cs=new D,wi=new D,Ei=new D,Hi=new D,yr=new D,To=new D,Ao=new D,Vi=new D;function Ec(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Vi.fromArray(i,r);let a=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=e.dot(Vi),h=t.dot(Vi),u=n.dot(Vi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var Rg=new es,xr=new D,Tc=new D,Dr=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Rg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xr.subVectors(e,this.center);let t=xr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xr.copy(e.center).add(Tc)),this.expandByPoint(xr.copy(e.center).sub(Tc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ri=new D,Ac=new D,Ro=new D,Ti=new D,Rc=new D,Co=new D,Cc=new D,Zs=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ac.copy(e).add(t).multiplyScalar(.5),Ro.copy(t).sub(e).normalize(),Ti.copy(this.origin).sub(Ac);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ro),a=Ti.dot(this.direction),c=-Ti.dot(Ro),h=Ti.lengthSq(),u=Math.abs(1-o*o),d,p,f,x;if(u>0)if(d=o*c-a,p=o*a-c,x=r*u,d>=0)if(p>=-x)if(p<=x){let y=1/u;d*=y,p*=y,f=d*(d+o*p+2*a)+p*(o*d+p+2*c)+h}else p=r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+h;else p=-r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+h;else p<=-x?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+h):p<=x?(d=0,p=Math.min(Math.max(-r,-c),r),f=p*(p+2*c)+h):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+p*(p+2*c)+h);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),f=-d*d+p*(p+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ac).addScaledVector(Ro,p),f}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,p=this.origin;return h>=0?(n=(e.min.x-p.x)*h,s=(e.max.x-p.x)*h):(n=(e.max.x-p.x)*h,s=(e.min.x-p.x)*h),u>=0?(r=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(r=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-p.z)*d,c=(e.max.z-p.z)*d):(a=(e.max.z-p.z)*d,c=(e.min.z-p.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){Rc.subVectors(t,e),Co.subVectors(n,e),Cc.crossVectors(Rc,Co);let o=this.direction.dot(Cc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ti.subVectors(this.origin,e);let c=a*this.direction.dot(Co.crossVectors(Ti,Co));if(c<0)return null;let h=a*this.direction.dot(Rc.cross(Ti));if(h<0||c+h>o)return null;let u=-a*Ti.dot(Cc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class i{constructor(e,t,n,s,r,o,a,c,h,u,d,p,f,x,y,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h,u,d,p,f,x,y,v)}set(e,t,n,s,r,o,a,c,h,u,d,p,f,x,y,v){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=u,m[10]=d,m[14]=p,m[3]=f,m[7]=x,m[11]=y,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),o=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let p=o*u,f=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=-c*d,t[8]=h,t[1]=f+x*h,t[5]=p-y*h,t[9]=-a*c,t[2]=y-p*h,t[6]=x+f*h,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,f=c*d,x=h*u,y=h*d;t[0]=p+y*a,t[4]=x*a-f,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-x,t[6]=y+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,f=c*d,x=h*u,y=h*d;t[0]=p-y*a,t[4]=-o*d,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*u,t[9]=y-p*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,f=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=x*h-f,t[8]=p*h+y,t[1]=c*d,t[5]=y*h+p,t[9]=f*h-x,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,f=o*h,x=a*c,y=a*h;t[0]=c*u,t[4]=y-p*d,t[8]=x*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=f*d+x,t[10]=p-y*d}else if(e.order==="XZY"){let p=o*c,f=o*h,x=a*c,y=a*h;t[0]=c*u,t[4]=-d,t[8]=h*u,t[1]=p*d+y,t[5]=o*u,t[9]=f*d-x,t[2]=x*d-f,t[6]=a*u,t[10]=y*d+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cg,e,Pg)}lookAt(e,t,n){let s=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Ai.crossVectors(n,vn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Ai.crossVectors(n,vn)),Ai.normalize(),Po.crossVectors(vn,Ai),s[0]=Ai.x,s[4]=Po.x,s[8]=vn.x,s[1]=Ai.y,s[5]=Po.y,s[9]=vn.y,s[2]=Ai.z,s[6]=Po.z,s[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],d=n[5],p=n[9],f=n[13],x=n[2],y=n[6],v=n[10],m=n[14],A=n[3],R=n[7],M=n[11],B=n[15],I=s[0],U=s[4],F=s[8],b=s[12],w=s[1],N=s[5],Y=s[9],K=s[13],P=s[2],k=s[6],H=s[10],ne=s[14],W=s[3],he=s[7],te=s[11],ge=s[15];return r[0]=o*I+a*w+c*P+h*W,r[4]=o*U+a*N+c*k+h*he,r[8]=o*F+a*Y+c*H+h*te,r[12]=o*b+a*K+c*ne+h*ge,r[1]=u*I+d*w+p*P+f*W,r[5]=u*U+d*N+p*k+f*he,r[9]=u*F+d*Y+p*H+f*te,r[13]=u*b+d*K+p*ne+f*ge,r[2]=x*I+y*w+v*P+m*W,r[6]=x*U+y*N+v*k+m*he,r[10]=x*F+y*Y+v*H+m*te,r[14]=x*b+y*K+v*ne+m*ge,r[3]=A*I+R*w+M*P+B*W,r[7]=A*U+R*N+M*k+B*he,r[11]=A*F+R*Y+M*H+B*te,r[15]=A*b+R*K+M*ne+B*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],d=e[6],p=e[10],f=e[14],x=e[3],y=e[7],v=e[11],m=e[15];return x*(+r*c*d-s*h*d-r*a*p+n*h*p+s*a*f-n*c*f)+y*(+t*c*f-t*h*p+r*o*p-s*o*f+s*h*u-r*c*u)+v*(+t*h*d-t*a*f-r*o*d+n*o*f+r*a*u-n*h*u)+m*(-s*a*u-t*c*d+t*a*p+s*o*d-n*o*p+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=e[9],p=e[10],f=e[11],x=e[12],y=e[13],v=e[14],m=e[15],A=d*v*h-y*p*h+y*c*f-a*v*f-d*c*m+a*p*m,R=x*p*h-u*v*h-x*c*f+o*v*f+u*c*m-o*p*m,M=u*y*h-x*d*h+x*a*f-o*y*f-u*a*m+o*d*m,B=x*d*c-u*y*c-x*a*p+o*y*p+u*a*v-o*d*v,I=t*A+n*R+s*M+r*B;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/I;return e[0]=A*U,e[1]=(y*p*r-d*v*r-y*s*f+n*v*f+d*s*m-n*p*m)*U,e[2]=(a*v*r-y*c*r+y*s*h-n*v*h-a*s*m+n*c*m)*U,e[3]=(d*c*r-a*p*r-d*s*h+n*p*h+a*s*f-n*c*f)*U,e[4]=R*U,e[5]=(u*v*r-x*p*r+x*s*f-t*v*f-u*s*m+t*p*m)*U,e[6]=(x*c*r-o*v*r-x*s*h+t*v*h+o*s*m-t*c*m)*U,e[7]=(o*p*r-u*c*r+u*s*h-t*p*h-o*s*f+t*c*f)*U,e[8]=M*U,e[9]=(x*d*r-u*y*r-x*n*f+t*y*f+u*n*m-t*d*m)*U,e[10]=(o*y*r-x*a*r+x*n*h-t*y*h-o*n*m+t*a*m)*U,e[11]=(u*a*r-o*d*r-u*n*h+t*d*h+o*n*f-t*a*f)*U,e[12]=B*U,e[13]=(u*y*s-x*d*s+x*n*p-t*y*p-u*n*v+t*d*v)*U,e[14]=(x*a*s-o*y*s-x*n*c+t*y*c+o*n*v-t*a*v)*U,e[15]=(o*d*s-u*a*s+u*n*c-t*d*c-o*n*p+t*a*p)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,u=o+o,d=a+a,p=r*h,f=r*u,x=r*d,y=o*u,v=o*d,m=a*d,A=c*h,R=c*u,M=c*d,B=n.x,I=n.y,U=n.z;return s[0]=(1-(y+m))*B,s[1]=(f+M)*B,s[2]=(x-R)*B,s[3]=0,s[4]=(f-M)*I,s[5]=(1-(p+m))*I,s[6]=(v+A)*I,s[7]=0,s[8]=(x+R)*U,s[9]=(v-A)*U,s[10]=(1-(p+y))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),a=Ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Bn.copy(this);let h=1/r,u=1/o,d=1/a;return Bn.elements[0]*=h,Bn.elements[1]*=h,Bn.elements[2]*=h,Bn.elements[4]*=u,Bn.elements[5]*=u,Bn.elements[6]*=u,Bn.elements[8]*=d,Bn.elements[9]*=d,Bn.elements[10]*=d,t.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ui){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),p=(n+s)/(n-s),f,x;if(a===ui)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qo)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ui){let c=this.elements,h=1/(t-e),u=1/(n-s),d=1/(o-r),p=(t+e)*h,f=(n+s)*u,x,y;if(a===ui)x=(o+r)*d,y=-2*d;else if(a===Qo)x=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new D,Bn=new Dt,Cg=new D(0,0,0),Pg=new D(1,1,1),Ai=new D,Po=new D,vn=new D,sd=new Dt,rd=new Wn,Qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],d=s[2],p=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Gt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rd.setFromEuler(this),this.setFromQuaternion(rd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ig=0,od=new D,Is=new Wn,oi=new Dt,Io=new D,br=new D,Lg=new D,Dg=new Wn,ad=new D(1,0,0),cd=new D(0,1,0),ld=new D(0,0,1),hd={type:"added"},Ug={type:"removed"},Ls={type:"childadded",child:null},Pc={type:"childremoved",child:null},on=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ig++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new Qn,n=new Wn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new ot}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.multiply(Is),this}rotateOnWorldAxis(e,t){return Is.setFromAxisAngle(e,t),this.quaternion.premultiply(Is),this}rotateX(e){return this.rotateOnAxis(ad,e)}rotateY(e){return this.rotateOnAxis(cd,e)}rotateZ(e){return this.rotateOnAxis(ld,e)}translateOnAxis(e,t){return od.copy(e).applyQuaternion(this.quaternion),this.position.add(od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ad,e)}translateY(e){return this.translateOnAxis(cd,e)}translateZ(e){return this.translateOnAxis(ld,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Io.copy(e):Io.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(br,Io,this.up):oi.lookAt(Io,br,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),Is.setFromRotationMatrix(oi),this.quaternion.premultiply(Is.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hd),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ug),Pc.child=e,this.dispatchEvent(Pc),Pc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hd),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,e,Lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Dg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),p=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new D(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=new D,ai=new D,Ic=new D,ci=new D,Ds=new D,Us=new D,ud=new D,Lc=new D,Dc=new D,Uc=new D,Nc=new wt,Oc=new wt,Fc=new wt,Yi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),zn.subVectors(e,t),s.cross(zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){zn.subVectors(s,t),ai.subVectors(n,t),Ic.subVectors(e,t);let o=zn.dot(zn),a=zn.dot(ai),c=zn.dot(Ic),h=ai.dot(ai),u=ai.dot(Ic),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,f=(h*c-a*u)*p,x=(o*u-a*c)*p;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Nc.setScalar(0),Oc.setScalar(0),Fc.setScalar(0),Nc.fromBufferAttribute(e,t),Oc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Nc,r.x),o.addScaledVector(Oc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(e,t,n,s){return zn.subVectors(n,t),ai.subVectors(e,t),zn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),zn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ds.subVectors(s,n),Us.subVectors(r,n),Lc.subVectors(e,n);let c=Ds.dot(Lc),h=Us.dot(Lc);if(c<=0&&h<=0)return t.copy(n);Dc.subVectors(e,s);let u=Ds.dot(Dc),d=Us.dot(Dc);if(u>=0&&d<=u)return t.copy(s);let p=c*d-u*h;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ds,o);Uc.subVectors(e,r);let f=Ds.dot(Uc),x=Us.dot(Uc);if(x>=0&&f<=x)return t.copy(r);let y=f*h-c*x;if(y<=0&&h>=0&&x<=0)return a=h/(h-x),t.copy(n).addScaledVector(Us,a);let v=u*x-f*d;if(v<=0&&d-u>=0&&f-x>=0)return ud.subVectors(r,s),a=(d-u)/(d-u+(f-x)),t.copy(s).addScaledVector(ud,a);let m=1/(v+y+p);return o=y*m,a=p*m,t.copy(n).addScaledVector(Ds,o).addScaledVector(Us,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Lo={h:0,s:0,l:0};function kc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ht=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=Ih(e,1),t=Gt(t,0,1),n=Gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=kc(o,r,e+1/3),this.g=kc(o,r,e),this.b=kc(o,r,e-1/3)}return mt.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){let n=uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=di(e.r),this.g=di(e.g),this.b=di(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return mt.fromWorkingColorSpace(Kt.copy(this),e),Math.round(Gt(Kt.r*255,0,255))*65536+Math.round(Gt(Kt.g*255,0,255))*256+Math.round(Gt(Kt.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(Kt.copy(this),t);let n=Kt.r,s=Kt.g,r=Kt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Qt){mt.fromWorkingColorSpace(Kt.copy(this),e);let t=Kt.r,n=Kt.g,s=Kt.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ri),this.setHSL(Ri.h+e,Ri.s+t,Ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ri),e.getHSL(Lo);let n=Ar(Ri.h,Lo.h,t),s=Ar(Ri.s,Lo.s,t),r=Ar(Ri.l,Lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kt=new ht;ht.NAMES=uf;var Ng=0,ts=class extends pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=tr(),this.name="",this.blending=Hs,this.side=Di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qc,this.blendDst=el,this.blendEquation=ji,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Es,this.stencilZFail=Es,this.stencilZPass=Es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==Di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qc&&(n.blendSrc=this.blendSrc),this.blendDst!==el&&(n.blendDst=this.blendDst),this.blendEquation!==ji&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},xn=class extends ts{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var kt=new D,Do=new ye,In=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ju,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bs(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bs(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bs(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ju&&(e.usage=this.usage),e}};var ia=class extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sa=class extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}},Og=0,Cn=new Dt,Bc=new on,Ns=new D,yn=new es,Mr=new es,jt=new D,dn=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?sa:ia)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ns).negate(),this.translate(Ns.x,Ns.y,Ns.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mr.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(yn.min,Mr.min),yn.expandByPoint(jt),jt.addVectors(yn.max,Mr.max),yn.expandByPoint(jt)):(yn.expandByPoint(Mr.min),yn.expandByPoint(Mr.max))}yn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)jt.fromBufferAttribute(a,h),c&&(Ns.fromBufferAttribute(e,h),jt.add(Ns)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let F=0;F<n.count;F++)a[F]=new D,c[F]=new D;let h=new D,u=new D,d=new D,p=new ye,f=new ye,x=new ye,y=new D,v=new D;function m(F,b,w){h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,w),p.fromBufferAttribute(r,F),f.fromBufferAttribute(r,b),x.fromBufferAttribute(r,w),u.sub(h),d.sub(h),f.sub(p),x.sub(p);let N=1/(f.x*x.y-x.x*f.y);isFinite(N)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(N),v.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(N),a[F].add(y),a[b].add(y),a[w].add(y),c[F].add(v),c[b].add(v),c[w].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let F=0,b=A.length;F<b;++F){let w=A[F],N=w.start,Y=w.count;for(let K=N,P=N+Y;K<P;K+=3)m(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let R=new D,M=new D,B=new D,I=new D;function U(F){B.fromBufferAttribute(s,F),I.copy(B);let b=a[F];R.copy(b),R.sub(B.multiplyScalar(B.dot(b))).normalize(),M.crossVectors(I,b);let N=M.dot(c[F])<0?-1:1;o.setXYZW(F,R.x,R.y,R.z,N)}for(let F=0,b=A.length;F<b;++F){let w=A[F],N=w.start,Y=w.count;for(let K=N,P=N+Y;K<P;K+=3)U(e.getX(K+0)),U(e.getX(K+1)),U(e.getX(K+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,h=new D,u=new D,d=new D;if(e)for(let p=0,f=e.count;p<f;p+=3){let x=e.getX(p+0),y=e.getX(p+1),v=e.getX(p+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),a.add(u),c.add(u),h.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let p=0,f=t.count;p<f;p+=3)s.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,d=a.normalized,p=new h.constructor(c.length*u),f=0,x=0;for(let y=0,v=c.length;y<v;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let m=0;m<u;m++)p[x++]=h[f++]}return new In(p,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let p=h[u],f=e(p,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,p=h.length;d<p;d++){let f=h[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let p=0,f=d.length;p<f;p++)u.push(d[p].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dd=new Dt,Gi=new Zs,Uo=new Dr,fd=new D,No=new D,Oo=new D,Fo=new D,zc=new D,ko=new D,pd=new D,Bo=new D,We=class extends on{constructor(e=new dn,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],d=r[c];u!==0&&(zc.fromBufferAttribute(d,e),o?ko.addScaledVector(zc,u):ko.addScaledVector(zc.sub(t),u))}t.add(ko)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Gi.copy(e.ray).recast(e.near),!(Uo.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Uo,fd)===null||Gi.origin.distanceToSquared(fd)>(e.far-e.near)**2))&&(dd.copy(r).invert(),Gi.copy(e.ray).applyMatrix4(dd),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Gi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=p.length;x<y;x++){let v=p[x],m=o[v.materialIndex],A=Math.max(v.start,f.start),R=Math.min(a.count,Math.min(v.start+v.count,f.start+f.count));for(let M=A,B=R;M<B;M+=3){let I=a.getX(M),U=a.getX(M+1),F=a.getX(M+2);s=zo(this,m,e,n,h,u,d,I,U,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let v=x,m=y;v<m;v+=3){let A=a.getX(v),R=a.getX(v+1),M=a.getX(v+2);s=zo(this,o,e,n,h,u,d,A,R,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=p.length;x<y;x++){let v=p[x],m=o[v.materialIndex],A=Math.max(v.start,f.start),R=Math.min(c.count,Math.min(v.start+v.count,f.start+f.count));for(let M=A,B=R;M<B;M+=3){let I=M,U=M+1,F=M+2;s=zo(this,m,e,n,h,u,d,I,U,F),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let v=x,m=y;v<m;v+=3){let A=v,R=v+1,M=v+2;s=zo(this,o,e,n,h,u,d,A,R,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Fg(i,e,t,n,s,r,o,a){let c;if(e.side===un?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Di,a),c===null)return null;Bo.copy(a),Bo.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Bo);return h<t.near||h>t.far?null:{distance:h,point:Bo.clone(),object:i}}function zo(i,e,t,n,s,r,o,a,c,h){i.getVertexPosition(a,No),i.getVertexPosition(c,Oo),i.getVertexPosition(h,Fo);let u=Fg(i,e,t,n,No,Oo,Fo,pd);if(u){let d=new D;Yi.getBarycoord(pd,No,Oo,Fo,d),s&&(u.uv=Yi.getInterpolatedAttribute(s,a,c,h,d,new ye)),r&&(u.uv1=Yi.getInterpolatedAttribute(r,a,c,h,d,new ye)),o&&(u.normal=Yi.getInterpolatedAttribute(o,a,c,h,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:h,normal:new D,materialIndex:0};Yi.getNormal(No,Oo,Fo,p.normal),u.face=p,u.barycoord=d}return u}var gi=class i extends dn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],d=[],p=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new yt(h,3)),this.setAttribute("normal",new yt(u,3)),this.setAttribute("uv",new yt(d,2));function x(y,v,m,A,R,M,B,I,U,F,b){let w=M/U,N=B/F,Y=M/2,K=B/2,P=I/2,k=U+1,H=F+1,ne=0,W=0,he=new D;for(let te=0;te<H;te++){let ge=te*N-K;for(let Se=0;Se<k;Se++){let Ze=Se*w-Y;he[y]=Ze*A,he[v]=ge*R,he[m]=P,h.push(he.x,he.y,he.z),he[y]=0,he[v]=0,he[m]=I>0?1:-1,u.push(he.x,he.y,he.z),d.push(Se/U),d.push(1-te/F),ne+=1}}for(let te=0;te<F;te++)for(let ge=0;ge<U;ge++){let Se=p+ge+k*te,Ze=p+ge+k*(te+1),Q=p+(ge+1)+k*(te+1),oe=p+(ge+1)+k*te;c.push(Se,Ze,oe),c.push(Ze,Q,oe),W+=6}a.addGroup(f,W,b),f+=W,p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Js(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function sn(i){let e={};for(let t=0;t<i.length;t++){let n=Js(i[t]);for(let s in n)e[s]=n[s]}return e}function kg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function df(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Bg={clone:Js,merge:sn},zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends ts{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Hg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Js(e.uniforms),this.uniformsGroups=kg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ra=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=ui}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ci=new D,md=new ye,gd=new ye,en=class extends ra{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Lr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Lr*2*Math.atan(Math.tan(Tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,md,gd),t.subVectors(gd,md)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Tr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,Fs=1,Vl=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Os,Fs,e,t);s.layers=this.layers,this.add(s);let r=new en(Os,Fs,e,t);r.layers=this.layers,this.add(r);let o=new en(Os,Fs,e,t);o.layers=this.layers,this.add(o);let a=new en(Os,Fs,e,t);a.layers=this.layers,this.add(a);let c=new en(Os,Fs,e,t);c.layers=this.layers,this.add(c);let h=new en(Os,Fs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Qo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,d=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,p,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},oa=class extends rn{constructor(e,t,n,s,r,o,a,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:Xs,super(e,t,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Gl=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new gi(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:un,blending:Ii});r.uniforms.tEquirect.value=t;let o=new We(s,r),a=t.minFilter;return t.minFilter===Ki&&(t.minFilter=Kn),new Vl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Hc=new D,Vg=new D,Gg=new ot,Hn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hc.subVectors(n,t).cross(Vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Hc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gg.getNormalMatrix(e),s=this.coplanarPoint(Hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wi=new Dr,Ho=new D,Nr=class{constructor(e=new Hn,t=new Hn,n=new Hn,s=new Hn,r=new Hn,o=new Hn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ui){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],d=s[6],p=s[7],f=s[8],x=s[9],y=s[10],v=s[11],m=s[12],A=s[13],R=s[14],M=s[15];if(n[0].setComponents(c-r,p-h,v-f,M-m).normalize(),n[1].setComponents(c+r,p+h,v+f,M+m).normalize(),n[2].setComponents(c+o,p+u,v+x,M+A).normalize(),n[3].setComponents(c-o,p-u,v-x,M-A).normalize(),n[4].setComponents(c-a,p-d,v-y,M-R).normalize(),t===ui)n[5].setComponents(c+a,p+d,v+y,M+R).normalize();else if(t===Qo)n[5].setComponents(a,d,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Wi)}intersectsSprite(e){return Wi.center.set(0,0,0),Wi.radius=.7071067811865476,Wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Wi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ho.x=s.normal.x>0?e.max.x:e.min.x,Ho.y=s.normal.y>0?e.max.y:e.min.y,Ho.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ho)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ff(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wg(i){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,u);else{d.sort((f,x)=>f.start-x.start);let p=0;for(let f=1;f<d.length;f++){let x=d[p],y=d[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++p,d[p]=y)}d.length=p+1;for(let f=0,x=d.length;f<x;f++){let y=d[f];i.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Ln=class i extends dn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,d=e/a,p=t/c,f=[],x=[],y=[],v=[];for(let m=0;m<u;m++){let A=m*p-o;for(let R=0;R<h;R++){let M=R*d-r;x.push(M,-A,0),y.push(0,0,1),v.push(R/a),v.push(1-m/c)}}for(let m=0;m<c;m++)for(let A=0;A<a;A++){let R=A+h*m,M=A+h*(m+1),B=A+1+h*(m+1),I=A+1+h*m;f.push(R,M,I),f.push(M,B,I)}this.setIndex(f),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},$g=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xg=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,qg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Kg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qg=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,e_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,s_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,r_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,p_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,m_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,g_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,__=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b_="gl_FragColor = linearToOutputTexel( gl_FragColor );",M_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,T_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,R_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,D_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,F_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,k_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,B_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,V_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,G_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,$_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,X_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,j_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,e0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,x0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,C0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,L0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,k0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,G0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,J0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,K0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Q0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ov=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,av=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,lv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,uv=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,_v=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,yv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,xv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Mv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,lt={alphahash_fragment:$g,alphahash_pars_fragment:Xg,alphamap_fragment:qg,alphamap_pars_fragment:jg,alphatest_fragment:Yg,alphatest_pars_fragment:Zg,aomap_fragment:Jg,aomap_pars_fragment:Kg,batching_pars_vertex:Qg,batching_vertex:e_,begin_vertex:t_,beginnormal_vertex:n_,bsdfs:i_,iridescence_fragment:s_,bumpmap_pars_fragment:r_,clipping_planes_fragment:o_,clipping_planes_pars_fragment:a_,clipping_planes_pars_vertex:c_,clipping_planes_vertex:l_,color_fragment:h_,color_pars_fragment:u_,color_pars_vertex:d_,color_vertex:f_,common:p_,cube_uv_reflection_fragment:m_,defaultnormal_vertex:g_,displacementmap_pars_vertex:__,displacementmap_vertex:v_,emissivemap_fragment:y_,emissivemap_pars_fragment:x_,colorspace_fragment:b_,colorspace_pars_fragment:M_,envmap_fragment:S_,envmap_common_pars_fragment:w_,envmap_pars_fragment:E_,envmap_pars_vertex:T_,envmap_physical_pars_fragment:F_,envmap_vertex:A_,fog_vertex:R_,fog_pars_vertex:C_,fog_fragment:P_,fog_pars_fragment:I_,gradientmap_pars_fragment:L_,lightmap_pars_fragment:D_,lights_lambert_fragment:U_,lights_lambert_pars_fragment:N_,lights_pars_begin:O_,lights_toon_fragment:k_,lights_toon_pars_fragment:B_,lights_phong_fragment:z_,lights_phong_pars_fragment:H_,lights_physical_fragment:V_,lights_physical_pars_fragment:G_,lights_fragment_begin:W_,lights_fragment_maps:$_,lights_fragment_end:X_,logdepthbuf_fragment:q_,logdepthbuf_pars_fragment:j_,logdepthbuf_pars_vertex:Y_,logdepthbuf_vertex:Z_,map_fragment:J_,map_pars_fragment:K_,map_particle_fragment:Q_,map_particle_pars_fragment:e0,metalnessmap_fragment:t0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:s0,morphnormal_vertex:r0,morphtarget_pars_vertex:o0,morphtarget_vertex:a0,normal_fragment_begin:c0,normal_fragment_maps:l0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:d0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:_0,opaque_fragment:v0,packing:y0,premultiplied_alpha_fragment:x0,project_vertex:b0,dithering_fragment:M0,dithering_pars_fragment:S0,roughnessmap_fragment:w0,roughnessmap_pars_fragment:E0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:A0,shadowmap_vertex:R0,shadowmask_pars_fragment:C0,skinbase_vertex:P0,skinning_pars_vertex:I0,skinning_vertex:L0,skinnormal_vertex:D0,specularmap_fragment:U0,specularmap_pars_fragment:N0,tonemapping_fragment:O0,tonemapping_pars_fragment:F0,transmission_fragment:k0,transmission_pars_fragment:B0,uv_pars_fragment:z0,uv_pars_vertex:H0,uv_vertex:V0,worldpos_vertex:G0,background_vert:W0,background_frag:$0,backgroundCube_vert:X0,backgroundCube_frag:q0,cube_vert:j0,cube_frag:Y0,depth_vert:Z0,depth_frag:J0,distanceRGBA_vert:K0,distanceRGBA_frag:Q0,equirect_vert:ev,equirect_frag:tv,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:ov,meshlambert_frag:av,meshmatcap_vert:cv,meshmatcap_frag:lv,meshnormal_vert:hv,meshnormal_frag:uv,meshphong_vert:dv,meshphong_frag:fv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:_v,points_vert:vv,points_frag:yv,shadow_vert:xv,shadow_frag:bv,sprite_vert:Mv,sprite_frag:Sv},we={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Jn={basic:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ht(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:sn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:sn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:sn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new ht(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:sn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:sn([we.points,we.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:sn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:sn([we.common,we.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:sn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:sn([we.sprite,we.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:sn([we.common,we.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:sn([we.lights,we.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Jn.physical={uniforms:sn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};var Vo={r:0,b:0,g:0},$i=new Qn,wv=new Dt;function Ev(i,e,t,n,s,r,o){let a=new ht(0),c=r===!0?0:1,h,u,d=null,p=0,f=null;function x(A){let R=A.isScene===!0?A.background:null;return R&&R.isTexture&&(R=(A.backgroundBlurriness>0?t:e).get(R)),R}function y(A){let R=!1,M=x(A);M===null?m(a,c):M&&M.isColor&&(m(M,1),R=!0);let B=i.xr.getEnvironmentBlendMode();B==="additive"?n.buffers.color.setClear(0,0,0,1,o):B==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,R){let M=x(R);M&&(M.isCubeTexture||M.mapping===Aa)?(u===void 0&&(u=new We(new gi(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Js(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(B,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$i.copy(R.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler($i)),u.material.toneMapped=mt.getTransfer(M.colorSpace)!==St,(d!==M||p!==M.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,p=M.version,f=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new We(new Ln(2,2),new ei({name:"BackgroundMaterial",uniforms:Js(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Di,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.toneMapped=mt.getTransfer(M.colorSpace)!==St,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,p=M.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function m(A,R){A.getRGB(Vo,df(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,R,o)}return{getClearColor:function(){return a},setClearColor:function(A,R=1){a.set(A),c=R,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,m(a,c)},render:y,addToRenderList:v}}function Tv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,o=!1;function a(w,N,Y,K,P){let k=!1,H=d(K,Y,N);r!==H&&(r=H,h(r.object)),k=f(w,K,Y,P),k&&x(w,K,Y,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(w,N,Y,K),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function h(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function d(w,N,Y){let K=Y.wireframe===!0,P=n[w.id];P===void 0&&(P={},n[w.id]=P);let k=P[N.id];k===void 0&&(k={},P[N.id]=k);let H=k[K];return H===void 0&&(H=p(c()),k[K]=H),H}function p(w){let N=[],Y=[],K=[];for(let P=0;P<t;P++)N[P]=0,Y[P]=0,K[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:Y,attributeDivisors:K,object:w,attributes:{},index:null}}function f(w,N,Y,K){let P=r.attributes,k=N.attributes,H=0,ne=Y.getAttributes();for(let W in ne)if(ne[W].location>=0){let te=P[W],ge=k[W];if(ge===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor)),te===void 0||te.attribute!==ge||ge&&te.data!==ge.data)return!0;H++}return r.attributesNum!==H||r.index!==K}function x(w,N,Y,K){let P={},k=N.attributes,H=0,ne=Y.getAttributes();for(let W in ne)if(ne[W].location>=0){let te=k[W];te===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));let ge={};ge.attribute=te,te&&te.data&&(ge.data=te.data),P[W]=ge,H++}r.attributes=P,r.attributesNum=H,r.index=K}function y(){let w=r.newAttributes;for(let N=0,Y=w.length;N<Y;N++)w[N]=0}function v(w){m(w,0)}function m(w,N){let Y=r.newAttributes,K=r.enabledAttributes,P=r.attributeDivisors;Y[w]=1,K[w]===0&&(i.enableVertexAttribArray(w),K[w]=1),P[w]!==N&&(i.vertexAttribDivisor(w,N),P[w]=N)}function A(){let w=r.newAttributes,N=r.enabledAttributes;for(let Y=0,K=N.length;Y<K;Y++)N[Y]!==w[Y]&&(i.disableVertexAttribArray(Y),N[Y]=0)}function R(w,N,Y,K,P,k,H){H===!0?i.vertexAttribIPointer(w,N,Y,P,k):i.vertexAttribPointer(w,N,Y,K,P,k)}function M(w,N,Y,K){y();let P=K.attributes,k=Y.getAttributes(),H=N.defaultAttributeValues;for(let ne in k){let W=k[ne];if(W.location>=0){let he=P[ne];if(he===void 0&&(ne==="instanceMatrix"&&w.instanceMatrix&&(he=w.instanceMatrix),ne==="instanceColor"&&w.instanceColor&&(he=w.instanceColor)),he!==void 0){let te=he.normalized,ge=he.itemSize,Se=e.get(he);if(Se===void 0)continue;let Ze=Se.buffer,Q=Se.type,oe=Se.bytesPerElement,be=Q===i.INT||Q===i.UNSIGNED_INT||he.gpuType===Eh;if(he.isInterleavedBufferAttribute){let fe=he.data,Ce=fe.stride,je=he.offset;if(fe.isInstancedInterleavedBuffer){for(let Le=0;Le<W.locationSize;Le++)m(W.location+Le,fe.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Le=0;Le<W.locationSize;Le++)v(W.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Le=0;Le<W.locationSize;Le++)R(W.location+Le,ge/W.locationSize,Q,te,Ce*oe,(je+ge/W.locationSize*Le)*oe,be)}else{if(he.isInstancedBufferAttribute){for(let fe=0;fe<W.locationSize;fe++)m(W.location+fe,he.meshPerAttribute);w.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<W.locationSize;fe++)v(W.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let fe=0;fe<W.locationSize;fe++)R(W.location+fe,ge/W.locationSize,Q,te,ge*oe,ge/W.locationSize*fe*oe,be)}}else if(H!==void 0){let te=H[ne];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(W.location,te);break;case 3:i.vertexAttrib3fv(W.location,te);break;case 4:i.vertexAttrib4fv(W.location,te);break;default:i.vertexAttrib1fv(W.location,te)}}}}A()}function B(){F();for(let w in n){let N=n[w];for(let Y in N){let K=N[Y];for(let P in K)u(K[P].object),delete K[P];delete N[Y]}delete n[w]}}function I(w){if(n[w.id]===void 0)return;let N=n[w.id];for(let Y in N){let K=N[Y];for(let P in K)u(K[P].object),delete K[P];delete N[Y]}delete n[w.id]}function U(w){for(let N in n){let Y=n[N];if(Y[w.id]===void 0)continue;let K=Y[w.id];for(let P in K)u(K[P].object),delete K[P];delete Y[w.id]}}function F(){b(),o=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:F,resetDefaultState:b,dispose:B,releaseStatesOfGeometry:I,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:v,disableUnusedAttributes:A}}function Av(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function o(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),t.update(u,n,d))}function a(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=u[x];t.update(f,n,1)}function c(h,u,d,p){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<h.length;x++)o(h[x],u[x],p[x]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,u,0,p,0,d);let x=0;for(let y=0;y<d;y++)x+=u[y]*p[y];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==Vn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let F=U===Vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==fi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==hi&&!F)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=x>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:M,vertexTextures:B,maxSamples:I}}function Cv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Hn,a=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let f=d.length!==0||p||n!==0||s;return s=p,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){t=u(d,p,0)},this.setState=function(d,p,f){let x=d.clippingPlanes,y=d.clipIntersection,v=d.clipShadows,m=i.get(d);if(!s||x===null||x.length===0||r&&!v)r?u(null):h();else{let A=r?0:n,R=A*4,M=m.clippingState||null;c.value=M,M=u(x,p,R,f);for(let B=0;B!==R;++B)M[B]=t[B];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,p,f,x){let y=d!==null?d.length:0,v=null;if(y!==0){if(v=c.value,x!==!0||v===null){let m=f+y*4,A=p.matrixWorldInverse;a.getNormalMatrix(A),(v===null||v.length<m)&&(v=new Float32Array(m));for(let R=0,M=f;R!==y;++R,M+=4)o.copy(d[R]).applyMatrix4(A,a),o.normal.toArray(v,M),v[M+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}function Pv(i){let e=new WeakMap;function t(o,a){return a===cl?o.mapping=Xs:a===ll&&(o.mapping=qs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===cl||a===ll)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Gl(c.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var aa=class extends ra{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zs=4,_d=[.125,.215,.35,.446,.526,.582],Zi=20,Vc=new aa,vd=new ht,Gc=null,Wc=0,$c=0,Xc=!1,qi=(1+Math.sqrt(5))/2,ks=1/qi,yd=[new D(-qi,ks,0),new D(qi,ks,0),new D(-ks,0,qi),new D(ks,0,qi),new D(0,qi,-ks),new D(0,qi,ks),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Md(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Gc,Wc,$c),this._renderer.xr.enabled=Xc,e.scissorTest=!1,Go(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Gc=this._renderer.getRenderTarget(),Wc=this._renderer.getActiveCubeFace(),$c=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Vr,format:Vn,colorSpace:er,depthBuffer:!1},s=xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iv(r)),this._blurMaterial=Lv(r,e,t)}return s}_compileMaterial(e){let t=new We(this._lodPlanes[0],e);this._renderer.compile(t,Vc)}_sceneToCubeUV(e,t,n,s){let a=new en(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(vd),u.toneMapping=Li,u.autoClear=!1;let f=new xn({name:"PMREM.Background",side:un,depthWrite:!1,depthTest:!1}),x=new We(new gi,f),y=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,y=!0):(f.color.copy(vd),y=!0);for(let m=0;m<6;m++){let A=m%3;A===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):A===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));let R=this._cubeSize;Go(s,A*R,m>2?R:0,R,R),u.setRenderTarget(s),y&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Xs||e.mapping===qs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Md()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new We(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Go(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Vc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yd[(s-r-1)%yd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new We(this._lodPlanes[s],h),p=h.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),y=r/x,v=isFinite(r)?1+Math.floor(u*y):Zi;v>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Zi}`);let m=[],A=0;for(let U=0;U<Zi;++U){let F=U/y,b=Math.exp(-F*F/2);m.push(b),U===0?A+=b:U<v&&(A+=2*b)}for(let U=0;U<m.length;U++)m[U]=m[U]/A;p.envMap.value=e.texture,p.samples.value=v,p.weights.value=m,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:R}=this;p.dTheta.value=x,p.mipInt.value=R-n;let M=this._sizeLods[s],B=3*M*(s>R-zs?s-R+zs:0),I=4*(this._cubeSize-M);Go(t,B,I,3*M,2*M),c.setRenderTarget(t),c.render(d,Vc)}};function Iv(i){let e=[],t=[],n=[],s=i,r=i-zs+1+_d.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-zs?c=_d[o-i+zs-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,d=1+h,p=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,x=6,y=3,v=2,m=1,A=new Float32Array(y*x*f),R=new Float32Array(v*x*f),M=new Float32Array(m*x*f);for(let I=0;I<f;I++){let U=I%3*2/3-1,F=I>2?0:-1,b=[U,F,0,U+2/3,F,0,U+2/3,F+1,0,U,F,0,U+2/3,F+1,0,U,F+1,0];A.set(b,y*x*I),R.set(p,v*x*I);let w=[I,I,I,I,I,I];M.set(w,m*x*I)}let B=new dn;B.setAttribute("position",new In(A,y)),B.setAttribute("uv",new In(R,v)),B.setAttribute("faceIndex",new In(M,m)),e.push(B),s>zs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xd(i,e,t){let n=new mi(i,e,t);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Lv(i,e,t){let n=new Float32Array(Zi),s=new D(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function bd(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Md(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ii,depthTest:!1,depthWrite:!1})}function Lh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Dv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===cl||c===ll,u=c===Xs||c===qs;if(h||u){let d=e.get(a),p=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new ca(i)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return h&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new ca(i)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Uv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Nv(i,e,t,n){let s={},r=new WeakMap;function o(d){let p=d.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);for(let x in p.morphAttributes){let y=p.morphAttributes[x];for(let v=0,m=y.length;v<m;v++)e.remove(y[v])}p.removeEventListener("dispose",o),delete s[p.id];let f=r.get(p);f&&(e.remove(f),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,t.memory.geometries++),p}function c(d){let p=d.attributes;for(let x in p)e.update(p[x],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let x in f){let y=f[x];for(let v=0,m=y.length;v<m;v++)e.update(y[v],i.ARRAY_BUFFER)}}function h(d){let p=[],f=d.index,x=d.attributes.position,y=0;if(f!==null){let A=f.array;y=f.version;for(let R=0,M=A.length;R<M;R+=3){let B=A[R+0],I=A[R+1],U=A[R+2];p.push(B,I,I,U,U,B)}}else if(x!==void 0){let A=x.array;y=x.version;for(let R=0,M=A.length/3-1;R<M;R+=3){let B=R+0,I=R+1,U=R+2;p.push(B,I,I,U,U,B)}}else return;let v=new(hf(p)?sa:ia)(p,1);v.version=y;let m=r.get(d);m&&e.remove(m),r.set(d,v)}function u(d){let p=r.get(d);if(p){let f=d.index;f!==null&&p.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function Ov(i,e,t){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function c(p,f){i.drawElements(n,f,r,p*o),t.update(f,n,1)}function h(p,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,p*o,x),t.update(f,n,x))}function u(p,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,x);let v=0;for(let m=0;m<x;m++)v+=f[m];t.update(v,n,1)}function d(p,f,x,y){if(x===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<p.length;m++)h(p[m]/o,f[m],y[m]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,p,0,y,0,x);let m=0;for(let A=0;A<x;A++)m+=f[A]*y[A];t.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Fv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function kv(i,e,t){let n=new WeakMap,s=new wt;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==d){let b=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],R=0;f===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let M=a.attributes.position.count*R,B=1;M>e.maxTextureSize&&(B=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let I=new Float32Array(M*B*4*d),U=new na(I,M,B,d);U.type=hi,U.needsUpdate=!0;let F=R*4;for(let w=0;w<d;w++){let N=v[w],Y=m[w],K=A[w],P=M*B*4*w;for(let k=0;k<N.count;k++){let H=k*F;f===!0&&(s.fromBufferAttribute(N,k),I[P+H+0]=s.x,I[P+H+1]=s.y,I[P+H+2]=s.z,I[P+H+3]=0),x===!0&&(s.fromBufferAttribute(Y,k),I[P+H+4]=s.x,I[P+H+5]=s.y,I[P+H+6]=s.z,I[P+H+7]=0),y===!0&&(s.fromBufferAttribute(K,k),I[P+H+8]=s.x,I[P+H+9]=s.y,I[P+H+10]=s.z,I[P+H+11]=K.itemSize===4?s.w:1)}}p={count:d,texture:U,size:new ye(M,B)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<h.length;y++)f+=h[y];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function Bv(i,e,t,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;s.get(p)!==h&&(p.update(),s.set(p,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var la=class extends rn{constructor(e,t,n,s,r,o,a,c,h,u=Vs){if(u!==Vs&&u!==Ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Vs&&(n=Qi),n===void 0&&u===Ys&&(n=js),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Gn,this.minFilter=c!==void 0?c:Gn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},pf=new rn,Sd=new la(1,1),mf=new na,gf=new Hl,_f=new oa,wd=[],Ed=[],Td=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function nr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=wd[s];if(r===void 0&&(r=new Float32Array(s),wd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ca(i,e){let t=Ed[e];t===void 0&&(t=new Int32Array(e),Ed[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function Wv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Wt(t,n))return;Rd.set(n),i.uniformMatrix2fv(this.addr,!1,Rd),$t(t,n)}}function $v(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Wt(t,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),$t(t,n)}}function Xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Wt(t,n))return;Td.set(n),i.uniformMatrix4fv(this.addr,!1,Td),$t(t,n)}}function qv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function Jv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sd.compareFunction=lf,r=Sd):r=pf,t.setTexture2D(e||r,s)}function ny(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gf,s)}function iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||_f,s)}function sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mf,s)}function ry(i){switch(i){case 5126:return zv;case 35664:return Hv;case 35665:return Vv;case 35666:return Gv;case 35674:return Wv;case 35675:return $v;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return jv;case 35668:case 35672:return Yv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return Kv;case 36295:return Qv;case 36296:return ey;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return iy;case 36289:case 36303:case 36311:case 36292:return sy}}function oy(i,e){i.uniform1fv(this.addr,e)}function ay(i,e){let t=nr(e,this.size,2);i.uniform2fv(this.addr,t)}function cy(i,e){let t=nr(e,this.size,3);i.uniform3fv(this.addr,t)}function ly(i,e){let t=nr(e,this.size,4);i.uniform4fv(this.addr,t)}function hy(i,e){let t=nr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uy(i,e){let t=nr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dy(i,e){let t=nr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fy(i,e){i.uniform1iv(this.addr,e)}function py(i,e){i.uniform2iv(this.addr,e)}function my(i,e){i.uniform3iv(this.addr,e)}function gy(i,e){i.uniform4iv(this.addr,e)}function _y(i,e){i.uniform1uiv(this.addr,e)}function vy(i,e){i.uniform2uiv(this.addr,e)}function yy(i,e){i.uniform3uiv(this.addr,e)}function xy(i,e){i.uniform4uiv(this.addr,e)}function by(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pf,r[o])}function My(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gf,r[o])}function Sy(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||_f,r[o])}function wy(i,e,t){let n=this.cache,s=e.length,r=Ca(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mf,r[o])}function Ey(i){switch(i){case 5126:return oy;case 35664:return ay;case 35665:return cy;case 35666:return ly;case 35674:return hy;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return gy;case 5125:return _y;case 36294:return vy;case 36295:return yy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return My;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return wy}}var Wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ry(t.type)}},$l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ey(t.type)}},Xl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},qc=/(\w+)(\])?(\[|\.)?/g;function Cd(i,e){i.seq.push(e),i.map[e.id]=e}function Ty(i,e,t){let n=i.name,s=n.length;for(qc.lastIndex=0;;){let r=qc.exec(n),o=qc.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Cd(t,h===void 0?new Wl(a,i,e):new $l(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new Xl(a),Cd(t,d)),t=d}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Ty(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Pd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ay=37297,Ry=0;function Cy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Id=new ot;function Py(i){mt._getMatrix(Id,mt.workingColorSpace,i);let e=`mat3( ${Id.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Ra:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ld(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Cy(i.getShaderSource(e),o)}else return s}function Iy(i,e){let t=Py(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ly(i,e){let t;switch(e){case Gm:t="Linear";break;case Wm:t="Reinhard";break;case $m:t="Cineon";break;case wh:t="ACESFilmic";break;case qm:t="AgX";break;case jm:t="Neutral";break;case Xm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wo=new D;function Dy(){mt.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),e=Wo.y.toFixed(4),t=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Uy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function Ny(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Oy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Er(i){return i!==""}function Dd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ud(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Fy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ql(i){return i.replace(Fy,By)}var ky=new Map;function By(i,e){let t=lt[e];if(t===void 0){let n=ky.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ql(t)}var zy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(i){return i.replace(zy,Hy)}function Hy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Od(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Vy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ta?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(e="SHADOWMAP_TYPE_VSM"),e}function Gy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xs:case qs:e="ENVMAP_TYPE_CUBE";break;case Aa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Wy(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function $y(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yd:e="ENVMAP_BLENDING_MULTIPLY";break;case Hm:e="ENVMAP_BLENDING_MIX";break;case Vm:e="ENVMAP_BLENDING_ADD";break}return e}function Xy(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function qy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Vy(t),h=Gy(t),u=Wy(t),d=$y(t),p=Xy(t),f=Uy(t),x=Ny(r),y=s.createProgram(),v,m,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Er).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Er).join(`
`),m.length>0&&(m+=`
`)):(v=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),m=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?lt.tonemapping_pars_fragment:"",t.toneMapping!==Li?Ly("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Iy("linearToOutputTexel",t.outputColorSpace),Dy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Er).join(`
`)),o=ql(o),o=Dd(o,t),o=Ud(o,t),a=ql(a),a=Dd(a,t),a=Ud(a,t),o=Nd(o),a=Nd(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let R=A+v+o,M=A+m+a,B=Pd(s,s.VERTEX_SHADER,R),I=Pd(s,s.FRAGMENT_SHADER,M);s.attachShader(y,B),s.attachShader(y,I),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function U(N){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(y).trim(),K=s.getShaderInfoLog(B).trim(),P=s.getShaderInfoLog(I).trim(),k=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,B,I);else{let ne=Ld(s,B,"vertex"),W=Ld(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+Y+`
`+ne+`
`+W)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(K===""||P==="")&&(H=!1);H&&(N.diagnostics={runnable:k,programLog:Y,vertexShader:{log:K,prefix:v},fragmentShader:{log:P,prefix:m}})}s.deleteShader(B),s.deleteShader(I),F=new Ws(s,y),b=Oy(s,y)}let F;this.getUniforms=function(){return F===void 0&&U(this),F};let b;this.getAttributes=function(){return b===void 0&&U(this),b};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(y,Ay)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ry++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=B,this.fragmentShader=I,this}var jy=0,jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yl(e),t.set(e,n)),n}},Yl=class{constructor(e){this.id=jy++,this.code=e,this.usedTimes=0}};function Yy(i,e,t,n,s,r,o){let a=new Ur,c=new jl,h=new Set,u=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return h.add(b),b===0?"uv":`uv${b}`}function v(b,w,N,Y,K){let P=Y.fog,k=K.geometry,H=b.isMeshStandardMaterial?Y.environment:null,ne=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),W=ne&&ne.mapping===Aa?ne.image.height:null,he=x[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let te=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ge=te!==void 0?te.length:0,Se=0;k.morphAttributes.position!==void 0&&(Se=1),k.morphAttributes.normal!==void 0&&(Se=2),k.morphAttributes.color!==void 0&&(Se=3);let Ze,Q,oe,be;if(he){let ft=Jn[he];Ze=ft.vertexShader,Q=ft.fragmentShader}else Ze=b.vertexShader,Q=b.fragmentShader,c.update(b),oe=c.getVertexShaderID(b),be=c.getFragmentShaderID(b);let fe=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),je=K.isInstancedMesh===!0,Le=K.isBatchedMesh===!0,_t=!!b.map,Ge=!!b.matcap,Ct=!!ne,q=!!b.aoMap,tn=!!b.lightMap,it=!!b.bumpMap,st=!!b.normalMap,He=!!b.displacementMap,ut=!!b.emissiveMap,$e=!!b.metalnessMap,C=!!b.roughnessMap,S=b.anisotropy>0,Z=b.clearcoat>0,ae=b.dispersion>0,ce=b.iridescence>0,re=b.sheen>0,Pe=b.transmission>0,xe=S&&!!b.anisotropyMap,Ie=Z&&!!b.clearcoatMap,Xe=Z&&!!b.clearcoatNormalMap,ue=Z&&!!b.clearcoatRoughnessMap,_e=ce&&!!b.iridescenceMap,Te=ce&&!!b.iridescenceThicknessMap,Je=re&&!!b.sheenColorMap,Ue=re&&!!b.sheenRoughnessMap,dt=!!b.specularMap,tt=!!b.specularColorMap,xt=!!b.specularIntensityMap,G=Pe&&!!b.transmissionMap,Ee=Pe&&!!b.thicknessMap,se=!!b.gradientMap,le=!!b.alphaMap,Ae=b.alphaTest>0,Re=!!b.alphaHash,nt=!!b.extensions,vt=Li;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(vt=i.toneMapping);let ie={shaderID:he,shaderType:b.type,shaderName:b.name,vertexShader:Ze,fragmentShader:Q,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:be,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Le,batchingColor:Le&&K._colorsTexture!==null,instancing:je,instancingColor:je&&K.instanceColor!==null,instancingMorph:je&&K.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:er,alphaToCoverage:!!b.alphaToCoverage,map:_t,matcap:Ge,envMap:Ct,envMapMode:Ct&&ne.mapping,envMapCubeUVHeight:W,aoMap:q,lightMap:tn,bumpMap:it,normalMap:st,displacementMap:p&&He,emissiveMap:ut,normalMapObjectSpace:st&&b.normalMapType===Km,normalMapTangentSpace:st&&b.normalMapType===cf,metalnessMap:$e,roughnessMap:C,anisotropy:S,anisotropyMap:xe,clearcoat:Z,clearcoatMap:Ie,clearcoatNormalMap:Xe,clearcoatRoughnessMap:ue,dispersion:ae,iridescence:ce,iridescenceMap:_e,iridescenceThicknessMap:Te,sheen:re,sheenColorMap:Je,sheenRoughnessMap:Ue,specularMap:dt,specularColorMap:tt,specularIntensityMap:xt,transmission:Pe,transmissionMap:G,thicknessMap:Ee,gradientMap:se,opaque:b.transparent===!1&&b.blending===Hs&&b.alphaToCoverage===!1,alphaMap:le,alphaTest:Ae,alphaHash:Re,combine:b.combine,mapUv:_t&&y(b.map.channel),aoMapUv:q&&y(b.aoMap.channel),lightMapUv:tn&&y(b.lightMap.channel),bumpMapUv:it&&y(b.bumpMap.channel),normalMapUv:st&&y(b.normalMap.channel),displacementMapUv:He&&y(b.displacementMap.channel),emissiveMapUv:ut&&y(b.emissiveMap.channel),metalnessMapUv:$e&&y(b.metalnessMap.channel),roughnessMapUv:C&&y(b.roughnessMap.channel),anisotropyMapUv:xe&&y(b.anisotropyMap.channel),clearcoatMapUv:Ie&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&y(b.sheenRoughnessMap.channel),specularMapUv:dt&&y(b.specularMap.channel),specularColorMapUv:tt&&y(b.specularColorMap.channel),specularIntensityMapUv:xt&&y(b.specularIntensityMap.channel),transmissionMapUv:G&&y(b.transmissionMap.channel),thicknessMapUv:Ee&&y(b.thicknessMap.channel),alphaMapUv:le&&y(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(st||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!k.attributes.uv&&(_t||le),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ce,skinning:K.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Se,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:_t&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===St,decodeVideoTextureEmissive:ut&&b.emissiveMap.isVideoTexture===!0&&mt.getTransfer(b.emissiveMap.colorSpace)===St,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Pn,flipSided:b.side===un,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:nt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&b.extensions.multiDraw===!0||Le)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ie.vertexUv1s=h.has(1),ie.vertexUv2s=h.has(2),ie.vertexUv3s=h.has(3),h.clear(),ie}function m(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let N in b.defines)w.push(N),w.push(b.defines[N]);return b.isRawShaderMaterial===!1&&(A(w,b),R(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function A(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function R(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let w=x[b.type],N;if(w){let Y=Jn[w];N=Bg.clone(Y.uniforms)}else N=b.uniforms;return N}function B(b,w){let N;for(let Y=0,K=u.length;Y<K;Y++){let P=u[Y];if(P.cacheKey===w){N=P,++N.usedTimes;break}}return N===void 0&&(N=new qy(i,w,b,r),u.push(N)),N}function I(b){if(--b.usedTimes===0){let w=u.indexOf(b);u[w]=u[u.length-1],u.pop(),b.destroy()}}function U(b){c.remove(b)}function F(){c.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:M,acquireProgram:B,releaseProgram:I,releaseShaderCache:U,programs:u,dispose:F}}function Zy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Jy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,p,f,x,y,v){let m=i[e];return m===void 0?(m={id:d.id,object:d,geometry:p,material:f,groupOrder:x,renderOrder:d.renderOrder,z:y,group:v},i[e]=m):(m.id=d.id,m.object=d,m.geometry=p,m.material=f,m.groupOrder=x,m.renderOrder=d.renderOrder,m.z=y,m.group=v),e++,m}function a(d,p,f,x,y,v){let m=o(d,p,f,x,y,v);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):t.push(m)}function c(d,p,f,x,y,v){let m=o(d,p,f,x,y,v);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):t.unshift(m)}function h(d,p){t.length>1&&t.sort(d||Jy),n.length>1&&n.sort(p||Fd),s.length>1&&s.sort(p||Fd)}function u(){for(let d=e,p=i.length;d<p;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Ky(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new kd,i.set(n,[o])):s>=r.length?(o=new kd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Qy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ht};break;case"SpotLight":t={position:new D,direction:new D,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ht,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":t={color:new ht,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function ex(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var tx=0;function nx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function ix(i){let e=new Qy,t=ex(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new D);let s=new D,r=new Dt,o=new Dt;function a(h){let u=0,d=0,p=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,x=0,y=0,v=0,m=0,A=0,R=0,M=0,B=0,I=0,U=0;h.sort(nx);for(let b=0,w=h.length;b<w;b++){let N=h[b],Y=N.color,K=N.intensity,P=N.distance,k=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=Y.r*K,d+=Y.g*K,p+=Y.b*K;else if(N.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(N.sh.coefficients[H],K);U++}else if(N.isDirectionalLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let ne=N.shadow,W=t.get(N);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=N.shadow.matrix,A++}n.directional[f]=H,f++}else if(N.isSpotLight){let H=e.get(N);H.position.setFromMatrixPosition(N.matrixWorld),H.color.copy(Y).multiplyScalar(K),H.distance=P,H.coneCos=Math.cos(N.angle),H.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),H.decay=N.decay,n.spot[y]=H;let ne=N.shadow;if(N.map&&(n.spotLightMap[B]=N.map,B++,ne.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[y]=ne.matrix,N.castShadow){let W=t.get(N);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=k,M++}y++}else if(N.isRectAreaLight){let H=e.get(N);H.color.copy(Y).multiplyScalar(K),H.halfWidth.set(N.width*.5,0,0),H.halfHeight.set(0,N.height*.5,0),n.rectArea[v]=H,v++}else if(N.isPointLight){let H=e.get(N);if(H.color.copy(N.color).multiplyScalar(N.intensity),H.distance=N.distance,H.decay=N.decay,N.castShadow){let ne=N.shadow,W=t.get(N);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,W.shadowCameraNear=ne.camera.near,W.shadowCameraFar=ne.camera.far,n.pointShadow[x]=W,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=N.shadow.matrix,R++}n.point[x]=H,x++}else if(N.isHemisphereLight){let H=e.get(N);H.skyColor.copy(N.color).multiplyScalar(K),H.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[m]=H,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=we.LTC_FLOAT_1,n.rectAreaLTC2=we.LTC_FLOAT_2):(n.rectAreaLTC1=we.LTC_HALF_1,n.rectAreaLTC2=we.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=p;let F=n.hash;(F.directionalLength!==f||F.pointLength!==x||F.spotLength!==y||F.rectAreaLength!==v||F.hemiLength!==m||F.numDirectionalShadows!==A||F.numPointShadows!==R||F.numSpotShadows!==M||F.numSpotMaps!==B||F.numLightProbes!==U)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=v,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=M+B-I,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=U,F.directionalLength=f,F.pointLength=x,F.spotLength=y,F.rectAreaLength=v,F.hemiLength=m,F.numDirectionalShadows=A,F.numPointShadows=R,F.numSpotShadows=M,F.numSpotMaps=B,F.numLightProbes=U,n.version=tx++)}function c(h,u){let d=0,p=0,f=0,x=0,y=0,v=u.matrixWorldInverse;for(let m=0,A=h.length;m<A;m++){let R=h[m];if(R.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),d++}else if(R.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),f++}else if(R.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),o.identity(),r.copy(R.matrixWorld),r.premultiply(v),o.extractRotation(r),M.halfWidth.set(R.width*.5,0,0),M.halfHeight.set(0,R.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(R.isPointLight){let M=n.point[p];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),p++}else if(R.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(R.matrixWorld),M.direction.transformDirection(v),y++}}}return{setup:a,setupView:c,state:n}}function Bd(i){let e=new ix(i),t=[],n=[];function s(u){h.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function sx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Bd(i),e.set(s,[a])):r>=o.length?(a=new Bd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zl=class extends ts{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Zm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jl=class extends ts{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function ax(i,e,t){let n=new Nr,s=new ye,r=new ye,o=new wt,a=new Zl({depthPacking:Jm}),c=new Jl,h={},u=t.maxTextureSize,d={[Di]:un,[un]:Di,[Pn]:Pn},p=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ye},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let x=new dn;x.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new We(x,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ta;let m=this.type;this.render=function(I,U,F){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||I.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(Ii),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let K=m!==li&&this.type===li,P=m===li&&this.type!==li;for(let k=0,H=I.length;k<H;k++){let ne=I[k],W=ne.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let he=W.getFrameExtents();if(s.multiply(he),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,W.mapSize.y=r.y)),W.map===null||K===!0||P===!0){let ge=this.type!==li?{minFilter:Gn,magFilter:Gn}:{};W.map!==null&&W.map.dispose(),W.map=new mi(s.x,s.y,ge),W.map.texture.name=ne.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let te=W.getViewportCount();for(let ge=0;ge<te;ge++){let Se=W.getViewport(ge);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),Y.viewport(o),W.updateMatrices(ne,ge),n=W.getFrustum(),M(U,F,W.camera,ne,this.type)}W.isPointLightShadow!==!0&&this.type===li&&A(W,F),W.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(b,w,N)};function A(I,U){let F=e.update(y);p.defines.VSM_SAMPLES!==I.blurSamples&&(p.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new mi(s.x,s.y)),p.uniforms.shadow_pass.value=I.map.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(U,null,F,p,y,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(U,null,F,f,y,null)}function R(I,U,F,b){let w=null,N=F.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(N!==void 0)w=N;else if(w=F.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let Y=w.uuid,K=U.uuid,P=h[Y];P===void 0&&(P={},h[Y]=P);let k=P[K];k===void 0&&(k=w.clone(),P[K]=k,U.addEventListener("dispose",B)),w=k}if(w.visible=U.visible,w.wireframe=U.wireframe,b===li?w.side=U.shadowSide!==null?U.shadowSide:U.side:w.side=U.shadowSide!==null?U.shadowSide:d[U.side],w.alphaMap=U.alphaMap,w.alphaTest=U.alphaTest,w.map=U.map,w.clipShadows=U.clipShadows,w.clippingPlanes=U.clippingPlanes,w.clipIntersection=U.clipIntersection,w.displacementMap=U.displacementMap,w.displacementScale=U.displacementScale,w.displacementBias=U.displacementBias,w.wireframeLinewidth=U.wireframeLinewidth,w.linewidth=U.linewidth,F.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let Y=i.properties.get(w);Y.light=F}return w}function M(I,U,F,b,w){if(I.visible===!1)return;if(I.layers.test(U.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&w===li)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,I.matrixWorld);let K=e.update(I),P=I.material;if(Array.isArray(P)){let k=K.groups;for(let H=0,ne=k.length;H<ne;H++){let W=k[H],he=P[W.materialIndex];if(he&&he.visible){let te=R(I,he,b,w);I.onBeforeShadow(i,I,U,F,K,te,W),i.renderBufferDirect(F,null,K,te,I,W),I.onAfterShadow(i,I,U,F,K,te,W)}}}else if(P.visible){let k=R(I,P,b,w);I.onBeforeShadow(i,I,U,F,K,k,null),i.renderBufferDirect(F,null,K,k,I,null),I.onAfterShadow(i,I,U,F,K,k,null)}}let Y=I.children;for(let K=0,P=Y.length;K<P;K++)M(Y[K],U,F,b,w)}function B(I){I.target.removeEventListener("dispose",B);for(let F in h){let b=h[F],w=I.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var cx={[tl]:nl,[il]:ol,[sl]:al,[$s]:rl,[nl]:tl,[ol]:il,[al]:sl,[rl]:$s};function lx(i,e){function t(){let G=!1,Ee=new wt,se=null,le=new wt(0,0,0,0);return{setMask:function(Ae){se!==Ae&&!G&&(i.colorMask(Ae,Ae,Ae,Ae),se=Ae)},setLocked:function(Ae){G=Ae},setClear:function(Ae,Re,nt,vt,ie){ie===!0&&(Ae*=vt,Re*=vt,nt*=vt),Ee.set(Ae,Re,nt,vt),le.equals(Ee)===!1&&(i.clearColor(Ae,Re,nt,vt),le.copy(Ee))},reset:function(){G=!1,se=null,le.set(-1,0,0,0)}}}function n(){let G=!1,Ee=!1,se=null,le=null,Ae=null;return{setReversed:function(Re){if(Ee!==Re){let nt=e.get("EXT_clip_control");Ee?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let vt=Ae;Ae=null,this.setClear(vt)}Ee=Re},getReversed:function(){return Ee},setTest:function(Re){Re?fe(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(Re){se!==Re&&!G&&(i.depthMask(Re),se=Re)},setFunc:function(Re){if(Ee&&(Re=cx[Re]),le!==Re){switch(Re){case tl:i.depthFunc(i.NEVER);break;case nl:i.depthFunc(i.ALWAYS);break;case il:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case sl:i.depthFunc(i.EQUAL);break;case rl:i.depthFunc(i.GEQUAL);break;case ol:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Re}},setLocked:function(Re){G=Re},setClear:function(Re){Ae!==Re&&(Ee&&(Re=1-Re),i.clearDepth(Re),Ae=Re)},reset:function(){G=!1,se=null,le=null,Ae=null,Ee=!1}}}function s(){let G=!1,Ee=null,se=null,le=null,Ae=null,Re=null,nt=null,vt=null,ie=null;return{setTest:function(ft){G||(ft?fe(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(ft){Ee!==ft&&!G&&(i.stencilMask(ft),Ee=ft)},setFunc:function(ft,cn,Sn){(se!==ft||le!==cn||Ae!==Sn)&&(i.stencilFunc(ft,cn,Sn),se=ft,le=cn,Ae=Sn)},setOp:function(ft,cn,Sn){(Re!==ft||nt!==cn||vt!==Sn)&&(i.stencilOp(ft,cn,Sn),Re=ft,nt=cn,vt=Sn)},setLocked:function(ft){G=ft},setClear:function(ft){ie!==ft&&(i.clearStencil(ft),ie=ft)},reset:function(){G=!1,Ee=null,se=null,le=null,Ae=null,Re=null,nt=null,vt=null,ie=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},d={},p=new WeakMap,f=[],x=null,y=!1,v=null,m=null,A=null,R=null,M=null,B=null,I=null,U=new ht(0,0,0),F=0,b=!1,w=null,N=null,Y=null,K=null,P=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,ne=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=ne>=1):W.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=ne>=2);let he=null,te={},ge=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Ze=new wt().fromArray(ge),Q=new wt().fromArray(Se);function oe(G,Ee,se,le){let Ae=new Uint8Array(4),Re=i.createTexture();i.bindTexture(G,Re),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<se;nt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Ee,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Ee+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Re}let be={};be[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),be[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),be[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc($s),it(!1),st(zu),fe(i.CULL_FACE),q(Ii);function fe(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Ce(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function je(G,Ee){return d[G]!==Ee?(i.bindFramebuffer(G,Ee),d[G]=Ee,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ee),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Le(G,Ee){let se=f,le=!1;if(G){se=p.get(Ee),se===void 0&&(se=[],p.set(Ee,se));let Ae=G.textures;if(se.length!==Ae.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,nt=Ae.length;Re<nt;Re++)se[Re]=i.COLOR_ATTACHMENT0+Re;se.length=Ae.length,le=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,le=!0);le&&i.drawBuffers(se)}function _t(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let Ge={[ji]:i.FUNC_ADD,[wm]:i.FUNC_SUBTRACT,[Em]:i.FUNC_REVERSE_SUBTRACT};Ge[Tm]=i.MIN,Ge[Am]=i.MAX;let Ct={[Rm]:i.ZERO,[Cm]:i.ONE,[Pm]:i.SRC_COLOR,[Qc]:i.SRC_ALPHA,[Om]:i.SRC_ALPHA_SATURATE,[Um]:i.DST_COLOR,[Lm]:i.DST_ALPHA,[Im]:i.ONE_MINUS_SRC_COLOR,[el]:i.ONE_MINUS_SRC_ALPHA,[Nm]:i.ONE_MINUS_DST_COLOR,[Dm]:i.ONE_MINUS_DST_ALPHA,[Fm]:i.CONSTANT_COLOR,[km]:i.ONE_MINUS_CONSTANT_COLOR,[Bm]:i.CONSTANT_ALPHA,[zm]:i.ONE_MINUS_CONSTANT_ALPHA};function q(G,Ee,se,le,Ae,Re,nt,vt,ie,ft){if(G===Ii){y===!0&&(Ce(i.BLEND),y=!1);return}if(y===!1&&(fe(i.BLEND),y=!0),G!==Sm){if(G!==v||ft!==b){if((m!==ji||M!==ji)&&(i.blendEquation(i.FUNC_ADD),m=ji,M=ji),ft)switch(G){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFunc(i.ONE,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}A=null,R=null,B=null,I=null,U.set(0,0,0),F=0,v=G,b=ft}return}Ae=Ae||Ee,Re=Re||se,nt=nt||le,(Ee!==m||Ae!==M)&&(i.blendEquationSeparate(Ge[Ee],Ge[Ae]),m=Ee,M=Ae),(se!==A||le!==R||Re!==B||nt!==I)&&(i.blendFuncSeparate(Ct[se],Ct[le],Ct[Re],Ct[nt]),A=se,R=le,B=Re,I=nt),(vt.equals(U)===!1||ie!==F)&&(i.blendColor(vt.r,vt.g,vt.b,ie),U.copy(vt),F=ie),v=G,b=!1}function tn(G,Ee){G.side===Pn?Ce(i.CULL_FACE):fe(i.CULL_FACE);let se=G.side===un;Ee&&(se=!se),it(se),G.blending===Hs&&G.transparent===!1?q(Ii):q(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let le=G.stencilWrite;a.setTest(le),le&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),ut(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(G){w!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),w=G)}function st(G){G!==xm?(fe(i.CULL_FACE),G!==N&&(G===zu?i.cullFace(i.BACK):G===bm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),N=G}function He(G){G!==Y&&(H&&i.lineWidth(G),Y=G)}function ut(G,Ee,se){G?(fe(i.POLYGON_OFFSET_FILL),(K!==Ee||P!==se)&&(i.polygonOffset(Ee,se),K=Ee,P=se)):Ce(i.POLYGON_OFFSET_FILL)}function $e(G){G?fe(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function C(G){G===void 0&&(G=i.TEXTURE0+k-1),he!==G&&(i.activeTexture(G),he=G)}function S(G,Ee,se){se===void 0&&(he===null?se=i.TEXTURE0+k-1:se=he);let le=te[se];le===void 0&&(le={type:void 0,texture:void 0},te[se]=le),(le.type!==G||le.texture!==Ee)&&(he!==se&&(i.activeTexture(se),he=se),i.bindTexture(G,Ee||be[G]),le.type=G,le.texture=Ee)}function Z(){let G=te[he];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Pe(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ie(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Te(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Je(G){Ze.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Ze.copy(G))}function Ue(G){Q.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Q.copy(G))}function dt(G,Ee){let se=h.get(Ee);se===void 0&&(se=new WeakMap,h.set(Ee,se));let le=se.get(G);le===void 0&&(le=i.getUniformBlockIndex(Ee,G.name),se.set(G,le))}function tt(G,Ee){let le=h.get(Ee).get(G);c.get(Ee)!==le&&(i.uniformBlockBinding(Ee,le,G.__bindingPointIndex),c.set(Ee,le))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},he=null,te={},d={},p=new WeakMap,f=[],x=null,y=!1,v=null,m=null,A=null,R=null,M=null,B=null,I=null,U=new ht(0,0,0),F=0,b=!1,w=null,N=null,Y=null,K=null,P=null,Ze.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Ce,bindFramebuffer:je,drawBuffers:Le,useProgram:_t,setBlending:q,setMaterial:tn,setFlipSided:it,setCullFace:st,setLineWidth:He,setPolygonOffset:ut,setScissorTest:$e,activeTexture:C,bindTexture:S,unbindTexture:Z,compressedTexImage2D:ae,compressedTexImage3D:ce,texImage2D:_e,texImage3D:Te,updateUBOMapping:dt,uniformBlockBinding:tt,texStorage2D:Xe,texStorage3D:ue,texSubImage2D:re,texSubImage3D:Pe,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ie,scissor:Je,viewport:Ue,reset:xt}}function zd(i,e,t,n){let s=hx(n);switch(t){case ef:return i*e;case nf:return i*e;case sf:return i*e*2;case rf:return i*e/s.components*s.byteLength;case Rh:return i*e/s.components*s.byteLength;case of:return i*e*2/s.components*s.byteLength;case Ch:return i*e*2/s.components*s.byteLength;case tf:return i*e*3/s.components*s.byteLength;case Vn:return i*e*4/s.components*s.byteLength;case Ph:return i*e*4/s.components*s.byteLength;case qo:case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case fl:case ml:return Math.max(i,16)*Math.max(e,8)/4;case dl:case pl:return Math.max(i,8)*Math.max(e,8)/2;case gl:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Jo:case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case af:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ol:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hx(i){switch(i){case fi:case Jd:return{byteLength:1,components:1};case Ir:case Kd:case Vr:return{byteLength:2,components:1};case Th:case Ah:return{byteLength:2,components:4};case Qi:case Eh:case hi:return{byteLength:4,components:1};case Qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ux(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ye,u=new WeakMap,d,p=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return f?new OffscreenCanvas(C,S):ea("canvas")}function y(C,S,Z){let ae=1,ce=$e(C);if((ce.width>Z||ce.height>Z)&&(ae=Z/Math.max(ce.width,ce.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let re=Math.floor(ae*ce.width),Pe=Math.floor(ae*ce.height);d===void 0&&(d=x(re,Pe));let xe=S?x(re,Pe):d;return xe.width=re,xe.height=Pe,xe.getContext("2d").drawImage(C,0,0,re,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+re+"x"+Pe+")."),xe}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function v(C){return C.generateMipmaps}function m(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(C,S,Z,ae,ce=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let re=S;if(S===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8)),S===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),S===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8)),S===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RG8UI),Z===i.UNSIGNED_SHORT&&(re=i.RG16UI),Z===i.UNSIGNED_INT&&(re=i.RG32UI),Z===i.BYTE&&(re=i.RG8I),Z===i.SHORT&&(re=i.RG16I),Z===i.INT&&(re=i.RG32I)),S===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Z===i.UNSIGNED_INT&&(re=i.RGB32UI),Z===i.BYTE&&(re=i.RGB8I),Z===i.SHORT&&(re=i.RGB16I),Z===i.INT&&(re=i.RGB32I)),S===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Z===i.UNSIGNED_INT&&(re=i.RGBA32UI),Z===i.BYTE&&(re=i.RGBA8I),Z===i.SHORT&&(re=i.RGBA16I),Z===i.INT&&(re=i.RGBA32I)),S===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),S===i.RGBA){let Pe=ce?Ra:mt.getTransfer(ae);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=Pe===St?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function M(C,S){let Z;return C?S===null||S===Qi||S===js?Z=i.DEPTH24_STENCIL8:S===hi?Z=i.DEPTH32F_STENCIL8:S===Ir&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Qi||S===js?Z=i.DEPTH_COMPONENT24:S===hi?Z=i.DEPTH_COMPONENT32F:S===Ir&&(Z=i.DEPTH_COMPONENT16),Z}function B(C,S){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Gn&&C.minFilter!==Kn?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function I(C){let S=C.target;S.removeEventListener("dispose",I),F(S),S.isVideoTexture&&u.delete(S)}function U(C){let S=C.target;S.removeEventListener("dispose",U),w(S)}function F(C){let S=n.get(C);if(S.__webglInit===void 0)return;let Z=C.source,ae=p.get(Z);if(ae){let ce=ae[S.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(C),Object.keys(ae).length===0&&p.delete(Z)}n.remove(C)}function b(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let Z=C.source,ae=p.get(Z);delete ae[S.__cacheKey],o.memory.textures--}function w(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(S.__webglFramebuffer[ae]))for(let ce=0;ce<S.__webglFramebuffer[ae].length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[ae][ce]);else i.deleteFramebuffer(S.__webglFramebuffer[ae]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ae])}else{if(Array.isArray(S.__webglFramebuffer))for(let ae=0;ae<S.__webglFramebuffer.length;ae++)i.deleteFramebuffer(S.__webglFramebuffer[ae]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ae=0;ae<S.__webglColorRenderbuffer.length;ae++)S.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ae]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Z=C.textures;for(let ae=0,ce=Z.length;ae<ce;ae++){let re=n.get(Z[ae]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(Z[ae])}n.remove(C)}let N=0;function Y(){N=0}function K(){let C=N;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),N+=1,C}function P(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function k(C,S){let Z=n.get(C);if(C.isVideoTexture&&He(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){let ae=C.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Z,C,S);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+S)}function H(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){Q(Z,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+S)}function ne(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){Q(Z,C,S);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+S)}function W(C,S){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){oe(Z,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+S)}let he={[hl]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[ul]:i.MIRRORED_REPEAT},te={[Gn]:i.NEAREST,[Ym]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[Kn]:i.LINEAR,[xc]:i.LINEAR_MIPMAP_NEAREST,[Ki]:i.LINEAR_MIPMAP_LINEAR},ge={[Qm]:i.NEVER,[rg]:i.ALWAYS,[eg]:i.LESS,[lf]:i.LEQUAL,[tg]:i.EQUAL,[sg]:i.GEQUAL,[ng]:i.GREATER,[ig]:i.NOTEQUAL};function Se(C,S){if(S.type===hi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Kn||S.magFilter===xc||S.magFilter===wo||S.magFilter===Ki||S.minFilter===Kn||S.minFilter===xc||S.minFilter===wo||S.minFilter===Ki)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,he[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,he[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,he[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,te[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,te[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ge[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Gn||S.minFilter!==wo&&S.minFilter!==Ki||S.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ze(C,S){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",I));let ae=S.source,ce=p.get(ae);ce===void 0&&(ce={},p.set(ae,ce));let re=P(S);if(re!==C.__cacheKey){ce[re]===void 0&&(ce[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ce[re].usedTimes++;let Pe=ce[C.__cacheKey];Pe!==void 0&&(ce[C.__cacheKey].usedTimes--,Pe.usedTimes===0&&b(S)),C.__cacheKey=re,C.__webglTexture=ce[re].texture}return Z}function Q(C,S,Z){let ae=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ae=i.TEXTURE_3D);let ce=Ze(C,S),re=S.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+Z);let Pe=n.get(re);if(re.version!==Pe.__version||ce===!0){t.activeTexture(i.TEXTURE0+Z);let xe=mt.getPrimaries(mt.workingColorSpace),Ie=S.colorSpace===Pi?null:mt.getPrimaries(S.colorSpace),Xe=S.colorSpace===Pi||xe===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let ue=y(S.image,!1,s.maxTextureSize);ue=ut(S,ue);let _e=r.convert(S.format,S.colorSpace),Te=r.convert(S.type),Je=R(S.internalFormat,_e,Te,S.colorSpace,S.isVideoTexture);Se(ae,S);let Ue,dt=S.mipmaps,tt=S.isVideoTexture!==!0,xt=Pe.__version===void 0||ce===!0,G=re.dataReady,Ee=B(S,ue);if(S.isDepthTexture)Je=M(S.format===Ys,S.type),xt&&(tt?t.texStorage2D(i.TEXTURE_2D,1,Je,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,Je,ue.width,ue.height,0,_e,Te,null));else if(S.isDataTexture)if(dt.length>0){tt&&xt&&t.texStorage2D(i.TEXTURE_2D,Ee,Je,dt[0].width,dt[0].height);for(let se=0,le=dt.length;se<le;se++)Ue=dt[se],tt?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ue.width,Ue.height,_e,Te,Ue.data):t.texImage2D(i.TEXTURE_2D,se,Je,Ue.width,Ue.height,0,_e,Te,Ue.data);S.generateMipmaps=!1}else tt?(xt&&t.texStorage2D(i.TEXTURE_2D,Ee,Je,ue.width,ue.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue.width,ue.height,_e,Te,ue.data)):t.texImage2D(i.TEXTURE_2D,0,Je,ue.width,ue.height,0,_e,Te,ue.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){tt&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Je,dt[0].width,dt[0].height,ue.depth);for(let se=0,le=dt.length;se<le;se++)if(Ue=dt[se],S.format!==Vn)if(_e!==null)if(tt){if(G)if(S.layerUpdates.size>0){let Ae=zd(Ue.width,Ue.height,S.format,S.type);for(let Re of S.layerUpdates){let nt=Ue.data.subarray(Re*Ae/Ue.data.BYTES_PER_ELEMENT,(Re+1)*Ae/Ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Re,Ue.width,Ue.height,1,_e,nt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Ue.width,Ue.height,ue.depth,_e,Ue.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Je,Ue.width,Ue.height,ue.depth,0,Ue.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Ue.width,Ue.height,ue.depth,_e,Te,Ue.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Je,Ue.width,Ue.height,ue.depth,0,_e,Te,Ue.data)}else{tt&&xt&&t.texStorage2D(i.TEXTURE_2D,Ee,Je,dt[0].width,dt[0].height);for(let se=0,le=dt.length;se<le;se++)Ue=dt[se],S.format!==Vn?_e!==null?tt?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Ue.width,Ue.height,_e,Ue.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Je,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Ue.width,Ue.height,_e,Te,Ue.data):t.texImage2D(i.TEXTURE_2D,se,Je,Ue.width,Ue.height,0,_e,Te,Ue.data)}else if(S.isDataArrayTexture)if(tt){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,Je,ue.width,ue.height,ue.depth),G)if(S.layerUpdates.size>0){let se=zd(ue.width,ue.height,S.format,S.type);for(let le of S.layerUpdates){let Ae=ue.data.subarray(le*se/ue.data.BYTES_PER_ELEMENT,(le+1)*se/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,ue.width,ue.height,1,_e,Te,Ae)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,_e,Te,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,ue.width,ue.height,ue.depth,0,_e,Te,ue.data);else if(S.isData3DTexture)tt?(xt&&t.texStorage3D(i.TEXTURE_3D,Ee,Je,ue.width,ue.height,ue.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,_e,Te,ue.data)):t.texImage3D(i.TEXTURE_3D,0,Je,ue.width,ue.height,ue.depth,0,_e,Te,ue.data);else if(S.isFramebufferTexture){if(xt)if(tt)t.texStorage2D(i.TEXTURE_2D,Ee,Je,ue.width,ue.height);else{let se=ue.width,le=ue.height;for(let Ae=0;Ae<Ee;Ae++)t.texImage2D(i.TEXTURE_2D,Ae,Je,se,le,0,_e,Te,null),se>>=1,le>>=1}}else if(dt.length>0){if(tt&&xt){let se=$e(dt[0]);t.texStorage2D(i.TEXTURE_2D,Ee,Je,se.width,se.height)}for(let se=0,le=dt.length;se<le;se++)Ue=dt[se],tt?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,_e,Te,Ue):t.texImage2D(i.TEXTURE_2D,se,Je,_e,Te,Ue);S.generateMipmaps=!1}else if(tt){if(xt){let se=$e(ue);t.texStorage2D(i.TEXTURE_2D,Ee,Je,se.width,se.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Te,ue)}else t.texImage2D(i.TEXTURE_2D,0,Je,_e,Te,ue);v(S)&&m(ae),Pe.__version=re.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function oe(C,S,Z){if(S.image.length!==6)return;let ae=Ze(C,S),ce=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);let re=n.get(ce);if(ce.version!==re.__version||ae===!0){t.activeTexture(i.TEXTURE0+Z);let Pe=mt.getPrimaries(mt.workingColorSpace),xe=S.colorSpace===Pi?null:mt.getPrimaries(S.colorSpace),Ie=S.colorSpace===Pi||Pe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);let Xe=S.isCompressedTexture||S.image[0].isCompressedTexture,ue=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let le=0;le<6;le++)!Xe&&!ue?_e[le]=y(S.image[le],!0,s.maxCubemapSize):_e[le]=ue?S.image[le].image:S.image[le],_e[le]=ut(S,_e[le]);let Te=_e[0],Je=r.convert(S.format,S.colorSpace),Ue=r.convert(S.type),dt=R(S.internalFormat,Je,Ue,S.colorSpace),tt=S.isVideoTexture!==!0,xt=re.__version===void 0||ae===!0,G=ce.dataReady,Ee=B(S,Te);Se(i.TEXTURE_CUBE_MAP,S);let se;if(Xe){tt&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,dt,Te.width,Te.height);for(let le=0;le<6;le++){se=_e[le].mipmaps;for(let Ae=0;Ae<se.length;Ae++){let Re=se[Ae];S.format!==Vn?Je!==null?tt?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,0,0,Re.width,Re.height,Je,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,dt,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,0,0,Re.width,Re.height,Je,Ue,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae,dt,Re.width,Re.height,0,Je,Ue,Re.data)}}}else{if(se=S.mipmaps,tt&&xt){se.length>0&&Ee++;let le=$e(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ee,dt,le.width,le.height)}for(let le=0;le<6;le++)if(ue){tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,_e[le].width,_e[le].height,Je,Ue,_e[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,dt,_e[le].width,_e[le].height,0,Je,Ue,_e[le].data);for(let Ae=0;Ae<se.length;Ae++){let nt=se[Ae].image[le].image;tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,0,0,nt.width,nt.height,Je,Ue,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,dt,nt.width,nt.height,0,Je,Ue,nt.data)}}else{tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Je,Ue,_e[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,dt,Je,Ue,_e[le]);for(let Ae=0;Ae<se.length;Ae++){let Re=se[Ae];tt?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,0,0,Je,Ue,Re.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ae+1,dt,Je,Ue,Re.image[le])}}}v(S)&&m(i.TEXTURE_CUBE_MAP),re.__version=ce.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function be(C,S,Z,ae,ce,re){let Pe=r.convert(Z.format,Z.colorSpace),xe=r.convert(Z.type),Ie=R(Z.internalFormat,Pe,xe,Z.colorSpace),Xe=n.get(S),ue=n.get(Z);if(ue.__renderTarget=S,!Xe.__hasExternalTextures){let _e=Math.max(1,S.width>>re),Te=Math.max(1,S.height>>re);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,re,Ie,_e,Te,S.depth,0,Pe,xe,null):t.texImage2D(ce,re,Ie,_e,Te,0,Pe,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),st(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ce,ue.__webglTexture,0,it(S)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ce,ue.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,S,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let ae=S.depthTexture,ce=ae&&ae.isDepthTexture?ae.type:null,re=M(S.stencilBuffer,ce),Pe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=it(S);st(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,re,S.width,S.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,re,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,re,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,C)}else{let ae=S.textures;for(let ce=0;ce<ae.length;ce++){let re=ae[ce],Pe=r.convert(re.format,re.colorSpace),xe=r.convert(re.type),Ie=R(re.internalFormat,Pe,xe,re.colorSpace),Xe=it(S);Z&&st(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ie,S.width,S.height):st(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,Ie,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ie,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(S.depthTexture);ae.__renderTarget=S,(!ae.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);let ce=ae.__webglTexture,re=it(S);if(S.depthTexture.format===Vs)st(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(S.depthTexture.format===Ys)st(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function je(C){let S=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ae){let ce=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ae.removeEventListener("dispose",ce)};ae.addEventListener("dispose",ce),S.__depthDisposeCallback=ce}S.__boundDepthTexture=ae}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Ce(S.__webglFramebuffer,C)}else if(Z){S.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ae]),S.__webglDepthbuffer[ae]===void 0)S.__webglDepthbuffer[ae]=i.createRenderbuffer(),fe(S.__webglDepthbuffer[ae],C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=S.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),fe(S.__webglDepthbuffer,C,!1);else{let ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(C,S,Z){let ae=n.get(C);S!==void 0&&be(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&je(C)}function _t(C){let S=C.texture,Z=n.get(C),ae=n.get(S);C.addEventListener("dispose",U);let ce=C.textures,re=C.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=S.version,o.memory.textures++),re){Z.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer[xe]=[];for(let Ie=0;Ie<S.mipmaps.length;Ie++)Z.__webglFramebuffer[xe][Ie]=i.createFramebuffer()}else Z.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Z.__webglFramebuffer=[];for(let xe=0;xe<S.mipmaps.length;xe++)Z.__webglFramebuffer[xe]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let xe=0,Ie=ce.length;xe<Ie;xe++){let Xe=n.get(ce[xe]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&st(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let xe=0;xe<ce.length;xe++){let Ie=ce[xe];Z.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[xe]);let Xe=r.convert(Ie.format,Ie.colorSpace),ue=r.convert(Ie.type),_e=R(Ie.internalFormat,Xe,ue,Ie.colorSpace,C.isXRRenderTarget===!0),Te=it(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Te,_e,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,Z.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Se(i.TEXTURE_CUBE_MAP,S);for(let xe=0;xe<6;xe++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ie=0;Ie<S.mipmaps.length;Ie++)be(Z.__webglFramebuffer[xe][Ie],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie);else be(Z.__webglFramebuffer[xe],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);v(S)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let xe=0,Ie=ce.length;xe<Ie;xe++){let Xe=ce[xe],ue=n.get(Xe);t.bindTexture(i.TEXTURE_2D,ue.__webglTexture),Se(i.TEXTURE_2D,Xe),be(Z.__webglFramebuffer,C,Xe,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),v(Xe)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(xe=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ae.__webglTexture),Se(xe,S),S.mipmaps&&S.mipmaps.length>0)for(let Ie=0;Ie<S.mipmaps.length;Ie++)be(Z.__webglFramebuffer[Ie],C,S,i.COLOR_ATTACHMENT0,xe,Ie);else be(Z.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,xe,0);v(S)&&m(xe),t.unbindTexture()}C.depthBuffer&&je(C)}function Ge(C){let S=C.textures;for(let Z=0,ae=S.length;Z<ae;Z++){let ce=S[Z];if(v(ce)){let re=A(C),Pe=n.get(ce).__webglTexture;t.bindTexture(re,Pe),m(re),t.unbindTexture()}}}let Ct=[],q=[];function tn(C){if(C.samples>0){if(st(C)===!1){let S=C.textures,Z=C.width,ae=C.height,ce=i.COLOR_BUFFER_BIT,re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(C),xe=S.length>1;if(xe)for(let Ie=0;Ie<S.length;Ie++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ie=0;Ie<S.length;Ie++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);let Xe=n.get(S[Ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,Z,ae,0,0,Z,ae,ce,i.NEAREST),c===!0&&(Ct.length=0,q.length=0,Ct.push(i.COLOR_ATTACHMENT0+Ie),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ct.push(re),q.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ct))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ie=0;Ie<S.length;Ie++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ie]);let Xe=n.get(S[Ie]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ie,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function it(C){return Math.min(s.maxSamples,C.samples)}function st(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function He(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function ut(C,S){let Z=C.colorSpace,ae=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==er&&Z!==Pi&&(mt.getTransfer(Z)===St?(ae!==Vn||ce!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),S}function $e(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=K,this.resetTextureUnits=Y,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=ne,this.setTextureCube=W,this.rebindTextures=Le,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=tn,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=be,this.useMultisampledRTT=st}function dx(i,e){function t(n,s=Pi){let r,o=mt.getTransfer(s);if(n===fi)return i.UNSIGNED_BYTE;if(n===Th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ah)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jd)return i.BYTE;if(n===Kd)return i.SHORT;if(n===Ir)return i.UNSIGNED_SHORT;if(n===Eh)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Vr)return i.HALF_FLOAT;if(n===ef)return i.ALPHA;if(n===tf)return i.RGB;if(n===Vn)return i.RGBA;if(n===nf)return i.LUMINANCE;if(n===sf)return i.LUMINANCE_ALPHA;if(n===Vs)return i.DEPTH_COMPONENT;if(n===Ys)return i.DEPTH_STENCIL;if(n===rf)return i.RED;if(n===Rh)return i.RED_INTEGER;if(n===of)return i.RG;if(n===Ch)return i.RG_INTEGER;if(n===Ph)return i.RGBA_INTEGER;if(n===qo||n===jo||n===Yo||n===Zo)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dl||n===fl||n===pl||n===ml)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===vl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===_l)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===yl||n===xl||n===bl||n===Ml||n===Sl||n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===yl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===El)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Jo||n===Dl||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Jo)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===af||n===Nl||n===Ol||n===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Kl=class extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},At=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},fx={type:"move"},Rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let y of e.hand.values()){let v=t.getJointPose(y,n),m=this._getHandJoint(h,y);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],p=u.position.distanceTo(d.position),f=.02,x=.005;h.inputState.pinching&&p>f+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&p<=f-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new rn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Ln(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},eh=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,d=null,p=null,f=null,x=null,y=new Ql,v=t.getContextAttributes(),m=null,A=null,R=[],M=[],B=new ye,I=null,U=new en;U.viewport=new wt;let F=new en;F.viewport=new wt;let b=[U,F],w=new Kl,N=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let oe=R[Q];return oe===void 0&&(oe=new Rr,R[Q]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Q){let oe=R[Q];return oe===void 0&&(oe=new Rr,R[Q]=oe),oe.getGripSpace()},this.getHand=function(Q){let oe=R[Q];return oe===void 0&&(oe=new Rr,R[Q]=oe),oe.getHandSpace()};function K(Q){let oe=M.indexOf(Q.inputSource);if(oe===-1)return;let be=R[oe];be!==void 0&&(be.update(Q.inputSource,Q.frame,h||o),be.dispatchEvent({type:Q.type,data:Q.inputSource}))}function P(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let Q=0;Q<R.length;Q++){let oe=M[Q];oe!==null&&(M[Q]=null,R[Q].disconnect(oe))}N=null,Y=null,y.reset(),e.setRenderTarget(m),f=null,p=null,d=null,s=null,A=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(I),e.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Q){h=Q},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(B),s.renderState.layers===void 0){let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new mi(f.framebufferWidth,f.framebufferHeight,{format:Vn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,be=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?Ys:Vs,be=v.stencil?js:Qi);let Ce={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=new XRWebGLBinding(s,t),p=d.createProjectionLayer(Ce),s.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),A=new mi(p.textureWidth,p.textureHeight,{format:Vn,type:fi,depthTexture:new la(p.textureWidth,p.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(Q){for(let oe=0;oe<Q.removed.length;oe++){let be=Q.removed[oe],fe=M.indexOf(be);fe>=0&&(M[fe]=null,R[fe].disconnect(be))}for(let oe=0;oe<Q.added.length;oe++){let be=Q.added[oe],fe=M.indexOf(be);if(fe===-1){for(let je=0;je<R.length;je++)if(je>=M.length){M.push(be),fe=je;break}else if(M[je]===null){M[je]=be,fe=je;break}if(fe===-1)break}let Ce=R[fe];Ce&&Ce.connect(be)}}let H=new D,ne=new D;function W(Q,oe,be){H.setFromMatrixPosition(oe.matrixWorld),ne.setFromMatrixPosition(be.matrixWorld);let fe=H.distanceTo(ne),Ce=oe.projectionMatrix.elements,je=be.projectionMatrix.elements,Le=Ce[14]/(Ce[10]-1),_t=Ce[14]/(Ce[10]+1),Ge=(Ce[9]+1)/Ce[5],Ct=(Ce[9]-1)/Ce[5],q=(Ce[8]-1)/Ce[0],tn=(je[8]+1)/je[0],it=Le*q,st=Le*tn,He=fe/(-q+tn),ut=He*-q;if(oe.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(ut),Q.translateZ(He),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Ce[10]===-1)Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let $e=Le+He,C=_t+He,S=it-ut,Z=st+(fe-ut),ae=Ge*_t/C*$e,ce=Ct*_t/C*$e;Q.projectionMatrix.makePerspective(S,Z,ae,ce,$e,C),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function he(Q,oe){oe===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(oe.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let oe=Q.near,be=Q.far;y.texture!==null&&(y.depthNear>0&&(oe=y.depthNear),y.depthFar>0&&(be=y.depthFar)),w.near=F.near=U.near=oe,w.far=F.far=U.far=be,(N!==w.near||Y!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,Y=w.far),U.layers.mask=Q.layers.mask|2,F.layers.mask=Q.layers.mask|4,w.layers.mask=U.layers.mask|F.layers.mask;let fe=Q.parent,Ce=w.cameras;he(w,fe);for(let je=0;je<Ce.length;je++)he(Ce[je],fe);Ce.length===2?W(w,U,F):w.projectionMatrix.copy(U.projectionMatrix),te(Q,w,fe)};function te(Q,oe,be){be===null?Q.matrix.copy(oe.matrixWorld):(Q.matrix.copy(be.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(oe.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(oe.projectionMatrix),Q.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Lr*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(Q){c=Q,p!==null&&(p.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(w)};let ge=null;function Se(Q,oe){if(u=oe.getViewerPose(h||o),x=oe,u!==null){let be=u.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let fe=!1;be.length!==w.cameras.length&&(w.cameras.length=0,fe=!0);for(let je=0;je<be.length;je++){let Le=be[je],_t=null;if(f!==null)_t=f.getViewport(Le);else{let Ct=d.getViewSubImage(p,Le);_t=Ct.viewport,je===0&&(e.setRenderTargetTextures(A,Ct.colorTexture,p.ignoreDepthValues?void 0:Ct.depthStencilTexture),e.setRenderTarget(A))}let Ge=b[je];Ge===void 0&&(Ge=new en,Ge.layers.enable(je),Ge.viewport=new wt,b[je]=Ge),Ge.matrix.fromArray(Le.transform.matrix),Ge.matrix.decompose(Ge.position,Ge.quaternion,Ge.scale),Ge.projectionMatrix.fromArray(Le.projectionMatrix),Ge.projectionMatrixInverse.copy(Ge.projectionMatrix).invert(),Ge.viewport.set(_t.x,_t.y,_t.width,_t.height),je===0&&(w.matrix.copy(Ge.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),fe===!0&&w.cameras.push(Ge)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let je=d.getDepthInformation(be[0]);je&&je.isValid&&je.texture&&y.init(e,je,s.renderState)}}for(let be=0;be<R.length;be++){let fe=M[be],Ce=R[be];fe!==null&&Ce!==void 0&&Ce.update(fe,oe,h||o)}ge&&ge(Q,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),x=null}let Ze=new ff;Ze.setAnimationLoop(Se),this.setAnimationLoop=function(Q){ge=Q},this.dispose=function(){}}},Xi=new Qn,gx=new Dt;function _x(i,e){function t(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,df(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,A,R,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),d(v,m)):m.isMeshPhongMaterial?(r(v,m),u(v,m)):m.isMeshStandardMaterial?(r(v,m),p(v,m),m.isMeshPhysicalMaterial&&f(v,m,M)):m.isMeshMatcapMaterial?(r(v,m),x(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),y(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?c(v,m,A,R):m.isSpriteMaterial?h(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,t(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===un&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,t(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===un&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,t(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,t(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);let A=e.get(m),R=A.envMap,M=A.envMapRotation;R&&(v.envMap.value=R,Xi.copy(M),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),v.envMapRotation.value.setFromMatrix4(gx.makeRotationFromEuler(Xi)),v.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,A,R){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*A,v.scale.value=R*.5,m.map&&(v.map.value=m.map,t(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,t(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,t(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function u(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function d(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function p(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function f(v,m,A){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===un&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=A.texture,v.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,m){m.matcap&&(v.matcap.value=m.matcap)}function y(v,m){let A=e.get(m).light;v.referencePosition.value.setFromMatrixPosition(A.matrixWorld),v.nearDistance.value=A.shadow.camera.near,v.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vx(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,R){let M=R.program;n.uniformBlockBinding(A,M)}function h(A,R){let M=s[A.id];M===void 0&&(x(A),M=u(A),s[A.id]=M,A.addEventListener("dispose",v));let B=R.program;n.updateUBOMapping(A,B);let I=e.render.frame;r[A.id]!==I&&(p(A),r[A.id]=I)}function u(A){let R=d();A.__bindingPointIndex=R;let M=i.createBuffer(),B=A.__size,I=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,B,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,M),M}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(A){let R=s[A.id],M=A.uniforms,B=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let I=0,U=M.length;I<U;I++){let F=Array.isArray(M[I])?M[I]:[M[I]];for(let b=0,w=F.length;b<w;b++){let N=F[b];if(f(N,I,b,B)===!0){let Y=N.__offset,K=Array.isArray(N.value)?N.value:[N.value],P=0;for(let k=0;k<K.length;k++){let H=K[k],ne=y(H);typeof H=="number"||typeof H=="boolean"?(N.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,Y+P,N.__data)):H.isMatrix3?(N.__data[0]=H.elements[0],N.__data[1]=H.elements[1],N.__data[2]=H.elements[2],N.__data[3]=0,N.__data[4]=H.elements[3],N.__data[5]=H.elements[4],N.__data[6]=H.elements[5],N.__data[7]=0,N.__data[8]=H.elements[6],N.__data[9]=H.elements[7],N.__data[10]=H.elements[8],N.__data[11]=0):(H.toArray(N.__data,P),P+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,R,M,B){let I=A.value,U=R+"_"+M;if(B[U]===void 0)return typeof I=="number"||typeof I=="boolean"?B[U]=I:B[U]=I.clone(),!0;{let F=B[U];if(typeof I=="number"||typeof I=="boolean"){if(F!==I)return B[U]=I,!0}else if(F.equals(I)===!1)return F.copy(I),!0}return!1}function x(A){let R=A.uniforms,M=0,B=16;for(let U=0,F=R.length;U<F;U++){let b=Array.isArray(R[U])?R[U]:[R[U]];for(let w=0,N=b.length;w<N;w++){let Y=b[w],K=Array.isArray(Y.value)?Y.value:[Y.value];for(let P=0,k=K.length;P<k;P++){let H=K[P],ne=y(H),W=M%B,he=W%ne.boundary,te=W+he;M+=he,te!==0&&B-te<ne.storage&&(M+=B-te),Y.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=M,M+=ne.storage}}}let I=M%B;return I>0&&(M+=B-I),A.__size=M,A.__cache={},this}function y(A){let R={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(R.boundary=4,R.storage=4):A.isVector2?(R.boundary=8,R.storage=8):A.isVector3||A.isColor?(R.boundary=16,R.storage=12):A.isVector4?(R.boundary=16,R.storage=16):A.isMatrix3?(R.boundary=48,R.storage=48):A.isMatrix4?(R.boundary=64,R.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),R}function v(A){let R=A.target;R.removeEventListener("dispose",v);let M=o.indexOf(R.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function m(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}var ha=class{constructor(e={}){let{canvas:t=Mg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),y=new Int32Array(4),v=null,m=null,A=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=Li,this.toneMappingExposure=1;let M=this,B=!1,I=0,U=0,F=null,b=-1,w=null,N=new wt,Y=new wt,K=null,P=new ht(0),k=0,H=t.width,ne=t.height,W=1,he=null,te=null,ge=new wt(0,0,H,ne),Se=new wt(0,0,H,ne),Ze=!1,Q=new Nr,oe=!1,be=!1,fe=new Dt,Ce=new Dt,je=new D,Le=new wt,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ge=!1;function Ct(){return F===null?W:1}let q=n;function tn(E,X){return t.getContext(E,X)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sh}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",Re,!1),q===null){let X="webgl2";if(q=tn(X,E),q===null)throw tn(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,st,He,ut,$e,C,S,Z,ae,ce,re,Pe,xe,Ie,Xe,ue,_e,Te,Je,Ue,dt,tt,xt,G;function Ee(){it=new Uv(q),it.init(),tt=new dx(q,it),st=new Rv(q,it,e,tt),He=new lx(q,it),st.reverseDepthBuffer&&p&&He.buffers.depth.setReversed(!0),ut=new Fv(q),$e=new Zy,C=new ux(q,it,He,$e,st,tt,ut),S=new Pv(M),Z=new Dv(M),ae=new Wg(q),xt=new Tv(q,ae),ce=new Nv(q,ae,ut,xt),re=new Bv(q,ce,ae,ut),Je=new kv(q,st,C),ue=new Cv($e),Pe=new Yy(M,S,Z,it,st,xt,ue),xe=new _x(M,$e),Ie=new Ky,Xe=new sx(it),Te=new Ev(M,S,Z,He,re,f,c),_e=new ax(M,re,st),G=new vx(q,ut,st,He),Ue=new Av(q,it,ut),dt=new Ov(q,it,ut),ut.programs=Pe.programs,M.capabilities=st,M.extensions=it,M.properties=$e,M.renderLists=Ie,M.shadowMap=_e,M.state=He,M.info=ut}Ee();let se=new eh(M,q);this.xr=se,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(H,ne,!1))},this.getSize=function(E){return E.set(H,ne)},this.setSize=function(E,X,ee=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,ne=X,t.width=Math.floor(E*W),t.height=Math.floor(X*W),ee===!0&&(t.style.width=E+"px",t.style.height=X+"px"),this.setViewport(0,0,E,X)},this.getDrawingBufferSize=function(E){return E.set(H*W,ne*W).floor()},this.setDrawingBufferSize=function(E,X,ee){H=E,ne=X,W=ee,t.width=Math.floor(E*ee),t.height=Math.floor(X*ee),this.setViewport(0,0,E,X)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(ge)},this.setViewport=function(E,X,ee,V){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,X,ee,V),He.viewport(N.copy(ge).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Se)},this.setScissor=function(E,X,ee,V){E.isVector4?Se.set(E.x,E.y,E.z,E.w):Se.set(E,X,ee,V),He.scissor(Y.copy(Se).multiplyScalar(W).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){He.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){he=E},this.setTransparentSort=function(E){te=E},this.getClearColor=function(E){return E.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(E=!0,X=!0,ee=!0){let V=0;if(E){let $=!1;if(F!==null){let me=F.texture.format;$=me===Ph||me===Ch||me===Rh}if($){let me=F.texture.type,Me=me===fi||me===Qi||me===Ir||me===js||me===Th||me===Ah,Oe=Te.getClearColor(),Ne=Te.getClearAlpha(),Fe=Oe.r,Qe=Oe.g,ke=Oe.b;Me?(x[0]=Fe,x[1]=Qe,x[2]=ke,x[3]=Ne,q.clearBufferuiv(q.COLOR,0,x)):(y[0]=Fe,y[1]=Qe,y[2]=ke,y[3]=Ne,q.clearBufferiv(q.COLOR,0,y))}else V|=q.COLOR_BUFFER_BIT}X&&(V|=q.DEPTH_BUFFER_BIT),ee&&(V|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Ie.dispose(),Xe.dispose(),$e.dispose(),S.dispose(),Z.dispose(),re.dispose(),xt.dispose(),G.dispose(),Pe.dispose(),se.dispose(),se.removeEventListener("sessionstart",xi),se.removeEventListener("sessionend",fr),gn.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;let E=ut.autoReset,X=_e.enabled,ee=_e.autoUpdate,V=_e.needsUpdate,$=_e.type;Ee(),ut.autoReset=E,_e.enabled=X,_e.autoUpdate=ee,_e.needsUpdate=V,_e.type=$}function Re(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function nt(E){let X=E.target;X.removeEventListener("dispose",nt),vt(X)}function vt(E){ie(E),$e.remove(E)}function ie(E){let X=$e.get(E).programs;X!==void 0&&(X.forEach(function(ee){Pe.releaseProgram(ee)}),E.isShaderMaterial&&Pe.releaseShaderCache(E))}this.renderBufferDirect=function(E,X,ee,V,$,me){X===null&&(X=_t);let Me=$.isMesh&&$.matrixWorld.determinant()<0,Oe=Ss(E,X,ee,V,$);He.setMaterial(V,Me);let Ne=ee.index,Fe=1;if(V.wireframe===!0){if(Ne=ce.getWireframeAttribute(ee),Ne===void 0)return;Fe=2}let Qe=ee.drawRange,ke=ee.attributes.position,Ve=Qe.start*Fe,bt=(Qe.start+Qe.count)*Fe;me!==null&&(Ve=Math.max(Ve,me.start*Fe),bt=Math.min(bt,(me.start+me.count)*Fe)),Ne!==null?(Ve=Math.max(Ve,0),bt=Math.min(bt,Ne.count)):ke!=null&&(Ve=Math.max(Ve,0),bt=Math.min(bt,ke.count));let gt=bt-Ve;if(gt<0||gt===1/0)return;xt.setup($,V,Oe,ee,Ne);let Ot,rt=Ue;if(Ne!==null&&(Ot=ae.get(Ne),rt=dt,rt.setIndex(Ot)),$.isMesh)V.wireframe===!0?(He.setLineWidth(V.wireframeLinewidth*Ct()),rt.setMode(q.LINES)):rt.setMode(q.TRIANGLES);else if($.isLine){let Be=V.linewidth;Be===void 0&&(Be=1),He.setLineWidth(Be*Ct()),$.isLineSegments?rt.setMode(q.LINES):$.isLineLoop?rt.setMode(q.LINE_LOOP):rt.setMode(q.LINE_STRIP)}else $.isPoints?rt.setMode(q.POINTS):$.isSprite&&rt.setMode(q.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)rt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))rt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let Be=$._multiDrawStarts,En=$._multiDrawCounts,ct=$._multiDrawCount,Ut=Ne?ae.get(Ne).bytesPerElement:1,Mt=$e.get(V).currentProgram.getUniforms();for(let Ft=0;Ft<ct;Ft++)Mt.setValue(q,"_gl_DrawID",Ft),rt.render(Be[Ft]/Ut,En[Ft])}else if($.isInstancedMesh)rt.renderInstances(Ve,gt,$.count);else if(ee.isInstancedBufferGeometry){let Be=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,En=Math.min(ee.instanceCount,Be);rt.renderInstances(Ve,gt,En)}else rt.render(Ve,gt)};function ft(E,X,ee){E.transparent===!0&&E.side===Pn&&E.forceSinglePass===!1?(E.side=un,E.needsUpdate=!0,zt(E,X,ee),E.side=Di,E.needsUpdate=!0,zt(E,X,ee),E.side=Pn):zt(E,X,ee)}this.compile=function(E,X,ee=null){ee===null&&(ee=E),m=Xe.get(ee),m.init(X),R.push(m),ee.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),E!==ee&&E.traverseVisible(function($){$.isLight&&$.layers.test(X.layers)&&(m.pushLight($),$.castShadow&&m.pushShadow($))}),m.setupLights();let V=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let me=$.material;if(me)if(Array.isArray(me))for(let Me=0;Me<me.length;Me++){let Oe=me[Me];ft(Oe,ee,$),V.add(Oe)}else ft(me,ee,$),V.add(me)}),R.pop(),m=null,V},this.compileAsync=function(E,X,ee=null){let V=this.compile(E,X,ee);return new Promise($=>{function me(){if(V.forEach(function(Me){$e.get(Me).currentProgram.isReady()&&V.delete(Me)}),V.size===0){$(E);return}setTimeout(me,10)}it.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let cn=null;function Sn(E){cn&&cn(E)}function xi(){gn.stop()}function fr(){gn.start()}let gn=new ff;gn.setAnimationLoop(Sn),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(E){cn=E,se.setAnimationLoop(E),E===null?gn.stop():gn.start()},se.addEventListener("sessionstart",xi),se.addEventListener("sessionend",fr),this.render=function(E,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(X),X=se.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,X,F),m=Xe.get(E,R.length),m.init(X),R.push(m),Ce.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),Q.setFromProjectionMatrix(Ce),be=this.localClippingEnabled,oe=ue.init(this.clippingPlanes,be),v=Ie.get(E,A.length),v.init(),A.push(v),se.enabled===!0&&se.isPresenting===!0){let me=M.xr.getDepthSensingMesh();me!==null&&ki(me,X,-1/0,M.sortObjects)}ki(E,X,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(he,te),Ge=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,Ge&&Te.addToRenderList(v,E),this.info.render.frame++,oe===!0&&ue.beginShadows();let ee=m.state.shadowsArray;_e.render(ee,E,X),oe===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=v.opaque,$=v.transmissive;if(m.setupLights(),X.isArrayCamera){let me=X.cameras;if($.length>0)for(let Me=0,Oe=me.length;Me<Oe;Me++){let Ne=me[Me];wn(V,$,E,Ne)}Ge&&Te.render(E);for(let Me=0,Oe=me.length;Me<Oe;Me++){let Ne=me[Me];go(v,E,Ne,Ne.viewport)}}else $.length>0&&wn(V,$,E,X),Ge&&Te.render(E),go(v,E,X);F!==null&&(C.updateMultisampleRenderTarget(F),C.updateRenderTargetMipmap(F)),E.isScene===!0&&E.onAfterRender(M,E,X),xt.resetDefaultState(),b=-1,w=null,R.pop(),R.length>0?(m=R[R.length-1],oe===!0&&ue.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?v=A[A.length-1]:v=null};function ki(E,X,ee,V){if(E.visible===!1)return;if(E.layers.test(X.layers)){if(E.isGroup)ee=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(X);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Q.intersectsSprite(E)){V&&Le.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ce);let Me=re.update(E),Oe=E.material;Oe.visible&&v.push(E,Me,Oe,ee,Le.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Q.intersectsObject(E))){let Me=re.update(E),Oe=E.material;if(V&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Le.copy(E.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Le.copy(Me.boundingSphere.center)),Le.applyMatrix4(E.matrixWorld).applyMatrix4(Ce)),Array.isArray(Oe)){let Ne=Me.groups;for(let Fe=0,Qe=Ne.length;Fe<Qe;Fe++){let ke=Ne[Fe],Ve=Oe[ke.materialIndex];Ve&&Ve.visible&&v.push(E,Me,Ve,ee,Le.z,ke)}}else Oe.visible&&v.push(E,Me,Oe,ee,Le.z,null)}}let me=E.children;for(let Me=0,Oe=me.length;Me<Oe;Me++)ki(me[Me],X,ee,V)}function go(E,X,ee,V){let $=E.opaque,me=E.transmissive,Me=E.transparent;m.setupLightsView(ee),oe===!0&&ue.setGlobalState(M.clippingPlanes,ee),V&&He.viewport(N.copy(V)),$.length>0&&On($,X,ee),me.length>0&&On(me,X,ee),Me.length>0&&On(Me,X,ee),He.buffers.depth.setTest(!0),He.buffers.depth.setMask(!0),He.buffers.color.setMask(!0),He.setPolygonOffset(!1)}function wn(E,X,ee,V){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new mi(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Vr:fi,minFilter:Ki,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let me=m.state.transmissionRenderTarget[V.id],Me=V.viewport||N;me.setSize(Me.z,Me.w);let Oe=M.getRenderTarget();M.setRenderTarget(me),M.getClearColor(P),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),Ge&&Te.render(ee);let Ne=M.toneMapping;M.toneMapping=Li;let Fe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),oe===!0&&ue.setGlobalState(M.clippingPlanes,V),On(E,ee,V),C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me),it.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ke=0,Ve=X.length;ke<Ve;ke++){let bt=X[ke],gt=bt.object,Ot=bt.geometry,rt=bt.material,Be=bt.group;if(rt.side===Pn&&gt.layers.test(V.layers)){let En=rt.side;rt.side=un,rt.needsUpdate=!0,Fn(gt,ee,V,Ot,rt,Be),rt.side=En,rt.needsUpdate=!0,Qe=!0}}Qe===!0&&(C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me))}M.setRenderTarget(Oe),M.setClearColor(P,k),Fe!==void 0&&(V.viewport=Fe),M.toneMapping=Ne}function On(E,X,ee){let V=X.isScene===!0?X.overrideMaterial:null;for(let $=0,me=E.length;$<me;$++){let Me=E[$],Oe=Me.object,Ne=Me.geometry,Fe=V===null?Me.material:V,Qe=Me.group;Oe.layers.test(ee.layers)&&Fn(Oe,X,ee,Ne,Fe,Qe)}}function Fn(E,X,ee,V,$,me){E.onBeforeRender(M,X,ee,V,$,me),E.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(M,X,ee,V,E,me),$.transparent===!0&&$.side===Pn&&$.forceSinglePass===!1?($.side=un,$.needsUpdate=!0,M.renderBufferDirect(ee,X,V,$,E,me),$.side=Di,$.needsUpdate=!0,M.renderBufferDirect(ee,X,V,$,E,me),$.side=Pn):M.renderBufferDirect(ee,X,V,$,E,me),E.onAfterRender(M,X,ee,V,$,me)}function zt(E,X,ee){X.isScene!==!0&&(X=_t);let V=$e.get(E),$=m.state.lights,me=m.state.shadowsArray,Me=$.state.version,Oe=Pe.getParameters(E,$.state,me,X,ee),Ne=Pe.getProgramCacheKey(Oe),Fe=V.programs;V.environment=E.isMeshStandardMaterial?X.environment:null,V.fog=X.fog,V.envMap=(E.isMeshStandardMaterial?Z:S).get(E.envMap||V.environment),V.envMapRotation=V.environment!==null&&E.envMap===null?X.environmentRotation:E.envMapRotation,Fe===void 0&&(E.addEventListener("dispose",nt),Fe=new Map,V.programs=Fe);let Qe=Fe.get(Ne);if(Qe!==void 0){if(V.currentProgram===Qe&&V.lightsStateVersion===Me)return bi(E,Oe),Qe}else Oe.uniforms=Pe.getUniforms(E),E.onBeforeCompile(Oe,M),Qe=Pe.acquireProgram(Oe,Ne),Fe.set(Ne,Qe),V.uniforms=Oe.uniforms;let ke=V.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=ue.uniform),bi(E,Oe),V.needsLights=nc(E),V.lightsStateVersion=Me,V.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.directionalShadowMap.value=$.state.directionalShadowMap,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotShadowMap.value=$.state.spotShadowMap,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMap.value=$.state.pointShadowMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),V.currentProgram=Qe,V.uniformsList=null,Qe}function _o(E){if(E.uniformsList===null){let X=E.currentProgram.getUniforms();E.uniformsList=Ws.seqWithValue(X.seq,E.uniforms)}return E.uniformsList}function bi(E,X){let ee=$e.get(E);ee.outputColorSpace=X.outputColorSpace,ee.batching=X.batching,ee.batchingColor=X.batchingColor,ee.instancing=X.instancing,ee.instancingColor=X.instancingColor,ee.instancingMorph=X.instancingMorph,ee.skinning=X.skinning,ee.morphTargets=X.morphTargets,ee.morphNormals=X.morphNormals,ee.morphColors=X.morphColors,ee.morphTargetsCount=X.morphTargetsCount,ee.numClippingPlanes=X.numClippingPlanes,ee.numIntersection=X.numClipIntersection,ee.vertexAlphas=X.vertexAlphas,ee.vertexTangents=X.vertexTangents,ee.toneMapping=X.toneMapping}function Ss(E,X,ee,V,$){X.isScene!==!0&&(X=_t),C.resetTextureUnits();let me=X.fog,Me=V.isMeshStandardMaterial?X.environment:null,Oe=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:er,Ne=(V.isMeshStandardMaterial?Z:S).get(V.envMap||Me),Fe=V.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Qe=!!ee.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),ke=!!ee.morphAttributes.position,Ve=!!ee.morphAttributes.normal,bt=!!ee.morphAttributes.color,gt=Li;V.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(gt=M.toneMapping);let Ot=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,rt=Ot!==void 0?Ot.length:0,Be=$e.get(V),En=m.state.lights;if(oe===!0&&(be===!0||E!==w)){let Ht=E===w&&V.id===b;ue.setState(V,E,Ht)}let ct=!1;V.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==En.state.version||Be.outputColorSpace!==Oe||$.isBatchedMesh&&Be.batching===!1||!$.isBatchedMesh&&Be.batching===!0||$.isBatchedMesh&&Be.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Be.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Be.instancing===!1||!$.isInstancedMesh&&Be.instancing===!0||$.isSkinnedMesh&&Be.skinning===!1||!$.isSkinnedMesh&&Be.skinning===!0||$.isInstancedMesh&&Be.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Be.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Be.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Be.instancingMorph===!1&&$.morphTexture!==null||Be.envMap!==Ne||V.fog===!0&&Be.fog!==me||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==ue.numPlanes||Be.numIntersection!==ue.numIntersection)||Be.vertexAlphas!==Fe||Be.vertexTangents!==Qe||Be.morphTargets!==ke||Be.morphNormals!==Ve||Be.morphColors!==bt||Be.toneMapping!==gt||Be.morphTargetsCount!==rt)&&(ct=!0):(ct=!0,Be.__version=V.version);let Ut=Be.currentProgram;ct===!0&&(Ut=zt(V,X,$));let Mt=!1,Ft=!1,ln=!1,Tt=Ut.getUniforms(),_n=Be.uniforms;if(He.useProgram(Ut.program)&&(Mt=!0,Ft=!0,ln=!0),V.id!==b&&(b=V.id,Ft=!0),Mt||w!==E){He.buffers.depth.getReversed()?(fe.copy(E.projectionMatrix),wg(fe),Eg(fe),Tt.setValue(q,"projectionMatrix",fe)):Tt.setValue(q,"projectionMatrix",E.projectionMatrix),Tt.setValue(q,"viewMatrix",E.matrixWorldInverse);let Xn=Tt.map.cameraPosition;Xn!==void 0&&Xn.setValue(q,je.setFromMatrixPosition(E.matrixWorld)),st.logarithmicDepthBuffer&&Tt.setValue(q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Tt.setValue(q,"isOrthographic",E.isOrthographicCamera===!0),w!==E&&(w=E,Ft=!0,ln=!0)}if($.isSkinnedMesh){Tt.setOptional(q,$,"bindMatrix"),Tt.setOptional(q,$,"bindMatrixInverse");let Ht=$.skeleton;Ht&&(Ht.boneTexture===null&&Ht.computeBoneTexture(),Tt.setValue(q,"boneTexture",Ht.boneTexture,C))}$.isBatchedMesh&&(Tt.setOptional(q,$,"batchingTexture"),Tt.setValue(q,"batchingTexture",$._matricesTexture,C),Tt.setOptional(q,$,"batchingIdTexture"),Tt.setValue(q,"batchingIdTexture",$._indirectTexture,C),Tt.setOptional(q,$,"batchingColorTexture"),$._colorsTexture!==null&&Tt.setValue(q,"batchingColorTexture",$._colorsTexture,C));let Mi=ee.morphAttributes;if((Mi.position!==void 0||Mi.normal!==void 0||Mi.color!==void 0)&&Je.update($,ee,Ut),(Ft||Be.receiveShadow!==$.receiveShadow)&&(Be.receiveShadow=$.receiveShadow,Tt.setValue(q,"receiveShadow",$.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(_n.envMap.value=Ne,_n.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&X.environment!==null&&(_n.envMapIntensity.value=X.environmentIntensity),Ft&&(Tt.setValue(q,"toneMappingExposure",M.toneMappingExposure),Be.needsLights&&tc(_n,ln),me&&V.fog===!0&&xe.refreshFogUniforms(_n,me),xe.refreshMaterialUniforms(_n,V,W,ne,m.state.transmissionRenderTarget[E.id]),Ws.upload(q,_o(Be),_n,C)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ws.upload(q,_o(Be),_n,C),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Tt.setValue(q,"center",$.center),Tt.setValue(q,"modelViewMatrix",$.modelViewMatrix),Tt.setValue(q,"normalMatrix",$.normalMatrix),Tt.setValue(q,"modelMatrix",$.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ht=V.uniformsGroups;for(let Xn=0,qn=Ht.length;Xn<qn;Xn++){let Bi=Ht[Xn];G.update(Bi,Ut),G.bind(Bi,Ut)}}return Ut}function tc(E,X){E.ambientLightColor.needsUpdate=X,E.lightProbe.needsUpdate=X,E.directionalLights.needsUpdate=X,E.directionalLightShadows.needsUpdate=X,E.pointLights.needsUpdate=X,E.pointLightShadows.needsUpdate=X,E.spotLights.needsUpdate=X,E.spotLightShadows.needsUpdate=X,E.rectAreaLights.needsUpdate=X,E.hemisphereLights.needsUpdate=X}function nc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,X,ee){$e.get(E.texture).__webglTexture=X,$e.get(E.depthTexture).__webglTexture=ee;let V=$e.get(E);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=ee===void 0,V.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,X){let ee=$e.get(E);ee.__webglFramebuffer=X,ee.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(E,X=0,ee=0){F=E,I=X,U=ee;let V=!0,$=null,me=!1,Me=!1;if(E){let Ne=$e.get(E);if(Ne.__useDefaultFramebuffer!==void 0)He.bindFramebuffer(q.FRAMEBUFFER,null),V=!1;else if(Ne.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ne.__hasExternalTextures)C.rebindTextures(E,$e.get(E.texture).__webglTexture,$e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ke=E.depthTexture;if(Ne.__boundDepthTexture!==ke){if(ke!==null&&$e.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let Fe=E.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Me=!0);let Qe=$e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qe[X])?$=Qe[X][ee]:$=Qe[X],me=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?$=$e.get(E).__webglMultisampledFramebuffer:Array.isArray(Qe)?$=Qe[ee]:$=Qe,N.copy(E.viewport),Y.copy(E.scissor),K=E.scissorTest}else N.copy(ge).multiplyScalar(W).floor(),Y.copy(Se).multiplyScalar(W).floor(),K=Ze;if(He.bindFramebuffer(q.FRAMEBUFFER,$)&&V&&He.drawBuffers(E,$),He.viewport(N),He.scissor(Y),He.setScissorTest(K),me){let Ne=$e.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ne.__webglTexture,ee)}else if(Me){let Ne=$e.get(E.texture),Fe=X||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ne.__webglTexture,ee||0,Fe)}b=-1},this.readRenderTargetPixels=function(E,X,ee,V,$,me,Me){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Oe=Oe[Me]),Oe){He.bindFramebuffer(q.FRAMEBUFFER,Oe);try{let Ne=E.texture,Fe=Ne.format,Qe=Ne.type;if(!st.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=E.width-V&&ee>=0&&ee<=E.height-$&&q.readPixels(X,ee,V,$,tt.convert(Fe),tt.convert(Qe),me)}finally{let Ne=F!==null?$e.get(F).__webglFramebuffer:null;He.bindFramebuffer(q.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,X,ee,V,$,me,Me){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=$e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Me!==void 0&&(Oe=Oe[Me]),Oe){let Ne=E.texture,Fe=Ne.format,Qe=Ne.type;if(!st.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=E.width-V&&ee>=0&&ee<=E.height-$){He.bindFramebuffer(q.FRAMEBUFFER,Oe);let ke=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ke),q.bufferData(q.PIXEL_PACK_BUFFER,me.byteLength,q.STREAM_READ),q.readPixels(X,ee,V,$,tt.convert(Fe),tt.convert(Qe),0);let Ve=F!==null?$e.get(F).__webglFramebuffer:null;He.bindFramebuffer(q.FRAMEBUFFER,Ve);let bt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Sg(q,bt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ke),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,me),q.deleteBuffer(ke),q.deleteSync(bt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,X=null,ee=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1]);let V=Math.pow(2,-ee),$=Math.floor(E.image.width*V),me=Math.floor(E.image.height*V),Me=X!==null?X.x:0,Oe=X!==null?X.y:0;C.setTexture2D(E,0),q.copyTexSubImage2D(q.TEXTURE_2D,ee,0,0,Me,Oe,$,me),He.unbindTexture()},this.copyTextureToTexture=function(E,X,ee=null,V=null,$=0){E.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,E=arguments[1],X=arguments[2],$=arguments[3]||0,ee=null);let me,Me,Oe,Ne,Fe,Qe,ke,Ve,bt,gt=E.isCompressedTexture?E.mipmaps[$]:E.image;ee!==null?(me=ee.max.x-ee.min.x,Me=ee.max.y-ee.min.y,Oe=ee.isBox3?ee.max.z-ee.min.z:1,Ne=ee.min.x,Fe=ee.min.y,Qe=ee.isBox3?ee.min.z:0):(me=gt.width,Me=gt.height,Oe=gt.depth||1,Ne=0,Fe=0,Qe=0),V!==null?(ke=V.x,Ve=V.y,bt=V.z):(ke=0,Ve=0,bt=0);let Ot=tt.convert(X.format),rt=tt.convert(X.type),Be;X.isData3DTexture?(C.setTexture3D(X,0),Be=q.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(C.setTexture2DArray(X,0),Be=q.TEXTURE_2D_ARRAY):(C.setTexture2D(X,0),Be=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,X.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,X.unpackAlignment);let En=q.getParameter(q.UNPACK_ROW_LENGTH),ct=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Ut=q.getParameter(q.UNPACK_SKIP_PIXELS),Mt=q.getParameter(q.UNPACK_SKIP_ROWS),Ft=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,gt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,gt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ne),q.pixelStorei(q.UNPACK_SKIP_ROWS,Fe),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qe);let ln=E.isDataArrayTexture||E.isData3DTexture,Tt=X.isDataArrayTexture||X.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let _n=$e.get(E),Mi=$e.get(X),Ht=$e.get(_n.__renderTarget),Xn=$e.get(Mi.__renderTarget);He.bindFramebuffer(q.READ_FRAMEBUFFER,Ht.__webglFramebuffer),He.bindFramebuffer(q.DRAW_FRAMEBUFFER,Xn.__webglFramebuffer);for(let qn=0;qn<Oe;qn++)ln&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,$e.get(E).__webglTexture,$,Qe+qn),E.isDepthTexture?(Tt&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,$e.get(X).__webglTexture,$,bt+qn),q.blitFramebuffer(Ne,Fe,me,Me,ke,Ve,me,Me,q.DEPTH_BUFFER_BIT,q.NEAREST)):Tt?q.copyTexSubImage3D(Be,$,ke,Ve,bt+qn,Ne,Fe,me,Me):q.copyTexSubImage2D(Be,$,ke,Ve,bt+qn,Ne,Fe,me,Me);He.bindFramebuffer(q.READ_FRAMEBUFFER,null),He.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Tt?E.isDataTexture||E.isData3DTexture?q.texSubImage3D(Be,$,ke,Ve,bt,me,Me,Oe,Ot,rt,gt.data):X.isCompressedArrayTexture?q.compressedTexSubImage3D(Be,$,ke,Ve,bt,me,Me,Oe,Ot,gt.data):q.texSubImage3D(Be,$,ke,Ve,bt,me,Me,Oe,Ot,rt,gt):E.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,$,ke,Ve,me,Me,Ot,rt,gt.data):E.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,$,ke,Ve,gt.width,gt.height,Ot,gt.data):q.texSubImage2D(q.TEXTURE_2D,$,ke,Ve,me,Me,Ot,rt,gt);q.pixelStorei(q.UNPACK_ROW_LENGTH,En),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,ct),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Ut),q.pixelStorei(q.UNPACK_SKIP_ROWS,Mt),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ft),$===0&&X.generateMipmaps&&q.generateMipmap(Be),He.unbindTexture()},this.copyTextureToTexture3D=function(E,X,ee=null,V=null,$=0){return E.isTexture!==!0&&(wr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ee=arguments[0]||null,V=arguments[1]||null,E=arguments[2],X=arguments[3],$=arguments[4]||0),wr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,X,ee,V,$)},this.initRenderTarget=function(E){$e.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),He.unbindTexture()},this.resetState=function(){I=0,U=0,F=null,He.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var ua=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ht(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},da=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Or=class extends rn{constructor(e,t,n,s,r,o,a,c,h){super(e,t,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Dn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(o-u)/p;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ye:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,c=new Dt;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),p<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Gt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Gt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Fr=class extends Dn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ye){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,f=h-this.aY;c=p*u-f*d+this.aX,h=p*d+f*u+this.aY}return n.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},th=class extends Fr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,d){let p=(o-r)/h-(a-r)/(h+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;p*=u,f*=u,s(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var $o=new D,jc=new Dh,Yc=new Dh,Zc=new Dh,nh=class extends Dn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:($o.subVectors(s[0],s[1]).add(s[0]),h=$o);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:($o.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=$o),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(p),f),v=Math.pow(p.distanceToSquared(u),f);y<1e-4&&(y=1),x<1e-4&&(x=y),v<1e-4&&(v=y),jc.initNonuniformCatmullRom(h.x,d.x,p.x,u.x,x,y,v),Yc.initNonuniformCatmullRom(h.y,d.y,p.y,u.y,x,y,v),Zc.initNonuniformCatmullRom(h.z,d.z,p.z,u.z,x,y,v)}else this.curveType==="catmullrom"&&(jc.initCatmullRom(h.x,d.x,p.x,u.x,this.tension),Yc.initCatmullRom(h.y,d.y,p.y,u.y,this.tension),Zc.initCatmullRom(h.z,d.z,p.z,u.z,this.tension));return n.set(jc.calc(c),Yc.calc(c),Zc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function yx(i,e){let t=1-i;return t*t*e}function xx(i,e){return 2*(1-i)*i*e}function bx(i,e){return i*i*e}function Cr(i,e,t,n){return yx(i,e)+xx(i,t)+bx(i,n)}function Mx(i,e){let t=1-i;return t*t*t*e}function Sx(i,e){let t=1-i;return 3*t*t*i*e}function wx(i,e){return 3*(1-i)*i*i*e}function Ex(i,e){return i*i*i*e}function Pr(i,e,t,n,s){return Mx(i,e)+Sx(i,t)+wx(i,n)+Ex(i,s)}var fa=class extends Dn{constructor(e=new ye,t=new ye,n=new ye,s=new ye){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ih=class extends Dn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(e,s.x,r.x,o.x,a.x),Pr(e,s.y,r.y,o.y,a.y),Pr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},pa=class extends Dn{constructor(e=new ye,t=new ye){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ye){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ye){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sh=class extends Dn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Dn{constructor(e=new ye,t=new ye,n=new ye){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ye){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},rh=class extends Dn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y),Cr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Dn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ye){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Hd(a,c.x,h.x,u.x,d.x),Hd(a,c.y,h.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ye().fromArray(s))}return this}},Vd=Object.freeze({__proto__:null,ArcCurve:th,CatmullRomCurve3:nh,CubicBezierCurve:fa,CubicBezierCurve3:ih,EllipseCurve:Fr,LineCurve:pa,LineCurve3:sh,QuadraticBezierCurve:ma,QuadraticBezierCurve3:rh,SplineCurve:ga}),oh=class extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Vd[s.type]().fromJSON(s))}return this}},ah=class extends oh{constructor(e){super(),this.type="Path",this.currentPoint=new ye,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new pa(this.currentPoint.clone(),new ye(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ma(this.currentPoint.clone(),new ye(e,t),new ye(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new fa(this.currentPoint.clone(),new ye(e,t),new ye(n,s),new ye(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ga(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let h=new Fr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ch=class i extends dn{constructor(e=[new ye(0,-.5),new ye(.5,0),new ye(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Gt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/t,d=new D,p=new ye,f=new D,x=new D,y=new D,v=0,m=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:v=e[A+1].x-e[A].x,m=e[A+1].y-e[A].y,f.x=m*1,f.y=-v,f.z=m*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:v=e[A+1].x-e[A].x,m=e[A+1].y-e[A].y,f.x=m*1,f.y=-v,f.z=m*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(x)}for(let A=0;A<=t;A++){let R=n+A*u*s,M=Math.sin(R),B=Math.cos(R);for(let I=0;I<=e.length-1;I++){d.x=e[I].x*M,d.y=e[I].y,d.z=e[I].x*B,o.push(d.x,d.y,d.z),p.x=A/t,p.y=I/(e.length-1),a.push(p.x,p.y);let U=c[3*I+0]*M,F=c[3*I+1],b=c[3*I+0]*B;h.push(U,F,b)}}for(let A=0;A<t;A++)for(let R=0;R<e.length-1;R++){let M=R+A*e.length,B=M,I=M+e.length,U=M+e.length+1,F=M+1;r.push(B,I,F),r.push(U,F,I)}this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ns=class i extends ch{constructor(e=1,t=1,n=4,s=8){let r=new ah;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},Ks=class i extends dn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],h=new D,u=new ye;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=t;d++,p+=3){let f=n+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(a,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},is=class i extends dn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],p=[],f=[],x=0,y=[],v=n/2,m=0;A(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(p,3)),this.setAttribute("uv",new yt(f,2));function A(){let M=new D,B=new D,I=0,U=(t-e)/n;for(let F=0;F<=r;F++){let b=[],w=F/r,N=w*(t-e)+e;for(let Y=0;Y<=s;Y++){let K=Y/s,P=K*c+a,k=Math.sin(P),H=Math.cos(P);B.x=N*k,B.y=-w*n+v,B.z=N*H,d.push(B.x,B.y,B.z),M.set(k,U,H).normalize(),p.push(M.x,M.y,M.z),f.push(K,1-w),b.push(x++)}y.push(b)}for(let F=0;F<s;F++)for(let b=0;b<r;b++){let w=y[b][F],N=y[b+1][F],Y=y[b+1][F+1],K=y[b][F+1];(e>0||b!==0)&&(u.push(w,N,K),I+=3),(t>0||b!==r-1)&&(u.push(N,Y,K),I+=3)}h.addGroup(m,I,0),m+=I}function R(M){let B=x,I=new ye,U=new D,F=0,b=M===!0?e:t,w=M===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,v*w,0),p.push(0,w,0),f.push(.5,.5),x++;let N=x;for(let Y=0;Y<=s;Y++){let P=Y/s*c+a,k=Math.cos(P),H=Math.sin(P);U.x=b*H,U.y=v*w,U.z=b*k,d.push(U.x,U.y,U.z),p.push(0,w,0),I.x=k*.5+.5,I.y=H*.5*w+.5,f.push(I.x,I.y),x++}for(let Y=0;Y<s;Y++){let K=B+Y,P=N+Y;M===!0?u.push(P,P+1,K):u.push(P+1,P,K),F+=3}h.addGroup(m,F,M===!0?1:2),m+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_a=class i extends is{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lh=class i extends dn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let R=new D,M=new D,B=new D;for(let I=0;I<t.length;I+=3)f(t[I+0],R),f(t[I+1],M),f(t[I+2],B),c(R,M,B,A)}function c(A,R,M,B){let I=B+1,U=[];for(let F=0;F<=I;F++){U[F]=[];let b=A.clone().lerp(M,F/I),w=R.clone().lerp(M,F/I),N=I-F;for(let Y=0;Y<=N;Y++)Y===0&&F===I?U[F][Y]=b:U[F][Y]=b.clone().lerp(w,Y/N)}for(let F=0;F<I;F++)for(let b=0;b<2*(I-F)-1;b++){let w=Math.floor(b/2);b%2===0?(p(U[F][w+1]),p(U[F+1][w]),p(U[F][w])):(p(U[F][w+1]),p(U[F+1][w+1]),p(U[F+1][w]))}}function h(A){let R=new D;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(A),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function u(){let A=new D;for(let R=0;R<r.length;R+=3){A.x=r[R+0],A.y=r[R+1],A.z=r[R+2];let M=v(A)/2/Math.PI+.5,B=m(A)/Math.PI+.5;o.push(M,1-B)}x(),d()}function d(){for(let A=0;A<o.length;A+=6){let R=o[A+0],M=o[A+2],B=o[A+4],I=Math.max(R,M,B),U=Math.min(R,M,B);I>.9&&U<.1&&(R<.2&&(o[A+0]+=1),M<.2&&(o[A+2]+=1),B<.2&&(o[A+4]+=1))}}function p(A){r.push(A.x,A.y,A.z)}function f(A,R){let M=A*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function x(){let A=new D,R=new D,M=new D,B=new D,I=new ye,U=new ye,F=new ye;for(let b=0,w=0;b<r.length;b+=9,w+=6){A.set(r[b+0],r[b+1],r[b+2]),R.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),I.set(o[w+0],o[w+1]),U.set(o[w+2],o[w+3]),F.set(o[w+4],o[w+5]),B.copy(A).add(R).add(M).divideScalar(3);let N=v(B);y(I,w+0,A,N),y(U,w+2,R,N),y(F,w+4,M,N)}}function y(A,R,M,B){B<0&&A.x===1&&(o[R]=A.x-1),M.x===0&&M.z===0&&(o[R]=B/2/Math.PI+.5)}function v(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var _i=class i extends lh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var kr=class i extends dn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],h=[],u=[],d=e,p=(t-e)/s,f=new D,x=new ye;for(let y=0;y<=s;y++){for(let v=0;v<=n;v++){let m=r+v/n*o;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),h.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}d+=p}for(let y=0;y<s;y++){let v=y*(n+1);for(let m=0;m<n;m++){let A=m+v,R=A,M=A+n+1,B=A+n+2,I=A+1;a.push(R,M,I),a.push(M,B,I)}}this.setIndex(a),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var bn=class i extends dn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],d=new D,p=new D,f=[],x=[],y=[],v=[];for(let m=0;m<=n;m++){let A=[],R=m/n,M=0;m===0&&o===0?M=.5/t:m===n&&c===Math.PI&&(M=-.5/t);for(let B=0;B<=t;B++){let I=B/t;d.x=-e*Math.cos(s+I*r)*Math.sin(o+R*a),d.y=e*Math.cos(o+R*a),d.z=e*Math.sin(s+I*r)*Math.sin(o+R*a),x.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),v.push(I+M,1-R),A.push(h++)}u.push(A)}for(let m=0;m<n;m++)for(let A=0;A<t;A++){let R=u[m][A+1],M=u[m][A],B=u[m+1][A],I=u[m+1][A+1];(m!==0||o>0)&&f.push(R,M,I),(m!==n-1||c<Math.PI)&&f.push(M,B,I)}this.setIndex(f),this.setAttribute("position",new yt(x,3)),this.setAttribute("normal",new yt(y,3)),this.setAttribute("uv",new yt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Br=class i extends dn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],u=new D,d=new D,p=new D;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){let y=x/s*r,v=f/n*Math.PI*2;d.x=(e+t*Math.cos(v))*Math.cos(y),d.y=(e+t*Math.cos(v))*Math.sin(y),d.z=t*Math.sin(v),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(d,u).normalize(),c.push(p.x,p.y,p.z),h.push(x/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){let y=(s+1)*f+x-1,v=(s+1)*(f-1)+x-1,m=(s+1)*(f-1)+x,A=(s+1)*f+x;o.push(y,v,A),o.push(v,m,A)}this.setIndex(o),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ui=class extends ts{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cf,this.normalScale=new ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Xo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hh=class extends Qs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $u:r=e,a=2*t-n;break;case Xu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $u:o=e,c=2*n-t;break;case Xu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),y=x*x,v=y*x,m=-p*v+2*p*y-p*x,A=(1+p)*v+(-1.5-2*p)*y+(-.5+p)*x+1,R=(-1-f)*v+(1.5+f)*y+.5*x,M=f*v-f*y;for(let B=0;B!==a;++B)r[B]=m*o[u+B]+A*o[h+B]+R*o[c+B]+M*o[d+B];return r}},uh=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(n-t)/(s-t),d=1-u;for(let p=0;p!==a;++p)r[p]=o[h+p]*d+o[c+p]*u;return r}},dh=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xo(t,this.TimeBufferType),this.values=Xo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xo(e.times,Array),values:Xo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ko:t=this.InterpolantFactoryMethodDiscrete;break;case kl:t=this.InterpolantFactoryMethodLinear;break;case bc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ko;case this.InterpolantFactoryMethodLinear:return kl;case this.InterpolantFactoryMethodSmooth:return bc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Tx(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)c=!0;else{let d=a*n,p=d-n,f=d+n;for(let x=0;x!==n;++x){let y=t[d+x];if(y!==t[p+x]||y!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,p=o*n;for(let f=0;f!==n;++f)t[p+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=kl;var ss=class extends $n{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ko;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var fh=class extends $n{};fh.prototype.ValueTypeName="color";var ph=class extends $n{};ph.prototype.ValueTypeName="number";var mh=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)Wn.slerpFlat(r,0,o,h-a,o,h,c);return r}},va=class extends $n{InterpolantFactoryMethodLinear(e){return new mh(this.times,this.values,this.getValueSize(),e)}};va.prototype.ValueTypeName="quaternion";va.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends $n{constructor(e,t,n){super(e,t,n)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Ko;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends $n{};gh.prototype.ValueTypeName="vector";var _h=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,p=h.length;d<p;d+=2){let f=h[d],x=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null}}},Ax=new _h,vh=class{constructor(e){this.manager=e!==void 0?e:Ax,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};vh.DEFAULT_MATERIAL_NAME="__DEFAULT";var zr=class extends on{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ya=class extends zr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ht(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Jc=new Dt,Gd=new D,Wd=new D,xa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ye(512,512),this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new ye(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),Jc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $d=new Dt,Sr=new D,Kc=new D,yh=class extends xa{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ye(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Sr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Sr),Kc.copy(n.position),Kc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kc),n.updateMatrixWorld(),s.makeTranslation(-Sr.x,-Sr.y,-Sr.z),$d.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d)}},ba=class extends zr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},xh=class extends xa{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends zr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new xh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Sa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Xd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Xd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Xd(){return performance.now()}var Uh="\\[\\]\\.:\\/",Rx=new RegExp("["+Uh+"]","g"),Nh="[^"+Uh+"]",Cx="[^"+Uh.replace("\\.","")+"]",Px=/((?:WC+[\/:])*)/.source.replace("WC",Nh),Ix=/(WCOD+)?/.source.replace("WCOD",Cx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),Ux=new RegExp("^"+Px+Ix+Lx+Dx+"$"),Nx=["material","materials","bones","map"],bh=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){let t=Ux.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=bh;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jb=new Float32Array(1);var qd=new Dt,wa=class{constructor(e,t,n=0,s=1/0){this.ray=new Zs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qd),this}intersectObject(e,t=!0,n=[]){return Mh(e,this,n,t),n.sort(jd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Mh(e[s],this,n,t);return n.sort(jd),n}};function jd(i,e){return i.distance-e.distance}function Mh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Mh(r[o],e,t,!0)}}var Hr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ea=class extends pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sh);var vf=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>Promise.resolve().then(()=>(Ni(),ls)).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)};var Gr=class extends Error{constructor(e,t="FunctionsError",n){super(e),this.name=t,this.context=n}},Pa=class extends Gr{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}},Ia=class extends Gr{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}},La=class extends Gr{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}},Da;(function(i){i.Any="any",i.ApNortheast1="ap-northeast-1",i.ApNortheast2="ap-northeast-2",i.ApSouth1="ap-south-1",i.ApSoutheast1="ap-southeast-1",i.ApSoutheast2="ap-southeast-2",i.CaCentral1="ca-central-1",i.EuCentral1="eu-central-1",i.EuWest1="eu-west-1",i.EuWest2="eu-west-2",i.EuWest3="eu-west-3",i.SaEast1="sa-east-1",i.UsEast1="us-east-1",i.UsWest1="us-west-1",i.UsWest2="us-west-2"})(Da||(Da={}));var Hx=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},Wr=class{constructor(e,{headers:t={},customFetch:n,region:s=Da.Any}={}){this.url=e,this.headers=t,this.region=s,this.fetch=vf(n)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var n;return Hx(this,void 0,void 0,function*(){try{let{headers:s,method:r,body:o}=t,a={},{region:c}=t;c||(c=this.region),c&&c!=="any"&&(a["x-region"]=c);let h;o&&(s&&!Object.prototype.hasOwnProperty.call(s,"Content-Type")||!s)&&(typeof Blob<"u"&&o instanceof Blob||o instanceof ArrayBuffer?(a["Content-Type"]="application/octet-stream",h=o):typeof o=="string"?(a["Content-Type"]="text/plain",h=o):typeof FormData<"u"&&o instanceof FormData?h=o:(a["Content-Type"]="application/json",h=JSON.stringify(o)));let u=yield this.fetch(`${this.url}/${e}`,{method:r||"POST",headers:Object.assign(Object.assign(Object.assign({},a),this.headers),s),body:h}).catch(x=>{throw new Pa(x)}),d=u.headers.get("x-relay-error");if(d&&d==="true")throw new Ia(u);if(!u.ok)throw new La(u);let p=((n=u.headers.get("Content-Type"))!==null&&n!==void 0?n:"text/plain").split(";")[0].trim(),f;return p==="application/json"?f=yield u.json():p==="application/octet-stream"?f=yield u.blob():p==="text/event-stream"?f=u:p==="multipart/form-data"?f=yield u.formData():f=yield u.text(),{data:f,error:null}}catch(s){return{data:null,error:s}}})}};var If=Bu(Pf(),1),{PostgrestClient:Lf,PostgrestQueryBuilder:pM,PostgrestFilterBuilder:mM,PostgrestTransformBuilder:gM,PostgrestBuilder:_M}=If.default;var Df="2.10.2";var Uf={"X-Client-Info":`realtime-js/${Df}`},Nf="1.0.0",ka=1e4,Of=1e3,hs;(function(i){i[i.connecting=0]="connecting",i[i.open=1]="open",i[i.closing=2]="closing",i[i.closed=3]="closed"})(hs||(hs={}));var fn;(function(i){i.closed="closed",i.errored="errored",i.joined="joined",i.joining="joining",i.leaving="leaving"})(fn||(fn={}));var Mn;(function(i){i.close="phx_close",i.error="phx_error",i.join="phx_join",i.reply="phx_reply",i.leave="phx_leave",i.access_token="access_token"})(Mn||(Mn={}));var Fa;(function(i){i.websocket="websocket"})(Fa||(Fa={}));var Oi;(function(i){i.Connecting="connecting",i.Open="open",i.Closing="closing",i.Closed="closed"})(Oi||(Oi={}));var Kr=class{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{})}_binaryDecode(e){let t=new DataView(e),n=new TextDecoder;return this._decodeBroadcast(e,t,n)}_decodeBroadcast(e,t,n){let s=t.getUint8(1),r=t.getUint8(2),o=this.HEADER_LENGTH+2,a=n.decode(e.slice(o,o+s));o=o+s;let c=n.decode(e.slice(o,o+r));o=o+r;let h=JSON.parse(n.decode(e.slice(o,e.byteLength)));return{ref:null,topic:a,event:c,payload:h}}};var us=class{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}};var Rt;(function(i){i.abstime="abstime",i.bool="bool",i.date="date",i.daterange="daterange",i.float4="float4",i.float8="float8",i.int2="int2",i.int4="int4",i.int4range="int4range",i.int8="int8",i.int8range="int8range",i.json="json",i.jsonb="jsonb",i.money="money",i.numeric="numeric",i.oid="oid",i.reltime="reltime",i.text="text",i.time="time",i.timestamp="timestamp",i.timestamptz="timestamptz",i.timetz="timetz",i.tsrange="tsrange",i.tstzrange="tstzrange"})(Rt||(Rt={}));var Yh=(i,e,t={})=>{var n;let s=(n=t.skipTypes)!==null&&n!==void 0?n:[];return Object.keys(e).reduce((r,o)=>(r[o]=Qx(o,i,e,s),r),{})},Qx=(i,e,t,n)=>{let s=e.find(a=>a.name===i),r=s?.type,o=t[i];return r&&!n.includes(r)?Ff(r,o):jh(o)},Ff=(i,e)=>{if(i.charAt(0)==="_"){let t=i.slice(1,i.length);return ib(e,t)}switch(i){case Rt.bool:return eb(e);case Rt.float4:case Rt.float8:case Rt.int2:case Rt.int4:case Rt.int8:case Rt.numeric:case Rt.oid:return tb(e);case Rt.json:case Rt.jsonb:return nb(e);case Rt.timestamp:return sb(e);case Rt.abstime:case Rt.date:case Rt.daterange:case Rt.int4range:case Rt.int8range:case Rt.money:case Rt.reltime:case Rt.text:case Rt.time:case Rt.timestamptz:case Rt.timetz:case Rt.tsrange:case Rt.tstzrange:return jh(e);default:return jh(e)}},jh=i=>i,eb=i=>{switch(i){case"t":return!0;case"f":return!1;default:return i}},tb=i=>{if(typeof i=="string"){let e=parseFloat(i);if(!Number.isNaN(e))return e}return i},nb=i=>{if(typeof i=="string")try{return JSON.parse(i)}catch(e){return console.log(`JSON parse error: ${e}`),i}return i},ib=(i,e)=>{if(typeof i!="string")return i;let t=i.length-1,n=i[t];if(i[0]==="{"&&n==="}"){let r,o=i.slice(1,t);try{r=JSON.parse("["+o+"]")}catch{r=o?o.split(","):[]}return r.map(a=>Ff(e,a))}return i},sb=i=>typeof i=="string"?i.replace(" ","T"):i,Ba=i=>{let e=i;return e=e.replace(/^ws/i,"http"),e=e.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),e.replace(/\/+$/,"")};var ds=class{constructor(e,t,n={},s=ka){this.channel=e,this.event=t,this.payload=n,this.timeout=s,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var n;return this._hasReceived(e)&&t((n=this.receivedResp)===null||n===void 0?void 0:n.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);let e=t=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)};this.channel._on(this.refEvent,{},e),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter(n=>n.status===e).forEach(n=>n.callback(t))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}};var Zh;(function(i){i.SYNC="sync",i.JOIN="join",i.LEAVE="leave"})(Zh||(Zh={}));var sr=class i{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};let n=t?.events||{state:"presence_state",diff:"presence_diff"};this.channel._on(n.state,{},s=>{let{onJoin:r,onLeave:o,onSync:a}=this.caller;this.joinRef=this.channel._joinRef(),this.state=i.syncState(this.state,s,r,o),this.pendingDiffs.forEach(c=>{this.state=i.syncDiff(this.state,c,r,o)}),this.pendingDiffs=[],a()}),this.channel._on(n.diff,{},s=>{let{onJoin:r,onLeave:o,onSync:a}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=i.syncDiff(this.state,s,r,o),a())}),this.onJoin((s,r,o)=>{this.channel._trigger("presence",{event:"join",key:s,currentPresences:r,newPresences:o})}),this.onLeave((s,r,o)=>{this.channel._trigger("presence",{event:"leave",key:s,currentPresences:r,leftPresences:o})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(e,t,n,s){let r=this.cloneDeep(e),o=this.transformState(t),a={},c={};return this.map(r,(h,u)=>{o[h]||(c[h]=u)}),this.map(o,(h,u)=>{let d=r[h];if(d){let p=u.map(v=>v.presence_ref),f=d.map(v=>v.presence_ref),x=u.filter(v=>f.indexOf(v.presence_ref)<0),y=d.filter(v=>p.indexOf(v.presence_ref)<0);x.length>0&&(a[h]=x),y.length>0&&(c[h]=y)}else a[h]=u}),this.syncDiff(r,{joins:a,leaves:c},n,s)}static syncDiff(e,t,n,s){let{joins:r,leaves:o}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return n||(n=()=>{}),s||(s=()=>{}),this.map(r,(a,c)=>{var h;let u=(h=e[a])!==null&&h!==void 0?h:[];if(e[a]=this.cloneDeep(c),u.length>0){let d=e[a].map(f=>f.presence_ref),p=u.filter(f=>d.indexOf(f.presence_ref)<0);e[a].unshift(...p)}n(a,u,c)}),this.map(o,(a,c)=>{let h=e[a];if(!h)return;let u=c.map(d=>d.presence_ref);h=h.filter(d=>u.indexOf(d.presence_ref)<0),e[a]=h,s(a,h,c),h.length===0&&delete e[a]}),e}static map(e,t){return Object.getOwnPropertyNames(e).map(n=>t(n,e[n]))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,n)=>{let s=e[n];return"metas"in s?t[n]=s.metas.map(r=>(r.presence_ref=r.phx_ref,delete r.phx_ref,delete r.phx_ref_prev,r)):t[n]=s,t},{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}};var Jh;(function(i){i.ALL="*",i.INSERT="INSERT",i.UPDATE="UPDATE",i.DELETE="DELETE"})(Jh||(Jh={}));var Kh;(function(i){i.BROADCAST="broadcast",i.PRESENCE="presence",i.POSTGRES_CHANGES="postgres_changes"})(Kh||(Kh={}));var Qh;(function(i){i.SUBSCRIBED="SUBSCRIBED",i.TIMED_OUT="TIMED_OUT",i.CLOSED="CLOSED",i.CHANNEL_ERROR="CHANNEL_ERROR"})(Qh||(Qh={}));var rr=class i{constructor(e,t={config:{}},n){this.topic=e,this.params=t,this.socket=n,this.bindings={},this.state=fn.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new ds(this,Mn.join,this.params,this.timeout),this.rejoinTimer=new us(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=fn.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(s=>s.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=fn.closed,this.socket._remove(this)}),this._onError(s=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,s),this.state=fn.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=fn.errored,this.rejoinTimer.scheduleTimeout())}),this._on(Mn.reply,{},(s,r)=>{this._trigger(this._replyEventName(r),s)}),this.presence=new sr(this),this.broadcastEndpointURL=Ba(this.socket.endPoint)+"/api/broadcast"}subscribe(e,t=this.timeout){var n,s;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{let{config:{broadcast:r,presence:o,private:a}}=this.params;this._onError(u=>e&&e("CHANNEL_ERROR",u)),this._onClose(()=>e&&e("CLOSED"));let c={},h={broadcast:r,presence:o,postgres_changes:(s=(n=this.bindings.postgres_changes)===null||n===void 0?void 0:n.map(u=>u.filter))!==null&&s!==void 0?s:[],private:a};this.socket.accessToken&&(c.access_token=this.socket.accessToken),this.updateJoinPayload(Object.assign({config:h},c)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",({postgres_changes:u})=>{var d;if(this.socket.accessToken&&this.socket.setAuth(this.socket.accessToken),u===void 0){e&&e("SUBSCRIBED");return}else{let p=this.bindings.postgres_changes,f=(d=p?.length)!==null&&d!==void 0?d:0,x=[];for(let y=0;y<f;y++){let v=p[y],{filter:{event:m,schema:A,table:R,filter:M}}=v,B=u&&u[y];if(B&&B.event===m&&B.schema===A&&B.table===R&&B.filter===M)x.push(Object.assign(Object.assign({},v),{id:B.id}));else{this.unsubscribe(),e&&e("CHANNEL_ERROR",new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=x,e&&e("SUBSCRIBED");return}}).receive("error",u=>{e&&e("CHANNEL_ERROR",new Error(JSON.stringify(Object.values(u).join(", ")||"error")))}).receive("timeout",()=>{e&&e("TIMED_OUT")})}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,n){return this._on(e,t,n)}async send(e,t={}){var n,s;if(!this._canPush()&&e.type==="broadcast"){let{event:r,payload:o}=e,a={method:"POST",headers:{Authorization:this.socket.accessToken?`Bearer ${this.socket.accessToken}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:r,payload:o}]})};try{let c=await this._fetchWithTimeout(this.broadcastEndpointURL,a,(n=t.timeout)!==null&&n!==void 0?n:this.timeout);return await((s=c.body)===null||s===void 0?void 0:s.cancel()),c.ok?"ok":"error"}catch(c){return c.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var o,a,c;let h=this._push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(a=(o=this.params)===null||o===void 0?void 0:o.config)===null||a===void 0?void 0:a.broadcast)===null||c===void 0)&&c.ack)&&r("ok"),h.receive("ok",()=>r("ok")),h.receive("error",()=>r("error")),h.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=fn.leaving;let t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(Mn.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise(n=>{let s=new ds(this,Mn.leave,{},e);s.receive("ok",()=>{t(),n("ok")}).receive("timeout",()=>{t(),n("timed out")}).receive("error",()=>{n("error")}),s.send(),this._canPush()||s.trigger("ok",{})})}async _fetchWithTimeout(e,t,n){let s=new AbortController,r=setTimeout(()=>s.abort(),n),o=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:s.signal}));return clearTimeout(r),o}_push(e,t,n=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let s=new ds(this,e,t,n);return this._canPush()?s.send():(s.startTimeout(),this.pushBuffer.push(s)),s}_onMessage(e,t,n){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,n){var s,r;let o=e.toLocaleLowerCase(),{close:a,error:c,leave:h,join:u}=Mn;if(n&&[a,c,h,u].indexOf(o)>=0&&n!==this._joinRef())return;let p=this._onMessage(o,t,n);if(t&&!p)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(o)?(s=this.bindings.postgres_changes)===null||s===void 0||s.filter(f=>{var x,y,v;return((x=f.filter)===null||x===void 0?void 0:x.event)==="*"||((v=(y=f.filter)===null||y===void 0?void 0:y.event)===null||v===void 0?void 0:v.toLocaleLowerCase())===o}).map(f=>f.callback(p,n)):(r=this.bindings[o])===null||r===void 0||r.filter(f=>{var x,y,v,m,A,R;if(["broadcast","presence","postgres_changes"].includes(o))if("id"in f){let M=f.id,B=(x=f.filter)===null||x===void 0?void 0:x.event;return M&&((y=t.ids)===null||y===void 0?void 0:y.includes(M))&&(B==="*"||B?.toLocaleLowerCase()===((v=t.data)===null||v===void 0?void 0:v.type.toLocaleLowerCase()))}else{let M=(A=(m=f?.filter)===null||m===void 0?void 0:m.event)===null||A===void 0?void 0:A.toLocaleLowerCase();return M==="*"||M===((R=t?.event)===null||R===void 0?void 0:R.toLocaleLowerCase())}else return f.type.toLocaleLowerCase()===o}).map(f=>{if(typeof p=="object"&&"ids"in p){let x=p.data,{schema:y,table:v,commit_timestamp:m,type:A,errors:R}=x;p=Object.assign(Object.assign({},{schema:y,table:v,commit_timestamp:m,eventType:A,new:{},old:{},errors:R}),this._getPayloadRecords(x))}f.callback(p,n)})}_isClosed(){return this.state===fn.closed}_isJoined(){return this.state===fn.joined}_isJoining(){return this.state===fn.joining}_isLeaving(){return this.state===fn.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,n){let s=e.toLocaleLowerCase(),r={type:s,filter:t,callback:n};return this.bindings[s]?this.bindings[s].push(r):this.bindings[s]=[r],this}_off(e,t){let n=e.toLocaleLowerCase();return this.bindings[n]=this.bindings[n].filter(s=>{var r;return!(((r=s.type)===null||r===void 0?void 0:r.toLocaleLowerCase())===n&&i.isEqual(s.filter,t))}),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(e[n]!==t[n])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(Mn.close,{},e)}_onError(e){this._on(Mn.error,{},t=>e(t))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=fn.joining,this.joinPush.resend(e))}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=Yh(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=Yh(e.columns,e.old_record)),t}};var ob=()=>{},ab=typeof WebSocket<"u",or=class{constructor(e,t){var n;this.accessToken=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=Uf,this.params={},this.timeout=ka,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=ob,this.conn=null,this.sendBuffer=[],this.serializer=new Kr,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this._resolveFetch=r=>{let o;return r?o=r:typeof fetch>"u"?o=(...a)=>Promise.resolve().then(()=>(Ni(),ls)).then(({default:c})=>c(...a)):o=fetch,(...a)=>o(...a)},this.endPoint=`${e}/${Fa.websocket}`,this.httpEndpoint=Ba(e),t?.transport?this.transport=t.transport:this.transport=null,t?.params&&(this.params=t.params),t?.headers&&(this.headers=Object.assign(Object.assign({},this.headers),t.headers)),t?.timeout&&(this.timeout=t.timeout),t?.logger&&(this.logger=t.logger),t?.heartbeatIntervalMs&&(this.heartbeatIntervalMs=t.heartbeatIntervalMs);let s=(n=t?.params)===null||n===void 0?void 0:n.apikey;s&&(this.accessToken=s,this.apiKey=s),this.reconnectAfterMs=t?.reconnectAfterMs?t.reconnectAfterMs:r=>[1e3,2e3,5e3,1e4][r-1]||1e4,this.encode=t?.encode?t.encode:(r,o)=>o(JSON.stringify(r)),this.decode=t?.decode?t.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new us(async()=>{this.disconnect(),this.connect()},this.reconnectAfterMs),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!this.conn){if(this.transport){this.conn=new this.transport(this._endPointURL(),void 0,{headers:this.headers});return}if(ab){this.conn=new WebSocket(this._endPointURL()),this.setupConnection();return}this.conn=new eu(this._endPointURL(),void 0,{close:()=>{this.conn=null}}),Promise.resolve().then(()=>Bu(Bf())).then(({default:e})=>{this.conn=new e(this._endPointURL(),void 0,{headers:this.headers}),this.setupConnection()})}}disconnect(e,t){this.conn&&(this.conn.onclose=function(){},e?this.conn.close(e,t??""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){let e=await Promise.all(this.channels.map(t=>t.unsubscribe()));return this.disconnect(),e}log(e,t,n){this.logger(e,t,n)}connectionState(){switch(this.conn&&this.conn.readyState){case hs.connecting:return Oi.Connecting;case hs.open:return Oi.Open;case hs.closing:return Oi.Closing;default:return Oi.Closed}}isConnected(){return this.connectionState()===Oi.Open}channel(e,t={config:{}}){let n=new rr(`realtime:${e}`,t,this);return this.channels.push(n),n}push(e){let{topic:t,event:n,payload:s,ref:r}=e,o=()=>{this.encode(e,a=>{var c;(c=this.conn)===null||c===void 0||c.send(a)})};this.log("push",`${t} ${n} (${r})`,s),this.isConnected()?o():this.sendBuffer.push(o)}setAuth(e){this.accessToken=e,this.channels.forEach(t=>{e&&t.updateJoinPayload({access_token:e}),t.joinedOnce&&t._isJoined()&&t._push(Mn.access_token,{access_token:e})})}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find(n=>n.topic===e&&(n._isJoined()||n._isJoining()));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter(t=>t._joinRef()!==e._joinRef())}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_endPointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:Nf}))}_onConnMessage(e){this.decode(e.data,t=>{let{topic:n,event:s,payload:r,ref:o}=t;(o&&o===this.pendingHeartbeatRef||s===r?.type)&&(this.pendingHeartbeatRef=null),this.log("receive",`${r.status||""} ${n} ${s} ${o&&"("+o+")"||""}`,r),this.channels.filter(a=>a._isMember(n)).forEach(a=>a._trigger(s,r,o)),this.stateChangeCallbacks.message.forEach(a=>a(t))})}_onConnOpen(){this.log("transport",`connected to ${this._endPointURL()}`),this._flushSendBuffer(),this.reconnectTimer.reset(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this._sendHeartbeat(),this.heartbeatIntervalMs),this.stateChangeCallbacks.open.forEach(e=>e())}_onConnClose(e){this.log("transport","close",e),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach(t=>t(e))}_onConnError(e){this.log("transport",e.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach(t=>t(e))}_triggerChanError(){this.channels.forEach(e=>e._trigger(Mn.error))}_appendParams(e,t){if(Object.keys(t).length===0)return e;let n=e.match(/\?/)?"&":"?",s=new URLSearchParams(t);return`${e}${n}${s}`}_flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}_sendHeartbeat(){var e;if(this.isConnected()){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),(e=this.conn)===null||e===void 0||e.close(Of,"hearbeat timeout");return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth(this.accessToken)}}},eu=class{constructor(e,t,n){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=hs.connecting,this.send=()=>{},this.url=null,this.url=e,this.close=n.close}};var ar=class extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}};function Bt(i){return typeof i=="object"&&i!==null&&"__isStorageError"in i}var za=class extends ar{constructor(e,t){super(e),this.name="StorageApiError",this.status=t}toJSON(){return{name:this.name,message:this.message,status:this.status}}},fs=class extends ar{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}};var cb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},Va=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>Promise.resolve().then(()=>(Ni(),ls)).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)},zf=()=>cb(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield Promise.resolve().then(()=>(Ni(),ls))).Response:Response}),Ha=i=>{if(Array.isArray(i))return i.map(t=>Ha(t));if(typeof i=="function"||i!==Object(i))return i;let e={};return Object.entries(i).forEach(([t,n])=>{let s=t.replace(/([-_][a-z])/gi,r=>r.toUpperCase().replace(/[-_]/g,""));e[s]=Ha(n)}),e};var ps=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},tu=i=>i.msg||i.message||i.error_description||i.error||JSON.stringify(i),lb=(i,e,t)=>ps(void 0,void 0,void 0,function*(){let n=yield zf();i instanceof n&&!t?.noResolveJson?i.json().then(s=>{e(new za(tu(s),i.status||500))}).catch(s=>{e(new fs(tu(s),s))}):e(new fs(tu(i),i))}),hb=(i,e,t,n)=>{let s={method:i,headers:e?.headers||{}};return i==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json"},e?.headers),n&&(s.body=JSON.stringify(n)),Object.assign(Object.assign({},s),t))};function Qr(i,e,t,n,s,r){return ps(this,void 0,void 0,function*(){return new Promise((o,a)=>{i(t,hb(e,n,s,r)).then(c=>{if(!c.ok)throw c;return n?.noResolveJson?c:c.json()}).then(c=>o(c)).catch(c=>lb(c,a,n))})})}function cr(i,e,t,n){return ps(this,void 0,void 0,function*(){return Qr(i,"GET",e,t,n)})}function ti(i,e,t,n,s){return ps(this,void 0,void 0,function*(){return Qr(i,"POST",e,n,s,t)})}function Hf(i,e,t,n,s){return ps(this,void 0,void 0,function*(){return Qr(i,"PUT",e,n,s,t)})}function Vf(i,e,t,n){return ps(this,void 0,void 0,function*(){return Qr(i,"HEAD",e,Object.assign(Object.assign({},t),{noResolveJson:!0}),n)})}function Ga(i,e,t,n,s){return ps(this,void 0,void 0,function*(){return Qr(i,"DELETE",e,n,s,t)})}var pn=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},ub={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Gf={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1},eo=class{constructor(e,t={},n,s){this.url=e,this.headers=t,this.bucketId=n,this.fetch=Va(s)}uploadOrUpdate(e,t,n,s){return pn(this,void 0,void 0,function*(){try{let r,o=Object.assign(Object.assign({},Gf),s),a=Object.assign(Object.assign({},this.headers),e==="POST"&&{"x-upsert":String(o.upsert)}),c=o.metadata;typeof Blob<"u"&&n instanceof Blob?(r=new FormData,r.append("cacheControl",o.cacheControl),r.append("",n),c&&r.append("metadata",this.encodeMetadata(c))):typeof FormData<"u"&&n instanceof FormData?(r=n,r.append("cacheControl",o.cacheControl),c&&r.append("metadata",this.encodeMetadata(c))):(r=n,a["cache-control"]=`max-age=${o.cacheControl}`,a["content-type"]=o.contentType,c&&(a["x-metadata"]=this.toBase64(this.encodeMetadata(c)))),s?.headers&&(a=Object.assign(Object.assign({},a),s.headers));let h=this._removeEmptyFolders(t),u=this._getFinalPath(h),d=yield this.fetch(`${this.url}/object/${u}`,Object.assign({method:e,body:r,headers:a},o?.duplex?{duplex:o.duplex}:{})),p=yield d.json();return d.ok?{data:{path:h,id:p.Id,fullPath:p.Key},error:null}:{data:null,error:p}}catch(r){if(Bt(r))return{data:null,error:r};throw r}})}upload(e,t,n){return pn(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",e,t,n)})}uploadToSignedUrl(e,t,n,s){return pn(this,void 0,void 0,function*(){let r=this._removeEmptyFolders(e),o=this._getFinalPath(r),a=new URL(this.url+`/object/upload/sign/${o}`);a.searchParams.set("token",t);try{let c,h=Object.assign({upsert:Gf.upsert},s),u=Object.assign(Object.assign({},this.headers),{"x-upsert":String(h.upsert)});typeof Blob<"u"&&n instanceof Blob?(c=new FormData,c.append("cacheControl",h.cacheControl),c.append("",n)):typeof FormData<"u"&&n instanceof FormData?(c=n,c.append("cacheControl",h.cacheControl)):(c=n,u["cache-control"]=`max-age=${h.cacheControl}`,u["content-type"]=h.contentType);let d=yield this.fetch(a.toString(),{method:"PUT",body:c,headers:u}),p=yield d.json();return d.ok?{data:{path:r,fullPath:p.Key},error:null}:{data:null,error:p}}catch(c){if(Bt(c))return{data:null,error:c};throw c}})}createSignedUploadUrl(e,t){return pn(this,void 0,void 0,function*(){try{let n=this._getFinalPath(e),s=Object.assign({},this.headers);t?.upsert&&(s["x-upsert"]="true");let r=yield ti(this.fetch,`${this.url}/object/upload/sign/${n}`,{},{headers:s}),o=new URL(this.url+r.url),a=o.searchParams.get("token");if(!a)throw new ar("No token returned by API");return{data:{signedUrl:o.toString(),path:e,token:a},error:null}}catch(n){if(Bt(n))return{data:null,error:n};throw n}})}update(e,t,n){return pn(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",e,t,n)})}move(e,t,n){return pn(this,void 0,void 0,function*(){try{return{data:yield ti(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket},{headers:this.headers}),error:null}}catch(s){if(Bt(s))return{data:null,error:s};throw s}})}copy(e,t,n){return pn(this,void 0,void 0,function*(){try{return{data:{path:(yield ti(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket},{headers:this.headers})).Key},error:null}}catch(s){if(Bt(s))return{data:null,error:s};throw s}})}createSignedUrl(e,t,n){return pn(this,void 0,void 0,function*(){try{let s=this._getFinalPath(e),r=yield ti(this.fetch,`${this.url}/object/sign/${s}`,Object.assign({expiresIn:t},n?.transform?{transform:n.transform}:{}),{headers:this.headers}),o=n?.download?`&download=${n.download===!0?"":n.download}`:"";return r={signedUrl:encodeURI(`${this.url}${r.signedURL}${o}`)},{data:r,error:null}}catch(s){if(Bt(s))return{data:null,error:s};throw s}})}createSignedUrls(e,t,n){return pn(this,void 0,void 0,function*(){try{let s=yield ti(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),r=n?.download?`&download=${n.download===!0?"":n.download}`:"";return{data:s.map(o=>Object.assign(Object.assign({},o),{signedUrl:o.signedURL?encodeURI(`${this.url}${o.signedURL}${r}`):null})),error:null}}catch(s){if(Bt(s))return{data:null,error:s};throw s}})}download(e,t){return pn(this,void 0,void 0,function*(){let s=typeof t?.transform<"u"?"render/image/authenticated":"object",r=this.transformOptsToQueryString(t?.transform||{}),o=r?`?${r}`:"";try{let a=this._getFinalPath(e);return{data:yield(yield cr(this.fetch,`${this.url}/${s}/${a}${o}`,{headers:this.headers,noResolveJson:!0})).blob(),error:null}}catch(a){if(Bt(a))return{data:null,error:a};throw a}})}info(e){return pn(this,void 0,void 0,function*(){let t=this._getFinalPath(e);try{let n=yield cr(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:Ha(n),error:null}}catch(n){if(Bt(n))return{data:null,error:n};throw n}})}exists(e){return pn(this,void 0,void 0,function*(){let t=this._getFinalPath(e);try{return yield Vf(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(n){if(Bt(n)&&n instanceof fs){let s=n.originalError;if([400,404].includes(s?.status))return{data:!1,error:n}}throw n}})}getPublicUrl(e,t){let n=this._getFinalPath(e),s=[],r=t?.download?`download=${t.download===!0?"":t.download}`:"";r!==""&&s.push(r);let a=typeof t?.transform<"u"?"render/image":"object",c=this.transformOptsToQueryString(t?.transform||{});c!==""&&s.push(c);let h=s.join("&");return h!==""&&(h=`?${h}`),{data:{publicUrl:encodeURI(`${this.url}/${a}/public/${n}${h}`)}}}remove(e){return pn(this,void 0,void 0,function*(){try{return{data:yield Ga(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(t){if(Bt(t))return{data:null,error:t};throw t}})}list(e,t,n){return pn(this,void 0,void 0,function*(){try{let s=Object.assign(Object.assign(Object.assign({},ub),t),{prefix:e||""});return{data:yield ti(this.fetch,`${this.url}/object/list/${this.bucketId}`,s,{headers:this.headers},n),error:null}}catch(s){if(Bt(s))return{data:null,error:s};throw s}})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){let t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}};var Wf="2.7.0";var $f={"X-Client-Info":`storage-js/${Wf}`};var lr=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},to=class{constructor(e,t={},n){this.url=e,this.headers=Object.assign(Object.assign({},$f),t),this.fetch=Va(n)}listBuckets(){return lr(this,void 0,void 0,function*(){try{return{data:yield cr(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(Bt(e))return{data:null,error:e};throw e}})}getBucket(e){return lr(this,void 0,void 0,function*(){try{return{data:yield cr(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(t){if(Bt(t))return{data:null,error:t};throw t}})}createBucket(e,t={public:!1}){return lr(this,void 0,void 0,function*(){try{return{data:yield ti(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if(Bt(n))return{data:null,error:n};throw n}})}updateBucket(e,t){return lr(this,void 0,void 0,function*(){try{return{data:yield Hf(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if(Bt(n))return{data:null,error:n};throw n}})}emptyBucket(e){return lr(this,void 0,void 0,function*(){try{return{data:yield ti(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(t){if(Bt(t))return{data:null,error:t};throw t}})}deleteBucket(e){return lr(this,void 0,void 0,function*(){try{return{data:yield Ga(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(t){if(Bt(t))return{data:null,error:t};throw t}})}};var no=class extends to{constructor(e,t={},n){super(e,t,n)}from(e){return new eo(this.url,this.headers,e,this.fetch)}};var Xf="2.45.4";var io="";typeof Deno<"u"?io="deno":typeof document<"u"?io="web":typeof navigator<"u"&&navigator.product==="ReactNative"?io="react-native":io="node";var db={"X-Client-Info":`supabase-js-${io}/${Xf}`},qf={headers:db},jf={schema:"public"},Yf={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},Zf={};Ni();var fb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},pb=i=>{let e;return i?e=i:typeof fetch>"u"?e=Oh:e=fetch,(...t)=>e(...t)},mb=()=>typeof Headers>"u"?Fh:Headers,Jf=(i,e,t)=>{let n=pb(t),s=mb();return(r,o)=>fb(void 0,void 0,void 0,function*(){var a;let c=(a=yield e())!==null&&a!==void 0?a:i,h=new s(o?.headers);return h.has("apikey")||h.set("apikey",i),h.has("Authorization")||h.set("Authorization",`Bearer ${c}`),n(r,Object.assign(Object.assign({},o),{headers:h}))})};var gb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})};function Kf(i){return i.replace(/\/$/,"")}function Qf(i,e){let{db:t,auth:n,realtime:s,global:r}=i,{db:o,auth:a,realtime:c,global:h}=e,u={db:Object.assign(Object.assign({},o),t),auth:Object.assign(Object.assign({},a),n),realtime:Object.assign(Object.assign({},c),s),global:Object.assign(Object.assign({},h),r),accessToken:()=>gb(this,void 0,void 0,function*(){return""})};return i.accessToken?u.accessToken=i.accessToken:delete u.accessToken,u}var Wa="2.65.0";var ep="http://localhost:9999",tp="supabase.auth.token";var np={"X-Client-Info":`gotrue-js/${Wa}`},nu=10;var so="X-Supabase-Api-Version",iu={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}};function ip(i){return Math.round(Date.now()/1e3)+i}function sp(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(i){let e=Math.random()*16|0;return(i=="x"?e:e&3|8).toString(16)})}var Un=()=>typeof document<"u",ms={tested:!1,writable:!1},Fi=()=>{if(!Un())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(ms.tested)return ms.writable;let i=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(i,i),globalThis.localStorage.removeItem(i),ms.tested=!0,ms.writable=!0}catch{ms.tested=!0,ms.writable=!1}return ms.writable};function $a(i){let e={},t=new URL(i);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((s,r)=>{e[r]=s})}catch{}return t.searchParams.forEach((n,s)=>{e[s]=n}),e}var Xa=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>Promise.resolve().then(()=>(Ni(),ls)).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)},rp=i=>typeof i=="object"&&i!==null&&"status"in i&&"ok"in i&&"json"in i&&typeof i.json=="function",su=async(i,e,t)=>{await i.setItem(e,JSON.stringify(t))},oo=async(i,e)=>{let t=await i.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return t}},ao=async(i,e)=>{await i.removeItem(e)};function _b(i){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",t="",n,s,r,o,a,c,h,u=0;for(i=i.replace("-","+").replace("_","/");u<i.length;)o=e.indexOf(i.charAt(u++)),a=e.indexOf(i.charAt(u++)),c=e.indexOf(i.charAt(u++)),h=e.indexOf(i.charAt(u++)),n=o<<2|a>>4,s=(a&15)<<4|c>>2,r=(c&3)<<6|h,t=t+String.fromCharCode(n),c!=64&&s!=0&&(t=t+String.fromCharCode(s)),h!=64&&r!=0&&(t=t+String.fromCharCode(r));return t}var ro=class i{constructor(){this.promise=new i.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}};ro.promiseConstructor=Promise;function ru(i){let e=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}=?$|[a-z0-9_-]{2}(==)?$)$/i,t=i.split(".");if(t.length!==3)throw new Error("JWT is not valid: not a JWT structure");if(!e.test(t[1]))throw new Error("JWT is not valid: payload is not in base64url format");let n=t[1];return JSON.parse(_b(n))}async function op(i){return await new Promise(e=>{setTimeout(()=>e(null),i)})}function ap(i,e){return new Promise((n,s)=>{(async()=>{for(let r=0;r<1/0;r++)try{let o=await i(r);if(!e(r,null,o)){n(o);return}}catch(o){if(!e(r,o)){s(o);return}}})()})}function vb(i){return("0"+i.toString(16)).substr(-2)}function yb(){let e=new Uint32Array(56);if(typeof crypto>"u"){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",n=t.length,s="";for(let r=0;r<56;r++)s+=t.charAt(Math.floor(Math.random()*n));return s}return crypto.getRandomValues(e),Array.from(e,vb).join("")}async function xb(i){let t=new TextEncoder().encode(i),n=await crypto.subtle.digest("SHA-256",t),s=new Uint8Array(n);return Array.from(s).map(r=>String.fromCharCode(r)).join("")}function bb(i){return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function Mb(i){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),i;let t=await xb(i);return bb(t)}async function gs(i,e,t=!1){let n=yb(),s=n;t&&(s+="/PASSWORD_RECOVERY"),await su(i,`${e}-code-verifier`,s);let r=await Mb(n);return[r,n===r?"plain":"s256"]}var Sb=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function cp(i){let e=i.headers.get(so);if(!e||!e.match(Sb))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}var co=class extends Error{constructor(e,t,n){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=n}};function at(i){return typeof i=="object"&&i!==null&&"__isAuthError"in i}var qa=class extends co{constructor(e,t,n){super(e,t,n),this.name="AuthApiError",this.status=t,this.code=n}};function lp(i){return at(i)&&i.name==="AuthApiError"}var hr=class extends co{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}},vi=class extends co{constructor(e,t,n,s){super(e,n,s),this.name=t,this.status=n}},Nn=class extends vi{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}};function hp(i){return at(i)&&i.name==="AuthSessionMissingError"}var ur=class extends vi{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}},_s=class extends vi{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}},vs=class extends vi{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}},lo=class extends vi{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}},dr=class extends vi{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}};function ja(i){return at(i)&&i.name==="AuthRetryableFetchError"}var ho=class extends vi{constructor(e,t,n){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=n}};var wb=function(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t},ys=i=>i.msg||i.message||i.error_description||i.error||JSON.stringify(i),Eb=[502,503,504];async function up(i){var e;if(!rp(i))throw new dr(ys(i),0);if(Eb.includes(i.status))throw new dr(ys(i),i.status);let t;try{t=await i.json()}catch(r){throw new hr(ys(r),r)}let n,s=cp(i);if(s&&s.getTime()>=iu["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?n=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(n=t.error_code),n){if(n==="weak_password")throw new ho(ys(t),i.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(n==="session_not_found")throw new Nn}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((r,o)=>r&&typeof o=="string",!0))throw new ho(ys(t),i.status,t.weak_password.reasons);throw new qa(ys(t),i.status||500,n)}var Tb=(i,e,t,n)=>{let s={method:i,headers:e?.headers||{}};return i==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),s.body=JSON.stringify(n),Object.assign(Object.assign({},s),t))};async function pt(i,e,t,n){var s;let r=Object.assign({},n?.headers);r[so]||(r[so]=iu["2024-01-01"].name),n?.jwt&&(r.Authorization=`Bearer ${n.jwt}`);let o=(s=n?.query)!==null&&s!==void 0?s:{};n?.redirectTo&&(o.redirect_to=n.redirectTo);let a=Object.keys(o).length?"?"+new URLSearchParams(o).toString():"",c=await Ab(i,e,t+a,{headers:r,noResolveJson:n?.noResolveJson},{},n?.body);return n?.xform?n?.xform(c):{data:Object.assign({},c),error:null}}async function Ab(i,e,t,n,s,r){let o=Tb(e,n,s,r),a;try{a=await i(t,Object.assign({},o))}catch(c){throw console.error(c),new dr(ys(c),0)}if(a.ok||await up(a),n?.noResolveJson)return a;try{return await a.json()}catch(c){await up(c)}}function yi(i){var e;let t=null;Rb(i)&&(t=Object.assign({},i),i.expires_at||(t.expires_at=ip(i.expires_in)));let n=(e=i.user)!==null&&e!==void 0?e:i;return{data:{session:t,user:n},error:null}}function ou(i){let e=yi(i);return!e.error&&i.weak_password&&typeof i.weak_password=="object"&&Array.isArray(i.weak_password.reasons)&&i.weak_password.reasons.length&&i.weak_password.message&&typeof i.weak_password.message=="string"&&i.weak_password.reasons.reduce((t,n)=>t&&typeof n=="string",!0)&&(e.data.weak_password=i.weak_password),e}function ni(i){var e;return{data:{user:(e=i.user)!==null&&e!==void 0?e:i},error:null}}function dp(i){return{data:i,error:null}}function fp(i){let{action_link:e,email_otp:t,hashed_token:n,redirect_to:s,verification_type:r}=i,o=wb(i,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),a={action_link:e,email_otp:t,hashed_token:n,redirect_to:s,verification_type:r},c=Object.assign({},o);return{data:{properties:a,user:c},error:null}}function pp(i){return i}function Rb(i){return i.access_token&&i.refresh_token&&i.expires_in}var Cb=function(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t},xs=class{constructor({url:e="",headers:t={},fetch:n}){this.url=e,this.headers=t,this.fetch=Xa(n),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t="global"){try{return await pt(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(n){if(at(n))return{data:null,error:n};throw n}}async inviteUserByEmail(e,t={}){try{return await pt(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:ni})}catch(n){if(at(n))return{data:{user:null},error:n};throw n}}async generateLink(e){try{let{options:t}=e,n=Cb(e,["options"]),s=Object.assign(Object.assign({},n),t);return"newEmail"in n&&(s.new_email=n?.newEmail,delete s.newEmail),await pt(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:s,headers:this.headers,xform:fp,redirectTo:t?.redirectTo})}catch(t){if(at(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await pt(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:ni})}catch(t){if(at(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,n,s,r,o,a,c;try{let h={nextPage:null,lastPage:0,total:0},u=await pt(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(n=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&n!==void 0?n:"",per_page:(r=(s=e?.perPage)===null||s===void 0?void 0:s.toString())!==null&&r!==void 0?r:""},xform:pp});if(u.error)throw u.error;let d=await u.json(),p=(o=u.headers.get("x-total-count"))!==null&&o!==void 0?o:0,f=(c=(a=u.headers.get("link"))===null||a===void 0?void 0:a.split(","))!==null&&c!==void 0?c:[];return f.length>0&&(f.forEach(x=>{let y=parseInt(x.split(";")[0].split("=")[1].substring(0,1)),v=JSON.parse(x.split(";")[1].split("=")[1]);h[`${v}Page`]=y}),h.total=parseInt(p)),{data:Object.assign(Object.assign({},d),h),error:null}}catch(h){if(at(h))return{data:{users:[]},error:h};throw h}}async getUserById(e){try{return await pt(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:ni})}catch(t){if(at(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){try{return await pt(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:ni})}catch(n){if(at(n))return{data:{user:null},error:n};throw n}}async deleteUser(e,t=!1){try{return await pt(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:ni})}catch(n){if(at(n))return{data:{user:null},error:n};throw n}}async _listFactors(e){try{let{data:t,error:n}=await pt(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:s=>({data:{factors:s},error:null})});return{data:t,error:n}}catch(t){if(at(t))return{data:null,error:t};throw t}}async _deleteFactor(e){try{return{data:await pt(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(at(t))return{data:null,error:t};throw t}}};var mp={getItem:i=>Fi()?globalThis.localStorage.getItem(i):null,setItem:(i,e)=>{Fi()&&globalThis.localStorage.setItem(i,e)},removeItem:i=>{Fi()&&globalThis.localStorage.removeItem(i)}};function au(i={}){return{getItem:e=>i[e]||null,setItem:(e,t)=>{i[e]=t},removeItem:e=>{delete i[e]}}}function gp(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}var bs={debug:!!(globalThis&&Fi()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")},uo=class extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}},Ya=class extends uo{};async function cu(i,e,t){bs.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",i,e);let n=new globalThis.AbortController;return e>0&&setTimeout(()=>{n.abort(),bs.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",i)},e),await globalThis.navigator.locks.request(i,e===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:n.signal},async s=>{if(s){bs.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",i,s.name);try{return await t()}finally{bs.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",i,s.name)}}else{if(e===0)throw bs.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",i),new Ya(`Acquiring an exclusive Navigator LockManager lock "${i}" immediately failed`);if(bs.debug)try{let r=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(r,null,"  "))}catch(r){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",r)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}})}gp();var Pb={url:ep,storageKey:tp,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:np,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1},fo=30*1e3,_p=3;async function vp(i,e,t){return await t()}var Ms=class i{constructor(e){var t,n;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=i.nextInstanceID,i.nextInstanceID+=1,this.instanceID>0&&Un()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");let s=Object.assign(Object.assign({},Pb),e);if(this.logDebugMessages=!!s.debug,typeof s.debug=="function"&&(this.logger=s.debug),this.persistSession=s.persistSession,this.storageKey=s.storageKey,this.autoRefreshToken=s.autoRefreshToken,this.admin=new xs({url:s.url,headers:s.headers,fetch:s.fetch}),this.url=s.url,this.headers=s.headers,this.fetch=Xa(s.fetch),this.lock=s.lock||vp,this.detectSessionInUrl=s.detectSessionInUrl,this.flowType=s.flowType,this.hasCustomAuthorizationHeader=s.hasCustomAuthorizationHeader,s.lock?this.lock=s.lock:Un()&&(!((t=globalThis?.navigator)===null||t===void 0)&&t.locks)?this.lock=cu:this.lock=vp,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?s.storage?this.storage=s.storage:Fi()?this.storage=mp:(this.memoryStorage={},this.storage=au(this.memoryStorage)):(this.memoryStorage={},this.storage=au(this.memoryStorage)),Un()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(r){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",r)}(n=this.broadcastChannel)===null||n===void 0||n.addEventListener("message",async r=>{this._debug("received broadcast notification from other tab or client",r),await this._notifyAllSubscribers(r.data.event,r.data.session,!1)})}this.initialize()}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${Wa}) ${new Date().toISOString()}`,...e),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){try{let e=Un()?await this._isPKCEFlow():!1;if(this._debug("#_initialize()","begin","is PKCE flow",e),e||this.detectSessionInUrl&&this._isImplicitGrantFlow()){let{data:t,error:n}=await this._getSessionFromURL(e);if(n)return this._debug("#_initialize()","error detecting session from URL",n),n?.message==="Identity is already linked"||n?.message==="Identity is already linked to another user"?{error:n}:(await this._removeSession(),{error:n});let{session:s,redirectType:r}=t;return this._debug("#_initialize()","detected session in URL",s,"redirect type",r),await this._saveSession(s),setTimeout(async()=>{r==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",s):await this._notifyAllSubscribers("SIGNED_IN",s)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(e){return at(e)?{error:e}:{error:new hr("Unexpected error during initialization",e)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,n,s;try{let r=await pt(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(n=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&n!==void 0?n:{},gotrue_meta_security:{captcha_token:(s=e?.options)===null||s===void 0?void 0:s.captchaToken}},xform:yi}),{data:o,error:a}=r;if(a||!o)return{data:{user:null,session:null},error:a};let c=o.session,h=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",c)),{data:{user:h,session:c},error:null}}catch(r){if(at(r))return{data:{user:null,session:null},error:r};throw r}}async signUp(e){var t,n,s;try{let r;if("email"in e){let{email:u,password:d,options:p}=e,f=null,x=null;this.flowType==="pkce"&&([f,x]=await gs(this.storage,this.storageKey)),r=await pt(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:p?.emailRedirectTo,body:{email:u,password:d,data:(t=p?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:p?.captchaToken},code_challenge:f,code_challenge_method:x},xform:yi})}else if("phone"in e){let{phone:u,password:d,options:p}=e;r=await pt(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:u,password:d,data:(n=p?.data)!==null&&n!==void 0?n:{},channel:(s=p?.channel)!==null&&s!==void 0?s:"sms",gotrue_meta_security:{captcha_token:p?.captchaToken}},xform:yi})}else throw new _s("You must provide either an email or phone number and a password");let{data:o,error:a}=r;if(a||!o)return{data:{user:null,session:null},error:a};let c=o.session,h=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",c)),{data:{user:h,session:c},error:null}}catch(r){if(at(r))return{data:{user:null,session:null},error:r};throw r}}async signInWithPassword(e){try{let t;if("email"in e){let{email:r,password:o,options:a}=e;t=await pt(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:r,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:ou})}else if("phone"in e){let{phone:r,password:o,options:a}=e;t=await pt(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:r,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:ou})}else throw new _s("You must provide either an email or phone number and a password");let{data:n,error:s}=t;return s?{data:{user:null,session:null},error:s}:!n||!n.session||!n.user?{data:{user:null,session:null},error:new ur}:(n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",n.session)),{data:Object.assign({user:n.user,session:n.session},n.weak_password?{weakPassword:n.weak_password}:null),error:s})}catch(t){if(at(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOAuth(e){var t,n,s,r;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(n=e.options)===null||n===void 0?void 0:n.scopes,queryParams:(s=e.options)===null||s===void 0?void 0:s.queryParams,skipBrowserRedirect:(r=e.options)===null||r===void 0?void 0:r.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}async _exchangeCodeForSession(e){let t=await oo(this.storage,`${this.storageKey}-code-verifier`),[n,s]=(t??"").split("/");try{let{data:r,error:o}=await pt(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:n},xform:yi});if(await ao(this.storage,`${this.storageKey}-code-verifier`),o)throw o;return!r||!r.session||!r.user?{data:{user:null,session:null,redirectType:null},error:new ur}:(r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),{data:Object.assign(Object.assign({},r),{redirectType:s??null}),error:o})}catch(r){if(at(r))return{data:{user:null,session:null,redirectType:null},error:r};throw r}}async signInWithIdToken(e){try{let{options:t,provider:n,token:s,access_token:r,nonce:o}=e,a=await pt(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:n,id_token:s,access_token:r,nonce:o,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:yi}),{data:c,error:h}=a;return h?{data:{user:null,session:null},error:h}:!c||!c.session||!c.user?{data:{user:null,session:null},error:new ur}:(c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),{data:c,error:h})}catch(t){if(at(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOtp(e){var t,n,s,r,o;try{if("email"in e){let{email:a,options:c}=e,h=null,u=null;this.flowType==="pkce"&&([h,u]=await gs(this.storage,this.storageKey));let{error:d}=await pt(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:a,data:(t=c?.data)!==null&&t!==void 0?t:{},create_user:(n=c?.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:c?.captchaToken},code_challenge:h,code_challenge_method:u},redirectTo:c?.emailRedirectTo});return{data:{user:null,session:null},error:d}}if("phone"in e){let{phone:a,options:c}=e,{data:h,error:u}=await pt(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:a,data:(s=c?.data)!==null&&s!==void 0?s:{},create_user:(r=c?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:c?.captchaToken},channel:(o=c?.channel)!==null&&o!==void 0?o:"sms"}});return{data:{user:null,session:null,messageId:h?.message_id},error:u}}throw new _s("You must provide either an email or phone number.")}catch(a){if(at(a))return{data:{user:null,session:null},error:a};throw a}}async verifyOtp(e){var t,n;try{let s,r;"options"in e&&(s=(t=e.options)===null||t===void 0?void 0:t.redirectTo,r=(n=e.options)===null||n===void 0?void 0:n.captchaToken);let{data:o,error:a}=await pt(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:r}}),redirectTo:s,xform:yi});if(a)throw a;if(!o)throw new Error("An error occurred on token verification.");let c=o.session,h=o.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),{data:{user:h,session:c},error:null}}catch(s){if(at(s))return{data:{user:null,session:null},error:s};throw s}}async signInWithSSO(e){var t,n,s;try{let r=null,o=null;return this.flowType==="pkce"&&([r,o]=await gs(this.storage,this.storageKey)),await pt(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:(n=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&n!==void 0?n:void 0}),!((s=e?.options)===null||s===void 0)&&s.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:r,code_challenge_method:o}),headers:this.headers,xform:dp})}catch(r){if(at(r))return{data:null,error:r};throw r}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)throw n;if(!t)throw new Nn;let{error:s}=await pt(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:s}})}catch(e){if(at(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{let t=`${this.url}/resend`;if("email"in e){let{email:n,type:s,options:r}=e,{error:o}=await pt(this.fetch,"POST",t,{headers:this.headers,body:{email:n,type:s,gotrue_meta_security:{captcha_token:r?.captchaToken}},redirectTo:r?.emailRedirectTo});return{data:{user:null,session:null},error:o}}else if("phone"in e){let{phone:n,type:s,options:r}=e,{data:o,error:a}=await pt(this.fetch,"POST",t,{headers:this.headers,body:{phone:n,type:s,gotrue_meta_security:{captcha_token:r?.captchaToken}}});return{data:{user:null,session:null,messageId:o?.message_id},error:a}}throw new _s("You must provide either an email or phone number and a type")}catch(t){if(at(t))return{data:{user:null,session:null},error:t};throw t}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){let n=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),s=(async()=>(await n,await t()))();return this.pendingInLock.push((async()=>{try{await s}catch{}})()),s}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;let n=t();for(this.pendingInLock.push((async()=>{try{await n}catch{}})()),await n;this.pendingInLock.length;){let s=[...this.pendingInLock];await Promise.all(s),this.pendingInLock.splice(0,s.length)}return await n}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{let t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null,t=await oo(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};let n=e.expires_at?e.expires_at<=Date.now()/1e3:!1;if(this._debug("#__loadSession()",`session has${n?"":" not"} expired`,"expires_at",e.expires_at),!n){if(this.storage.isServer){let o=this.suppressGetSessionWarning;e=new Proxy(e,{get:(c,h,u)=>(!o&&h==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and many not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),o=!0,this.suppressGetSessionWarning=!0),Reflect.get(c,h,u))})}return{data:{session:e},error:null}}let{session:s,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{session:null},error:r}:{data:{session:s},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(e){try{return e?await pt(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:ni}):await this._useSession(async t=>{var n,s,r;let{data:o,error:a}=t;if(a)throw a;return!(!((n=o.session)===null||n===void 0)&&n.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new Nn}:await pt(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(r=(s=o.session)===null||s===void 0?void 0:s.access_token)!==null&&r!==void 0?r:void 0,xform:ni})})}catch(t){if(at(t))return hp(t)&&(await this._removeSession(),await ao(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{data:{user:null},error:t};throw t}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async n=>{let{data:s,error:r}=n;if(r)throw r;if(!s.session)throw new Nn;let o=s.session,a=null,c=null;this.flowType==="pkce"&&e.email!=null&&([a,c]=await gs(this.storage,this.storageKey));let{data:h,error:u}=await pt(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:t?.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:a,code_challenge_method:c}),jwt:o.access_token,xform:ni});if(u)throw u;return o.user=h.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),{data:{user:o.user},error:null}})}catch(n){if(at(n))return{data:{user:null},error:n};throw n}}_decodeJWT(e){return ru(e)}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new Nn;let t=Date.now()/1e3,n=t,s=!0,r=null,o=ru(e.access_token);if(o.exp&&(n=o.exp,s=n<=t),s){let{session:a,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return{data:{user:null,session:null},error:c};if(!a)return{data:{user:null,session:null},error:null};r=a}else{let{data:a,error:c}=await this._getUser(e.access_token);if(c)throw c;r={access_token:e.access_token,refresh_token:e.refresh_token,user:a.user,token_type:"bearer",expires_in:n-t,expires_at:n},await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)}return{data:{user:r.user,session:r},error:null}}catch(t){if(at(t))return{data:{session:null,user:null},error:t};throw t}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{var n;if(!e){let{data:o,error:a}=t;if(a)throw a;e=(n=o.session)!==null&&n!==void 0?n:void 0}if(!e?.refresh_token)throw new Nn;let{session:s,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{user:null,session:null},error:r}:s?{data:{user:s.user,session:s},error:null}:{data:{user:null,session:null},error:null}})}catch(t){if(at(t))return{data:{user:null,session:null},error:t};throw t}}async _getSessionFromURL(e){try{if(!Un())throw new vs("No browser detected.");if(this.flowType==="implicit"&&!this._isImplicitGrantFlow())throw new vs("Not a valid implicit grant flow url.");if(this.flowType=="pkce"&&!e)throw new lo("Not a valid PKCE flow url.");let t=$a(window.location.href);if(e){if(!t.code)throw new lo("No code detected.");let{data:A,error:R}=await this._exchangeCodeForSession(t.code);if(R)throw R;let M=new URL(window.location.href);return M.searchParams.delete("code"),window.history.replaceState(window.history.state,"",M.toString()),{data:{session:A.session,redirectType:null},error:null}}if(t.error||t.error_description||t.error_code)throw new vs(t.error_description||"Error in URL with unspecified error_description",{error:t.error||"unspecified_error",code:t.error_code||"unspecified_code"});let{provider_token:n,provider_refresh_token:s,access_token:r,refresh_token:o,expires_in:a,expires_at:c,token_type:h}=t;if(!r||!a||!o||!h)throw new vs("No session defined in URL");let u=Math.round(Date.now()/1e3),d=parseInt(a),p=u+d;c&&(p=parseInt(c));let f=p-u;f*1e3<=fo&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${d}s`);let x=p-d;u-x>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",x,p,u):u-x<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",x,p,u);let{data:y,error:v}=await this._getUser(r);if(v)throw v;let m={provider_token:n,provider_refresh_token:s,access_token:r,expires_in:d,expires_at:p,refresh_token:o,token_type:h,user:y.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:m,redirectType:t.type},error:null}}catch(t){if(at(t))return{data:{session:null,redirectType:null},error:t};throw t}}_isImplicitGrantFlow(){let e=$a(window.location.href);return!!(Un()&&(e.access_token||e.error_description))}async _isPKCEFlow(){let e=$a(window.location.href),t=await oo(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:"global"}){return await this._useSession(async t=>{var n;let{data:s,error:r}=t;if(r)return{error:r};let o=(n=s.session)===null||n===void 0?void 0:n.access_token;if(o){let{error:a}=await this.admin.signOut(o,e);if(a&&!(lp(a)&&(a.status===404||a.status===401||a.status===403)))return{error:a}}return e!=="others"&&(await this._removeSession(),await ao(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{error:null}})}onAuthStateChange(e){let t=sp(),n={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,n),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(t)})))(),{data:{subscription:n}}}async _emitInitialSession(e){return await this._useSession(async t=>{var n,s;try{let{data:{session:r},error:o}=t;if(o)throw o;await((n=this.stateChangeEmitters.get(e))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}catch(r){await((s=this.stateChangeEmitters.get(e))===null||s===void 0?void 0:s.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",r),console.error(r)}})}async resetPasswordForEmail(e,t={}){let n=null,s=null;this.flowType==="pkce"&&([n,s]=await gs(this.storage,this.storageKey,!0));try{return await pt(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:n,code_challenge_method:s,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(r){if(at(r))return{data:null,error:r};throw r}}async getUserIdentities(){var e;try{let{data:t,error:n}=await this.getUser();if(n)throw n;return{data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null}}catch(t){if(at(t))return{data:null,error:t};throw t}}async linkIdentity(e){var t;try{let{data:n,error:s}=await this._useSession(async r=>{var o,a,c,h,u;let{data:d,error:p}=r;if(p)throw p;let f=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(a=e.options)===null||a===void 0?void 0:a.scopes,queryParams:(c=e.options)===null||c===void 0?void 0:c.queryParams,skipBrowserRedirect:!0});return await pt(this.fetch,"GET",f,{headers:this.headers,jwt:(u=(h=d.session)===null||h===void 0?void 0:h.access_token)!==null&&u!==void 0?u:void 0})});if(s)throw s;return Un()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(n?.url),{data:{provider:e.provider,url:n?.url},error:null}}catch(n){if(at(n))return{data:{provider:e.provider,url:null},error:n};throw n}}async unlinkIdentity(e){try{return await this._useSession(async t=>{var n,s;let{data:r,error:o}=t;if(o)throw o;return await pt(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(s=(n=r.session)===null||n===void 0?void 0:n.access_token)!==null&&s!==void 0?s:void 0})})}catch(t){if(at(t))return{data:null,error:t};throw t}}async _refreshAccessToken(e){let t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{let n=Date.now();return await ap(async s=>(s>0&&await op(200*Math.pow(2,s-1)),this._debug(t,"refreshing attempt",s),await pt(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:yi})),(s,r)=>{let o=200*Math.pow(2,s);return r&&ja(r)&&Date.now()+o-n<fo})}catch(n){if(this._debug(t,"error",n),at(n))return{data:{session:null,user:null},error:n};throw n}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){let n=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",n),Un()&&!t.skipBrowserRedirect&&window.location.assign(n),{data:{provider:e,url:n},error:null}}async _recoverAndRefresh(){var e;let t="#_recoverAndRefresh()";this._debug(t,"begin");try{let n=await oo(this.storage,this.storageKey);if(this._debug(t,"session from storage",n),!this._isValidSession(n)){this._debug(t,"session is not valid"),n!==null&&await this._removeSession();return}let s=Math.round(Date.now()/1e3),r=((e=n.expires_at)!==null&&e!==void 0?e:1/0)<s+nu;if(this._debug(t,`session has${r?"":" not"} expired with margin of ${nu}s`),r){if(this.autoRefreshToken&&n.refresh_token){let{error:o}=await this._callRefreshToken(n.refresh_token);o&&(console.error(o),ja(o)||(this._debug(t,"refresh failed with a non-retryable error, removing the session",o),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",n)}catch(n){this._debug(t,"error",n),console.error(n);return}finally{this._debug(t,"end")}}async _callRefreshToken(e){var t,n;if(!e)throw new Nn;if(this.refreshingDeferred)return this.refreshingDeferred.promise;let s=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(s,"begin");try{this.refreshingDeferred=new ro;let{data:r,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!r.session)throw new Nn;await this._saveSession(r.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",r.session);let a={session:r.session,error:null};return this.refreshingDeferred.resolve(a),a}catch(r){if(this._debug(s,"error",r),at(r)){let o={session:null,error:r};return ja(r)||(await this._removeSession(),await this._notifyAllSubscribers("SIGNED_OUT",null)),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(o),o}throw(n=this.refreshingDeferred)===null||n===void 0||n.reject(r),r}finally{this.refreshingDeferred=null,this._debug(s,"end")}}async _notifyAllSubscribers(e,t,n=!0){let s=`#_notifyAllSubscribers(${e})`;this._debug(s,"begin",t,`broadcast = ${n}`);try{this.broadcastChannel&&n&&this.broadcastChannel.postMessage({event:e,session:t});let r=[],o=Array.from(this.stateChangeEmitters.values()).map(async a=>{try{await a.callback(e,t)}catch(c){r.push(c)}});if(await Promise.all(o),r.length>0){for(let a=0;a<r.length;a+=1)console.error(r[a]);throw r[0]}}finally{this._debug(s,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0,await su(this.storage,this.storageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await ao(this.storage,this.storageKey)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");let e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&Un()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");let e=setInterval(()=>this._autoRefreshTokenTick(),fo);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");let e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{let e=Date.now();try{return await this._useSession(async t=>{let{data:{session:n}}=t;if(!n||!n.refresh_token||!n.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let s=Math.floor((n.expires_at*1e3-e)/fo);this._debug("#_autoRefreshTokenTick()",`access token expires in ${s} ticks, a tick lasts ${fo}ms, refresh threshold is ${_p} ticks`),s<=_p&&await this._callRefreshToken(n.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e.isAcquireTimeout||e instanceof uo)this._debug("auto refresh token tick lock not available");else throw e}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!Un()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){let t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,n){let s=[`provider=${encodeURIComponent(t)}`];if(n?.redirectTo&&s.push(`redirect_to=${encodeURIComponent(n.redirectTo)}`),n?.scopes&&s.push(`scopes=${encodeURIComponent(n.scopes)}`),this.flowType==="pkce"){let[r,o]=await gs(this.storage,this.storageKey),a=new URLSearchParams({code_challenge:`${encodeURIComponent(r)}`,code_challenge_method:`${encodeURIComponent(o)}`});s.push(a.toString())}if(n?.queryParams){let r=new URLSearchParams(n.queryParams);s.push(r.toString())}return n?.skipBrowserRedirect&&s.push(`skip_http_redirect=${n.skipBrowserRedirect}`),`${e}?${s.join("&")}`}async _unenroll(e){try{return await this._useSession(async t=>{var n;let{data:s,error:r}=t;return r?{data:null,error:r}:await pt(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token})})}catch(t){if(at(t))return{data:null,error:t};throw t}}async _enroll(e){try{return await this._useSession(async t=>{var n,s;let{data:r,error:o}=t;if(o)return{data:null,error:o};let a=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:{issuer:e.issuer}),{data:c,error:h}=await pt(this.fetch,"POST",`${this.url}/factors`,{body:a,headers:this.headers,jwt:(n=r?.session)===null||n===void 0?void 0:n.access_token});return h?{data:null,error:h}:(e.factorType==="phone"&&delete c.totp,e.factorType==="totp"&&(!((s=c?.totp)===null||s===void 0)&&s.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),{data:c,error:null})})}catch(t){if(at(t))return{data:null,error:t};throw t}}async _verify(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var n;let{data:s,error:r}=t;if(r)return{data:null,error:r};let{data:o,error:a}=await pt(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token});return a?{data:null,error:a}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+o.expires_in},o)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",o),{data:o,error:a})})}catch(t){if(at(t))return{data:null,error:t};throw t}})}async _challenge(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var n;let{data:s,error:r}=t;return r?{data:null,error:r}:await pt(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token})})}catch(t){if(at(t))return{data:null,error:t};throw t}})}async _challengeAndVerify(e){let{data:t,error:n}=await this._challenge({factorId:e.factorId});return n?{data:null,error:n}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){let{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};let n=e?.factors||[],s=n.filter(o=>o.factor_type==="totp"&&o.status==="verified"),r=n.filter(o=>o.factor_type==="phone"&&o.status==="verified");return{data:{all:n,totp:s,phone:r},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async e=>{var t,n;let{data:{session:s},error:r}=e;if(r)return{data:null,error:r};if(!s)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let o=this._decodeJWT(s.access_token),a=null;o.aal&&(a=o.aal);let c=a;((n=(t=s.user.factors)===null||t===void 0?void 0:t.filter(d=>d.status==="verified"))!==null&&n!==void 0?n:[]).length>0&&(c="aal2");let u=o.amr||[];return{data:{currentLevel:a,nextLevel:c,currentAuthenticationMethods:u},error:null}}))}};Ms.nextInstanceID=0;var Ib=Ms,lu=Ib;var Za=class extends lu{constructor(e){super(e)}};var Lb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},po=class{constructor(e,t,n){var s,r,o;if(this.supabaseUrl=e,this.supabaseKey=t,!e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supabaseKey is required.");let a=Kf(e);this.realtimeUrl=`${a}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${a}/auth/v1`,this.storageUrl=`${a}/storage/v1`,this.functionsUrl=`${a}/functions/v1`;let c=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,h={db:jf,realtime:Zf,auth:Object.assign(Object.assign({},Yf),{storageKey:c}),global:qf},u=Qf(n??{},h);this.storageKey=(s=u.auth.storageKey)!==null&&s!==void 0?s:"",this.headers=(r=u.global.headers)!==null&&r!==void 0?r:{},u.accessToken?(this.accessToken=u.accessToken,this.auth=new Proxy({},{get:(d,p)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(p)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((o=u.auth)!==null&&o!==void 0?o:{},this.headers,u.global.fetch),this.fetch=Jf(t,this._getAccessToken.bind(this),u.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers},u.realtime)),this.rest=new Lf(`${a}/rest/v1`,{headers:this.headers,schema:u.db.schema,fetch:this.fetch}),u.accessToken||this._listenForAuthEvents()}get functions(){return new Wr(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new no(this.storageUrl,this.headers,this.fetch)}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},n={}){return this.rest.rpc(e,t,n)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return Lb(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();let{data:n}=yield this.auth.getSession();return(t=(e=n.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:null})}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:s,storageKey:r,flowType:o,lock:a,debug:c},h,u){var d;let p={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new Za({url:this.authUrl,headers:Object.assign(Object.assign({},p),h),storageKey:r,autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:s,flowType:o,lock:a,debug:c,fetch:u,hasCustomAuthorizationHeader:(d="Authorization"in this.headers)!==null&&d!==void 0?d:!1})}_initRealtimeClient(e){return new or(this.realtimeUrl,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,n)=>{this._handleTokenChanged(t,"CLIENT",n?.access_token)})}_handleTokenChanged(e,t,n){(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==n?(this.realtime.setAuth(n??null),this.changedAccessToken=n):e==="SIGNED_OUT"&&(this.realtime.setAuth(this.supabaseKey),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};var yp=(i,e,t)=>new po(i,e,t);var xp={type:"change"},uu={type:"start"},Mp={type:"end"},Ja=new Zs,bp=new Hn,Db=Math.cos(70*cs.DEG2RAD),Xt=new D,mn=2*Math.PI,Et={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hu=1e-6,Ka=class extends Ea{constructor(e,t=null){super(e,t),this.state=Et.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:os.ROTATE,MIDDLE:os.DOLLY,RIGHT:os.PAN},this.touches={ONE:as.ROTATE,TWO:as.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Wn,this._lastTargetPosition=new D,this._quat=new Wn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Hr,this._sphericalDelta=new Hr,this._scale=1,this._panOffset=new D,this._rotateStart=new ye,this._rotateEnd=new ye,this._rotateDelta=new ye,this._panStart=new ye,this._panEnd=new ye,this._panDelta=new ye,this._dollyStart=new ye,this._dollyEnd=new ye,this._dollyDelta=new ye,this._dollyDirection=new D,this._mouse=new ye,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Nb.bind(this),this._onPointerDown=Ub.bind(this),this._onPointerUp=Ob.bind(this),this._onContextMenu=Gb.bind(this),this._onMouseWheel=Bb.bind(this),this._onKeyDown=zb.bind(this),this._onTouchStart=Hb.bind(this),this._onTouchMove=Vb.bind(this),this._onMouseDown=Fb.bind(this),this._onMouseMove=kb.bind(this),this._interceptControlDown=Wb.bind(this),this._interceptControlUp=$b.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xp),this.update(),this.state=Et.NONE}update(e=null){let t=this.object.position;Xt.copy(t).sub(this.target),Xt.applyQuaternion(this._quat),this._spherical.setFromVector3(Xt),this.autoRotate&&this.state===Et.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=mn:n>Math.PI&&(n-=mn),s<-Math.PI?s+=mn:s>Math.PI&&(s-=mn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Xt.setFromSpherical(this._spherical),Xt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Xt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Xt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let h=new D(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Xt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ja.origin.copy(this.object.position),Ja.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ja.direction))<Db?this.object.lookAt(this.target):(bp.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ja.intersectPlane(bp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>hu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hu||this._lastTargetPosition.distanceToSquared(this.target)>hu?(this.dispatchEvent(xp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?mn/60*this.autoRotateSpeed*e:mn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Xt.setFromMatrixColumn(t,0),Xt.multiplyScalar(-e),this._panOffset.add(Xt)}_panUp(e,t){this.screenSpacePanning===!0?Xt.setFromMatrixColumn(t,1):(Xt.setFromMatrixColumn(t,0),Xt.crossVectors(this.object.up,Xt)),Xt.multiplyScalar(e),this._panOffset.add(Xt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xt.copy(s).sub(this.target);let r=Xt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-mn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(mn*this._rotateDelta.x/t.clientHeight),this._rotateUp(mn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ye,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Ub(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Nb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ob(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mp),this.state=Et.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Fb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case os.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Et.DOLLY;break;case os.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}break;case os.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Et.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Et.PAN}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(uu)}function kb(i){switch(this.state){case Et.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Et.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Et.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Bb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Et.NONE||(i.preventDefault(),this.dispatchEvent(uu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mp))}function zb(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Hb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case as.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Et.TOUCH_ROTATE;break;case as.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Et.TOUCH_PAN;break;default:this.state=Et.NONE}break;case 2:switch(this.touches.TWO){case as.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Et.TOUCH_DOLLY_PAN;break;case as.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Et.TOUCH_DOLLY_ROTATE;break;default:this.state=Et.NONE}break;default:this.state=Et.NONE}this.state!==Et.NONE&&this.dispatchEvent(uu)}function Vb(i){switch(this._trackPointer(i),this.state){case Et.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Et.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Et.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Et.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Et.NONE}}function Gb(i){this.enabled!==!1&&i.preventDefault()}function Wb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $b(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xb=`
.md-ov{position:fixed;inset:0;z-index:60;background:rgba(10,10,10,.35);display:flex;justify-content:center;align-items:flex-end;font:15px/1.45 "Plus Jakarta Sans",system-ui,-apple-system,sans-serif;color:#121212}
.md-ov[hidden]{display:none}
.md-sh{background:#F6F5F1;width:100%;max-width:560px;height:min(94vh,94dvh);border-radius:22px 22px 0 0;display:flex;flex-direction:column;box-shadow:0 -10px 40px rgba(0,0,0,.25)}
@media(min-width:760px){.md-ov{align-items:center}.md-sh{border-radius:22px;height:min(88vh,860px)}}
.md-hd{display:flex;align-items:center;gap:8px;padding:14px 14px 10px;border-bottom:1px solid #E4E2DC}
.md-hd h2{margin:0;font-size:20px;font-weight:800;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.md-ib{width:44px;height:44px;border-radius:12px;border:0;background:none;display:grid;place-items:center;font-size:22px;color:#121212;cursor:pointer;flex:none}
.md-bd{flex:1;overflow:auto;padding:6px 16px calc(24px + env(safe-area-inset-bottom));-webkit-overflow-scrolling:touch}
.md-sec{display:flex;justify-content:space-between;align-items:baseline;margin:18px 0 4px}
.md-sec h3{margin:0;font-size:14px;font-weight:800}
.md-sec span{font-size:12.5px;font-weight:600;color:#55534F}
.md-row{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #E4E2DC}
.md-row:first-of-type{border-top:0}
.md-op{flex:1;min-width:0;border:0;background:none;text-align:left;padding:4px 0;cursor:pointer;color:inherit;font:inherit}
.md-t{font-size:15px;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.md-t.done{text-decoration:line-through;color:#6B6A66}
.md-m{font-size:12.5px;font-weight:600;color:#55534F;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.md-h{width:46px;flex:none;font-size:13px;font-weight:800;color:#55534F}
.md-ck{width:40px;height:40px;border-radius:50%;border:2px solid #C9C6BE;background:#fff;display:grid;place-items:center;flex:none;cursor:pointer;color:#fff;padding:0}
.md-ck.on{background:#1B7F52;border-color:#1B7F52}
.md-ck svg{width:18px;height:18px}
.md-tag{display:inline-block;font-size:11.5px;font-weight:800;padding:2px 8px;border-radius:999px;background:#E8EEFF;color:#2443B8;margin-left:4px;vertical-align:1px}
.md-tag.ok{background:#E3F2EA;color:#1B7F52}.md-tag.la{background:#FBE3DF;color:#C8372A}.md-tag.wa{background:#FFF1CC;color:#7A4D00}
.md-chips{display:flex;gap:6px;flex-wrap:wrap;margin:8px 0}
.md-chip{border:1px solid #E4E2DC;background:#fff;border-radius:999px;padding:7px 12px;font-size:13px;font-weight:700;min-height:38px;cursor:pointer;color:#121212;font-family:inherit}
.md-chip.on{background:#121212;color:#F6F5F1;border-color:#121212}
.md-chip b{font-weight:800;margin-left:4px;color:#2F5BFF}.md-chip.on b{color:#9db0ff}
.md-add{display:flex;gap:8px;margin:12px 0 4px}
.md-in,.md-ta{width:100%;font:inherit;font-size:16px;padding:12px 14px;border-radius:14px;border:1px solid #E4E2DC;background:#fff;color:#121212;box-sizing:border-box}
.md-ta{min-height:96px;resize:vertical}
.md-btn{border:0;border-radius:14px;background:#121212;color:#F6F5F1;font:inherit;font-weight:800;padding:0 16px;min-height:48px;cursor:pointer;white-space:nowrap}
.md-btn.ac{background:#2F5BFF;color:#fff}.md-btn.ok{background:#1B7F52;color:#fff}.md-btn.gh{background:#fff;color:#121212;border:1px solid #E4E2DC}
.md-btn:disabled{opacity:.5}
.md-tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;background:#ECEAE4;border-radius:14px;padding:4px;margin:14px 0 10px}
.md-tabs button{border:0;border-radius:11px;background:none;min-height:40px;font:inherit;font-weight:800;font-size:14px;color:#55534F;cursor:pointer}
.md-tabs button.on{background:#fff;color:#121212;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.md-meta{font-size:13px;font-weight:600;color:#55534F;margin-top:4px}
.md-big{font-size:22px;font-weight:800;line-height:1.2;margin:14px 0 0}
.md-desc{white-space:pre-wrap;font-size:14px;color:#3A3936;background:#fff;border:1px solid #E4E2DC;border-radius:14px;padding:10px 12px;margin-top:10px;max-height:160px;overflow:auto}
.md-tl{list-style:none;margin:6px 0 0;padding:0 0 0 14px;border-left:2px solid #E4E2DC}
.md-tl li{position:relative;padding:0 0 12px 10px;font-size:14px}
.md-tl li:before{content:"";position:absolute;left:-20px;top:5px;width:10px;height:10px;border-radius:50%;background:#2F5BFF}
.md-tl li.f:before{background:#1B7F52}.md-tl li.n:before{background:#A86A00}
.md-tl small{display:block;font-size:12px;color:#6B6A66;font-weight:600}
.md-empty{padding:14px 0;color:#55534F;font-size:14px}
.md-grp{font-size:12px;font-weight:800;color:#6B6A66;margin:10px 0 0;text-transform:uppercase;letter-spacing:.04em}
.md-toast{position:fixed;left:50%;top:calc(14px + env(safe-area-inset-top));transform:translateX(-50%);background:#121212;color:#F6F5F1;padding:10px 16px;border-radius:999px;font-weight:700;font-size:14px;z-index:70;pointer-events:none}
.md-err{color:#C8372A;font-size:13px;font-weight:700;margin-top:6px}
.md-ov :focus-visible{outline:3px solid #2F5BFF;outline-offset:2px}
`,Qa='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',Ye=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Ep=i=>{let e=new Date(i);return e.setMinutes(e.getMinutes()-e.getTimezoneOffset()),e.toISOString().slice(0,10)},mo=()=>Ep(new Date),qb=(i,e)=>{let t=new Date(i+"T12:00:00");return t.setDate(t.getDate()+e),Ep(t)},du=i=>new Date(i).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),ec=i=>String(i||"").replace(/^[⏱✅💸]\s*/u,"");function Sp(i){let e=Math.round((Date.now()-new Date(i))/6e4);if(e<1)return"agora";if(e<60)return`h\xE1 ${e} min`;let t=Math.round(e/60);if(t<24)return`h\xE1 ${t} h`;let n=Math.round(t/24);return n===1?"ontem":`h\xE1 ${n} dias`}function wp(i){if(!i)return"sem prazo";let e=Math.round((new Date(i+"T12:00:00")-new Date(mo()+"T12:00:00"))/864e5);return e<-1?`atrasada h\xE1 ${-e} dias`:e===-1?"venceu ontem":e===0?"vence hoje":e===1?"vence amanh\xE3":`vence ${i.slice(8)}/${i.slice(5,7)}`}var jb={atrasado:"la",chegando:"wa",no_prazo:"ok"};function Tp(i,e={}){if(!document.getElementById("md-css")){let P=document.createElement("style");P.id="md-css",P.textContent=Xb,document.head.appendChild(P)}let t=document.createElement("div");t.className="md-ov",t.hidden=!0,t.innerHTML='<div class="md-sh" role="dialog" aria-modal="true" aria-labelledby="md-tt"><div class="md-hd" id="md-hd"></div><div class="md-bd" id="md-bd"></div></div>',document.body.appendChild(t);let n=t.querySelector("#md-hd"),s=t.querySelector("#md-bd");t.addEventListener("click",P=>{P.target===t&&w()}),document.addEventListener("keydown",P=>{!t.hidden&&P.key==="Escape"&&b()}),["keydown","keyup","keypress","pointerdown","touchstart","wheel"].forEach(P=>t.addEventListener(P,k=>k.stopPropagation(),{passive:!0}));let r={dia:mo(),ev:[],reg:{},itens:[],tarefas:[],feitas:[],bots:[],esc:[],stack:[],aba:"aconteceu",para:void 0,userId:null},o=P=>r.bots.find(k=>k.id===P),a=P=>P?o(P)?.nome||"Setor":"Voc\xEA",c=P=>P?o(P)?.emoji||"\u{1F916}":"\u{1F64B}",h=(P,k)=>r.tarefas.find(H=>H.origem===P&&H.origem_id===k);function u(P){let k=document.createElement("div");k.className="md-toast",k.textContent=P,document.body.appendChild(k),setTimeout(()=>k.remove(),1700)}function d(){let P={},k=[];for(let H of r.bots){let ne=H.escritorio_id+"|"+H.nome;P[ne]||(P[ne]=1,k.push(H))}return k}let p=P=>{let k=o(P);return k?r.bots.filter(H=>H.escritorio_id===k.escritorio_id&&H.nome===k.nome).map(H=>H.id):[P]};async function f(){let P=new Date(r.dia+"T00:00:00"),k=new Date(r.dia+"T00:00:00");k.setDate(k.getDate()+1);let H=new Date;H.setDate(H.getDate()-7);let[ne,W,he,te,ge,Se,Ze]=await Promise.all([i.auth.getUser(),i.from("agenda_eventos").select("id,calendario,titulo,descricao,inicio,fim,dia_inteiro,recorrente,local").gte("inicio",P.toISOString()).lt("inicio",k.toISOString()).order("inicio"),i.from("itens_situacao").select("id,bot_id,titulo,prazo,xp,situacao,status,escritorio_id").eq("ativo",!0).neq("status","fechado").in("situacao",["atrasado","chegando","no_prazo"]),i.from("tarefas").select("id,titulo,origem,origem_id,setor_id,status,prazo,xp,criado_em,atualizado_em,feito_em").eq("status","aberta").order("atualizado_em",{ascending:!1}),i.from("tarefas").select("id,titulo,origem,origem_id,setor_id,status,feito_em,atualizado_em").eq("status","feita").gte("feito_em",H.toISOString()).order("feito_em",{ascending:!1}).limit(30),i.from("bots").select("id,nome,emoji,tipo,sala,escritorio_id,missao").eq("ativo",!0).order("nome"),i.from("escritorios").select("id,nome,ordem").order("ordem")]);for(let be of[W,he,te,ge,Se])if(be.error)throw be.error;let Q=await i.from("pendencia_marcas").select("item_id"),oe=new Set((Q.data||[]).map(be=>be.item_id));r.userId=ne.data?.user?.id||null,r.ev=W.data,r.itens=he.data.filter(be=>!oe.has(be.id)),r.tarefas=te.data,r.feitas=ge.data,r.bots=Se.data,r.esc=Ze.data||[],r.reg={},r.ev.length&&((await i.from("agenda_registros").select("evento_id,feito,relato").in("evento_id",r.ev.map(fe=>fe.id))).data||[]).forEach(fe=>{r.reg[fe.evento_id]=fe}),e.onChange?.(x())}function x(){let P=mo();return{agenda:r.dia===P?r.ev.filter(H=>!r.reg[H.id]?.feito).length:0,tarefas:r.tarefas.length,notion:r.itens.filter(H=>H.prazo&&H.prazo<=P).length}}function y(P,{back:k=!1,sub:H=""}={}){n.innerHTML=`${k?'<button class="md-ib" data-md="voltar" aria-label="Voltar">\u2039</button>':""}<h2 id="md-tt">${Ye(P)}${H?`<div class="md-m" style="font-size:12.5px">${Ye(H)}</div>`:""}</h2><button class="md-ib" data-md="fechar" aria-label="Fechar">\xD7</button>`}function v(P){let k=r.reg[P.id]||{},H=h("agenda",P.id),ne=(H?`<span class="md-tag">\u2192 ${Ye(a(H.setor_id))}</span>`:"")+(k.relato?'<span class="md-tag wa">anotado</span>':"");return`<div class="md-row"><button class="md-ck ${k.feito?"on":""}" data-md="ckev" data-id="${Ye(P.id)}" aria-pressed="${!!k.feito}" aria-label="Aconteceu: ${Ye(ec(P.titulo))}">${Qa}</button>
      <div class="md-h">${P.dia_inteiro?"dia":Ye(du(P.inicio))}</div>
      <button class="md-op" data-md="abrir" data-k="ev" data-id="${Ye(P.id)}"><div class="md-t ${k.feito?"done":""}">${Ye(ec(P.titulo))}${ne}</div><div class="md-m">${/prosperi/i.test(P.calendario)?"Agenda da escola":"Sua agenda"}${P.local?" \xB7 "+Ye(P.local):""}</div></button></div>`}function m(P){let k=o(P.bot_id),H=h("notion",P.id);return`<div class="md-row"><button class="md-ck" data-md="ckit" data-id="${Ye(P.id)}" aria-label="Feito: ${Ye(P.titulo)}">${Qa}</button>
      <button class="md-op" data-md="abrir" data-k="it" data-id="${Ye(P.id)}"><div class="md-t">${Ye(P.titulo||"Sem t\xEDtulo")}${H?`<span class="md-tag">\u2192 ${Ye(a(H.setor_id))}</span>`:""}</div><div class="md-m"><span class="md-tag ${jb[P.situacao]||"ok"}" style="margin:0 4px 0 0">${Ye(wp(P.prazo))}</span>${Ye(k?k.emoji+" "+k.nome:"Notion")}${P.status==="respondido"?" \xB7 em andamento":""}</div></button></div>`}function A(P,k=!1){return`<div class="md-row"><button class="md-ck ${k?"on":""}" data-md="cktf" data-id="${P.id}" ${k?"disabled":""} aria-label="Resolvida: ${Ye(P.titulo)}">${Qa}</button>
      <button class="md-op" data-md="abrir" data-k="tf" data-id="${P.id}"><div class="md-t ${k?"done":""}">${Ye(P.titulo)}</div><div class="md-m">${Ye(c(P.setor_id)+" "+a(P.setor_id))} \xB7 ${k?"resolvida "+Sp(P.feito_em):"mexida "+Sp(P.atualizado_em)}${P.origem==="agenda"?" \xB7 da agenda":P.origem==="notion"?" \xB7 do Notion":""}</div></button></div>`}function R(){let P=mo(),k=r.dia===P,H=new Date(r.dia+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"});y("Meu dia",{sub:H.charAt(0).toUpperCase()+H.slice(1)});let ne=r.itens.filter(te=>k?te.prazo&&te.prazo<=P:te.prazo===r.dia).sort((te,ge)=>String(te.prazo).localeCompare(String(ge.prazo))),W={};r.tarefas.forEach(te=>{let ge=te.setor_id?o(te.setor_id)?.escritorio_id+"|"+a(te.setor_id):"voce";(W[ge]=W[ge]||{id:te.setor_id,n:0}).n++});let he=r.ev.filter(te=>r.reg[te.id]?.feito).length;s.innerHTML=`
      <div class="md-chips" style="justify-content:space-between;align-items:center"><button class="md-chip" data-md="dia" data-n="-1" aria-label="Dia anterior">\u2039 Ontem</button>${k?"":'<button class="md-chip" data-md="dia" data-n="0">Hoje</button>'}<button class="md-chip" data-md="dia" data-n="1" aria-label="Pr\xF3ximo dia">Amanh\xE3 \u203A</button></div>
      <form class="md-add" data-md="novo"><label style="flex:1"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Nova tarefa</span><input class="md-in" name="t" maxlength="300" placeholder="Anotar algo r\xE1pido (ex.: ma\xE7aneta do 6\xBA ano)" autocomplete="off"></label><button class="md-btn ac" type="submit">Anotar</button></form>
      <div class="md-sec"><h3>Agenda</h3><span>${r.ev.length?`${he} de ${r.ev.length} feitos`:""}</span></div>
      ${r.ev.map(v).join("")||'<div class="md-empty">Nada na agenda neste dia.</div>'}
      <div class="md-sec"><h3>${k?"Notion \xB7 vence hoje ou atrasado":"Notion \xB7 vence neste dia"}</h3><span>${ne.length||""}</span></div>
      ${ne.map(m).join("")||'<div class="md-empty">Nada do Notion para este dia.</div>'}
      <div class="md-sec"><h3>Com os setores</h3><span>${r.tarefas.length} abertas</span></div>
      ${Object.keys(W).length?`<div class="md-chips">${Object.values(W).map(te=>`<button class="md-chip" data-md="setor" data-id="${Ye(te.id||"")}">${Ye(c(te.id)+" "+a(te.id))}<b>${te.n}</b></button>`).join("")}</div>`:""}
      ${r.tarefas.slice(0,12).map(te=>A(te)).join("")||'<div class="md-empty">Nada direcionado ainda. Toque num compromisso e use \u201CDirecionar\u201D.</div>'}
      ${r.tarefas.length>12?`<div class="md-empty">E mais ${r.tarefas.length-12}: toque num setor acima.</div>`:""}
      ${r.feitas.length?`<div class="md-sec"><h3>Resolvidas \xB7 voltaram pra voc\xEA</h3><span>\xFAltimos 7 dias</span></div>${r.feitas.slice(0,10).map(te=>A(te,!0)).join("")}`:""}
      <p class="md-m" style="margin-top:22px;white-space:normal">Agenda do Google (sua e da escola) e Notion. Anote na agenda na correria; aqui voc\xEA marca, escreve o que aconteceu e direciona pro setor.</p>`}function M(P){let k=P?p(P):[null],H=r.tarefas.filter(he=>k.includes(he.setor_id)),ne=P?r.itens.filter(he=>k.includes(he.bot_id)):[],W=o(P);y(`${c(P)} ${a(P)}`,{back:!0,sub:W?.missao||(P?"":"Voltou para voc\xEA / sem setor")}),s.innerHTML=`<div class="md-sec"><h3>Direcionadas</h3><span>${H.length}</span></div>${H.map(he=>A(he)).join("")||'<div class="md-empty">Nenhuma tarefa direcionada aqui.</div>'}
      ${ne.length?`<div class="md-sec"><h3>Do Notion</h3><span>${ne.length}</span></div>${ne.map(m).join("")}`:""}
      ${P?`<form class="md-add" data-md="novo" data-para="${Ye(P)}" style="margin-top:18px"><input class="md-in" name="t" maxlength="300" placeholder="Nova tarefa para ${Ye(a(P))}" aria-label="Nova tarefa para ${Ye(a(P))}" autocomplete="off"><button class="md-btn ac" type="submit">Criar</button></form>`:""}`}function B(P){let k=r.esc.length?r.esc:[{id:null,nome:""}],H=d(),ne=`<div class="md-chips"><button class="md-chip ${r.para===null?"on":""}" data-md="para" data-id="">\u{1F64B} Voc\xEA (administrativo)</button></div>`;for(let W of k){let he=H.filter(te=>!W.id||te.escritorio_id===W.id);he.length&&(ne+=`<div class="md-grp">${Ye(W.nome)}</div><div class="md-chips">${he.map(te=>`<button class="md-chip ${r.para===te.id?"on":""}" data-md="para" data-id="${Ye(te.id)}" ${p(P||"").includes(te.id)&&P?'aria-describedby="md-aqui"':""}>${Ye((te.emoji||"\u{1F916}")+" "+te.nome)}${p(P||"").includes(te.id)&&P?" \xB7 aqui":""}</button>`).join("")}</div>`)}return ne}async function I(P,k){let H="",ne="",W="",he=!1,te=null,ge=null,Se=null;if(P==="ev"){if(Se=r.ev.find(Le=>Le.id===k),!Se)return b();H=ec(Se.titulo),ne=(Se.dia_inteiro?"Dia todo":du(Se.inicio)+(Se.fim?"\u2013"+du(Se.fim):""))+" \xB7 "+(/prosperi/i.test(Se.calendario)?"Agenda da escola":"Sua agenda")+(Se.local?" \xB7 "+Se.local:""),W=Se.descricao||"",he=!!r.reg[k]?.feito,te=h("agenda",k)}else if(P==="it"){if(ge=r.itens.find(_t=>_t.id===k),!ge)return b();H=ge.titulo;let Le=o(ge.bot_id);ne=`Notion \xB7 ${wp(ge.prazo)}${Le?" \xB7 "+Le.nome:""}${ge.status==="respondido"?" \xB7 em andamento":""}`,te=h("notion",k)}else{if(te=r.tarefas.find(Le=>Le.id===k)||r.feitas.find(Le=>Le.id===k),te||(te=(await i.from("tarefas").select("*").eq("id",k).maybeSingle()).data),!te)return b();H=te.titulo,he=te.status==="feita",ne=`${c(te.setor_id)} Com ${a(te.setor_id)}${te.origem==="agenda"?" \xB7 veio da agenda":te.origem==="notion"?" \xB7 veio do Notion":""}`}let Ze=[];te&&(Ze=(await i.from("tarefa_passos").select("tipo,de_setor,para_setor,texto,criado_em").eq("tarefa_id",te.id).order("criado_em")).data||[]),y(P==="ev"?"Compromisso":P==="it"?"Tarefa do Notion":"Tarefa",{back:!0});let Q=P==="ev"&&r.reg[k]?.relato||"",oe=te?`<div class="md-sec"><h3>Caminho</h3><span>${te.status==="feita"?"resolvida":"com "+Ye(a(te.setor_id))}</span></div><ul class="md-tl">${Ze.map(Le=>{let _t=Le.tipo==="feita"?"f":Le.tipo==="nota"?"n":"",Ge=Le.tipo==="nota"?`Nota em ${Ye(a(Le.de_setor))}`:Le.tipo==="feita"?`Resolvida${Le.de_setor?" por "+Ye(a(Le.de_setor)):""}`:Le.tipo==="criada"?"Anotada":`${Le.tipo==="reaberta"?"Reaberta \u2192 ":"\u2192 "}${Ye(a(Le.para_setor))}`;return`<li class="${_t}"><b>${Ge}</b>${Le.texto?` \xB7 ${Ye(Le.texto)}`:""}<small>${new Date(Le.criado_em).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</small></li>`}).join("")}</ul>`:"",be=P==="tf"?"Anotar":"O que aconteceu",fe=P==="tf"&&r.sug&&r.sug[k],Ce={evento:"\u{1F4C5} Parece um compromisso",check:"\u2705 Parece uma pend\xEAncia de check",briefing:"\u{1F9ED} Pede um briefing e algu\xE9m para tocar"},je=fe?fe.carregando?'<div class="md-desc">\u2728 A IA est\xE1 lendo sua anota\xE7\xE3o\u2026</div>':fe.falhou?"":`<div class="md-desc" style="border:1px solid var(--ac,#3b82f6)"><b>${Ce[fe.tipo]||""}</b>${fe.motivo?" \xB7 "+Ye(fe.motivo):""}<div style="margin-top:6px">${Ye(fe.resumo||"")}</div>${fe.quando?`<div class="md-m" style="margin-top:6px">Quando: ${Ye(fe.quando)}${fe.hora?" "+Ye(fe.hora):""}</div>`:""}${fe.para?`<div style="display:flex;gap:8px;margin-top:10px"><button class="md-btn ok" style="flex:1" data-md="aprovarsug" data-id="${Ye(k)}">Aprovar: mandar para ${Ye(fe.para_nome||a(fe.para))}</button><button class="md-btn gh" data-md="ignorarsug" data-id="${Ye(k)}">Ignorar</button></div>`:'<div class="md-m" style="margin-top:6px">Sem respons\xE1vel sugerido. Escolha abaixo em Direcionar.</div>'}</div>`:"";s.innerHTML=`<div class="md-big">${Ye(H)}</div><div class="md-meta">${Ye(ne)}</div>${je}${W?`<div class="md-desc">${Ye(W.slice(0,1500))}</div>`:""}
      <div style="display:flex;gap:8px;margin-top:14px">${he?`<button class="md-btn gh" style="flex:1" data-md="desfazer" data-k="${P}" data-id="${Ye(k)}">${P==="tf"?"Reabrir":"Desmarcar"}</button>`:`<button class="md-btn ok" style="flex:1" data-md="feito" data-k="${P}" data-id="${Ye(k)}">${Qa.replace("<svg",'<svg width="18" height="18" style="vertical-align:-3px;margin-right:6px"')}${P==="ev"?"Aconteceu / feito":"Resolvido"}</button>`}</div>
      <div class="md-tabs" role="tablist"><button role="tab" aria-selected="${r.aba==="aconteceu"}" class="${r.aba==="aconteceu"?"on":""}" data-md="aba" data-a="aconteceu">${be}</button><button role="tab" aria-selected="${r.aba==="direcionar"}" class="${r.aba==="direcionar"?"on":""}" data-md="aba" data-a="direcionar">Direcionar</button></div>
      ${r.aba==="aconteceu"?`<form data-md="salvarnota" data-k="${P}" data-id="${Ye(k)}"><label class="md-m" style="display:block;margin-bottom:6px" for="md-nota">${P==="ev"?"Como foi, o que ficou decidido":P==="it"?"Sua resposta (vai para o Notion)":"Nota para o caminho desta tarefa"}</label><textarea class="md-ta" id="md-nota" name="n" maxlength="4000">${Ye(Q)}</textarea><button class="md-btn" style="width:100%;margin-top:8px" type="submit">Salvar</button></form>`:`<div class="md-m" style="margin-bottom:4px">Para quem vai${te?` \xB7 hoje est\xE1 com ${Ye(a(te.setor_id))}`:""}</div>${B(te?.setor_id)}
           <form data-md="enviar" data-k="${P}" data-id="${Ye(k)}"><label class="md-m" style="display:block;margin:10px 0 6px" for="md-instr">Instru\xE7\xE3o (opcional)</label><textarea class="md-ta" id="md-instr" name="i" maxlength="4000" placeholder="Ex.: comprar ma\xE7aneta tubular cromada, mandar foto do modelo"></textarea><button class="md-btn ac" style="width:100%;margin-top:8px" type="submit">Direcionar${r.para!==void 0?" para "+Ye(a(r.para)):""}</button><div class="md-err" id="md-err"></div></form>`}
      ${oe}`}async function U(){let P=r.stack[r.stack.length-1]||{v:"lista"};try{P.v==="lista"?R():P.v==="setor"?M(P.id):await I(P.k,P.id)}catch(k){s.innerHTML=`<div class="md-err">N\xE3o consegui mostrar: ${Ye(k.message||k)}</div>`}}function F(P){r.stack.push(P),r.aba="aconteceu",r.para=void 0,U(),s.scrollTop=0}function b(){r.stack.length?(r.stack.pop(),r.para=void 0,U()):w()}function w(){t.hidden=!0,r.stack=[],e.onClose?.()}async function N(){try{await f()}catch{u("Sem conex\xE3o agora")}U()}async function Y(P,k){let H=await i.rpc(P,k);if(H.error)throw H.error;return H.data?.xp_total!=null&&e.onXP?.(H.data.xp_total),H.data}t.addEventListener("click",async P=>{let k=P.target.closest("[data-md]");if(!k||k.tagName==="FORM")return;let H=k.dataset.md,ne=k.dataset.id;try{if(H==="fechar")w();else if(H==="voltar")b();else if(H==="dia"){let W=+k.dataset.n;r.dia=W===0?mo():qb(r.dia,W),s.innerHTML='<div class="md-empty">Carregando\u2026</div>',await N()}else if(H==="abrir")F({v:"det",k:k.dataset.k,id:ne});else if(H==="setor")F({v:"setor",id:ne||null});else if(H==="aba")r.aba=k.dataset.a,U();else if(H==="ignorarsug")delete r.sug[ne],U();else if(H==="aprovarsug"){let W=r.sug?.[ne];W?.para&&(await Y("tarefa_direcionar",{p_tarefa:ne,p_para:W.para,p_texto:W.resumo||null}),delete r.sug[ne],u("Foi para "+a(W.para)),await f(),U())}else if(H==="para")r.para=ne||null,U();else if(H==="ckev"){let W=!r.reg[ne]?.feito;k.classList.toggle("on",W),await Y("agenda_registrar",{p_evento:ne,p_feito:W}),r.reg[ne]={...r.reg[ne]||{},feito:W},W&&u("Feito"),U(),e.onChange?.(x())}else if(H==="ckit"){k.classList.add("on");let W=h("notion",ne);W?await Y("tarefa_concluir",{p_tarefa:W.id,p_texto:null}):await Y("campus_confirmar_item",{p_item:ne,p_obs:"confirmado no Meu dia"}),u("Feito \xB7 foi pro Notion"),await N()}else if(H==="cktf")k.classList.add("on"),await Y("tarefa_concluir",{p_tarefa:ne,p_texto:null}),u("Resolvida"),await N();else if(H==="feito"){k.disabled=!0;let W=k.dataset.k;if(W==="ev")await Y("agenda_registrar",{p_evento:ne,p_feito:!0});else if(W==="it"){let he=h("notion",ne);he?await Y("tarefa_concluir",{p_tarefa:he.id,p_texto:null}):await Y("campus_confirmar_item",{p_item:ne,p_obs:"confirmado no Meu dia"})}else await Y("tarefa_concluir",{p_tarefa:ne,p_texto:null});u(W==="ev"?"Feito":"Resolvida"),await f(),W==="it"&&r.stack.pop(),U()}else if(H==="desfazer"){if(k.dataset.k==="ev")await Y("agenda_registrar",{p_evento:ne,p_feito:!1});else{let he=r.feitas.find(te=>te.id===ne);await Y("tarefa_direcionar",{p_tarefa:ne,p_para:he?.setor_id??null,p_texto:"reaberta"})}await N()}}catch(W){u("N\xE3o salvou: "+(W.message||W)),await N()}}),t.addEventListener("submit",async P=>{P.preventDefault();let k=P.target,H=k.dataset.md,ne=k.dataset.id,W=k.dataset.k,he=k.querySelector("[type=submit]");he&&(he.disabled=!0);try{if(H==="novo"){let te=k.t.value.trim();if(!te){he.disabled=!1;return}let ge=await Y("tarefa_criar",{p_titulo:te,p_para:k.dataset.para||null,p_texto:null,p_origem:"app",p_origem_id:null,p_prazo:r.dia});k.dataset.para||(r.sug=r.sug||{},r.sug[ge.id]={carregando:!0},i.functions.invoke("captura-triagem",{body:{texto:te}}).then(Se=>{r.sug[ge.id]=Se.error||!Se.data||Se.data.erro?{falhou:!0}:Se.data,U()}).catch(()=>{r.sug[ge.id]={falhou:!0},U()})),await f(),u(k.dataset.para?"Criada para "+a(k.dataset.para):"Anotada \xB7 a IA est\xE1 sugerindo o que fazer"),k.dataset.para||(r.stack.push({v:"det",k:"tf",id:ge.id}),r.aba="direcionar",r.para=void 0),U()}else if(H==="salvarnota"){let te=k.n.value.trim();if(W==="ev")await Y("agenda_registrar",{p_evento:ne,p_feito:null,p_relato:te});else if(te)if(W==="it"){let ge=await i.from("respostas").insert({user_id:r.userId,item_id:ne,resposta:"texto",extra:te});if(ge.error)throw ge.error}else await Y("tarefa_nota",{p_tarefa:ne,p_texto:te});else{he.disabled=!1;return}u(W==="it"?"Salvo \xB7 vai para o Notion":"Salvo"),await f(),U()}else if(H==="enviar"){if(r.para===void 0){k.querySelector("#md-err").textContent="Escolha para quem vai.",he.disabled=!1;return}let te=k.i.value.trim()||null;if(W==="tf")await Y("tarefa_direcionar",{p_tarefa:ne,p_para:r.para,p_texto:te});else{let ge=W==="ev"?r.ev.find(Ze=>Ze.id===ne):r.itens.find(Ze=>Ze.id===ne),Se=await Y("tarefa_criar",{p_titulo:ec(ge?.titulo)||"Sem t\xEDtulo",p_para:r.para,p_texto:te,p_origem:W==="ev"?"agenda":"notion",p_origem_id:ne,p_prazo:W==="it"?ge?.prazo||null:r.dia})}u(r.para?"Foi para "+a(r.para):"Voltou para voc\xEA"),await f(),r.aba="aconteceu",r.para=void 0,U()}}catch(te){u("N\xE3o salvou: "+(te.message||te)),he&&(he.disabled=!1)}});async function K(P){t.hidden=!1,r.stack=P?[P]:[],r.aba="aconteceu",r.para=void 0,n.innerHTML="",s.innerHTML='<div class="md-empty">Carregando seu dia\u2026</div>',await N(),setTimeout(()=>t.querySelector(".md-ib")?.focus(),50)}return{abrir:()=>K(null),abrirSetor:P=>K({v:"setor",id:P}),abrirTarefa:P=>K({v:"det",k:"tf",id:P}),atualizar:async()=>{try{await f()}catch{}return x()},tarefasDo:P=>r.tarefas.filter(k=>P.includes(k.setor_id)),get aberto(){return!t.hidden}}}{let y=function(l,g,_,T,L,z,J,j,pe={}){let O=new We(x,typeof L=="string"?f(L):L);return O.scale.set(g,_,T),O.position.set(z,J+_/2,j),O.castShadow=pe.cast!==!1,O.receiveShadow=!0,pe.ry&&(O.rotation.y=pe.ry),l.add(O),O},v=function(l,g,_,T,L,z,J,j,pe=12){let O=new We(new is(g,_,T,pe),typeof L=="string"?f(L):L);return O.position.set(z,J+T/2,j),O.castShadow=!0,O.receiveShadow=!0,l.add(O),O},m=function(l,g,_,T,L,z,J,j=0){let pe=new We(new Ln(g,_),typeof T=="string"?f(T):T);return pe.rotation.x=-Math.PI/2,pe.rotation.z=j,pe.position.set(L,z,J),pe.receiveShadow=!0,l.add(pe),pe},A=function(l,{w:g=1024,h:_=256,bg:T=null,fg:L="#fff",font:z="800 150px Plus Jakarta Sans, sans-serif"}={}){let J=document.createElement("canvas");J.width=g,J.height=_;let j=J.getContext("2d");T&&(j.fillStyle=T,j.fillRect(0,0,g,_)),j.fillStyle=L,j.font=z;let pe=j.measureText(l).width;pe>g*.9&&(j.font=z.replace(/\d+px/,de=>Math.floor(parseInt(de)*g*.9/pe)+"px")),j.textAlign="center",j.textBaseline="middle",j.fillText(l,g/2,_/2+6);let O=new Or(J);return O.colorSpace=Qt,O.anisotropy=4,O},F=function(l,g,{w:_=1024,h:T=160,bg:L=null}={}){let z=document.createElement("canvas");z.width=_,z.height=T;let J=z.getContext("2d"),j=new Or(z);j.colorSpace=Qt,j.anisotropy=4;let pe=()=>{J.clearRect(0,0,_,T),L&&(J.fillStyle=L,J.fillRect(0,0,_,T));let O=g!==null&&B.complete&&B.naturalWidth,de=O?T*.8*B.naturalWidth/B.naturalHeight:0,ze=T*.62;J.font=`800 ${ze}px Plus Jakarta Sans, sans-serif`;let De=J.measureText(l).width,ve=_*.92-de-(O?T*.15:0);De>ve&&(ze*=ve/De,J.font=`800 ${ze}px Plus Jakarta Sans, sans-serif`,De=J.measureText(l).width);let qe=(_-(De+de+(O?T*.15:0)))/2;O&&(J.drawImage(B,qe,T*.1,de,T*.8),qe+=de+T*.15),J.textBaseline="middle";let Ke=0;for(let Yt of l)J.fillStyle=Yt===" "||Yt==="\xB7"?"#334155":M[Ke++%5],J.fillText(Yt,qe,T/2+4),qe+=J.measureText(Yt).width;j.needsUpdate=!0};return pe(),U.push(pe),j},P=function(l,g,_,T,L){let z=new At;return y(z,4.2,.8,1.9,L,0,.35,0),y(z,2.4,.7,1.7,"#1e293b",-.2,1.12,0),[-1.3,1.3].forEach(J=>[-.95,.95].forEach(j=>{let pe=v(z,.36,.36,.25,"#111",J,.02,j,10);pe.rotation.x=Math.PI/2,pe.position.y=.36})),z.position.set(g,0,_),z.rotation.y=T,l.add(z),z},ne=function(l,g,_=1){let T=new At;v(T,.18*_,.26*_,2.2*_,"#8b5a2b",0,0,0,7);let L=new We(new _i(1.6*_,0),f(H[Math.floor(Math.abs(l*7+g*3))%4],{flatShading:!0}));L.position.y=3.2*_,L.castShadow=!0,T.add(L),T.position.set(l,0,g),b.add(T)},it=function(l,g,_,T,L,z){let J=new At;J.position.set(_,0,T),J.rotation.y=L,l.add(J);let j=y(J,1.6,.06,.8,"#f5f5f4",0,.74,0);y(J,.06,.74,.7,"#9ca3af",-.74,0,0),y(J,.06,.74,.7,"#9ca3af",.74,0,0),y(J,.9,.5,.05,"#111827",0,.82,-.25);let pe=y(J,.84,.44,.01,f("#38bdf8",{emissive:"#0ea5e9",emissiveIntensity:.5}),0,.85,-.22,{cast:!1});y(J,.4,.04,.15,"#d1d5db",0,.8,.05);let O=new At;O.position.set(0,0,.85),J.add(O),y(O,.5,.08,.5,"#334155",0,.42,0),y(O,.5,.55,.08,"#334155",0,.5,.24),v(O,.04,.04,.42,"#64748b",0,0,0,6);let de=_+Math.sin(L)*.85,ze=T+Math.cos(L)*.85,De={id:Ge.length,f:g,x:de,z:ze,ry:L+Math.PI,room:z,who:null,scr:pe};return Ge.push(De),j.userData.seat=De,R.push(j),De},st=function(l,g,_,T,L,z,J="#475569"){let j=new At;j.position.set(_,0,T),j.rotation.y=L,l.add(j),y(j,.5,.08,.5,J,0,.42,0),y(j,.5,.5,.08,J,0,.5,-.24),[-.2,.2].forEach(O=>[-.2,.2].forEach(de=>y(j,.05,.42,.05,"#334155",O,0,de)));let pe={id:Ge.length,f:g,x:_,z:T,ry:L,room:z,who:null};return Ge.push(pe),pe},He=function(l,g,_,T,L){let z=new At;z.position.set(g,0,_),z.rotation.y=T,l.add(z),y(z,2.2,.45,.9,L,0,0,0),y(z,2.2,.55,.25,L,0,.45,-.33),y(z,.25,.3,.9,L,-1,.45,0),y(z,.25,.3,.9,L,1,.45,0)},ut=function(l,g,_,T=1){v(l,.28*T,.22*T,.5*T,"#f5f5f4",g,0,_,8);let L=new We(new _i(.55*T,0),f("#22c55e",{flatShading:!0}));L.position.set(g,.95*T,_),L.castShadow=!0,l.add(L)},$e=function(l,g,_){let L=_.s<0?Q+1.6:2.6,z=_.s<0?-2.6:oe-1.6,J=(_.x0+_.x1)/2,j=(L+z)/2,pe=_.x1-_.x0;if(_.t==="desks"){for(let O=_.x0+2.2;O<=_.x1-1.8;O+=2.6)if(!(Math.abs(O-J)<1.4))for(let de=L+.6;de<=z-1.2;de+=2.8)it(l,g,O,de,0,_.k);ut(l,_.x0+.7,_.s<0?Q+.7:oe-.7),ut(l,_.x1-.7,_.s<0?Q+.7:oe-.7)}if(_.t==="dir"){let O=it(l,g,J-4,j-1,0,_.k);O.kaio=!0,it(l,g,J+3,j-1,0,_.k),He(l,J,j+3.2,Math.PI,"#78350f"),y(l,1.6,.4,.8,"#d6d3d1",J,0,j+1.8),y(l,6,2.2,.4,"#7c5a3a",J,0,Q+.4),ut(l,_.x0+.8,Q+.8,1.3),ut(l,_.x1-.8,Q+.8,1.3)}if(_.t==="meet"){let O=Math.min(pe-4,9);y(l,O,.08,2,"#f5f5f4",J,.74,j),y(l,O-.6,.74,.3,"#9ca3af",J,0,j);for(let de=J-O/2+.7;de<=J+O/2-.6;de+=1.2)st(l,g,de,j-1.4,0,_.k),st(l,g,de,j+1.4,Math.PI,_.k);y(l,4,2,.1,f("#0f172a",{emissive:"#1e3a8a",emissiveIntensity:.3}),J,1,_.s<0?Q+.3:oe-.3)}if(_.t==="cafe"){y(l,8,1.05,.9,"#78350f",J,0,Q+1),y(l,8,.06,1,"#f5f5f4",J,1.05,Q+1);for(let O=_.x0+3;O<_.x1-1.5;O+=3.2)for(let de=L+3;de<z;de+=3)v(l,.6,.6,.06,"#f5f5f4",O,.74,de,16),v(l,.06,.06,.74,"#57534e",O,0,de,6),st(l,g,O-.9,de,Math.PI/2,_.k,"#f59e0b"),st(l,g,O+.9,de,-Math.PI/2,_.k,"#f59e0b")}if(_.t==="kitchen"){y(l,pe-3,.95,.8,"#e5e7eb",J-.8,0,Q+1),y(l,pe-3,.06,.9,"#94a3b8",J-.8,.95,Q+1);for(let O=0;O<4;O++)y(l,.5,.03,.5,"#111827",_.x0+1.8+O%2*.8,1.01,Q+.8+Math.floor(O/2)*0);y(l,1.2,2.1,.9,"#f8fafc",_.x1-1.2,0,Q+1),y(l,.05,.9,.05,"#94a3b8",_.x1-1.75,.9,Q+1.5),y(l,3,.9,1.1,"#fde68a",J,0,j-1.7),y(l,3.2,.06,1.25,"#f5f5f4",J,.9,j-1.7),[-.9,.9].forEach(O=>v(l,.25,.25,.06,"#f59e0b",J+O*1.2,.55,j-.5,12)),[-3,3].forEach(O=>it(l,g,J+O,-4.9,0,_.k)),ut(l,_.x0+.8,-3.2,1.1),ut(l,_.x1-.8,-3.2,1.1)}if(_.t==="lib"){for(let O=_.x0+1;O<_.x1-.8;O+=2.1){y(l,1.9,2.4,.5,"#7c5a3a",O+.95,0,Q+.4);for(let de=0;de<4;de++)y(l,1.7,.35,.35,["#ef4444","#3b82f6","#eab308","#22c55e"][de],O+.95,.25+de*.55,Q+.5,{cast:!1})}y(l,4,.08,1.6,"#d6b48a",J,.74,j+1);for(let O=-1;O<=1;O++)st(l,g,J+O*1.3,j,0,_.k),st(l,g,J+O*1.3,j+2,Math.PI,_.k)}if(_.t==="lounge"&&(He(l,J-2.5,j,Math.PI/2,"#0ea5e9"),He(l,J+2.5,j,-Math.PI/2,"#0ea5e9"),y(l,2,.4,1,"#f5f5f4",J,0,j),ut(l,_.x0+.8,j,1.2),ut(l,_.x1-.8,j,1.2),y(l,3,1.7,.1,f("#111827",{emissive:"#334155",emissiveIntensity:.3}),J,.8,_.s<0?Q+.3:oe-.3)),_.t==="bench")for(let O=_.x0+2;O<_.x1-1.5;O+=2.6)it(l,g,O,j-1,0,_.k),it(l,g,O,j+1.6,Math.PI,_.k);if(_.t==="lobby"){let O=new We(new Ln(2.6,2.9),new xn({map:I,transparent:!0}));O.position.set(-2.6,1.9,1.62),l.add(O),y(l,2.8,3.4,.1,"#ffffff",-2.6,0,1.55),y(l,2.8,3.4,.1,"#ffffff",2.6,0,1.55),y(l,2.4,3.4,.1,M[3],2.6,0,1.6,{cast:!1}).scale.set(2.4,.3,.02),y(l,2.4,1.1,1,M[1],-2.4,0,4.5),y(l,2.8,.08,1.2,"#f5f5f4",-2.4,1.1,4.5),He(l,-2.2,9,Math.PI/2,"#0f766e"),He(l,2.2,9,-Math.PI/2,"#0f766e"),ut(l,-3.2,12,1.4),ut(l,3.2,12,1.4)}if(_.t==="ai"){y(l,pe-2,2.6,.2,f("#0b1220",{emissive:"#0891b2",emissiveIntensity:.55}),J,.2,oe-.4);for(let de=_.x0+2.5;de<_.x1-2;de+=3.2)it(l,g,de,j,Math.PI,_.k);let O=new We(new _i(.8,1),f("#22d3ee",{emissive:"#22d3ee",emissiveIntensity:1.2,flatShading:!0}));O.position.set(J,2.2,j-1.5),O.userData.spin=!0,l.add(O)}if(_.t==="deck"){for(let de=_.x0+2;de<_.x1-1;de+=5)ut(l,de,oe-.9,1.5);He(l,J-4,j,0,"#f5f5f4"),He(l,J+3,j,0,"#f5f5f4"),v(l,.06,.06,2.6,"#57534e",J-.5,0,j+1.8,6);let O=new We(new _a(1.8,.7,8),f("#f97316",{flatShading:!0}));O.position.set(J-.5,2.8,j+1.8),O.castShadow=!0,l.add(O);for(let de=_.x0+3;de<_.x1;de+=6)st(l,g,de,j-2,0,_.k,"#f5f5f4")}},Z=function(l){let g=S;g.t+=l;let _=C.userData.rot,T=g.phase==="pousado"?g.t>g.wait-3?Math.min(1,(g.t-(g.wait-3))/3):Math.max(0,1-g.t/3):1;if(_.rotation.y+=l*28*T,C.userData.tr.rotation.z+=l*40*T,g.phase==="pousado"&&g.t>g.wait&&(g.phase="subindo",g.t=0),g.phase==="subindo"&&(C.position.y=g.y0+Math.min(1,g.t/4)**2*22,g.t>4&&(g.phase="voando",g.t=0)),g.phase==="voando"){let z=g.t/16*Math.PI*2,J=60;C.position.set(g.x+Math.sin(z)*J,g.y0+22,g.z+(1-Math.cos(z))*J*.7);let j=Math.cos(z),pe=.7*Math.sin(z);C.rotation.set(0,Math.atan2(-pe,j),-.14),g.t>16&&(g.phase="descendo",g.t=0,C.position.set(g.x,g.y0+22,g.z))}g.phase==="descendo"&&(C.position.y=g.y0+(1-Math.min(1,g.t/5))**2*22,C.rotation.z=-.05*(1-Math.min(1,g.t/5)),g.t>5&&(g.phase="pousado",g.t=0,g.wait=45+Math.random()*45,C.position.y=g.y0,C.rotation.set(0,C.rotation.y,0)))},nt=function({shirt:l="#2563eb",pants:g="#1f2937",skin:_="#e0ac7e",hair:T="#3f2a1d",bot:L=null,corte:z="curto",acessorio:J="",sapato:j="#111827"}={}){let pe=new At,O=new At;pe.add(O);let de=[-.11,.11].map(ve=>{let qe=new At;qe.position.set(ve,.86,0);let Ke=new We(Ee,f(g));return Ke.position.y=-.43,Ke.castShadow=!0,qe.add(Ke),O.add(qe),qe}),ze=new We(xt,f(L||l));ze.scale.set(1,1,.72),ze.position.y=1.18,ze.castShadow=!0,O.add(ze);let De=[-.3,.3].map(ve=>{let qe=new At;qe.position.set(ve,1.42,0);let Ke=new We(G,f(L?"#e5e7eb":l));return Ke.position.y=-.3,Ke.castShadow=!0,qe.add(Ke),O.add(qe),qe});if(L){let ve=new We(se,f(L,{flatShading:!0}));ve.rotation.x=Math.PI/2,ve.rotation.y=Math.PI/6,ve.position.y=1.78,ve.castShadow=!0,O.add(ve),[-.09,.09].forEach(Ke=>{let Yt=new We(Ae,f("#fff"));Yt.position.set(Ke,1.8,.17),O.add(Yt);let Rn=new We(Re,f("#111"));Rn.position.set(Ke,1.8,.22),O.add(Rn)});let qe=new We(Ae,f(L,{emissive:L,emissiveIntensity:.6}));qe.position.y=2.07,O.add(qe),y(O,.02,.12,.02,"#94a3b8",0,1.95,0)}else{let ve=new We(le,f(_));ve.position.y=1.74,ve.castShadow=!0,O.add(ve);let qe=f(T);if(z!=="careca"){let Ke=new We(new bn(z==="cacheado"?.235:.21,12,8,0,Math.PI*2,0,Math.PI/2),qe);Ke.position.y=1.77,z==="cacheado"&&Ke.scale.set(1.08,1.15,1.08),O.add(Ke)}if(z==="longo"){let Ke=new We(new gi(.4,.42,.12),qe);Ke.position.set(0,1.6,-.13),O.add(Ke)}if(z==="rabo"){let Ke=new We(new ns(.06,.26,3,6),qe);Ke.position.set(0,1.62,-.24),Ke.rotation.x=.35,O.add(Ke)}if(z==="coque"){let Ke=new We(new bn(.1,10,8),qe);Ke.position.set(0,1.98,-.08),O.add(Ke)}if(J==="oculos"&&([-.08,.08].forEach(Ke=>{let Yt=new We(new Br(.05,.012,6,12),f("#111"));Yt.position.set(Ke,1.76,.19),O.add(Yt)}),y(O,.06,.012,.012,"#111",0,1.76,.2)),J==="bone"){let Ke=new We(new bn(.22,12,8,0,Math.PI*2,0,Math.PI/2),f(l));Ke.position.y=1.8,O.add(Ke),y(O,.3,.025,.18,l,0,1.81,.18)}J==="cracha"&&(y(O,.1,.13,.02,"#f8fafc",.08,1.15,.17),y(O,.1,.03,.021,"#2F5BFF",.08,1.2,.171))}return[-.11,.11].forEach((ve,qe)=>{let Ke=new We(new gi(.13,.08,.22),f(L?"#475569":j));Ke.position.set(0,-.84,.04),de[qe].add(Ke)}),{g:pe,body:O,legs:de,arms:De}},Sn=function(l){return l.o?.02:be(l.f)},xi=function(l,g,_){return Ct[l].find(T=>g>T.x0&&g<T.x1&&_>T.zA&&_<T.zB)||null},fr=function(l,g){return l>Se-1&&l<Ze+1&&g>Q-1&&g<oe+1},gn=function(l,g){for(let _=0;_<=20;_++){let T=_/20;if(fr(l.x+(g.x-l.x)*T,l.z+(g.z-l.z)*T))return!0}return!1},ki=function(l,g){if(!gn(l,g))return[g];let _=[{x:-26,z:-17},{x:26,z:-17},{x:26,z:17},{x:-26,z:17}].map(T=>({...T,f:0,o:!0}));for(let T of _)if(!gn(l,T)&&!gn(T,g))return[T,g];for(let T=0;T<4;T++){let L=_[T];if(!gn(l,L)){for(let z of[_[(T+1)%4],_[(T+3)%4]])if(!gn(z,g))return[L,z,g]}}return[g]},go=function(l,g){if(!l.o&&!g.o&&l.f===g.f&&xi(l.f,l.x,l.z)===xi(g.f,g.x,g.z))return[{f:g.f,x:g.x,z:g.z,o:!1}];let _=[],T=(j,pe,O,de=!1)=>_.push({f:j,x:pe,z:O,o:de}),L=l;if(l.o){if(g.o)return ki(l,g);ki(l,{f:0,x:0,z:16,o:!0}).forEach(j=>_.push(j)),T(0,0,12),T(0,0,5),T(0,0,0),L={f:0,x:0,z:0}}else{let j=xi(l.f,l.x,l.z);j?(T(l.f,j.cx,j.s*2.4),T(l.f,j.cx,0)):T(l.f,l.x,0)}if(g.o)return(L.f!==0||l.f!==0)&&(T(l.f,0,0),T(0,0,0)),T(0,0,5),T(0,0,12),T(0,0,16,!0),ki({x:0,z:16},g).forEach(j=>_.push(j)),_;let z=l.o?0:l.f;z!==g.f&&(T(z,0,0),T(g.f,0,0));let J=xi(g.f,g.x,g.z);return J?(T(g.f,J.cx,0),T(g.f,J.cx,J.s*2.4)):T(g.f,g.x,0),_.push({f:g.f,x:g.x,z:g.z,o:!1}),_},wn=function(l){let g=nt(l.look||{});b.add(g.g);let _={...l,m:g,f:l.f??0,x:l.x??0,z:l.z??15,o:l.o??!0,path:[],state:"idle",timer:2+Math.random()*4,seat:null,sit:!1,speed:l.speed||1.6,phase:Math.random()*9};return g.g.position.set(_.x,Sn(_),_.z),vt.push(_),_},On=function(l,g,_){l.seat&&(l.seat.who=null,l.seat=null),l.sit=!1,l.path=go({f:l.f,x:l.x,z:l.z,o:l.o},g),l.then=_,l.state="walk"},Fn=function(l,g){On(l,{f:g.f,x:g.x,z:g.z,o:!!g.o},()=>{l.seat=g,g.who=l,l.sit=!0,l.m.g.rotation.y=g.ry,l.state="sit",l.timer=l.isPlayer?1e9:25+Math.random()*40}),g.who=l},bi=function(l){return Ge.find(g=>g.room===l&&!g.who&&!g.kaio&&g.scr)||Ge.find(g=>g.room===l&&!g.who&&!g.kaio)||Ge.find(g=>g.room===l&&!g.kaio&&g.who&&g.who.staff&&(g.who.seat=null,g.who.state="idle",g.who.timer=0,g.who.home=Ge.find(_=>_.scr&&!_.who&&_.room==="foco")||g.who.home,g.who.sit=!1,g.who=null,!0))},Ss=function(l){let g=Mo(l.id),_=l.visual||{};return l.tipo!=="pessoa"?{bot:_.camisa||l.cor}:{shirt:_.camisa||l.cor,skin:_.pele||ft[g%5],pants:_.calca||["#1f2937","#334155","#1e3a8a"][g%3],hair:_.cabelo||["#1c1917","#78350f","#facc15","#a8a29e"][g%4],corte:_.corte||["curto","longo","rabo","coque"][g%4],acessorio:_.acessorio||"",sapato:_.sapato||"#111827"}},tc=function(l,g){let _=l.m.g.position.clone(),T=l.m.g.rotation.y;b.remove(l.m.g),l.visual=g;let L=nt(Ss(l));L.g.position.copy(_),L.g.rotation.y=T,b.add(L.g),l.m=L,l.tennis&&Me(l,"#a6cf4a")},nc=function(l){let g={...l.visual||{}},_=Ss(l),T=l.tipo==="pessoa",L={pele:["#ffdbac","#f1c27d","#e0ac69","#c68642","#8d5524","#5c3a21"],cabelo:["#1c1917","#3f2a1d","#78350f","#b45309","#facc15","#a8a29e","#f8fafc","#7c3aed"],camisa:["#e3423b","#2F5BFF","#10b981","#f59e0b","#8b5cf6","#ec4899","#0f172a","#f8fafc","#0ea5e9","#14532d"],calca:["#1f2937","#334155","#1e3a8a","#78350f","#f8fafc","#57534e"],sapato:["#111827","#f8fafc","#78350f","#e3423b"]},z={pele:"Pele",cabelo:"Cabelo",camisa:T?"Camisa":"Cor do corpo",calca:"Cal\xE7a",sapato:"Sapato"},J=T?["pele","cabelo","camisa","calca","sapato"]:["camisa"],j={pele:_.skin,cabelo:_.hair,camisa:_.shirt||_.bot,calca:_.pants,sapato:_.sapato},pe=De=>`<div class="sub" style="margin:10px 0 4px;font-weight:800">${z[De]}</div><div style="display:flex;gap:8px;flex-wrap:wrap">${L[De].map(ve=>`<button class="sw" data-k="${De}" data-c="${ve}" aria-label="${z[De]} ${ve}" aria-pressed="${(g[De]||j[De])===ve}" style="width:36px;height:36px;border-radius:50%;background:${ve};border:3px solid ${(g[De]||j[De])===ve?"#2F5BFF":"rgba(255,255,255,.5)"};cursor:pointer"></button>`).join("")}</div>`,O=(De,ve)=>`<div class="sub" style="margin:10px 0 4px;font-weight:800">${De==="corte"?"Cabelo (corte)":"Acess\xF3rio"}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${ve.map(([qe,Ke])=>`<button class="btn ${((g[De]??_[De])||"")===qe?"":"ghost"}" data-op="${De}" data-v="${qe}" style="min-height:38px;padding:0 12px">${Ke}</button>`).join("")}</div>`;hn(`<h2>Visual \xB7 ${et(l.nome)}</h2><div class="sub">Muda s\xF3 a apar\xEAncia no campus</div>${J.map(pe).join("")}${T?O("corte",[["curto","Curto"],["longo","Longo"],["rabo","Rabo"],["coque","Coque"],["cacheado","Cacheado"],["careca","Careca"]])+O("acessorio",[["","Nada"],["oculos","\xD3culos"],["cracha","Crach\xE1"],["bone","Bon\xE9"]]):""}<div class="row"><button class="btn" id="vSave">Salvar visual</button><button class="btn ghost" id="vBack">Voltar</button></div>`);let de=zt.find(De=>De.id===l.id)||l,ze=()=>{tc(de,{...g})};qt.querySelectorAll(".sw").forEach(De=>De.onclick=()=>{g[De.dataset.k]=De.dataset.c,qt.querySelectorAll(`.sw[data-k="${De.dataset.k}"]`).forEach(ve=>{let qe=ve===De;ve.style.borderColor=qe?"#2F5BFF":"rgba(255,255,255,.5)",ve.setAttribute("aria-pressed",qe)}),ze()}),qt.querySelectorAll("[data-op]").forEach(De=>De.onclick=()=>{g[De.dataset.op]=De.dataset.v,qt.querySelectorAll(`[data-op="${De.dataset.op}"]`).forEach(ve=>ve.classList.toggle("ghost",ve!==De)),ze()}),document.getElementById("vBack").onclick=()=>Si(de),document.getElementById("vSave").onclick=async()=>{if(!Vt){Pt("S\xF3 no app ao vivo");return}let De=await It.rpc("bot_visual",{p_bot:l.id,p_visual:g});if(De.error){Pt("N\xE3o salvou");return}l.visual=De.data.visual,de.visual=De.data.visual;let ve=(i[t]?.bots||[]).find(qe=>qe.id===l.id);ve&&(ve.visual=De.data.visual),Pt("Visual salvo"),Si(de)}},E=function(){zt.forEach(l=>{b.remove(l.m.g),l.seat&&(l.seat.who=null),vt.splice(vt.indexOf(l),1),l.tag?.remove()}),zt=[];for(let l of i[t].bots){if(l.sala==="tenis"){let L=wn({...l,look:Ss(l),o:!0,f:0,x:Xe-9,z:ue,speed:4});L.tennis=!0,Me(L,"#a6cf4a"),zt.push(L);continue}let g=bi(l.sala)||bi("foco")||Ge.find(L=>!L.who&&L.scr&&!L.kaio);if(!g)continue;let _=Mo(l.id),T=wn({...l,look:Ss(l),o:!1,f:g.f,x:g.x,z:g.z});T.seat=g,g.who=T,T.sit=!0,T.state="sit",T.timer=8+Math.random()*30,T.m.g.rotation.y=g.ry,T.home=g,zt.push(T)}zt.forEach(l=>{let g=document.createElement("div");g.className="tag "+{ok:"",wa:"warn",la:"late"}[l.st],g.innerHTML="<i></i>",g.append(l.emo+" "+l.nome),g.onclick=_=>{_.stopPropagation(),Si(l)},gt.appendChild(g),l.tag=g}),W.material.map=F(i[t].placa,"",{bg:"#ffffff"}),W.material.needsUpdate=!0,q.forEach(l=>l.el.textContent=e[t][l.k]),rc(),typeof gr=="function"&&gr()},X=function(l){if(!(l.isPlayer||l.tennis||l.npc)){if(l.state==="sit"&&l.timer<=0){let g=[()=>{let _=Ge.find(T=>T.room==="cafe"&&!T.who);_&&Fn(l,_)},()=>{let _=tt[Math.floor(Math.random()*tt.length)];On(l,{f:0,x:_.x+(Math.random()-.5)*2,z:_.z+1.5,o:!0},()=>{l.state="idle",l.timer=10+Math.random()*10})},()=>{let _=Ie.filter(T=>!T.who)[Math.floor(Math.random()*6)];_&&Fn(l,_)},()=>{let _=Ge.find(T=>(T.room==="reuniao"||T.room==="conselho")&&!T.who);_&&Fn(l,_)},()=>{let _=Ge.find(T=>T.room==="deck"&&!T.who);_&&Fn(l,_)}];g[Math.floor(Math.random()*g.length)](),l.state==="sit"&&(l.timer=10)}else l.state==="idle"&&l.timer<=0?(l.returning=!0,Fn(l,l.home.who&&l.home.who!==l&&bi(l.home.room)||l.home)):l.state==="sit"&&l.seat&&l.seat!==l.home&&l.timer<=0;l.state==="sit"&&l.seat!==l.home&&l.timer<=0&&Fn(l,l.home)}},Me=function(l,g){let _=new At,T=new We(new is(.025,.03,.3,6),f("#1f2937"));T.position.y=-.15,_.add(T);let L=new We(new Br(.16,.025,6,18),f(g));L.position.y=-.47,_.add(L);let z=new We(new Ks(.15,14),new xn({color:"#f8fafc",transparent:!0,opacity:.45,side:Pn}));return z.position.y=-.47,_.add(z),_.position.set(0,-.62,.05),_.rotation.x=.4,l.m.arms[1].add(_),l.racket=_,_},Be=function(l,g,_){if(!_){l.style.display="none";return}if(rt.copy(g).project(h),rt.z>1||Math.abs(rt.x)>1.1||Math.abs(rt.y)>1.1){l.style.display="none";return}l.style.display="",l.style.transform=`translate(${(rt.x*.5+.5)*innerWidth}px,${(-rt.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`},En=function(l,g,_){if(!_){l.style.display="none";return}if(rt.copy(g).project(h),rt.z>1){l.style.display="none";return}l.style.display="",l.style.transform=`translate(${(rt.x*.5+.5)*innerWidth}px,${(-rt.y*.5+.5)*innerHeight}px) translate(-50%,-50%)`},Ft=function(l,g,_=1.1){Mt.on=!0,Mt.t=0,Mt.d=_,Mt.p0.copy(h.position),Mt.p1.copy(l),Mt.t0.copy(u.target),Mt.t1.copy(g)},ln=function(l,g){ct=l,g||(Ut=!1),fe.forEach((_,T)=>_.visible=l<0||T<=l),Ce.visible=l<0,document.querySelectorAll("#floors button").forEach(_=>_.classList.toggle("on",+_.dataset.f===l)),!g&&(l<0?Ft(new D(95,80,142),new D(4,0,16)):innerWidth<innerHeight?Ft(new D(44,be(l)+50,10),new D(1,be(l),0)):Ft(new D(8,be(l)+36,30),new D(0,be(l),-1)))},qn=function(l){Mi.set(l.clientX/innerWidth*2-1,-(l.clientY/innerHeight)*2+1),_n.setFromCamera(Mi,h);let g=[];vt.forEach(L=>{L.m.g.visible&&L.m.g.traverse(z=>{z.isMesh&&(z.userData.agent=L,g.push(z))})});let _=_n.intersectObjects([...g,...R],!1).find(L=>Xn(L.object));if(!_)return;let T=_.object.userData;if(T.agent&&!T.agent.npc&&!T.agent.staff&&!T.agent.isPlayer){Si(T.agent);return}if(T.seat){if(ct<0){ln(T.seat.f);return}if(T.seat.who&&T.seat.who!==ie){Pt("Mesa ocupada");return}Fn(ie,T.seat),ie.then2=()=>mu(),pr();return}if(T.floor!==void 0){if(ct<0){ln(2);return}let L=_.point;fu(L),On(ie,{f:T.floor,x:cs.clamp(L.x,Se+.6,Ze-.6),z:cs.clamp(L.z,Q+.6,oe-.6),o:!1}),pr();return}if(T.ground){let L=_.point;if(fr(L.x,L.z))return;fu(L),On(ie,{f:0,x:L.x,z:L.z,o:!0}),pr()}},fu=function(l){let g=new At,_=new xn({color:"#3b82f6",transparent:!0,opacity:.95,depthTest:!1,side:Pn}),T=_.clone(),L=new We(Ap,_),z=new We(Rp,T);L.rotation.x=z.rotation.x=-Math.PI/2,L.renderOrder=z.renderOrder=999,g.add(L,z),g.position.set(l.x,l.y+.08,l.z),c.add(g),Bi.push({g,r:L,d:z,m1:_,m2:T,t:0})},Cp=function(l){for(let g=Bi.length-1;g>=0;g--){let _=Bi[g];_.t+=l;let T=Math.min(1,_.t/.7);_.r.scale.setScalar(2.2-1.5*(1-Math.pow(1-T,3))),_.m1.opacity=.95*(1-T*T),_.m2.opacity=.95*(1-T),T>=1&&(c.remove(_.g),_.m1.dispose(),_.m2.dispose(),Bi.splice(g,1))}},pr=function(){Pp.style.opacity=0},hn=function(l){qt.innerHTML=l,pu.classList.add("open")},Nt=function(){pu.classList.remove("open"),document.querySelectorAll("#tabs button").forEach(l=>l.classList.toggle("on",l.dataset.t==="campus"))},sc=function(l){return l.tarefas.map((g,_)=>`<div class="task"><span class="d" style="background:${g[3]?"var(--cy)":ic[g[1]]}"></span><div class="n">${et(g[0])}<small>${g[3]?"confirmada":Ip[g[1]]} \xB7 +${g[2]} XP${g[6]&&!g[3]?" \xB7 voc\xEA respondeu: "+et(g[6]):""}</small></div><button class="btn" data-b="${l.id}" data-i="${_}" ${g[3]?"disabled":""}>${g[3]?"Feito":"Confirmar"}</button></div>`).join("")},Si=function(l){jp(l);let g=l.o?"ao ar livre":["t\xE9rreo","1\xBA andar","2\xBA andar"][l.f];hn(`<h2>${et(l.emo)} ${et(l.nome)}</h2><div class="sub">${et(l.papel)} \xB7 ${et(l.sala==="tenis"?"Quadra de t\xEAnis":e[t][l.sala])} \xB7 ${g}</div>${sc(l)}${Vt&&An?(()=>{let _=An.tarefasDo(l.ids||[l.id]);return`<div class="sub" style="margin-top:10px;font-weight:800">Direcionadas para ${et(l.nome)} \xB7 ${_.length}</div>`+_.map(T=>`<div class="task"><span class="d" style="background:var(--cy)"></span><div class="n">${et(T.titulo)}<small>mexida ${new Date(T.atualizado_em).toLocaleDateString("pt-BR")}</small></div><button class="btn" data-tf="${T.id}">Abrir</button></div>`).join("")+'<div class="row"><button class="btn" id="mdB">Setor no Meu dia</button></div>'})():""}
  <div class="row"><button class="btn ghost" id="seeB">Ver no campus</button><button class="btn ghost" id="callB">Chamar at\xE9 voc\xEA</button></div><div class="row"><button class="btn ghost" id="visB">Mudar visual</button></div>${Vt?(l.tarefas.length?"":'<div class="note">Sem tarefas abertas.</div>')+'<div class="row"><button class="btn ghost" id="rmB">Tirar da equipe</button></div>':'<div class="note">Dados de exemplo. No app, o XP s\xF3 entra quando a tarefa \xE9 confirmada com evid\xEAncia.</div>'}`),Vt&&An&&(document.getElementById("mdB").onclick=()=>{Nt(),An.abrirSetor(l.id)},qt.querySelectorAll("[data-tf]").forEach(_=>_.onclick=()=>{Nt(),An.abrirTarefa(_.dataset.tf)})),Vt&&(document.getElementById("rmB").onclick=()=>{let _=document.getElementById("rmB");_.dataset.ok?lm(l):(_.dataset.ok=1,_.textContent="Toque de novo para confirmar")}),document.getElementById("visB").onclick=()=>nc(l),document.getElementById("seeB").onclick=()=>{Nt(),l.o||ln(l.f),setTimeout(()=>Ft(l.m.g.position.clone().add(new D(7,9,11)),l.m.g.position.clone()),l.o?0:1150)},document.getElementById("callB").onclick=()=>{if(l.tennis){Pt(l.nome+" est\xE1 jogando"),Nt();return}let _=ie,T=_.m.g.rotation.y;On(l,{f:_.o?0:_.f,x:_.x+Math.sin(T)*1.4,z:_.z+Math.cos(T)*1.4,o:_.o},()=>{l.state="idle",l.timer=45,l.m.g.rotation.y=Math.atan2(ie.x-l.x,ie.z-l.z),Pt(l.nome+" chegou")}),Pt(l.nome+" est\xE1 indo at\xE9 voc\xEA"),Nt()}},mu=function(){if(Vt&&gc()){An.abrir();return}let l=i[t].bots.filter(g=>g.tarefas.some(_=>!_[3]&&_[1]!=="ok"));hn(`<h2>Sua mesa</h2><div class="sub">${et(e[t][ie.seat?.room]||"")} \xB7 o que pede a sua aten\xE7\xE3o</div>${l.map(g=>sc(g).replace(/<div class="n">/g,`<div class="n"><small>${et(g.emo+" "+g.nome)}</small>`)).join("")||'<div class="note">Nada pendente. Bom trabalho.</div>'}<div class="row"><button class="btn ghost" id="up">Levantar</button></div>`),document.getElementById("up").onclick=()=>{Nt();let g=xi(ie.f,ie.x,ie.z);On(ie,{f:ie.f,x:g?g.cx:ie.x,z:g?g.s*3.5:0,o:!1})}},rc=function(){let l=i[t].bots.flatMap(g=>g.tarefas.filter(_=>!_[3]));document.getElementById("nOk").textContent=l.filter(g=>g[1]==="ok").length,document.getElementById("nWa").textContent=l.filter(g=>g[1]==="wa").length,document.getElementById("nLa").textContent=l.filter(g=>g[1]==="la").length,document.getElementById("relSub").textContent=i[t].bots.length+" na equipe"},gu=function(l){let g=Math.floor(n/100)+1;n+=l;let _=Math.floor(n/100)+1;ws(),Pt(_>g?"N\xEDvel "+_+"!":"+"+l+" XP")},ws=function(){let l=Math.floor(n/100)+1;document.getElementById("lv").textContent=l,document.getElementById("xpn").textContent=n,document.getElementById("xpNext").textContent="faltam "+(l*100-n)+" para o n\xEDvel "+(l+1),document.querySelector("#bar i").style.width=n%100+"%"},Pt=function(l){oc.textContent=l,oc.classList.add("show"),clearTimeout(_u),_u=setTimeout(()=>oc.classList.remove("show"),1300)},Up=function(l,g){let _=l.m;if(l.state==="walk"&&l.path.length){let z=l.path[0];if(z.f!==l.f&&!z.o&&!l.o)l.f=z.f,l.x=z.x,l.z=z.z,l.path.shift();else{let J=z.x-l.x,j=z.z-l.z,pe=Math.hypot(J,j),O=l.speed*g;pe<=O?(l.x=z.x,l.z=z.z,l.o=z.o,l.f=z.o?0:z.f,l.path.shift()):(l.x+=J/pe*O,l.z+=j/pe*O,_.g.rotation.y=Math.atan2(J,j))}if(!l.path.length){l.state="idle",l.timer=6+Math.random()*8;let J=l.then;if(l.then=null,J&&J(),l===ie&&ie.then2&&ie.sit){let j=ie.then2;ie.then2=null,j()}}}let T=l.state==="walk"&&l.path.length||l.manual>0;l.phase+=g*(T?l.speed*5:0);let L=T?Math.sin(l.phase)*.65:0;l.sit?(_.legs.forEach(z=>z.rotation.x=-Math.PI/2),_.body.position.y=-.4+(l.seat&&l.seat.h||0),_.arms.forEach((z,J)=>z.rotation.x=-.9+Math.sin(vo*6+J*2)*.08)):(_.legs[0].rotation.x=L,_.legs[1].rotation.x=-L,_.arms[0].rotation.x=-L*.8,_.arms[1].rotation.x=L*.8,_.body.position.y=T?Math.abs(Math.sin(l.phase))*.06:0),l.jump&&(l.jump=Math.max(0,l.jump-g*1.6),_.body.position.y+=Math.sin(l.jump*Math.PI)*.8),_.g.position.set(l.x,Sn(l),l.z),_.g.visible=Tt(l),l.timer-=g},Np=function(l){if(V.x+=V.vx*l,V.z+=V.vz*l,V.vx*=Math.pow(.45,l),V.vz*=Math.pow(.45,l),(V.z<re+.3||V.z>Pe-.3)&&(V.vz*=-1,V.z=cs.clamp(V.z,re+.3,Pe-.3)),V.x<ae+.3||V.x>ce-.3)if(Math.abs(V.z)<2.5){let g=V.x>47?0:1;$[g]++,V.last==="kaio"&&Pt("Gola\xE7o!"),V.x=47,V.z=0,V.vx=V.vz=0,Ot[0].el.textContent="Quadra society \xB7 "+$[0]+" x "+$[1]}else V.vx*=-1,V.x=cs.clamp(V.x,ae+.3,ce-.3);ee.position.set(V.x,.22,V.z),ee.rotation.x+=V.vz*l*3,ee.rotation.z-=V.vx*l*3,[0,1].forEach(g=>{let _=me.filter(z=>z.team===g),T=_[0],L=1e9;_.forEach(z=>{let J=Math.hypot(z.x-V.x,z.z-V.z);J<L&&(L=J,T=z)}),_.forEach(z=>{let J=z===T?V.x-(g?-.4:.4):z.home.x+(V.x-47)*.4,j=z===T?V.z:z.home.z+V.z*.3,pe=J-z.x,O=j-z.z;if(Math.hypot(pe,O)>.25?(z.state="walk",z.path=[{f:0,x:J,z:j,o:!0}],z.speed=z===T?4.2:2.4):(z.state="idle",z.path=[],vu(z,V.x-z.x,V.z-z.z)),z===T&&L<.7&&Math.hypot(V.vx,V.vz)<4){let ze=g?ae:ce,De=Math.random()<.15?ze:_[Math.floor(Math.random()*5)].x,ve=Math.random()<.35?(Math.random()-.5)*4:_[Math.floor(Math.random()*5)].z,qe=De-V.x,Ke=ve-V.z,Yt=Math.hypot(qe,Ke)||1,Rn=8+Math.random()*6;V.vx=qe/Yt*Rn,V.vz=Ke/Yt*Rn,V.last=g}})})},vu=function(l,g,_){l.m.g.rotation.y=Math.atan2(g,_)},Fp=function(l){let g=Op(),_=Fe?null:g||Ne,T=Xe-10.5;if(g||Fe){let O={x:Xe-13.5,z:ue+(g&&!Fe?-7:7)};(Fe?g?[Ne,g]:[Ne]:[Ne]).forEach((ze,De)=>{let ve=O.x,qe=O.z+De*1.2;Math.hypot(ze.x-ve,ze.z-qe)>.3?(ze.state="walk",ze.path=[{f:0,x:ve,z:qe,o:!0}]):(ze.state="idle",ze.path=[],ze.m.g.rotation.y=Math.PI/2)})}if(ie.racket||Me(ie,"#f2d84b"),ie.racket.visible=Fe,Ne.racket.visible=!!(!g||Fe),Ve.t+=l/(Fe?1.7:1.4),Ve.t>=1){if(Fe&&Ve.dir<0){let O=Math.hypot(ie.x-T,ie.z-Ve.z1)<2.2||Math.abs(ie.z-Ve.z1)<1.6&&ie.x<Xe-2;O?ie.m.arms[1].rotation.x=-2:(Qe[1]++,Pt("Ponto do advers\xE1rio")),O||(Ve.z1=ue)}Fe&&Ve.dir>0&&Math.random()<.18&&(Qe[0]++,Pt("Ponto seu!")),Ot[1].el.textContent=Fe?"T\xEAnis \xB7 Voc\xEA "+Qe[0]+" x "+Qe[1]:"Quadra de t\xEAnis",Ve.t=0,Ve.dir*=-1,Ve.z0=Ve.z1,Ve.z1=ue+(Math.random()-.5)*(Fe?7:8)}let L=Xe-10.5,z=Xe+10.5,J=Ve.dir>0?L+(z-L)*Ve.t:z-(z-L)*Ve.t,j=Ve.z0+(Ve.z1-Ve.z0)*Ve.t;ke.position.set(J,.3+Math.sin(Ve.t*Math.PI)*2.4,j);let pe=(O,de,ze)=>{if(!O)return;let De=Ve.dir===ze?Ve.z1:O.z,ve=De-O.z;Math.abs(ve)>.2?(O.state="walk",O.path=[{f:0,x:de,z:De,o:!0}]):(O.state="idle",O.path=[]),vu(O,-ze*-1*ze,0),O.m.g.rotation.y=ze>0?Math.PI/2:-Math.PI/2,O.m.arms[1].rotation.x=Ve.t>.85&&Ve.dir===ze?-2:-.4};pe(_,L,-1),pe(Oe,z,1)},kp=function(l){l.state!=="walk"&&l.timer<=0&&(l.state="walk",l.path=[{f:0,x:_e+(Math.random()-.5)*36,z:Te+(Math.random()-.5)*44,o:!0}],l.timer=4+Math.random()*6)},yu=function(){let l=innerWidth,g=innerHeight;o.setSize(l,g,!1),h.aspect=l/g,h.fov=l<g?55:42,h.updateProjectionMatrix()},Bp=function(l,g,_,T,L,z,J,j){let pe=(_-l)*(j-z)-(T-g)*(J-L);if(Math.abs(pe)<1e-9)return!1;let O=((L-l)*(j-z)-(z-g)*(J-L))/pe,de=((L-l)*(T-g)-(z-g)*(_-l))/pe;return O>=0&&O<=1&&de>=0&&de<=1},bu=function(l,g,_,T,L){let z=T-g,J=L-_,j=Math.hypot(z,J)||1,pe=T+z/j*.35,O=L+J/j*.35;return xu[l].some(de=>Bp(g,_,pe,O,de[0],de[1],de[2],de[3]))},Su=function(l){let g=zi.getBoundingClientRect(),_=g.left+g.width/2,T=g.top+g.height/2,L=l.clientX-_,z=l.clientY-T,J=Math.hypot(L,z),j=g.width/2-8;J>j&&(L*=j/J,z*=j/J),Tn.x=L/j,Tn.y=z/j,Mu.style.transform=`translate(${L}px,${z}px)`},wu=function(l){let g=document.getElementById("joy");g.style.display=l?"":"none",ac.textContent=l?"Ocultar controle":"Mostrar controle",ac.style.bottom=l?"calc(240px + env(safe-area-inset-bottom))":"calc(132px + env(safe-area-inset-bottom))";try{localStorage.setItem("campus.joy",l?"1":"0")}catch{}},mr=function(){Ut=!0;let l=ie.m.g.position;!ie.o&&ct!==ie.f&&ln(ie.f,!0),ie.o&&ct<0;let g=innerWidth<innerHeight;Ft(l.clone().add(new D(g?9:12,g?15:11,g?13:16)),l.clone().add(new D(0,1,0)),.8),cc.copy(l),document.getElementById("fol").classList.add("on")},Hp=function(l){let g=Tn.x,_=Tn.y;(jn.w||jn.arrowup)&&(_=-1),(jn.s||jn.arrowdown)&&(_=1),(jn.a||jn.arrowleft)&&(g=-1),(jn.d||jn.arrowright)&&(g=1);let T=Math.min(1,Math.hypot(g,_));if(ie.manual=0,T>.12){Ut||mr(),(ie.sit||ie.state==="walk")&&(ie.seat&&(ie.seat.who=null,ie.seat=null),ie.sit=!1,ie.path=[],ie.state="idle",ie.then=null,ie.then2=null);let L=u.target.x-h.position.x,z=u.target.z-h.position.z,J=Math.hypot(L,z)||1,j={x:L/J,z:z/J},pe={x:-j.z,z:j.x},O=j.x*-_+pe.x*g,de=j.z*-_+pe.z*g,ze=Math.hypot(O,de)||1,De=4.6*T*l,ve=ie.x+O/ze*De,qe=ie.z+de/ze*De,Ke=ie.o?0:ie.f,Yt=ie.o?Ke===0:!0,Rn=(ii,Zt)=>(ie.o||ie.f===0?!bu(0,ie.x,ie.z,ii,Zt):!bu(Ke,ie.x,ie.z,ii,Zt))?(ie.x=ii,ie.z=Zt,!0):!1;if(Rn(ve,qe)||Rn(ve,ie.z)||Rn(ie.x,qe),ie.o||ie.f===0){let ii=!zp(ie.x,ie.z);ii!==ie.o&&(ie.o=ii,ie.f=0)}Fe&&(!ie.o||ie.x>Xe+1||ie.x<Xe-17||Math.abs(ie.z-ue)>10)&&(Fe=!1,Ot[1].el.textContent="Quadra de t\xEAnis"),ie.m.g.rotation.y=Math.atan2(O,de),ie.manual=T,ie.state="idle",ie.timer=99}if(Ut){let L=ie.m.g.position,z=L.clone().sub(cc);Mt.on?(Mt.p1.add(z),Mt.t1.add(z)):(h.position.add(z),u.target.add(z)),cc.copy(L),!ie.o&&ct!==ie.f&&ln(ie.f,!0)}},Gp=function(l,g){return l.o&&g.o||!l.o&&!g.o&&l.f===g.f},Ru=function(){let l=null,g=ie;if(g.m.g.visible)if(g.sit)l=g.seat&&g.seat.room==="ia"?{t:"Usar o Jarvis",fn:Cu}:g.seat&&g.seat.room==="arquibancada"?{t:"Levantar",fn:dc}:{t:"Levantar",fn:dc};else{let _=[...zt,...Yn].find(T=>Gp(T,g)&&uc(T,g.x,g.z,2.4));if(_)l={t:(_.pessoa?"Falar com ":"Conversar com ")+_.nome,fn:()=>{Wp(_),_.pessoa?pc(_):Si(_,!0)}};else if(g.o&&Math.hypot(V.x-g.x,V.z-g.z)<1.8)l={t:"Chutar a bola",fn:$p};else if(Fe)l={t:"Parar de jogar",fn:()=>{Fe=!1,Ot[1].el.textContent="Quadra de t\xEAnis"}};else if(g.o&&g.x>Xe-15&&g.x<Xe&&Math.abs(g.z-ue)<8)l={t:"Jogar t\xEAnis",fn:()=>{Fe=!0,Qe[0]=Qe[1]=0,ie.x=Xe-10.5,ie.z=ue,mr(),Pt("Ande at\xE9 a bolinha para rebater")}};else if(!g.o&&uc(g,0,-.6,2))l={t:"Elevador",fn:qp};else{let T=Ge.filter(L=>!L.who&&(L.o?g.o:!g.o&&L.f===g.f)&&uc(L,g.x,g.z,1.6)).sort((L,z)=>Math.hypot(L.x-g.x,L.z-g.z)-Math.hypot(z.x-g.x,z.z-g.z))[0];T&&(l={t:T.room==="ia"?"Sentar no Jarvis":T.room==="arquibancada"?"Sentar e assistir":"Sentar",fn:()=>{Fn(ie,T),ie.then2=T.room==="ia"?Cu:T.room==="arquibancada"?Xp:mu}})}}hc=l,lc.style.display=l?"":"none",l&&(lc.textContent=l.t)},dc=function(){Nt();let l=ie.seat;l&&(l.who=null,ie.seat=null),ie.sit=!1,ie.state="idle",l&&(ie.x+=Math.sin(l.ry)*.9,ie.z+=Math.cos(l.ry)*.9)},Wp=function(l){l.sit||(l.m.g.rotation.y=Math.atan2(ie.x-l.x,ie.z-l.z)),ie.m.g.rotation.y=Math.atan2(l.x-ie.x,l.z-ie.z),l.state==="idle"&&(l.timer=Math.max(l.timer,8))},$p=function(){let l=ie.m.g.rotation.y;V.vx=Math.sin(l)*15,V.vz=Math.cos(l)*15,V.last="kaio",ie.m.arms[0].rotation.x=-1.2},Xp=function(){Ut=!1,document.getElementById("fol").classList.remove("on"),Ft(new D(47,9,Pe+13),new D(47,0,0),1.2),Pt("Bom jogo!")},qp=function(){hn(`<h2>Elevador</h2><div class="sub">Para qual andar?</div><div class="row">${["T\xE9rreo","1\xBA andar","2\xBA andar"].map((l,g)=>`<button class="btn ${g===ie.f?"ghost":""}" data-el="${g}">${l}</button>`).join("")}</div>`),qt.querySelectorAll("[data-el]").forEach(l=>l.onclick=()=>{let g=+l.dataset.el;Nt(),ie.f=g,ie.o=!1,ie.x=0,ie.z=.4,ln(g,!0),mr()})},jp=function(l){!l||l.pessoa||yo.has(l.sala)||(yo.add(l.sala),!Au&&yo.size>=5&&(Au=!0,setTimeout(()=>gu(50),600)))},Cu=function(){let l=i[t].bots,g=l.flatMap(_=>_.tarefas.map((T,L)=>({b:_,t:T,i:L})).filter(T=>!T.t[3]&&T.t[1]==="la"));hn(`<h2>Central Jarvis</h2><div class="sub">Vis\xE3o geral de ${et(i[t].nome)} agora</div>`+l.map(_=>{let T=_.tarefas.filter(z=>!z[3]),L=z=>T.filter(J=>J[1]===z).length;return`<div class="task"><span class="d" style="background:${ic[_.st]}"></span><div class="n">${et(_.emo+" "+_.nome)}<small>${L("la")} atrasadas \xB7 ${L("wa")} chegando \xB7 ${L("ok")} no prazo</small></div></div>`}).join("")+`<div class="row"><button class="btn" id="cobrar" ${g.length?"":"disabled"}>Cobrar atrasados (${g.length})</button><button class="btn ghost" id="up">Levantar</button></div><div class="note">Exemplo. No app real o Jarvis manda a cobran\xE7a pelo canal de cada bot.</div>`),document.getElementById("up").onclick=dc,document.getElementById("cobrar").onclick=()=>{let _=[...new Set(g.map(T=>T.b.nome))].join(", ");Pt("Cobran\xE7a enviada"),qt.querySelector(".note").textContent="Jarvis cobrou: "+_+"."}},gr=function(){Yn.forEach(l=>{b.remove(l.m.g),l.seat&&(l.seat.who=null),vt.splice(vt.indexOf(l),1),l.tag.remove()}),Yn=[],xo().forEach((l,g)=>{let _=bi(l.sala)||bi("foco");if(!_)return;let T=wn({pessoa:!0,staff:!0,nome:l.nome,papel:l.papel,sala:l.sala,o:!1,f:_.f,x:_.x,z:_.z,speed:1.5,look:{shirt:M[g%6],skin:ft[g%5],pants:"#1f2937",hair:["#1c1917","#78350f","#facc15"][g%3]}});T.seat=_,_.who=T,T.sit=!0,T.state="sit",T.timer=30+Math.random()*60,T.m.g.rotation.y=_.ry,T.home=_,T.pid=l.id;let L=document.createElement("div");L.className="tag pes",L.innerHTML="<i></i>",L.append(l.nome),L.onclick=z=>{z.stopPropagation(),pc(T)},gt.appendChild(L),T.tag=L,Yn.push(T)})},Kp=function(){qt.insertAdjacentHTML("beforeend",'<div class="row"><button class="btn" id="addP">Adicionar pessoa</button></div>'),document.getElementById("addP").onclick=Qp,Yn.forEach(l=>{}),Yn.length&&qt.insertAdjacentHTML("beforeend",'<div class="sub" style="margin-top:14px">Pessoas</div>'+Yn.map(l=>`<div class="bot" data-pid="${et(l.pid)}"><div class="av" style="background:#ffffff14">\u{1F464}</div><div class="n" style="flex:1"><b>${et(l.nome)}</b><small style="display:block;color:var(--mut)">${et(l.papel||"")} \xB7 ${et(e[t][l.sala]||"")}</small></div></div>`).join("")),qt.querySelectorAll("[data-pid]").forEach(l=>l.onclick=()=>pc(Yn.find(g=>g.pid===l.dataset.pid)))},Qp=function(){hn(`<h2>Adicionar pessoa</h2><div class="sub">Ela ganha uma mesa no campus</div>
  <form id="fp" class="form"><label>Nome<input id="pn" required maxlength="30" autocomplete="off"></label><label>Fun\xE7\xE3o<input id="pr" maxlength="40" placeholder="ex.: Secret\xE1ria" autocomplete="off"></label>
  <label>Sala<select id="ps">${Jp().map(l=>`<option value="${l}">${et(e[t][l])}</option>`).join("")}</select></label><div class="row"><button class="btn" type="submit">Adicionar</button></div></form>
  <div class="note">Por enquanto fica s\xF3 neste aparelho. Para a pessoa entrar de verdade, o pr\xF3ximo passo \xE9 o convite por e-mail ligado ao banco.</div>`),document.getElementById("fp").onsubmit=l=>{l.preventDefault();let g=document.getElementById("pn").value.trim();if(!g)return;let _=xo();_.push({id:Date.now().toString(36),nome:g,papel:document.getElementById("pr").value.trim(),sala:document.getElementById("ps").value}),fc(_),gr(),Nt(),Pt(g+" entrou na equipe")}},pc=function(l){l&&(hn(`<h2>\u{1F464} ${et(l.nome)}</h2><div class="sub">${et(l.papel||"Equipe")} \xB7 ${et(e[t][l.sala]||"")}</div><div class="say">\u201COi! Ainda n\xE3o tenho tarefas aqui no Jarvis.\u201D</div><div class="row"><button class="btn ghost" id="rmP">Remover da equipe</button></div>`),document.getElementById("rmP").onclick=()=>{fc(xo().filter(g=>g.id!==l.pid)),gr(),Nt()})},gc=function(){return!An&&It&&(An=Tp(It,{onXP:l=>{n=l,ws()},onChange:l=>{let g=document.getElementById("mdN");g&&(g.textContent=l.tarefas+l.agenda);let _=document.getElementById("mdTopN");_&&(_.textContent=l.agenda+l.notion||"")},onClose:()=>{Vt&&Uu().then(()=>{let l=i[t]?.bots||[];zt.forEach(g=>{let _=l.find(T=>T.id===g.id);_&&(g.tarefas=_.tarefas,g.st=_.st,g.tag&&(g.tag.className="tag "+{ok:"",wa:"warn",la:"late"}[_.st]))}),rc(),ws()}).catch(()=>{})}})),An},bo=function(l,g){if(_r.innerHTML="",_r.append(l),g){let _=document.createElement("button");_.textContent=g.t,_.onclick=g.fn,_r.append(_)}_r.style.display=""},_c=function(l,g){return Promise.race([l,new Promise((_,T)=>setTimeout(()=>T(new Error("tempo esgotado")),g))])},Nu=function(){let l=document.getElementById("offices");l.innerHTML="";for(let[g,_]of Object.entries(i)){let T=document.createElement("button");if(T.className=g===t?"on":"",_.kind==="escola"||g==="escola"){let L=document.createElement("img");L.src="logo.png",L.alt="",L.style.cssText="height:18px;vertical-align:-4px;margin-right:6px",T.append(L)}T.append(_.nome),T.onclick=()=>{g!==t&&(Nt(),nm(g))},l.append(T)}},nm=function(l){let g=i[l],_=document.getElementById("worldFx");_||(_=document.createElement("div"),_.id="worldFx",_.style.cssText="position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;color:#fff;font:800 34px system-ui;letter-spacing:.12em;pointer-events:none;opacity:0;transition:opacity .35s;clip-path:circle(0% at 50% 50%)",document.body.appendChild(_)),_.style.background=g.kind==="pessoal"?"radial-gradient(circle,#1e3a8a,#0b1020)":"radial-gradient(circle,#166534,#0b1020)",_.innerHTML="<div>"+g.placa+'</div><div style="font-size:13px;font-weight:600;letter-spacing:.2em;opacity:.8">'+(g.kind==="pessoal"?"MUNDO PESSOAL":"MUNDO PROSPERI")+"</div>",_.style.transition="clip-path .5s ease-in, opacity .35s",_.style.opacity="1",_.style.clipPath="circle(150% at 50% 50%)",setTimeout(()=>{t=l,Nu(),E()},520),setTimeout(()=>{_.style.transition="opacity .5s",_.style.opacity="0"},1100),setTimeout(()=>{_.style.clipPath="circle(0% at 50% 50%)"},1700)},sm=function(){hn('<h2>Entrar no Jarvis</h2><div class="sub">Mandamos um c\xF3digo para o seu e-mail</div><form id="lf" class="form"><label>E-mail<input id="le" type="email" required autocomplete="email" inputmode="email"></label><div class="row"><button class="btn" type="submit">Enviar c\xF3digo</button></div></form><div class="note" id="lmsg"></div>'),document.getElementById("lf").onsubmit=async l=>{l.preventDefault();let g=document.getElementById("le").value.trim(),_=document.getElementById("lmsg");_.textContent="Enviando\u2026";let T=await It.auth.signInWithOtp({email:g,options:{shouldCreateUser:!1}});if(T.error){_.textContent="N\xE3o deu: "+T.error.message;return}qt.innerHTML=`<h2>Digite o c\xF3digo</h2><div class="sub">Enviado para ${et(g)}</div><form id="cf" class="form"><label>C\xF3digo<input id="cc" inputmode="numeric" autocomplete="one-time-code" required maxlength="10"></label><div class="row"><button class="btn" type="submit">Entrar</button></div></form><div class="note" id="cmsg"></div>`,document.getElementById("cf").onsubmit=async L=>{L.preventDefault();let z=document.getElementById("cmsg");z.textContent="Conferindo\u2026";let J=await It.auth.verifyOtp({email:g,token:document.getElementById("cc").value.replace(/\s/g,""),type:"email"});if(J.error){z.textContent="C\xF3digo n\xE3o confere: "+J.error.message;return}Du=J.data.session,Nt(),Pt("Bem-vindo, Kaio"),vr()}}},om=function(){let l=[...new Set([...Ge.filter(_=>_.scr&&!_.kaio).map(_=>_.room),"diretoria"])];hn(`<h2>Adicionar \xE0 equipe</h2><div class="sub">${et(i[t].nome)}</div>
  <form id="fa" class="form"><label>Tipo<select id="at"><option value="bot">Agente de IA</option><option value="pessoa">Pessoa</option></select></label>
  <label>Nome<input id="an" required maxlength="40" autocomplete="off" placeholder="ex.: Criadora de conte\xFAdo"></label>
  <label>Fun\xE7\xE3o<input id="ap" maxlength="80" autocomplete="off" placeholder="ex.: posts e v\xEDdeos da rematr\xEDcula"></label>
  <label>Sala<select id="as">${l.map(_=>`<option value="${_}" ${_==="marketing"?"selected":""}>${et(e[t][_]||_)}</option>`).join("")}</select></label>
  <label id="amw">Especialidade (biblioteca de agentes)<select id="am"><option value="">Nenhuma</option>${mc.map(_=>`<option value="${et(_.slug)}">${et((_.emoji||"")+" "+_.nome)}</option>`).join("")}</select></label>
  <div class="row"><button class="btn" type="submit">Adicionar</button></div></form><div class="note" id="amsg">${Vt?"Fica salvo no banco e aparece em todos os seus aparelhos.":"Modo demonstra\xE7\xE3o: fica s\xF3 neste aparelho."}</div>`);let g=document.getElementById("at");g.onchange=()=>document.getElementById("amw").style.display=g.value==="bot"?"":"none",document.getElementById("fa").onsubmit=async _=>{_.preventDefault();let T=document.getElementById("an").value.trim();if(!T)return;let L=g.value,z=document.getElementById("ap").value.trim(),J=document.getElementById("as").value,j=document.getElementById("am").value||null;if(!Vt){let O=xo();O.push({id:Date.now().toString(36),nome:T,papel:z,sala:J}),fc(O),gr(),Nt(),Pt(T+" entrou na equipe");return}document.getElementById("amsg").textContent="Salvando\u2026";let pe=await It.rpc("campus_criar_agente",{p_escritorio:t,p_nome:T,p_sala:J,p_papel:z||null,p_tipo:L,p_emoji:null,p_modelo:L==="bot"?j:null,p_cor:M[Mo(T)%6]});if(pe.error){document.getElementById("amsg").textContent="N\xE3o salvou: "+pe.error.message;return}Nt(),Pt(T+" entrou na equipe"),await vr()}},am=function(l){if(!Vt){Pt("Entre para falar com o setor");return}let g=zt.filter(O=>O.sala===l&&!O.tennis),_=Yn.filter(O=>O.sala===l),T=g.find(O=>O.tipo!=="pessoa"),L=e[t]?.[l]||l;if(!T){hn(`<h2>${et(L)}</h2><div class="sub">Setor sem agente</div><div class="note">Adicione um agente de IA nesta sala (bot\xE3o + / Adicionar \xE0 equipe) para poder passar pend\xEAncias ao setor.</div>`);return}let z=T.ids&&T.ids[0]||T.id,J=[...g,..._];hn(`<h2>\u{1F3E2} ${et(L)}</h2><div class="sub">Setor \xB7 ${J.length} na equipe</div>
   <div class="note" style="margin:6px 0 10px">${J.map(O=>et((O.emo||"\u{1F464}")+" "+O.nome)).join(" \xB7 ")}</div>
   <div class="sub" style="margin:6px 0">Falar com o setor inteiro \xB7 ${et(T.nome)} divide as tarefas</div><div id="sc2" class="lc"></div>
   <form id="scf" class="lcf" style="margin-bottom:14px"><label style="flex:1;display:flex"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Mensagem</span><input id="sci" maxlength="4000" autocomplete="off" placeholder="Passe as pend\xEAncias do setor"></label><button class="btn" type="submit">Enviar</button></form>`),clearInterval(vc);let j=document.getElementById("sc2"),pe=async()=>{if(!document.getElementById("sc2")){clearInterval(vc);return}let O=await It.from("conversa_mensagens").select("autor,texto,status,criado_em").eq("sala",l).eq("escritorio_id",t).order("criado_em",{ascending:!1}).limit(8);if(O.error)return;let de=O.data.reverse(),ze=de[de.length-1],De=ze&&ze.autor==="kaio"&&["pendente","lendo"].includes(ze.status);j.innerHTML=de.map(ve=>`<div class="lb ${ve.autor==="kaio"?"me":""}">${et(ve.texto)}</div>`).join("")+(De?`<div class="lb w">${et(T.nome)} est\xE1 organizando o setor\u2026</div>`:"")||'<div class="note">Mande a primeira mensagem para o setor.</div>',j.scrollTop=j.scrollHeight};pe(),vc=setInterval(pe,3e3),document.getElementById("scf").onsubmit=async O=>{O.preventDefault();let de=document.getElementById("sci"),ze=de.value.trim();if(!ze)return;de.value="";let De=(await It.auth.getUser()).data.user;if((await It.from("conversa_mensagens").insert({user_id:De.id,escritorio_id:t,bot_id:z,autor:"kaio",texto:ze,sala:l})).error){Pt("N\xE3o enviou"),de.value=ze;return}pe()}},Ou=function(){let l=Math.min(Dp.getDelta(),.05);if(vo+=l,Mt.on){Mt.t+=l/Mt.d;let _=Mt.t>=1?1:1-Math.pow(1-Mt.t,3);h.position.lerpVectors(Mt.p0,Mt.p1,_),u.target.lerpVectors(Mt.t0,Mt.t1,_),Mt.t>=1&&(Mt.on=!1)}Hp(l),u.update(),Np(l),Fp(l);for(let _ of vt)_.wander&&kp(_),X(_),Up(_,l);Z(l),C.visible=Ce.visible||S.phase!=="pousado",k.forEach(_=>{_.g.position.x+=_.d*_.v*l,_.g.position.x>120&&(_.g.position.x=-120),_.g.position.x<-120&&(_.g.position.x=120)}),dt.forEach((_,T)=>_.rotation.x=Math.sin(vo*2+T)*.5),b.traverse,fe[2].children.forEach(_=>{_.userData.spin&&(_.rotation.y+=l,_.position.y=2.2+Math.sin(vo*2)*.15)}),Ge.forEach(_=>{_.scr&&(_.scr.material=_.who?hm:um)});let g=h.position.distanceTo(u.target);zt.forEach(_=>Be(_.tag,_.m.g.position.clone().setY(_.m.g.position.y+(_.sit?2.1:2.5)),_.m.g.visible)),Be(ie.tag,ie.m.g.position.clone().setY(ie.m.g.position.y+(ie.sit?2.1:2.5)),ie.m.g.visible),q.forEach(_=>En(_.el,_.pos,ct===_.f&&g<70)),Ot.forEach(_=>En(_.el,_.pos,ct<0||g>60||Ut)),++Vp%6===0&&Ru(),Yn.forEach(_=>Be(_.tag,_.m.g.position.clone().setY(_.m.g.position.y+(_.sit?2.1:2.5)),_.m.g.visible)),++a%3===0&&(o.shadowMap.needsUpdate=!0),Cp(l),o.render(c,h),requestAnimationFrame(Ou)},i={escola:{nome:"Escola Prosperi",placa:"ESCOLA PROSPERI",kind:"escola",bots:[{id:"zeus",nome:"Zeus",emo:"\u26A1",cor:"#facc15",sala:"diretoria",st:"ok",papel:"Dire\xE7\xE3o geral",tarefas:[["Aprovar or\xE7amento de material 2027","ok",30],["Revisar contratos de fornecedores","wa",20]]},{id:"jarvis",nome:"Jarvis",emo:"\u{1F916}",cor:"#22d3ee",sala:"ia",st:"ok",papel:"Central de IA \xB7 resumo das 5h40",tarefas:[["Resumo falado das 5h40","ok",10],["Cobrar quem est\xE1 atrasado","ok",10]]},{id:"plutus",nome:"Plutus",emo:"\u{1F4B0}",cor:"#22c55e",sala:"financeiro",st:"la",papel:"Financeiro",tarefas:[["Conferir boletos vencidos","la",30],["Fechar caixa da semana","wa",20],["Lan\xE7ar notas no TecSof","ok",10]]},{id:"hermes",nome:"Hermes",emo:"\u{1F4E3}",cor:"#f97316",sala:"marketing",st:"wa",papel:"Marketing e comercial",tarefas:[["Post de rematr\xEDcula no Instagram","wa",20],["Fechar sistema da Rabbit (sexta)","ok",20]]},{id:"remat",nome:"Rematr\xEDculas",emo:"\u{1F392}",cor:"#ef4444",sala:"secretaria",st:"la",papel:"Secretaria",tarefas:[["Ligar para 5 fam\xEDlias pendentes","la",30],["Separar contratos assinados","ok",10]]},{id:"demeter",nome:"Dem\xE9ter & Atena",emo:"\u{1F3DB}\uFE0F",cor:"#a78bfa",sala:"coord",st:"ok",papel:"Coordena\xE7\xE3o pedag\xF3gica",tarefas:[["Revisar planejamento do 6\xBA ano","ok",20],["Curadoria liter\xE1ria 2027","wa",20]]},{id:"manut",nome:"Manuten\xE7\xE3o",emo:"\u{1F527}",cor:"#94a3b8",sala:"operacoes",st:"wa",papel:"Manuten\xE7\xE3o e servi\xE7os gerais",tarefas:[["Trocar l\xE2mpadas do corredor","wa",10],["Or\xE7amento da fachada","ok",20]]}]},pessoal:{nome:"Pessoal",placa:"KRBC",kind:"pessoal",bots:[{id:"jarvis",nome:"Jarvis",emo:"\u{1F916}",cor:"#22d3ee",sala:"ia",st:"ok",papel:"Central de IA",tarefas:[["Resumo falado das 5h40","ok",10]]},{id:"apolo",nome:"Apolo & Cronos",emo:"\u{1F9ED}",cor:"#60a5fa",sala:"coord",st:"wa",papel:"Agenda e rotina",tarefas:[["Planejar a semana","wa",20],["Revisar h\xE1bitos do m\xEAs","ok",10]]},{id:"jordan",nome:"Jordan Belfort",emo:"\u{1F4C8}",cor:"#22c55e",sala:"financeiro",st:"ok",papel:"Investimentos",tarefas:[["Revisar carteira","ok",20]]},{id:"jubileu",nome:"Jubileu",emo:"\u231A",cor:"#eab308",sala:"marketing",st:"wa",papel:"Rel\xF3gios",tarefas:[["Avaliar rel\xF3gio anunciado","wa",20]]},{id:"dumont",nome:"Santos Dumont",emo:"\u2708\uFE0F",cor:"#38bdf8",sala:"operacoes",st:"la",papel:"Avia\xE7\xE3o \xB7 aulas de PP",tarefas:[["Revisar mat\xE9ria da \xFAltima aula","la",20]]},{id:"federer",nome:"Federer",emo:"\u{1F3BE}",cor:"#a3e635",sala:"tenis",st:"ok",papel:"T\xEAnis e esporte",tarefas:[["Treino de t\xEAnis 18h","ok",20]]}]}},e={escola:{bib:"Biblioteca",coord:"Coordena\xE7\xE3o pedag\xF3gica",cafe:"Refeit\xF3rio & caf\xE9",cozinha:"Cozinha",secretaria:"Secretaria",lobby:"Recep\xE7\xE3o",prof:"Sala dos professores",financeiro:"Financeiro",reuniao:"Sala de reuni\xE3o",lounge:"Lounge",marketing:"Marketing & comercial",foco:"Ilha de foco",operacoes:"Manuten\xE7\xE3o & opera\xE7\xF5es",diretoria:"Diretoria",conselho:"Sala do conselho",ia:"Jarvis \xB7 Central de IA",deck:"Terra\xE7o"},pessoal:{bib:"Biblioteca",coord:"Agenda & rotina",cafe:"Cozinha & caf\xE9",cozinha:"Cozinha",secretaria:"Casa & documentos",lobby:"Entrada",prof:"Est\xFAdio",financeiro:"Investimentos",reuniao:"Sala de reuni\xE3o",lounge:"Lounge",marketing:"Rel\xF3gios",foco:"Ilha de foco",operacoes:"Avia\xE7\xE3o",diretoria:"Seu escrit\xF3rio",conselho:"Sala de projetos",ia:"Jarvis \xB7 Central de IA",deck:"Terra\xE7o"}},t="escola",n=220,s=document.getElementById("c"),r=/iPhone|iPad|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<900,o=new ha({canvas:s,antialias:!0,powerPreference:"default"});o.setPixelRatio(Math.min(devicePixelRatio,1.5)),s.addEventListener("webglcontextlost",l=>{l.preventDefault();let g=document.createElement("div");g.id="load",g.innerHTML='<div style="padding:24px;text-align:center">O 3D foi pausado pelo aparelho (mem\xF3ria).<br><button onclick="location.reload()" style="margin-top:12px;padding:10px 18px;border-radius:12px;border:0;font-weight:700">Recarregar</button></div>',document.body.appendChild(g)}),o.shadowMap.enabled=!0,o.shadowMap.type=Ta,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0;let a=0;o.toneMapping=wh,o.toneMappingExposure=1.05;let c=new da;c.background=new ht("#a9dcf7"),c.fog=new ua("#a9dcf7",180,420);let h=new en(42,1,.5,900);h.position.set(95,80,142);let u=new Ka(h,s);u.target.set(4,0,16),u.enableDamping=!0,u.dampingFactor=.08,u.maxPolarAngle=1.35,u.minDistance=7,u.maxDistance=260,u.screenSpacePanning=!1,c.add(new ya("#dff3ff","#6b8f4e",1.1));let d=new Ma("#fff4e0",2.4);d.position.set(60,110,45),d.castShadow=!0,d.shadow.mapSize.set(r?1024:2048,r?1024:2048),Object.assign(d.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:10,far:320}),d.shadow.bias=-4e-4,d.shadow.normalBias=.04,c.add(d);let p={},f=(l,g={})=>{let _=l+JSON.stringify(g);return p[_]||(p[_]=new Ui({color:l,roughness:.85,...g}))},x=new gi(1,1,1),R=[],M=["#7b5aa6","#3a8fd6","#a6cf4a","#ef8b3b","#e3423b","#f2d84b"],B=new Image,I=new rn(B);I.colorSpace=Qt;let U=[];B.onload=()=>{I.needsUpdate=!0,U.forEach(l=>l())},B.src="logo.png";let b=new At;c.add(b);let w=m(b,520,520,"#7fc35d",0,0,0);w.userData.ground=!0,R.push(w),m(b,240,14,"#3b3f46",0,.02,70);for(let l=-115;l<120;l+=9)m(b,4,.35,"#f5f5f4",l,.04,70);m(b,240,3,"#d6d3d1",0,.03,61.5),m(b,240,3,"#d6d3d1",0,.03,78.5);let N=-2,Y=44;m(b,52,24,"#4b5058",N,.025,Y);for(let l=0;l<10;l++)m(b,.2,7,"#f5f5f4",N-22.5+l*5,.04,Y-6.5),m(b,.2,7,"#f5f5f4",N-22.5+l*5,.04,Y+6.5);m(b,8,8,"#4b5058",N,.026,Y+16);let K=["#e3423b","#f8fafc","#1e293b","#3a8fd6","#a3a3a3","#f2d84b","#7b5aa6","#a6cf4a"];for(let l=0;l<9;l++)l%3!==1&&P(b,N-20+l*5,Y-6.5,Math.PI/2,K[l%8]),l%4!==2&&P(b,N-20+l*5,Y+6.5,-Math.PI/2,K[(l+3)%8]);let k=[0,1,2,3].map(l=>({g:P(b,-100+l*60,l%2?73:67,l%2?0:Math.PI,K[(l+1)%8]),d:l%2?1:-1,v:9+l*2}));[["#7b5aa6",-30],["#3a8fd6",-15],["#a6cf4a",0],["#ef8b3b",15],["#e3423b",30]].forEach(([l,g])=>{m(b,10,6,"#6aa84f",g,.03,-30);for(let _=0;_<6;_++){let T=new We(new _i(.45,0),f(l,{flatShading:!0}));T.position.set(g-3.5+_*1.4,.4,-30+(_%2?1.2:-1.2)),b.add(T)}});let H=["#4ade80","#22c55e","#65a30d","#86efac"];for(let l=-110;l<115;l+=11)ne(l,-48,1),Math.abs(l+2)>8&&ne(l,59,1),ne(l+5,82,1.1);for(let l=-46;l<60;l+=10)ne(-96,l,1.2),ne(96,l,1.2);m(b,30,12,"#e7e5e4",0,.03,20),[-11.5,11.5].forEach(l=>{m(b,3.2,8,"#e7e5e4",l,.03,29);for(let g=0;g<4;g++)m(b,2.6,.45,"#f8fafc",l,.045,33.2+g*1.1)}),m(b,70,3.4,"#e7e5e4",-48,.03,20),m(b,64,3.4,"#e7e5e4",42,.03,20),m(b,3.4,60,"#e7e5e4",-30,.03,-8);let W=new We(new Ln(16,2.5),new xn({map:F("ESCOLA PROSPERI","",{bg:"#ffffff"}),toneMapped:!1}));y(b,17,3.1,.6,"#ffffff",0,0,27.5);for(let l=0;l<5;l++)y(b,17/5,.35,.62,M[l],-6.8+l*3.4,0,27.5);W.position.set(0,1.75,27.85),b.add(W);for(let l=-12;l<=12;l+=6)if(l){v(b,.6,.7,.7,"#a8a29e",l,0,15.8);let g=new We(new _i(.75,0),f(M[(l/6+2+5)%5|0],{flatShading:!0}));g.position.set(l,1.2,15.8),b.add(g)}let he=4.2,te=44,ge=26,Se=-22,Ze=22,Q=-13,oe=13,be=l=>l*he+.3,fe=[0,1,2].map(()=>{let l=new At;return b.add(l),l}),Ce=new At;b.add(Ce);let je=new Ui({color:"#bfe6ff",transparent:!0,opacity:.22,roughness:.05,metalness:.2,depthWrite:!1}),Le=new Ui({color:"#e0f2fe",transparent:!0,opacity:.28,roughness:.05,depthWrite:!1}),_t="#e5e7eb",Ge=[],Ct=[[],[],[]],q=[],tn=[[{k:"bib",x0:-22,x1:-12,s:-1,t:"lib",c:"#d6b48a"},{k:"coord",x0:-12,x1:-3,s:-1,t:"desks",c:"#c7d2fe"},{k:"cafe",x0:3,x1:12,s:-1,t:"cafe",c:"#e8c9a0"},{k:"cozinha",x0:12,x1:22,s:-1,t:"kitchen",c:"#fef3c7"},{k:"secretaria",x0:-22,x1:-4,s:1,t:"desks",c:"#fde2c4"},{k:"lobby",x0:-4,x1:4,s:1,t:"lobby",c:"#ececec",open:!0},{k:"prof",x0:4,x1:22,s:1,t:"lounge",c:"#d9f99d"}],[{k:"financeiro",x0:-22,x1:-3,s:-1,t:"desks",c:"#bbf7d0"},{k:"reuniao",x0:3,x1:13,s:-1,t:"meet",c:"#ddd6fe"},{k:"lounge",x0:13,x1:22,s:-1,t:"lounge",c:"#fecdd3"},{k:"marketing",x0:-22,x1:-6,s:1,t:"desks",c:"#fed7aa"},{k:"foco",x0:-6,x1:6,s:1,t:"bench",c:"#e0f2fe"},{k:"operacoes",x0:6,x1:22,s:1,t:"desks",c:"#e5e7eb"}],[{k:"diretoria",x0:-22,x1:-3,s:-1,t:"dir",c:"#d6b48a"},{k:"conselho",x0:3,x1:22,s:-1,t:"meet",c:"#c7d2fe"},{k:"ia",x0:-22,x1:-6,s:1,t:"ai",c:"#0f2a33"},{k:"deck",x0:-6,x1:22,s:1,t:"deck",c:"#b07b4f",open:!0}]];for(let l=0;l<3;l++){let g=fe[l],_=be(l);g.position.y=_;let T=y(g,te+.6,.3,ge+.6,["#f2d84b","#3a8fd6","#a6cf4a"][l],0,-.3,0);T.userData.floor=l,R.push(T),m(g,te,3,"#e5e7eb",0,.012,0),y(g,6,2.8,.3,"#cbd5e1",0,0,-1.65),y(g,.3,2.8,11.4,"#cbd5e1",-3,0,-7.3),y(g,.3,2.8,11.4,"#cbd5e1",3,0,-7.3),y(g,6,2.8,.3,"#cbd5e1",0,0,Q+.15),m(g,5.6,11,"#94a3b8",0,.02,-7.3),y(g,1.6,2.4,.05,"#64748b",0,0,-1.47,{cast:!1});for(let j=0;j<8;j++)y(g,2.4,.25*(j+1),.9,"#e2e8f0",-1.4,0,-11.5+j*.9);for(let j of tn[l]){let pe=j.s<0?Q:1.5,O=j.s<0?-1.5:oe,de=(j.x0+j.x1)/2;m(g,j.x1-j.x0-.1,O-pe-.1,j.c,de,.015,(pe+O)/2),Ct[l].push({...j,zA:pe,zB:O,cx:de});let ze=j.s<0?-1.5:1.5,De=(j.x1-j.x0-1.8)/2;if(!j.open){let ve=M[(Math.round(de)+l*3+20)%5];y(g,.16,2.75,.22,ve,de-.95,0,ze),y(g,.16,2.75,.22,ve,de+.95,0,ze),y(g,2.06,.22,.22,ve,de,2.6,ze),m(g,1.7,1.4,ve,de,.02,ze+(j.s<0?-.75:.75)).material=f(ve,{transparent:!0,opacity:.45})}j.open||(y(g,De,2.6,.08,Le,j.x0+De/2,0,ze,{cast:!1}),y(g,De,2.6,.08,Le,j.x1-De/2,0,ze,{cast:!1}),y(g,j.x1-j.x0,.08,.12,_t,de,2.6,ze)),j.x0>Se+.1&&!(l===0&&j.k==="lobby")&&y(g,.08,2.6,O-pe,Le,j.x0,0,(pe+O)/2,{cast:!1}),$e(g,l,j),q.push({k:j.k,f:l,pos:new D(de,_+3,(pe+O)/2)})}let L=he-.3,z=(j,pe,O,de)=>{let ze=new We(x,je);ze.scale.set(j,L,.06),ze.position.set(pe,L/2,O),ze.rotation.y=de,g.add(ze)};l===0?(z(18,-13,oe,0),z(18,13,oe,0)):l===2?z(16,-14,oe,0):z(te,0,oe,0),z(te,0,Q,0),z(ge,Se,0,Math.PI/2),z(ge,Ze,0,Math.PI/2);let J=l;for(let j=Se;j<=Ze;j+=2.2){let pe=M[J++%5];!(l===0&&Math.abs(j)<4)&&!(l===2&&j>-6)&&y(g,.22,L,.3,pe,j,0,oe+.1),y(g,.22,L,.3,pe,j,0,Q-.1)}for(let j=Q;j<=oe;j+=2.2){let pe=M[J++%5];y(g,.3,L,.22,pe,Se-.1,0,j),y(g,.3,L,.22,pe,Ze+.1,0,j)}l===2&&(y(g,28,1.1,.08,je,8,0,oe,{cast:!1}),y(g,28,.08,.12,_t,8,1.1,oe))}{let l=be(3);Ce.position.y=l,y(Ce,te+.6,.3,ge+.6,"#e2e8f0",0,-.3,0);for(let T=0;T<5;T++){let L=(te+.6)/5,z=Se-.3+L*(T+.5);y(Ce,L,.9,.3,M[T],z,0,Q-.15),y(Ce,L,.9,.3,M[4-T],z,0,oe+.15)}y(Ce,.3,.9,ge,M[1],Se-.15,0,0),y(Ce,.3,.9,ge,M[3],Ze+.15,0,0);for(let T=-19;T<-3;T+=2.4)for(let L=-10;L<=-3;L+=2.6){let z=y(Ce,2,.08,1.4,f("#1e3a8a",{metalness:.4,roughness:.3}),T,.6,L);z.rotation.x=-.3}m(Ce,22,10,"#b07b4f",9,.02,5);for(let T=0;T<20;T+=4)ne(0,0,0);for(let T=1;T<19;T+=4.5){let L=new At;v(L,.12,.16,1.2,"#8b5a2b",0,0,0,6);let z=new We(new _i(1,0),f("#22c55e",{flatShading:!0}));z.position.y=1.8,z.castShadow=!0,L.add(z),L.position.set(T,0,8),Ce.add(L)}v(Ce,3.6,3.6,.06,"#334155",15,0,-6,24),m(Ce,.8,3.4,"#facc15",15,.08,-6),m(Ce,2.4,.8,"#facc15",15,.08,-6),y(Ce,6,3,4,"#64748b",0,0,-7);let g=new We(new Ln(22,3.4),new xn({map:F("PROSPERI",null),transparent:!0})),_=new We(new Ln(8,9),new xn({map:I,transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(-12,.06,6),Ce.add(_),g.position.set(-8,2.4,oe+.35),Ce.add(g),Ce.userData.logo=g,y(Ce,22.5,2.6,.2,"#ffffff",-8,.7,oe+.15)}{let l=fe[0];[-4.1,4.1].forEach((_,T)=>y(l,.5,3.8,.5,M[T?4:1],_,0,oe+.3)),y(l,8.7,.6,.5,M[0],0,3.6,oe+.3);let g=new We(new Ln(6,.5),new xn({map:F("ENTRADA",null),transparent:!0}));g.position.set(0,3.9,oe+.57),l.add(g),m(b,8,4,M[5],0,.035,oe+3)}let C=new At;{let l=new We(new bn(1.1,14,10),f("#e3423b"));l.scale.set(1.6,1,1),l.castShadow=!0,C.add(l);let g=new We(new bn(.75,12,8),f("#bfe6ff",{roughness:.1,metalness:.3}));g.position.set(1.05,.15,0),g.scale.set(1,.8,.95),C.add(g),y(C,3.4,.28,.28,"#e3423b",-2.6,.1,0),y(C,.18,1,.7,"#f2d84b",-4.2,.1,0),[-.7,.7].forEach(L=>y(C,2.6,.1,.1,"#334155",0,-1.15,L)),[-.6,.6].forEach(L=>[-.7,.7].forEach(z=>y(C,.08,.5,.08,"#334155",L,-1.1,z)));let _=new At;_.position.y=1.25,C.add(_),y(_,7,.06,.3,"#1f2937",0,0,0),y(_,.3,.06,7,"#1f2937",0,0,0),v(C,.08,.08,.35,"#1f2937",0,.95,0,6),C.userData.rot=_;let T=new At;T.position.set(-4.2,.3,.38),C.add(T),y(T,.06,1.4,.12,"#1f2937",0,-.7,0),C.userData.tr=T,[1,-1].forEach(L=>{let z=new We(new Ln(1.15,1.3),new xn({map:I,transparent:!0,depthWrite:!1}));z.position.set(-.15,.05,L*1.13),z.rotation.y=L>0?0:Math.PI,C.add(z)})}C.rotation.order="YXZ";let S={x:15,z:-6,y0:be(3)+1.25,t:0,phase:"pousado",wait:30};C.position.set(S.x,S.y0,S.z),b.add(C),y(b,te+2,.3,ge+2,"#cbd5e1",0,0,0);let ae=32,ce=62,re=-11,Pe=11;m(b,ce-ae+4,Pe-re+4,"#15803d",(ae+ce)/2,.03,0);for(let l=0;l<6;l++)m(b,(ce-ae)/6,Pe-re,l%2?"#16a34a":"#22a34d",ae+(l+.5)*(ce-ae)/6,.035,0);let xe=(l,g,_,T)=>m(b,l,g,"#f8fafc",_,.04,T);xe(ce-ae,.15,47,re),xe(ce-ae,.15,47,Pe),xe(.15,Pe-re,ae,0),xe(.15,Pe-re,ce,0),xe(.15,Pe-re,47,0);{let l=new We(new kr(2.9,3.05,40),f("#f8fafc"));l.rotation.x=-Math.PI/2,l.position.set(47,.045,0),b.add(l)}[ae,ce].forEach((l,g)=>{let _=g?1:-1;y(b,.12,2,.12,"#f8fafc",l+_*.8,0,-2.5),y(b,.12,2,.12,"#f8fafc",l+_*.8,0,2.5),y(b,.12,.12,5.1,"#f8fafc",l+_*.8,2,0),xe(.15,9,l-_*4,0)});for(let l=ae-2;l<=ce+2;l+=3)y(b,.08,4,.08,"#334155",l,0,re-2),y(b,.08,4,.08,"#334155",l,0,Pe+2);y(b,ce-ae+4,4,.03,new Ui({color:"#334155",transparent:!0,opacity:.18}),47,0,re-2,{cast:!1}),y(b,ce-ae+4,4,.03,new Ui({color:"#334155",transparent:!0,opacity:.18}),47,0,Pe+2,{cast:!1});let Ie=[];for(let l=0;l<2;l++){let g=Pe+3.6+l*1.4,_=l*.5;y(b,18,_+.05,1.2,"#cbd5e1",47,0,g+.2);let T=y(b,18,.12,.5,M[l+1],47,_+.33,g);for(let L=39;L<=55;L+=1.6){let z={id:Ge.length,f:0,o:!0,x:L,z:g+.05,ry:Math.PI,room:"arquibancada",who:null,h:_};Ge.push(z),Ie.push(z)}T.userData.seat=Ie[Ie.length-3],R.push(T)}let Xe=46,ue=34;m(b,30,16,"#2563eb",Xe,.03,ue),m(b,23.8,11,"#1d4ed8",Xe,.035,ue),[[23.8,.1,0,-5.5],[23.8,.1,0,5.5],[23.8,.1,0,-4.1],[23.8,.1,0,4.1],[.1,11,-11.9,0],[.1,11,11.9,0],[.1,8.2,-6.4,0],[.1,8.2,6.4,0],[12.8,.1,0,0]].forEach(([l,g,_,T])=>m(b,l,g,"#f8fafc",Xe+_,.04,ue+T)),y(b,.08,1,11.8,f("#f8fafc",{transparent:!0,opacity:.6}),Xe,0,ue,{cast:!1});let _e=-58,Te=-6;m(b,52,62,"#86d16a",_e,.02,Te);let Je=new We(new Ks(7,28),f("#38bdf8",{roughness:.15,metalness:.1}));Je.rotation.x=-Math.PI/2,Je.position.set(_e-8,.05,Te-14),b.add(Je),m(b,18,14,"#fde68a",_e+10,.04,Te+16),y(b,.1,2.4,.1,"#f8fafc",_e+6,0,Te+16),y(b,.1,2.4,.1,"#f8fafc",_e+14,0,Te+16),y(b,8,.05,.02,"#f8fafc",_e+10,2.2,Te+16),y(b,3,2.4,3,"#f43f5e",_e+8,0,Te-2);let Ue=y(b,1,.1,4,"#facc15",_e+8,1.2,Te+1.6);Ue.rotation.x=.55,y(b,.15,2.6,.15,"#0ea5e9",_e-4,0,Te-1),y(b,.15,2.6,.15,"#0ea5e9",_e+1,0,Te-1),y(b,5.2,.15,.15,"#0ea5e9",_e-1.5,2.6,Te-1);let dt=[];[-3,0].forEach(l=>{let g=new At;g.position.set(_e+l+.5,2.6,Te-1),y(g,.02,1.9,.02,"#94a3b8",-.25,-1.9,0),y(g,.02,1.9,.02,"#94a3b8",.25,-1.9,0),y(g,.6,.06,.3,"#f43f5e",0,-1.95,0),b.add(g),dt.push(g)});for(let l=0;l<26;l++){let g=l*2.4,_=14+l*37%10;ne(_e+Math.cos(g)*_*1.3,Te+Math.sin(g)*_*1.5,.9+l%3*.2)}let tt=[];[[_e-14,Te+4],[_e+2,Te-14],[_e-2,Te+12],[_e+14,Te-6]].forEach(([l,g],_)=>{y(b,2,.45,.6,"#92400e",l,0,g),tt.push({x:l,z:g+.6,ry:Math.PI})}),m(b,3,40,"#e7e5e4",_e+4,.035,Te),m(b,30,3,"#e7e5e4",_e,.035,Te+6);let xt=new ns(.22,.38,4,8),G=new ns(.07,.45,3,6),Ee=new ns(.09,.62,3,6),se=new is(.26,.26,.36,6),le=new bn(.2,12,10),Ae=new bn(.055,8,6),Re=new bn(.028,6,5),vt=[],ie=null,ft=["#f1c27d","#e0ac69","#c68642","#8d5524","#ffdbac"],cn=["#ef4444","#f59e0b","#10b981","#3b82f6","#8b5cf6","#ec4899","#f8fafc"],zt=[],_o={};tn.forEach((l,g)=>l.forEach(_=>_o[_.k]=g));let ee=new We(new bn(.22,10,8),f("#f8fafc"));ee.castShadow=!0,b.add(ee);let V={x:47,z:0,vx:0,vz:0,last:null},$=[0,0],me=[];for(let l=0;l<10;l++){let g=l<5?0:1,_=g?50+l%5%3*4:44-l%5%3*4,T=-7+l%5*3.5,L=wn({npc:!0,o:!0,f:0,x:_,z:T,speed:3.4,look:{shirt:g?"#f8fafc":"#eab308",pants:g?"#1d4ed8":"#111827",skin:ft[l%5],hair:"#1c1917"}});L.home={x:_,z:T},L.team=g,me.push(L)}let Oe=wn({npc:!0,o:!0,f:0,x:Xe+9,z:ue,speed:4,look:{shirt:"#f8fafc",pants:"#f8fafc",skin:ft[1]}}),Ne=wn({npc:!0,o:!0,f:0,x:Xe-9,z:ue,speed:4,look:{shirt:"#ef8b3b",pants:"#1f2937",skin:ft[3],hair:"#1c1917"}}),Fe=!1,Qe=[0,0];Me(Oe,"#e3423b"),Me(Ne,"#3a8fd6");let ke=new We(new bn(.09,8,6),f("#d9f99d",{emissive:"#a3e635",emissiveIntensity:.4}));b.add(ke);let Ve={t:0,dir:1,z0:ue,z1:ue},bt=[];for(let l=0;l<7;l++){let g=wn({npc:!0,o:!0,f:0,x:_e+(Math.random()-.5)*30,z:Te+(Math.random()-.5)*36,speed:1.1+Math.random()*.6,look:{shirt:cn[l%7],skin:ft[l%5],pants:l%2?"#1e3a8a":"#374151",hair:["#1c1917","#78350f","#facc15"][l%3]}});l>3&&g.m.g.scale.setScalar(.7),bt.push(g),g.wander=!0}{let l=Ge.filter(_=>_.scr&&!_.kaio&&!["ia","diretoria"].includes(_.room)),g=0;l.forEach((_,T)=>{if(T%3!==0||g>=22)return;g++;let L=wn({staff:!0,o:!1,f:_.f,x:_.x,z:_.z,speed:1.4,look:{shirt:cn[T%7],skin:ft[T%5],pants:["#1f2937","#334155","#1e3a8a"][T%3],hair:["#1c1917","#78350f","#facc15","#a8a29e"][T%4]}});L.seat=_,_.who=L,L.sit=!0,L.state="sit",L.timer=20+Math.random()*90,L.m.g.rotation.y=_.ry,L.home=_})}ie=wn({isPlayer:!0,nome:"Voc\xEA",o:!1,f:2,x:-14,z:-6,speed:2.6,look:{shirt:"#0f172a",pants:"#334155",skin:"#e0ac7e",hair:"#1c1917"}});{let l=Ge.find(g=>g.kaio);ie.x=l.x,ie.z=l.z,ie.seat=l,l.who=ie,ie.sit=!0,ie.state="sit",ie.timer=1e9,ie.m.g.rotation.y=l.ry}let gt=document.getElementById("labels");q.forEach(l=>{let g=document.createElement("div");g.className="room",g.style.pointerEvents="auto",g.style.cursor="pointer",g.onclick=_=>{_.stopPropagation(),am(l.k)},gt.appendChild(g),l.el=g});let Ot=[["Quadra society",47,3,re-4],["Quadra de t\xEAnis",Xe,3,ue-9],["Parque",_e,4,Te-24],["Beach play",_e+10,2,Te+16],["Estacionamento",N,2,Y],["Entrada",0,3,18]].map(([l,g,_,T])=>{let L=document.createElement("div");return L.className="room out",L.textContent=l,gt.appendChild(L),{el:L,pos:new D(g,_,T)}});ie.tag=document.createElement("div"),ie.tag.className="tag me",ie.tag.innerHTML="<i></i>Voc\xEA",gt.appendChild(ie.tag);let rt=new D,ct=-1,Ut=!1,Mt={on:!1,t:0,p0:new D,p1:new D,t0:new D,t1:new D},Tt=l=>l.o?!0:ct===l.f,_n=new wa,Mi=new ye,Ht=null;s.addEventListener("pointerdown",l=>{Ht={x:l.clientX,y:l.clientY,t:performance.now()}}),s.addEventListener("pointerup",l=>{if(!Ht)return;Math.hypot(l.clientX-Ht.x,l.clientY-Ht.y)<8&&performance.now()-Ht.t<450&&qn(l),Ht=null});let Xn=l=>{for(;l;){if(!l.visible)return!1;l=l.parent}return!0},Bi=[],Ap=new kr(.55,.75,32),Rp=new Ks(.14,16),Pp=document.getElementById("hint"),pu=document.getElementById("sheet"),qt=document.getElementById("sc"),et=l=>String(l).replace(/[&<>"']/g,g=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[g]),ic={ok:"var(--ok)",wa:"var(--wa)",la:"var(--la)"},Ip={ok:"no prazo",wa:"chegando",la:"atrasada"};document.getElementById("sx").onclick=Nt,qt.addEventListener("click",l=>{let g=l.target.closest("[data-b]");if(!g)return;let _=i[t].bots.find(L=>L.id===g.dataset.b),T=_.tarefas[+g.dataset.i];T[3]||rm(_,T,g).then(L=>{if(!L)return;g.disabled=!0,g.textContent="Feito",g.closest(".task").querySelector(".d").style.background="var(--cy)";let z=zt.find(J=>J.id===_.id);if(z){z.jump=1;let J=_.tarefas.filter(j=>!j[3]);_.st=J.some(j=>j[1]==="la")?"la":J.some(j=>j[1]==="wa")?"wa":"ok",z.st=_.st,z.tag.className="tag "+{ok:"",wa:"warn",la:"late"}[_.st]}rc()})});let oc=document.getElementById("toast"),_u,Lp=()=>{let l=i[t].bots.flatMap(L=>L.tarefas),g=l.filter(L=>L[3]).length,_=l.filter(L=>L[1]==="la"),T=_.filter(L=>L[3]).length;return[["Confirmar 3 tarefas hoje",Math.min(g,3),3,50],["Zerar as atrasadas",T,_.length||1,80],["Ronda: conversar com 5 setores",Math.min(yo.size,5),5,50],["Sentar na arquibancada",ie.seat&&ie.seat.room==="arquibancada"?1:0,1,0]]};document.querySelectorAll("#tabs button").forEach(l=>l.onclick=()=>{document.querySelectorAll("#tabs button").forEach(_=>_.classList.toggle("on",_===l));let g=l.dataset.t;if(g==="campus"&&(Nt(),ln(-1)),g==="tarefas"&&Vt&&gc()){Nt(),An.abrir();return}g==="tarefas"&&hn(`<h2>Tarefas</h2><div class="sub">${et(i[t].nome)} \xB7 toque em Confirmar quando estiver feito</div>`+i[t].bots.map(_=>sc(_).replace(/<div class="n">/g,`<div class="n"><small>${et(_.emo+" "+_.nome)}</small>`)).join("")+(Vt?"":'<div class="note">Dados de exemplo.</div>')),g==="missoes"&&hn('<h2>Miss\xF5es do dia</h2><div class="sub">Recompensa s\xF3 com trabalho confirmado</div>'+Lp().map(_=>`<div class="task"><div class="n">${et(_[0])}<small>${_[1]}/${_[2]} \xB7 +${_[3]} XP</small><div class="prog"><i style="width:${Math.round(_[1]/_[2]*100)}%"></i></div></div></div>`).join("")),g==="bots"&&(hn(`<h2>Equipe</h2><div class="sub">${et(i[t].nome)}</div>`+zt.map(_=>`<div class="bot" data-id="${_.id}"><div class="av" style="background:${_.cor}33">${et(_.emo)}</div><div class="n" style="flex:1"><b>${et(_.nome)}</b><small style="display:block;color:var(--mut)">${et(_.papel)}</small></div><span class="d" style="width:10px;height:10px;border-radius:50%;background:${ic[_.st]}"></span></div>`).join("")),qt.querySelectorAll(".bot").forEach(_=>_.onclick=()=>Si(zt.find(T=>T.id===_.dataset.id))),Vt?(qt.insertAdjacentHTML("beforeend",'<div class="row"><button class="btn" id="addA">Adicionar \xE0 equipe</button></div>'),document.getElementById("addA").onclick=om):Kp())}),document.querySelectorAll("#floors button").forEach(l=>l.onclick=()=>ln(+l.dataset.f)),document.querySelectorAll("#offices button[data-o]").forEach(l=>l.onclick=()=>{l.dataset.o!==t&&(t=l.dataset.o,document.querySelectorAll("#offices button").forEach(g=>g.classList.toggle("on",g===l)),Nt(),E())});let Dp=new Sa,vo=0,Op=()=>zt.find(l=>l.tennis);addEventListener("resize",yu),yu(),(()=>{let l=new Date().getHours();return l>=18||l<6})()&&(c.background.set("#0b1630"),c.fog.color.set("#0b1630"),d.intensity=.5,d.color.set("#9db4ff"),c.children.find(l=>l.isHemisphereLight).intensity=.45,fe.forEach((l,g)=>{let _=new ba("#ffe7b0",40,40);_.position.set(0,3.4,0),l.add(_)}),je.color.set("#ffd58a"),je.opacity=.3,je.emissive=new ht("#ffb347"),je.emissiveIntensity=.35);let xu=[[],[],[]];for(let l=0;l<3;l++){let g=xu[l];for(let _ of Ct[l]){let T=_.s<0?-1.5:1.5;_.open||g.push([_.x0,T,_.cx-.9,T],[_.cx+.9,T,_.x1,T]),_.x0>Se+.1&&!(l===0&&_.k==="lobby")&&g.push([_.x0,_.zA,_.x0,_.zB])}g.push([Se,Q,Ze,Q],[Se,Q,Se,oe],[Ze,Q,Ze,oe]),l===0?g.push([Se,oe,-4,oe],[4,oe,Ze,oe],[-4,1.55,-1.2,1.55],[1.2,1.55,4,1.55]):g.push([Se,oe,Ze,oe]),g.push([-3,Q,-3,-1.5],[3,Q,3,-1.5],[-3,-1.5,3,-1.5])}let zp=(l,g)=>l>Se&&l<Ze&&g>Q&&g<oe,Tn={x:0,y:0,on:!1},zi=document.getElementById("joy"),Mu=zi.querySelector("i"),ac=document.getElementById("joyT");ac.onclick=()=>{let l=document.getElementById("joy").style.display==="none";wu(l),l||(Tn.on=!1,Tn.x=Tn.y=0)};let Eu="1";try{Eu=localStorage.getItem("campus.joy")||"1"}catch{}wu(Eu!=="0"),zi.addEventListener("pointerdown",l=>{Tn.on=!0,zi.setPointerCapture(l.pointerId),Su(l),pr(),Ut||mr()}),zi.addEventListener("pointermove",l=>{Tn.on&&Su(l)});let Tu=()=>{Tn.on=!1,Tn.x=Tn.y=0,Mu.style.transform=""};zi.addEventListener("pointerup",Tu),zi.addEventListener("pointercancel",Tu);let jn={};addEventListener("keydown",l=>{jn[l.key.toLowerCase()]=!0}),addEventListener("keyup",l=>{jn[l.key.toLowerCase()]=!1});let cc=new D;document.getElementById("fol").onclick=()=>{Ut?(Ut=!1,document.getElementById("fol").classList.remove("on")):mr()};let lc=document.getElementById("act"),hc=null,Vp=0,yo=new Set,Au=!1,uc=(l,g,_,T)=>Math.hypot(l.x-g,l.z-_)<T;lc.onclick=()=>{hc&&hc.fn(),Ru()};let Yp={la:["T\xF4 atrasado nisso, me d\xE1 uma for\xE7a?","Isso aqui venceu, preciso da sua decis\xE3o."],wa:["T\xE1 chegando o prazo, j\xE1 t\xF4 em cima.","Faltam poucos dias, vou fechar."],ok:["Tudo em dia por aqui!","Sem pend\xEAncia, chefe."]},Zp=Si;Si=function(l,g){if(Zp(l),Vt&&!l.pessoa&&cm(l),g&&!Vt){let _=Yp[l.st];qt.querySelector(".sub").insertAdjacentHTML("afterend",`<div class="say">\u201C${et(_[Math.floor(Math.random()*_.length)])}\u201D</div>`)}};let Yn=[],Pu=()=>"jarvis.campus.pessoas."+t,xo=()=>{try{return JSON.parse(localStorage.getItem(Pu())||"[]")}catch{return[]}},fc=l=>{try{localStorage.setItem(Pu(),JSON.stringify(l))}catch{}},Jp=()=>[...new Set(Ge.filter(l=>l.scr&&!l.kaio).map(l=>l.room))],Iu="https://qydpjcudcnirhybwlnhs.supabase.co",Lu="sb_publishable_41C_vG_CaaYvwiNhyGb88A_yQgSwqC1",It=null,Vt=!1,Du=null,mc=[];try{It=yp(Iu,Lu,{auth:{persistSession:!0,storageKey:"jarvis.sb",autoRefreshToken:!0}})}catch{It=null}let An=null,_r=document.getElementById("mode"),em={atrasado:"la",chegando:"wa",no_prazo:"ok"},tm={gestao:"coord",comercial:"marketing",dinheiro:"financeiro",manutencao:"operacoes",central:"ia",pessoal:"coord","smash-point":"tenis"},Mo=l=>{let g=0;for(let _ of String(l))g=g*31+_.charCodeAt(0)|0;return Math.abs(g)};async function Uu(){let[l,g,_,T,L,z,J]=await Promise.all([It.from("escritorios").select("id,nome,emoji,cor,tipo,ordem").order("ordem"),It.from("bots").select("id,nome,emoji,sala,tipo,cor,missao,modelo_slug,escritorio_id,area_id,visual").eq("ativo",!0),It.from("itens_situacao").select("id,bot_id,titulo,prazo,xp,situacao,status,escritorio_id").eq("ativo",!0).in("situacao",["atrasado","chegando","no_prazo"]),It.from("respostas").select("item_id,resposta,extra,criado_em").order("criado_em",{ascending:!1}).limit(600),It.from("xp_eventos").select("pontos"),It.from("agente_modelos").select("slug,nome,emoji,divisao").order("nome"),It.from("pendencia_marcas").select("item_id")]);for(let O of[l,g,_,L])if(O.error)throw O.error;let j=new Set((J&&J.data||[]).map(O=>O.item_id));_.data=_.data.filter(O=>!j.has(O.id)),mc=z.data||[];let pe={};(T&&T.data||[]).forEach(O=>{pe[O.item_id]||(pe[O.item_id]=O.resposta==="texto"||!O.resposta?O.extra||"":O.resposta)});for(let O of Object.keys(i))delete i[O];for(let O of l.data){let de=/pessoal/i.test(O.nome)||O.tipo==="pessoal"?"pessoal":"escola";e[O.id]=e[de];let ze={},De=[];for(let ve of g.data.filter(qe=>qe.escritorio_id===O.id)){let qe=ve.sala||tm[ve.area_id]||"foco",Ke=ve.nome+"|"+qe,Yt=_.data.filter(Zt=>Zt.bot_id===ve.id&&Zt.status!=="fechado").map(Zt=>[Zt.titulo||"Sem t\xEDtulo",em[Zt.situacao]||"ok",Zt.xp||10,!1,Zt.id,Zt.prazo,Zt.status==="respondido"?String(pe[Zt.id]||"respondida").slice(0,60):""]);if(ze[Ke]){ze[Ke].tarefas.push(...Yt),ze[Ke].ids.push(ve.id);continue}let Rn=mc.find(Zt=>Zt.slug===ve.modelo_slug),ii={id:ve.id,ids:[ve.id],nome:ve.nome,emo:ve.emoji||(ve.tipo==="pessoa"?"\u{1F464}":"\u{1F916}"),cor:ve.cor||M[Mo(ve.id)%6],sala:qe,tipo:ve.tipo||"bot",papel:ve.missao||(Rn?Rn.nome:ve.tipo==="pessoa"?"Equipe":"Agente"),tarefas:Yt,criado:ve.id.startsWith("app-"),visual:ve.visual||{}};ze[Ke]=ii,De.push(ii)}De.forEach(ve=>{ve.tarefas.sort((qe,Ke)=>({la:0,wa:1,ok:2})[qe[1]]-{la:0,wa:1,ok:2}[Ke[1]]),ve.st=ve.tarefas.some(qe=>qe[1]==="la")?"la":ve.tarefas.some(qe=>qe[1]==="wa")?"wa":"ok"}),i[O.id]={nome:O.nome,placa:de==="pessoal"?"KRBC":(de==="escola"&&!/^escola/i.test(O.nome)?"ESCOLA ":"")+O.nome.toUpperCase(),kind:de,bots:De}}n=(L.data||[]).reduce((O,de)=>O+(de.pontos||0),0),i[t]||(t=Object.keys(i).find(O=>i[O].kind==="escola")||Object.keys(i)[0])}async function vr(){try{await _c(Uu(),9e3),Vt=!0,Nu(),E(),ws(),_r.style.display="none",gc()?.atualizar();let l=document.getElementById("mdTop");l&&(l.hidden=!1,l.onclick=T=>{T.stopPropagation(),Nt(),An.abrir()});let g=document.getElementById("rel");g&&(g.style.cursor="pointer",g.onclick=()=>{Nt(),An.abrir()});let _=document.querySelector("#tabs [data-t=tarefas]");_&&!_.dataset.md&&(_.dataset.md=1,_.lastChild.textContent="Meu dia",_.insertAdjacentHTML("beforeend",' <b id="mdN" style="font-size:10px"></b>'))}catch{Vt=!1,bo("N\xE3o consegui ler o banco agora. Mostrando exemplo.",{t:"Tentar de novo",fn:vr})}}async function im(){if(!It){bo("Modo demonstra\xE7\xE3o");return}let l=null;try{l=(await _c(It.auth.getSession(),4e3)).data.session}catch{l=null}if(l)return Du=l,vr();try{let g=await _c(fetch(Iu+"/auth/v1/health",{headers:{apikey:Lu}}),4e3);if(!g.ok&&g.status!==401)throw 0;bo("Modo demonstra\xE7\xE3o",{t:"Entrar",fn:sm})}catch{bo("Modo demonstra\xE7\xE3o \xB7 os dados reais abrem no app do Jarvis")}}async function rm(l,g,_){if(!Vt||!g[4])return g[3]=!0,gu(g[2]),!0;_.disabled=!0,_.textContent="Salvando\u2026";let T=await It.rpc("campus_confirmar_item",{p_item:g[4],p_obs:"confirmado no campus"});if(T.error)return _.disabled=!1,_.textContent="Confirmar",Pt("N\xE3o salvou"),!1;g[3]=!0;let L=Math.floor(n/100)+1,z=Math.max(0,(T.data.xp_total||n)-n);n=T.data.xp_total??n,ws();let J=Math.floor(n/100)+1;return Pt(J>L?"N\xEDvel "+J+"!":z?"+"+z+" XP":"Confirmado"),!0}let vc=null,yc=null;async function cm(l){clearInterval(yc);let g=qt.querySelector(".say")||qt.querySelector(".sub"),_=l.tipo==="pessoa";g.insertAdjacentHTML("afterend",`<div class="sub" style="margin:6px 0 6px">${_?"Recados para "+et(l.nome)+" \xB7 ela l\xEA quando entrar no Jarvis":"Conversa com "+et(l.nome)}</div><div id="lc" class="lc"></div>
   <form id="lcf" class="lcf" style="margin-bottom:14px"><label style="flex:1;display:flex"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Mensagem</span><input id="lci" maxlength="4000" autocomplete="off" placeholder="${_?"Deixe um recado para ":"Escreva para "}${et(l.nome)}"></label><button class="btn" type="submit">Enviar</button></form>`);let T=document.getElementById("lc"),L=async()=>{if(!document.getElementById("lc")){clearInterval(yc);return}let z=document.getElementById("lc"),J=await It.from("conversa_mensagens").select("autor,texto,status,criado_em").is("sala",null).in("bot_id",l.ids||[l.id]).order("criado_em",{ascending:!1}).limit(6);if(J.error)return;let j=J.data.reverse().filter(de=>!(_&&de.autor==="bot")),pe=j[j.length-1],O=!_&&pe&&pe.autor==="kaio"&&["pendente","lendo"].includes(pe.status);T.innerHTML=j.map(de=>`<div class="lb ${de.autor==="kaio"?"me":""}">${et(de.texto)}</div>`).join("")+(O?`<div class="lb w">${pe.status==="lendo"?et(l.nome)+" est\xE1 lendo\u2026":Date.now()-new Date(pe.criado_em)>18e4?"Entregue. Ainda sem resposta: o OpenBot responde quando o computador est\xE1 ligado.":"Entregue. Aguardando "+et(l.nome)+"\u2026"}</div>`:"")||(_?'<div class="note">Nenhum recado ainda.</div>':'<div class="note">Mande a primeira mensagem.</div>')};await L(),T.scrollTop=T.scrollHeight,yc=setInterval(()=>L().then(()=>{T.scrollTop=T.scrollHeight}),4e3),document.getElementById("lcf").onsubmit=async z=>{z.preventDefault();let J=document.getElementById("lci"),j=J.value.trim();if(!j)return;J.value="";let pe=(await It.auth.getUser()).data.user;if((await It.from("conversa_mensagens").insert({user_id:pe.id,bot_id:l.id,autor:"kaio",texto:j})).error){Pt("N\xE3o enviou"),J.value=j;return}L()}}async function lm(l){if(!Vt)return;if((await It.from("bots").update({ativo:!1}).in("id",l.ids||[l.id])).error){Pt("N\xE3o removeu");return}Nt(),Pt(l.nome+" saiu da equipe"),vr()}E(),ws(),setTimeout(pr,7e3),im(),/\/campus\//.test(location.pathname)&&(document.getElementById("sair").hidden=!1);let hm=f("#38bdf8",{emissive:"#0ea5e9",emissiveIntensity:.9}),um=f("#1f2937");Ou();let Fu=document.getElementById("load");Fu.style.opacity=0,setTimeout(()=>Fu.remove(),700)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
