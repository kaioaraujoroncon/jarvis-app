(()=>{var Sm=Object.create;var Io=Object.defineProperty;var Em=Object.getOwnPropertyDescriptor;var Tm=Object.getOwnPropertyNames;var Am=Object.getPrototypeOf,Rm=Object.prototype.hasOwnProperty;var Cm=(i,e)=>()=>(i&&(e=i(i=0)),e);var ni=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),Pm=(i,e)=>{for(var t in e)Io(i,t,{get:e[t],enumerable:!0})},ju=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Tm(e))!Rm.call(i,s)&&s!==t&&Io(i,s,{get:()=>e[s],enumerable:!(n=Em(e,s))||n.enumerable});return i};var Yu=(i,e,t)=>(t=i!=null?Sm(Am(i)):{},ju(e||!i||!i.__esModule?Io(t,"default",{value:i,enumerable:!0}):t,i)),Im=i=>ju(Io({},"__esModule",{value:!0}),i);var ds={};Pm(ds,{Headers:()=>Wh,Request:()=>Jx,Response:()=>Kx,default:()=>Gh,fetch:()=>Zx});var Yx,lr,Zx,Gh,Wh,Jx,Kx,zi=Cm(()=>{"use strict";Yx=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},lr=Yx(),Zx=lr.fetch,Gh=lr.fetch.bind(lr),Wh=lr.Headers,Jx=lr.Request,Kx=lr.Response});var Cf=ni(Xh=>{"use strict";Object.defineProperty(Xh,"__esModule",{value:!0});var $h=class extends Error{constructor(e){super(e.message),this.name="PostgrestError",this.details=e.details,this.hint=e.hint,this.code=e.code}};Xh.default=$h});var jh=ni(Jr=>{"use strict";var Pf=Jr&&Jr.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Jr,"__esModule",{value:!0});var eb=Pf((zi(),Im(ds))),tb=Pf(Cf()),qh=class{constructor(e){this.shouldThrowOnError=!1,this.method=e.method,this.url=e.url,this.headers=e.headers,this.schema=e.schema,this.body=e.body,this.shouldThrowOnError=e.shouldThrowOnError,this.signal=e.signal,this.isMaybeSingle=e.isMaybeSingle,e.fetch?this.fetch=e.fetch:typeof fetch>"u"?this.fetch=eb.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=Object.assign({},this.headers),this.headers[e]=t,this}then(e,t){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),this.method!=="GET"&&this.method!=="HEAD"&&(this.headers["Content-Type"]="application/json");let n=this.fetch,s=n(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async r=>{var o,a,c;let h=null,u=null,d=null,m=r.status,f=r.statusText;if(r.ok){if(this.method!=="HEAD"){let g=await r.text();g===""||(this.headers.Accept==="text/csv"||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?u=g:u=JSON.parse(g))}let y=(o=this.headers.Prefer)===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),v=(a=r.headers.get("content-range"))===null||a===void 0?void 0:a.split("/");y&&v&&v.length>1&&(d=parseInt(v[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(u)&&(u.length>1?(h={code:"PGRST116",details:`Results contain ${u.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},u=null,d=null,m=406,f="Not Acceptable"):u.length===1?u=u[0]:u=null)}else{let y=await r.text();try{h=JSON.parse(y),Array.isArray(h)&&r.status===404&&(u=[],h=null,m=200,f="OK")}catch{r.status===404&&y===""?(m=204,f="No Content"):h={message:y}}if(h&&this.isMaybeSingle&&(!((c=h?.details)===null||c===void 0)&&c.includes("0 rows"))&&(h=null,m=200,f="OK"),h&&this.shouldThrowOnError)throw new tb.default(h)}return{error:h,data:u,count:d,status:m,statusText:f}});return this.shouldThrowOnError||(s=s.catch(r=>{var o,a,c;return{error:{message:`${(o=r?.name)!==null&&o!==void 0?o:"FetchError"}: ${r?.message}`,details:`${(a=r?.stack)!==null&&a!==void 0?a:""}`,hint:"",code:`${(c=r?.code)!==null&&c!==void 0?c:""}`},data:null,count:null,status:0,statusText:""}})),s.then(e,t)}};Jr.default=qh});var Zh=ni(Kr=>{"use strict";var nb=Kr&&Kr.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Kr,"__esModule",{value:!0});var ib=nb(jh()),Yh=class extends ib.default{select(e){let t=!1,n=(e??"*").split("").map(s=>/\s/.test(s)&&!t?"":(s==='"'&&(t=!t),s)).join("");return this.url.searchParams.set("select",n),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(e,{ascending:t=!0,nullsFirst:n,foreignTable:s,referencedTable:r=s}={}){let o=r?`${r}.order`:"order",a=this.url.searchParams.get(o);return this.url.searchParams.set(o,`${a?`${a},`:""}${e}.${t?"asc":"desc"}${n===void 0?"":n?".nullsfirst":".nullslast"}`),this}limit(e,{foreignTable:t,referencedTable:n=t}={}){let s=typeof n>"u"?"limit":`${n}.limit`;return this.url.searchParams.set(s,`${e}`),this}range(e,t,{foreignTable:n,referencedTable:s=n}={}){let r=typeof s>"u"?"offset":`${s}.offset`,o=typeof s>"u"?"limit":`${s}.limit`;return this.url.searchParams.set(r,`${e}`),this.url.searchParams.set(o,`${t-e+1}`),this}abortSignal(e){return this.signal=e,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return this.method==="GET"?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:e=!1,verbose:t=!1,settings:n=!1,buffers:s=!1,wal:r=!1,format:o="text"}={}){var a;let c=[e?"analyze":null,t?"verbose":null,n?"settings":null,s?"buffers":null,r?"wal":null].filter(Boolean).join("|"),h=(a=this.headers.Accept)!==null&&a!==void 0?a:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${o}; for="${h}"; options=${c};`,o==="json"?this:this}rollback(){var e;return((e=this.headers.Prefer)!==null&&e!==void 0?e:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}};Kr.default=Yh});var Va=ni(Qr=>{"use strict";var sb=Qr&&Qr.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(Qr,"__esModule",{value:!0});var rb=sb(Zh()),Jh=class extends rb.default{eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){return this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParams.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),this}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeAllOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(",")}}`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${t.join(",")}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilike.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(all).{${t.join(",")}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.append(e,`ilike(any).{${t.join(",")}}`),this}is(e,t){return this.url.searchParams.append(e,`is.${t}`),this}in(e,t){let n=Array.from(new Set(t)).map(s=>typeof s=="string"&&new RegExp("[,()]").test(s)?`"${s}"`:`${s}`).join(",");return this.url.searchParams.append(e,`in.(${n})`),this}contains(e,t){return typeof t=="string"?this.url.searchParams.append(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join(",")}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}containedBy(e,t){return typeof t=="string"?this.url.searchParams.append(e,`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(",")}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}rangeGt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t){return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.url.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.url.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return typeof t=="string"?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.append(e,`ov.{${t.join(",")}}`),this}textSearch(e,t,{config:n,type:s}={}){let r="";s==="plain"?r="pl":s==="phrase"?r="ph":s==="websearch"&&(r="w");let o=n===void 0?"":`(${n})`;return this.url.searchParams.append(e,`${r}fts${o}.${t}`),this}match(e){return Object.entries(e).forEach(([t,n])=>{this.url.searchParams.append(t,`eq.${n}`)}),this}not(e,t,n){return this.url.searchParams.append(e,`not.${t}.${n}`),this}or(e,{foreignTable:t,referencedTable:n=t}={}){let s=n?`${n}.or`:"or";return this.url.searchParams.append(s,`(${e})`),this}filter(e,t,n){return this.url.searchParams.append(e,`${t}.${n}`),this}};Qr.default=Jh});var Qh=ni(to=>{"use strict";var ob=to&&to.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(to,"__esModule",{value:!0});var eo=ob(Va()),Kh=class{constructor(e,{headers:t={},schema:n,fetch:s}){this.url=e,this.headers=t,this.schema=n,this.fetch=s}select(e,{head:t=!1,count:n}={}){let s=t?"HEAD":"GET",r=!1,o=(e??"*").split("").map(a=>/\s/.test(a)&&!r?"":(a==='"'&&(r=!r),a)).join("");return this.url.searchParams.set("select",o),n&&(this.headers.Prefer=`count=${n}`),new eo.default({method:s,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(e,{count:t,defaultToNull:n=!0}={}){let s="POST",r=[];if(this.headers.Prefer&&r.push(this.headers.Prefer),t&&r.push(`count=${t}`),n||r.push("missing=default"),this.headers.Prefer=r.join(","),Array.isArray(e)){let o=e.reduce((a,c)=>a.concat(Object.keys(c)),[]);if(o.length>0){let a=[...new Set(o)].map(c=>`"${c}"`);this.url.searchParams.set("columns",a.join(","))}}return new eo.default({method:s,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}upsert(e,{onConflict:t,ignoreDuplicates:n=!1,count:s,defaultToNull:r=!0}={}){let o="POST",a=[`resolution=${n?"ignore":"merge"}-duplicates`];if(t!==void 0&&this.url.searchParams.set("on_conflict",t),this.headers.Prefer&&a.push(this.headers.Prefer),s&&a.push(`count=${s}`),r||a.push("missing=default"),this.headers.Prefer=a.join(","),Array.isArray(e)){let c=e.reduce((h,u)=>h.concat(Object.keys(u)),[]);if(c.length>0){let h=[...new Set(c)].map(u=>`"${u}"`);this.url.searchParams.set("columns",h.join(","))}}return new eo.default({method:o,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}update(e,{count:t}={}){let n="PATCH",s=[];return this.headers.Prefer&&s.push(this.headers.Prefer),t&&s.push(`count=${t}`),this.headers.Prefer=s.join(","),new eo.default({method:n,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}delete({count:e}={}){let t="DELETE",n=[];return e&&n.push(`count=${e}`),this.headers.Prefer&&n.unshift(this.headers.Prefer),this.headers.Prefer=n.join(","),new eo.default({method:t,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}};to.default=Kh});var If=ni(Ga=>{"use strict";Object.defineProperty(Ga,"__esModule",{value:!0});Ga.version=void 0;Ga.version="0.0.0-automated"});var Lf=ni(Wa=>{"use strict";Object.defineProperty(Wa,"__esModule",{value:!0});Wa.DEFAULT_HEADERS=void 0;var ab=If();Wa.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${ab.version}`}});var Uf=ni(no=>{"use strict";var Df=no&&no.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(no,"__esModule",{value:!0});var cb=Df(Qh()),lb=Df(Va()),hb=Lf(),eu=class i{constructor(e,{headers:t={},schema:n,fetch:s}={}){this.url=e,this.headers=Object.assign(Object.assign({},hb.DEFAULT_HEADERS),t),this.schemaName=n,this.fetch=s}from(e){let t=new URL(`${this.url}/${e}`);return new cb.default(t,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(e){return new i(this.url,{headers:this.headers,schema:e,fetch:this.fetch})}rpc(e,t={},{head:n=!1,get:s=!1,count:r}={}){let o,a=new URL(`${this.url}/rpc/${e}`),c;n||s?(o=n?"HEAD":"GET",Object.entries(t).filter(([u,d])=>d!==void 0).map(([u,d])=>[u,Array.isArray(d)?`{${d.join(",")}}`:`${d}`]).forEach(([u,d])=>{a.searchParams.append(u,d)})):(o="POST",c=t);let h=Object.assign({},this.headers);return r&&(h.Prefer=`count=${r}`),new lb.default({method:o,url:a,headers:h,schema:this.schemaName,body:c,fetch:this.fetch,allowEmpty:!1})}};no.default=eu});var zf=ni(vn=>{"use strict";var io=vn&&vn.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(vn,"__esModule",{value:!0});vn.PostgrestBuilder=vn.PostgrestTransformBuilder=vn.PostgrestFilterBuilder=vn.PostgrestQueryBuilder=vn.PostgrestClient=void 0;var Nf=io(Uf());vn.PostgrestClient=Nf.default;var Of=io(Qh());vn.PostgrestQueryBuilder=Of.default;var Ff=io(Va());vn.PostgrestFilterBuilder=Ff.default;var kf=io(Zh());vn.PostgrestTransformBuilder=kf.default;var Bf=io(jh());vn.PostgrestBuilder=Bf.default;vn.default={PostgrestClient:Nf.default,PostgrestQueryBuilder:Of.default,PostgrestFilterBuilder:Ff.default,PostgrestTransformBuilder:kf.default,PostgrestBuilder:Bf.default}});var Yf=ni(($M,jf)=>{"use strict";jf.exports=function(){throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")}});var Ph="170",ls={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},hs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lm=0,Zu=1,Dm=2;var Ua=1,Um=2,_i=3,Bi=0,bn=1,xn=2,Fi=0,Xs=1,Ju=2,Ku=3,Qu=4,Nm=5,Ki=100,Om=101,Fm=102,km=103,Bm=104,zm=200,Hm=201,Vm=202,Gm=203,al=204,cl=205,Wm=206,$m=207,Xm=208,qm=209,jm=210,Ym=211,Zm=212,Jm=213,Km=214,ll=0,hl=1,ul=2,Zs=3,dl=4,fl=5,pl=6,ml=7,of=0,Qm=1,eg=2,ki=0,tg=1,ng=2,ig=3,Ih=4,sg=5,rg=6,og=7;var af=300,Js=301,Ks=302,gl=303,_l=304,Na=306,vl=1e3,ts=1001,yl=1002,Jn=1003,ag=1004;var Lo=1005;var si=1006,Rc=1007;var ns=1008;var bi=1009,cf=1010,lf=1011,Fr=1012,Lh=1013,is=1014,vi=1015,jr=1016,Dh=1017,Uh=1018,Qs=1020,hf=35902,uf=1021,df=1022,Zn=1023,ff=1024,pf=1025,qs=1026,er=1027,mf=1028,Nh=1029,gf=1030,Oh=1031;var Fh=1033,ta=33776,na=33777,ia=33778,sa=33779,xl=35840,bl=35841,Ml=35842,wl=35843,Sl=36196,El=37492,Tl=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Ul=37815,Nl=37816,Ol=37817,Fl=37818,kl=37819,Bl=37820,zl=37821,ra=36492,Hl=36494,Vl=36495,_f=36283,Gl=36284,Wl=36285,$l=36286;var oa=2300,Xl=2301,Cc=2302,ed=2400,td=2401,nd=2402;var cg=3200,lg=3201;var vf=0,hg=1,Oi="",on="srgb",or="srgb-linear",Oa="linear",At="srgb";var Ps=7680;var id=519,ug=512,dg=513,fg=514,yf=515,pg=516,mg=517,gg=518,_g=519,sd=35044;var rd="300 es",yi=2e3,aa=2001,Mi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],od=1234567,Lr=Math.PI/180,kr=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[e&255]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[t&63|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function qt(i,e,t){return Math.max(e,Math.min(t,i))}function kh(i,e){return(i%e+e)%e}function vg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yg(i,e,t){return i!==e?(t-i)/(e-i):0}function Dr(i,e,t){return(1-t)*i+t*e}function xg(i,e,t,n){return Dr(i,e,1-Math.exp(-t*n))}function bg(i,e=1){return e-Math.abs(kh(i,e*2)-e)}function Mg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function wg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Eg(i,e){return i+Math.random()*(e-i)}function Tg(i){return i*(.5-Math.random())}function Ag(i){i!==void 0&&(od=i);let e=od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rg(i){return i*Lr}function Cg(i){return i*kr}function Pg(i){return(i&i-1)===0&&i!==0}function Ig(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),m=o((e-n)/2),f=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*m,a*h);break;case"YZY":i.set(c*m,a*u,c*d,a*h);break;case"ZXZ":i.set(c*d,c*m,a*u,a*h);break;case"XZX":i.set(a*u,c*x,c*f,a*h);break;case"YXY":i.set(c*f,a*u,c*x,a*h);break;case"ZYZ":i.set(c*x,c*f,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ws(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var us={DEG2RAD:Lr,RAD2DEG:kr,generateUUID:ar,clamp:qt,euclideanModulo:kh,mapLinear:vg,inverseLerp:yg,lerp:Dr,damp:xg,pingpong:bg,smoothstep:Mg,smootherstep:wg,randInt:Sg,randFloat:Eg,randFloatSpread:Tg,seededRandom:Ag,degToRad:Rg,radToDeg:Cg,isPowerOfTwo:Pg,ceilPowerOfTwo:Ig,floorPowerOfTwo:Lg,setQuaternionFromProperEuler:Dg,normalize:pn,denormalize:Ws},xe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},st=class i{constructor(e,t,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h)}set(e,t,n,s,r,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],d=n[7],m=n[2],f=n[5],x=n[8],y=s[0],v=s[3],g=s[6],A=s[1],R=s[4],M=s[7],z=s[2],L=s[5],U=s[8];return r[0]=o*y+a*A+c*z,r[3]=o*v+a*R+c*L,r[6]=o*g+a*M+c*U,r[1]=h*y+u*A+d*z,r[4]=h*v+u*R+d*L,r[7]=h*g+u*M+d*U,r[2]=m*y+f*A+x*z,r[5]=m*v+f*R+x*L,r[8]=m*g+f*M+x*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=u*o-a*h,m=a*c-u*r,f=h*r-o*c,x=t*d+n*m+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=d*y,e[1]=(s*h-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=m*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=f*y,e[7]=(n*c-h*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Pc.makeScale(e,t)),this}rotate(e){return this.premultiply(Pc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Pc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pc=new st;function xf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ug(){let i=ca("canvas");return i.style.display="block",i}var ad={};function Pr(i){i in ad||(ad[i]=!0,console.warn(i))}function Ng(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Og(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Fg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var gt={enabled:!0,workingColorSpace:or,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===At&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===At&&(i.r=js(i.r),i.g=js(i.g),i.b=js(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?Oa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cd=[.64,.33,.3,.6,.15,.06],ld=[.2126,.7152,.0722],hd=[.3127,.329],ud=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt.define({[or]:{primaries:cd,whitePoint:hd,transfer:Oa,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:ld,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:cd,whitePoint:hd,transfer:At,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:ld,outputColorSpaceConfig:{drawingBufferColorSpace:on}}});var Is,ql=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Is===void 0&&(Is=ca("canvas")),Is.width=e.width,Is.height=e.height;let n=Is.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Is}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(xi(t[n]/255)*255):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kg=0,la=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ic(s[o].image)):r.push(Ic(s[o]))}else r=Ic(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ic(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ql.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bg=0,gn=class i extends Mi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ts,s=ts,r=si,o=ns,a=Zn,c=bi,h=i.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bg++}),this.uuid=ar(),this.name="",this.source=new la(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new xe(0,0),this.repeat=new xe(1,1),this.center=new xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case vl:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case vl:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=af;gn.DEFAULT_ANISOTROPY=1;var Rt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],u=c[4],d=c[8],m=c[1],f=c[5],x=c[9],y=c[2],v=c[6],g=c[10];if(Math.abs(u-m)<.01&&Math.abs(d-y)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+y)<.1&&Math.abs(x+v)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(h+1)/2,M=(f+1)/2,z=(g+1)/2,L=(u+m)/4,U=(d+y)/4,B=(x+v)/4;return R>M&&R>z?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=L/n,r=U/n):M>z?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=B/s):z<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(z),n=U/r,s=B/r),this.set(n,s,r,t),this}let A=Math.sqrt((v-x)*(v-x)+(d-y)*(d-y)+(m-u)*(m-u));return Math.abs(A)<.001&&(A=1),this.x=(v-x)/A,this.y=(d-y)/A,this.z=(m-u)/A,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jl=class extends Mi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new la(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},wi=class extends jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yl=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],m=r[o+0],f=r[o+1],x=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=m,e[t+1]=f,e[t+2]=x,e[t+3]=y;return}if(d!==y||c!==m||h!==f||u!==x){let v=1-a,g=c*m+h*f+u*x+d*y,A=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){let z=Math.sqrt(R),L=Math.atan2(z,g*A);v=Math.sin(v*L)/z,a=Math.sin(a*L)/z}let M=a*A;if(c=c*v+m*M,h=h*v+f*M,u=u*v+x*M,d=d*v+y*M,v===1-a){let z=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=z,h*=z,u*=z,d*=z}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o],m=r[o+1],f=r[o+2],x=r[o+3];return e[t]=a*x+u*d+c*f-h*m,e[t+1]=c*x+u*m+h*d-a*f,e[t+2]=h*x+u*f+a*m-c*d,e[t+3]=u*x-a*d-c*m-h*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),d=a(r/2),m=c(n/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=m*u*d+h*f*x,this._y=h*f*d-m*u*x,this._z=h*u*x+m*f*d,this._w=h*u*d-m*f*x;break;case"YXZ":this._x=m*u*d+h*f*x,this._y=h*f*d-m*u*x,this._z=h*u*x-m*f*d,this._w=h*u*d+m*f*x;break;case"ZXY":this._x=m*u*d-h*f*x,this._y=h*f*d+m*u*x,this._z=h*u*x+m*f*d,this._w=h*u*d-m*f*x;break;case"ZYX":this._x=m*u*d-h*f*x,this._y=h*f*d+m*u*x,this._z=h*u*x-m*f*d,this._w=h*u*d+m*f*x;break;case"YZX":this._x=m*u*d+h*f*x,this._y=h*f*d+m*u*x,this._z=h*u*x-m*f*d,this._w=h*u*d-m*f*x;break;case"XZY":this._x=m*u*d-h*f*x,this._y=h*f*d-m*u*x,this._z=h*u*x+m*f*d,this._w=h*u*d+m*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],d=t[10],m=n+a+d;if(m>0){let f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-h)*f,this._z=(o-s)*f}else if(n>a&&n>d){let f=2*Math.sqrt(1+n-a-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+h)/f}else if(a>d){let f=2*Math.sqrt(1+a-n-d);this._w=(r-h)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+h)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),d=Math.sin((1-t)*u)/h,m=Math.sin(t*u)/h;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*h+o*d-a*u,this.y=n+c*u+a*h-r*d,this.z=s+c*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lc.copy(this).projectOnVector(e),this.sub(Lc)}reflect(e){return this.sub(Lc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new D,fd=new Kn,ss=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Do.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Do.copy(n.boundingBox)),Do.applyMatrix4(e.matrixWorld),this.union(Do)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Er),Uo.subVectors(this.max,Er),Ls.subVectors(e.a,Er),Ds.subVectors(e.b,Er),Us.subVectors(e.c,Er),Pi.subVectors(Ds,Ls),Ii.subVectors(Us,Ds),$i.subVectors(Ls,Us);let t=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-$i.z,$i.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,$i.z,0,-$i.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-$i.y,$i.x,0];return!Dc(t,Ls,Ds,Us,Uo)||(t=[1,0,0,0,1,0,0,0,1],!Dc(t,Ls,Ds,Us,Uo))?!1:(No.crossVectors(Pi,Ii),t=[No.x,No.y,No.z],Dc(t,Ls,Ds,Us,Uo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},di=[new D,new D,new D,new D,new D,new D,new D,new D],Xn=new D,Do=new ss,Ls=new D,Ds=new D,Us=new D,Pi=new D,Ii=new D,$i=new D,Er=new D,Uo=new D,No=new D,Xi=new D;function Dc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xi.fromArray(i,r);let a=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),c=e.dot(Xi),h=t.dot(Xi),u=n.dot(Xi);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var zg=new ss,Tr=new D,Uc=new D,Br=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);let t=Tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(Uc)),this.expandByPoint(Tr.copy(e.center).sub(Uc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},fi=new D,Nc=new D,Oo=new D,Li=new D,Oc=new D,Fo=new D,Fc=new D,tr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fi.copy(this.origin).addScaledVector(this.direction,t),fi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nc.copy(e).add(t).multiplyScalar(.5),Oo.copy(t).sub(e).normalize(),Li.copy(this.origin).sub(Nc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Oo),a=Li.dot(this.direction),c=-Li.dot(Oo),h=Li.lengthSq(),u=Math.abs(1-o*o),d,m,f,x;if(u>0)if(d=o*c-a,m=o*a-c,x=r*u,d>=0)if(m>=-x)if(m<=x){let y=1/u;d*=y,m*=y,f=d*(d+o*m+2*a)+m*(o*d+m+2*c)+h}else m=r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+h;else m=-r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+h;else m<=-x?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+m*(m+2*c)+h):m<=x?(d=0,m=Math.min(Math.max(-r,-c),r),f=m*(m+2*c)+h):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+m*(m+2*c)+h);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),f=-d*d+m*(m+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Nc).addScaledVector(Oo,m),f}intersectSphere(e,t){fi.subVectors(e.center,this.origin);let n=fi.dot(this.direction),s=fi.dot(fi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,s=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,s=(e.min.x-m.x)*h),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,fi)!==null}intersectTriangle(e,t,n,s,r){Oc.subVectors(t,e),Fo.subVectors(n,e),Fc.crossVectors(Oc,Fo);let o=this.direction.dot(Fc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,e);let c=a*this.direction.dot(Fo.crossVectors(Li,Fo));if(c<0)return null;let h=a*this.direction.dot(Oc.cross(Li));if(h<0||c+h>o)return null;let u=-a*Li.dot(Fc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class i{constructor(e,t,n,s,r,o,a,c,h,u,d,m,f,x,y,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h,u,d,m,f,x,y,v)}set(e,t,n,s,r,o,a,c,h,u,d,m,f,x,y,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=h,g[6]=u,g[10]=d,g[14]=m,g[3]=f,g[7]=x,g[11]=y,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),o=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let m=o*u,f=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=-c*d,t[8]=h,t[1]=f+x*h,t[5]=m-y*h,t[9]=-a*c,t[2]=y-m*h,t[6]=x+f*h,t[10]=o*c}else if(e.order==="YXZ"){let m=c*u,f=c*d,x=h*u,y=h*d;t[0]=m+y*a,t[4]=x*a-f,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=f*a-x,t[6]=y+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*u,f=c*d,x=h*u,y=h*d;t[0]=m-y*a,t[4]=-o*d,t[8]=x+f*a,t[1]=f+x*a,t[5]=o*u,t[9]=y-m*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*u,f=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=x*h-f,t[8]=m*h+y,t[1]=c*d,t[5]=y*h+m,t[9]=f*h-x,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,f=o*h,x=a*c,y=a*h;t[0]=c*u,t[4]=y-m*d,t[8]=x*d+f,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=f*d+x,t[10]=m-y*d}else if(e.order==="XZY"){let m=o*c,f=o*h,x=a*c,y=a*h;t[0]=c*u,t[4]=-d,t[8]=h*u,t[1]=m*d+y,t[5]=o*u,t[9]=f*d-x,t[2]=x*d-f,t[6]=a*u,t[10]=y*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hg,e,Vg)}lookAt(e,t,n){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Di.crossVectors(n,Rn),Di.lengthSq()===0&&(Math.abs(n.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Di.crossVectors(n,Rn)),Di.normalize(),ko.crossVectors(Rn,Di),s[0]=Di.x,s[4]=ko.x,s[8]=Rn.x,s[1]=Di.y,s[5]=ko.y,s[9]=Rn.y,s[2]=Di.z,s[6]=ko.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],d=n[5],m=n[9],f=n[13],x=n[2],y=n[6],v=n[10],g=n[14],A=n[3],R=n[7],M=n[11],z=n[15],L=s[0],U=s[4],B=s[8],b=s[12],S=s[1],F=s[5],j=s[9],J=s[13],P=s[2],k=s[6],H=s[10],te=s[14],V=s[3],ue=s[7],ne=s[11],ge=s[15];return r[0]=o*L+a*S+c*P+h*V,r[4]=o*U+a*F+c*k+h*ue,r[8]=o*B+a*j+c*H+h*ne,r[12]=o*b+a*J+c*te+h*ge,r[1]=u*L+d*S+m*P+f*V,r[5]=u*U+d*F+m*k+f*ue,r[9]=u*B+d*j+m*H+f*ne,r[13]=u*b+d*J+m*te+f*ge,r[2]=x*L+y*S+v*P+g*V,r[6]=x*U+y*F+v*k+g*ue,r[10]=x*B+y*j+v*H+g*ne,r[14]=x*b+y*J+v*te+g*ge,r[3]=A*L+R*S+M*P+z*V,r[7]=A*U+R*F+M*k+z*ue,r[11]=A*B+R*j+M*H+z*ne,r[15]=A*b+R*J+M*te+z*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],d=e[6],m=e[10],f=e[14],x=e[3],y=e[7],v=e[11],g=e[15];return x*(+r*c*d-s*h*d-r*a*m+n*h*m+s*a*f-n*c*f)+y*(+t*c*f-t*h*m+r*o*m-s*o*f+s*h*u-r*c*u)+v*(+t*h*d-t*a*f-r*o*d+n*o*f+r*a*u-n*h*u)+g*(-s*a*u-t*c*d+t*a*m+s*o*d-n*o*m+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=e[9],m=e[10],f=e[11],x=e[12],y=e[13],v=e[14],g=e[15],A=d*v*h-y*m*h+y*c*f-a*v*f-d*c*g+a*m*g,R=x*m*h-u*v*h-x*c*f+o*v*f+u*c*g-o*m*g,M=u*y*h-x*d*h+x*a*f-o*y*f-u*a*g+o*d*g,z=x*d*c-u*y*c-x*a*m+o*y*m+u*a*v-o*d*v,L=t*A+n*R+s*M+r*z;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/L;return e[0]=A*U,e[1]=(y*m*r-d*v*r-y*s*f+n*v*f+d*s*g-n*m*g)*U,e[2]=(a*v*r-y*c*r+y*s*h-n*v*h-a*s*g+n*c*g)*U,e[3]=(d*c*r-a*m*r-d*s*h+n*m*h+a*s*f-n*c*f)*U,e[4]=R*U,e[5]=(u*v*r-x*m*r+x*s*f-t*v*f-u*s*g+t*m*g)*U,e[6]=(x*c*r-o*v*r-x*s*h+t*v*h+o*s*g-t*c*g)*U,e[7]=(o*m*r-u*c*r+u*s*h-t*m*h-o*s*f+t*c*f)*U,e[8]=M*U,e[9]=(x*d*r-u*y*r-x*n*f+t*y*f+u*n*g-t*d*g)*U,e[10]=(o*y*r-x*a*r+x*n*h-t*y*h-o*n*g+t*a*g)*U,e[11]=(u*a*r-o*d*r-u*n*h+t*d*h+o*n*f-t*a*f)*U,e[12]=z*U,e[13]=(u*y*s-x*d*s+x*n*m-t*y*m-u*n*v+t*d*v)*U,e[14]=(x*a*s-o*y*s-x*n*c+t*y*c+o*n*v-t*a*v)*U,e[15]=(o*d*s-u*a*s+u*n*c-t*d*c-o*n*m+t*a*m)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,u=o+o,d=a+a,m=r*h,f=r*u,x=r*d,y=o*u,v=o*d,g=a*d,A=c*h,R=c*u,M=c*d,z=n.x,L=n.y,U=n.z;return s[0]=(1-(y+g))*z,s[1]=(f+M)*z,s[2]=(x-R)*z,s[3]=0,s[4]=(f-M)*L,s[5]=(1-(m+g))*L,s[6]=(v+A)*L,s[7]=0,s[8]=(x+R)*U,s[9]=(v-A)*U,s[10]=(1-(m+y))*U,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),a=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qn.copy(this);let h=1/r,u=1/o,d=1/a;return qn.elements[0]*=h,qn.elements[1]*=h,qn.elements[2]*=h,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=d,qn.elements[9]*=d,qn.elements[10]*=d,t.setFromRotationMatrix(qn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=yi){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),f,x;if(a===yi)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===aa)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=yi){let c=this.elements,h=1/(t-e),u=1/(n-s),d=1/(o-r),m=(t+e)*h,f=(n+s)*u,x,y;if(a===yi)x=(o+r)*d,y=-2*d;else if(a===aa)x=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new D,qn=new Bt,Hg=new D(0,0,0),Vg=new D(1,1,1),Di=new D,ko=new D,Rn=new D,pd=new Bt,md=new Kn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],d=s[2],m=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return md.setFromEuler(this),this.setFromQuaternion(md,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gg=0,gd=new D,Os=new Kn,pi=new Bt,Bo=new D,Ar=new D,Wg=new D,$g=new Kn,_d=new D(1,0,0),vd=new D(0,1,0),yd=new D(0,0,1),xd={type:"added"},Xg={type:"removed"},Fs={type:"childadded",child:null},kc={type:"childremoved",child:null},_n=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new ri,n=new Kn,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new st}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(_d,e)}rotateY(e){return this.rotateOnAxis(vd,e)}rotateZ(e){return this.rotateOnAxis(yd,e)}translateOnAxis(e,t){return gd.copy(e).applyQuaternion(this.quaternion),this.position.add(gd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_d,e)}translateY(e){return this.translateOnAxis(vd,e)}translateZ(e){return this.translateOnAxis(yd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(Ar,Bo,this.up):pi.lookAt(Bo,Ar,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(pi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xg),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,Wg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,$g,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),m=o(e.skeletons),f=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};_n.DEFAULT_UP=new D(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new D,mi=new D,Bc=new D,gi=new D,ks=new D,Bs=new D,bd=new D,zc=new D,Hc=new D,Vc=new D,Gc=new Rt,Wc=new Rt,$c=new Rt,Qi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jn.subVectors(s,t),mi.subVectors(n,t),Bc.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(mi),c=jn.dot(Bc),h=mi.dot(mi),u=mi.dot(Bc),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,f=(h*c-a*u)*m,x=(o*u-a*c)*m;return r.set(1-f-x,x,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gi.x),c.addScaledVector(o,gi.y),c.addScaledVector(a,gi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Gc.setScalar(0),Wc.setScalar(0),$c.setScalar(0),Gc.fromBufferAttribute(e,t),Wc.fromBufferAttribute(e,n),$c.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Gc,r.x),o.addScaledVector(Wc,r.y),o.addScaledVector($c,r.z),o}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),mi.subVectors(e,t),jn.cross(mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),jn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;ks.subVectors(s,n),Bs.subVectors(r,n),zc.subVectors(e,n);let c=ks.dot(zc),h=Bs.dot(zc);if(c<=0&&h<=0)return t.copy(n);Hc.subVectors(e,s);let u=ks.dot(Hc),d=Bs.dot(Hc);if(u>=0&&d<=u)return t.copy(s);let m=c*d-u*h;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(ks,o);Vc.subVectors(e,r);let f=ks.dot(Vc),x=Bs.dot(Vc);if(x>=0&&f<=x)return t.copy(r);let y=f*h-c*x;if(y<=0&&h>=0&&x<=0)return a=h/(h-x),t.copy(n).addScaledVector(Bs,a);let v=u*x-f*d;if(v<=0&&d-u>=0&&f-x>=0)return bd.subVectors(r,s),a=(d-u)/(d-u+(f-x)),t.copy(s).addScaledVector(bd,a);let g=1/(v+y+m);return o=y*g,a=m*g,t.copy(n).addScaledVector(ks,o).addScaledVector(Bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Xc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=kh(e,1),t=qt(t,0,1),n=qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xc(o,r,e+1/3),this.g=Xc(o,r,e),this.b=Xc(o,r,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return gt.fromWorkingColorSpace(rn.copy(this),e),Math.round(qt(rn.r*255,0,255))*65536+Math.round(qt(rn.g*255,0,255))*256+Math.round(qt(rn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=on){gt.fromWorkingColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(zo);let n=Dr(Ui.h,zo.h,t),s=Dr(Ui.s,zo.s,t),r=Dr(Ui.l,zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new ct;ct.NAMES=bf;var qg=0,rs=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=ar(),this.name="",this.blending=Xs,this.side=Bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=al,this.blendDst=cl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==Bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==al&&(n.blendSrc=this.blendSrc),this.blendDst!==cl&&(n.blendDst=this.blendDst),this.blendEquation!==Ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==id&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mn=class extends rs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Gt=new D,Ho=new xe,Bn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ho.fromBufferAttribute(this,t),Ho.applyMatrix3(e),this.setXY(t,Ho.x,Ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ws(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=pn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ws(t,this.array)),t}setX(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ws(t,this.array)),t}setY(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ws(t,this.array)),t}setZ(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ws(t,this.array)),t}setW(e,t){return this.normalized&&(t=pn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),s=pn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=pn(t,this.array),n=pn(n,this.array),s=pn(s,this.array),r=pn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sd&&(e.usage=this.usage),e}};var ua=class extends Bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var da=class extends Bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},jg=0,kn=new Bt,qc=new _n,zs=new D,Cn=new ss,Rr=new ss,Qt=new D,tn=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jg++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xf(e)?da:ua)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,n){return kn.makeTranslation(e,t,n),this.applyMatrix4(kn),this}scale(e,t,n){return kn.makeScale(e,t,n),this.applyMatrix4(kn),this}lookAt(e){return qc.lookAt(e),qc.updateMatrix(),this.applyMatrix4(qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Br);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(Cn.min,Rr.min),Cn.expandByPoint(Qt),Qt.addVectors(Cn.max,Rr.max),Cn.expandByPoint(Qt)):(Cn.expandByPoint(Rr.min),Cn.expandByPoint(Rr.max))}Cn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)Qt.fromBufferAttribute(a,h),c&&(zs.fromBufferAttribute(e,h),Qt.add(zs)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new D,c[B]=new D;let h=new D,u=new D,d=new D,m=new xe,f=new xe,x=new xe,y=new D,v=new D;function g(B,b,S){h.fromBufferAttribute(n,B),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,S),m.fromBufferAttribute(r,B),f.fromBufferAttribute(r,b),x.fromBufferAttribute(r,S),u.sub(h),d.sub(h),f.sub(m),x.sub(m);let F=1/(f.x*x.y-x.x*f.y);isFinite(F)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(F),v.copy(d).multiplyScalar(f.x).addScaledVector(u,-x.x).multiplyScalar(F),a[B].add(y),a[b].add(y),a[S].add(y),c[B].add(v),c[b].add(v),c[S].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let B=0,b=A.length;B<b;++B){let S=A[B],F=S.start,j=S.count;for(let J=F,P=F+j;J<P;J+=3)g(e.getX(J+0),e.getX(J+1),e.getX(J+2))}let R=new D,M=new D,z=new D,L=new D;function U(B){z.fromBufferAttribute(s,B),L.copy(z);let b=a[B];R.copy(b),R.sub(z.multiplyScalar(z.dot(b))).normalize(),M.crossVectors(L,b);let F=M.dot(c[B])<0?-1:1;o.setXYZW(B,R.x,R.y,R.z,F)}for(let B=0,b=A.length;B<b;++B){let S=A[B],F=S.start,j=S.count;for(let J=F,P=F+j;J<P;J+=3)U(e.getX(J+0)),U(e.getX(J+1)),U(e.getX(J+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,f=n.count;m<f;m++)n.setXYZ(m,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,h=new D,u=new D,d=new D;if(e)for(let m=0,f=e.count;m<f;m+=3){let x=e.getX(m+0),y=e.getX(m+1),v=e.getX(m+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),a.add(u),c.add(u),h.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let m=0,f=t.count;m<f;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,d=a.normalized,m=new h.constructor(c.length*u),f=0,x=0;for(let y=0,v=c.length;y<v;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*u;for(let g=0;g<u;g++)m[x++]=h[f++]}return new Bn(m,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let m=h[u],f=e(m,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,m=h.length;d<m;d++){let f=h[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let m=0,f=d.length;m<f;m++)u.push(d[m].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Md=new Bt,qi=new tr,Vo=new Br,wd=new D,Go=new D,Wo=new D,$o=new D,jc=new D,Xo=new D,Sd=new D,qo=new D,ze=class extends _n{constructor(e=new tn,t=new Mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],d=r[c];u!==0&&(jc.fromBufferAttribute(d,e),o?Xo.addScaledVector(jc,u):Xo.addScaledVector(jc.sub(t),u))}t.add(Xo)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(r),qi.copy(e.ray).recast(e.near),!(Vo.containsPoint(qi.origin)===!1&&(qi.intersectSphere(Vo,wd)===null||qi.origin.distanceToSquared(wd)>(e.far-e.near)**2))&&(Md.copy(r).invert(),qi.copy(e.ray).applyMatrix4(Md),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,qi)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=m.length;x<y;x++){let v=m[x],g=o[v.materialIndex],A=Math.max(v.start,f.start),R=Math.min(a.count,Math.min(v.start+v.count,f.start+f.count));for(let M=A,z=R;M<z;M+=3){let L=a.getX(M),U=a.getX(M+1),B=a.getX(M+2);s=jo(this,g,e,n,h,u,d,L,U,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let v=x,g=y;v<g;v+=3){let A=a.getX(v),R=a.getX(v+1),M=a.getX(v+2);s=jo(this,o,e,n,h,u,d,A,R,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=m.length;x<y;x++){let v=m[x],g=o[v.materialIndex],A=Math.max(v.start,f.start),R=Math.min(c.count,Math.min(v.start+v.count,f.start+f.count));for(let M=A,z=R;M<z;M+=3){let L=M,U=M+1,B=M+2;s=jo(this,g,e,n,h,u,d,L,U,B),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let v=x,g=y;v<g;v+=3){let A=v,R=v+1,M=v+2;s=jo(this,o,e,n,h,u,d,A,R,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function Yg(i,e,t,n,s,r,o,a){let c;if(e.side===bn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Bi,a),c===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(qo);return h<t.near||h>t.far?null:{distance:h,point:qo.clone(),object:i}}function jo(i,e,t,n,s,r,o,a,c,h){i.getVertexPosition(a,Go),i.getVertexPosition(c,Wo),i.getVertexPosition(h,$o);let u=Yg(i,e,t,n,Go,Wo,$o,Sd);if(u){let d=new D;Qi.getBarycoord(Sd,Go,Wo,$o,d),s&&(u.uv=Qi.getInterpolatedAttribute(s,a,c,h,d,new xe)),r&&(u.uv1=Qi.getInterpolatedAttribute(r,a,c,h,d,new xe)),o&&(u.normal=Qi.getInterpolatedAttribute(o,a,c,h,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:h,normal:new D,materialIndex:0};Qi.getNormal(Go,Wo,$o,m.normal),u.face=m,u.barycoord=d}return u}var oi=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],d=[],m=0,f=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function x(y,v,g,A,R,M,z,L,U,B,b){let S=M/U,F=z/B,j=M/2,J=z/2,P=L/2,k=U+1,H=B+1,te=0,V=0,ue=new D;for(let ne=0;ne<H;ne++){let ge=ne*F-J;for(let we=0;we<k;we++){let Ze=we*S-j;ue[y]=Ze*A,ue[v]=ge*R,ue[g]=P,h.push(ue.x,ue.y,ue.z),ue[y]=0,ue[v]=0,ue[g]=L>0?1:-1,u.push(ue.x,ue.y,ue.z),d.push(we/U),d.push(1-ne/B),te+=1}}for(let ne=0;ne<B;ne++)for(let ge=0;ge<U;ge++){let we=m+ge+k*ne,Ze=m+ge+k*(ne+1),K=m+(ge+1)+k*(ne+1),oe=m+(ge+1)+k*ne;c.push(we,Ze,oe),c.push(Ze,K,oe),V+=6}a.addGroup(f,V,b),f+=V,m+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function nr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=nr(i[t]);for(let s in n)e[s]=n[s]}return e}function Zg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Mf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Jg={clone:nr,merge:mn},Kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ai=class extends rs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kg,this.fragmentShader=Qg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=nr(e.uniforms),this.uniformsGroups=Zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},fa=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new D,Ed=new xe,Td=new xe,an=class extends fa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(Lr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Ed,Td),t.subVectors(Td,Ed)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hs=-90,Vs=1,Zl=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new an(Hs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new an(Hs,Vs,e,t);r.layers=this.layers,this.add(r);let o=new an(Hs,Vs,e,t);o.layers=this.layers,this.add(o);let a=new an(Hs,Vs,e,t);a.layers=this.layers,this.add(a);let c=new an(Hs,Vs,e,t);c.layers=this.layers,this.add(c);let h=new an(Hs,Vs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===yi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===aa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,m,f),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},pa=class extends gn{constructor(e,t,n,s,r,o,a,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:Js,super(e,t,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Jl=class extends wi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new pa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new oi(5,5,5),r=new ai({name:"CubemapFromEquirect",uniforms:nr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:Fi});r.uniforms.tEquirect.value=t;let o=new ze(s,r),a=t.minFilter;return t.minFilter===ns&&(t.minFilter=si),new Zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Yc=new D,e0=new D,t0=new st,Yn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Yc.subVectors(n,t).cross(e0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Yc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t0.getNormalMatrix(e),s=this.coplanarPoint(Yc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ji=new Br,Yo=new D,Hr=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,o=new Yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=yi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],d=s[6],m=s[7],f=s[8],x=s[9],y=s[10],v=s[11],g=s[12],A=s[13],R=s[14],M=s[15];if(n[0].setComponents(c-r,m-h,v-f,M-g).normalize(),n[1].setComponents(c+r,m+h,v+f,M+g).normalize(),n[2].setComponents(c+o,m+u,v+x,M+A).normalize(),n[3].setComponents(c-o,m-u,v-x,M-A).normalize(),n[4].setComponents(c-a,m-d,v-y,M-R).normalize(),t===yi)n[5].setComponents(c+a,m+d,v+y,M+R).normalize();else if(t===aa)n[5].setComponents(a,d,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ji)}intersectsSprite(e){return ji.center.set(0,0,0),ji.radius=.7071067811865476,ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(ji)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yo.x=s.normal.x>0?e.max.x:e.min.x,Yo.y=s.normal.y>0?e.max.y:e.min.y,Yo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function wf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function n0(i){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,u),a.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,u);else{d.sort((f,x)=>f.start-x.start);let m=0;for(let f=1;f<d.length;f++){let x=d[m],y=d[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++m,d[m]=y)}d.length=m+1;for(let f=0,x=d.length;f<x;f++){let y=d[f];i.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Pn=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,d=e/a,m=t/c,f=[],x=[],y=[],v=[];for(let g=0;g<u;g++){let A=g*m-o;for(let R=0;R<h;R++){let M=R*d-r;x.push(M,-A,0),y.push(0,0,1),v.push(R/a),v.push(1-g/c)}}for(let g=0;g<c;g++)for(let A=0;A<a;A++){let R=A+h*g,M=A+h*(g+1),z=A+1+h*(g+1),L=A+1+h*g;f.push(R,M,L),f.push(M,z,L)}this.setIndex(f),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},i0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s0=`#ifdef USE_ALPHAHASH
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
#endif`,r0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l0=`#ifdef USE_AOMAP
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
#endif`,h0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g0=`#ifdef USE_IRIDESCENCE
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
#endif`,_0=`#ifdef USE_BUMPMAP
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
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,S0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T0=`#define PI 3.141592653589793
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
} // validated`,A0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R0=`vec3 transformedNormal = objectNormal;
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
#endif`,C0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",U0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N0=`#ifdef USE_ENVMAP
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
#endif`,O0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B0=`#ifdef USE_ENVMAP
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
#endif`,z0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W0=`#ifdef USE_GRADIENTMAP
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
}`,$0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j0=`uniform bool receiveShadow;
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
#endif`,Y0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,e_=`PhysicalMaterial material;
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
#endif`,t_=`struct PhysicalMaterial {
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,f_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`#ifdef USE_MORPHTARGETS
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
#endif`,y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,E_=`#ifdef USE_NORMALMAP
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
#endif`,T_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H_=`float getShadowMask() {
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,X_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,lv=`#if DEPTH_PACKING == 3200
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
}`,hv=`#define DISTANCE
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
}`,uv=`#define DISTANCE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,yv=`#define LAMBERT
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
}`,xv=`#define MATCAP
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
}`,bv=`#define MATCAP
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
}`,Mv=`#define NORMAL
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
}`,wv=`#define NORMAL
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
}`,Sv=`#define PHONG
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
}`,Ev=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define TOON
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
}`,Cv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Uv=`uniform float rotation;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:i0,alphahash_pars_fragment:s0,alphamap_fragment:r0,alphamap_pars_fragment:o0,alphatest_fragment:a0,alphatest_pars_fragment:c0,aomap_fragment:l0,aomap_pars_fragment:h0,batching_pars_vertex:u0,batching_vertex:d0,begin_vertex:f0,beginnormal_vertex:p0,bsdfs:m0,iridescence_fragment:g0,bumpmap_pars_fragment:_0,clipping_planes_fragment:v0,clipping_planes_pars_fragment:y0,clipping_planes_pars_vertex:x0,clipping_planes_vertex:b0,color_fragment:M0,color_pars_fragment:w0,color_pars_vertex:S0,color_vertex:E0,common:T0,cube_uv_reflection_fragment:A0,defaultnormal_vertex:R0,displacementmap_pars_vertex:C0,displacementmap_vertex:P0,emissivemap_fragment:I0,emissivemap_pars_fragment:L0,colorspace_fragment:D0,colorspace_pars_fragment:U0,envmap_fragment:N0,envmap_common_pars_fragment:O0,envmap_pars_fragment:F0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:Y0,envmap_vertex:B0,fog_vertex:z0,fog_pars_vertex:H0,fog_fragment:V0,fog_pars_fragment:G0,gradientmap_pars_fragment:W0,lightmap_pars_fragment:$0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:q0,lights_pars_begin:j0,lights_toon_fragment:Z0,lights_toon_pars_fragment:J0,lights_phong_fragment:K0,lights_phong_pars_fragment:Q0,lights_physical_fragment:e_,lights_physical_pars_fragment:t_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:c_,map_fragment:l_,map_pars_fragment:h_,map_particle_fragment:u_,map_particle_pars_fragment:d_,metalnessmap_fragment:f_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:__,morphtarget_pars_vertex:v_,morphtarget_vertex:y_,normal_fragment_begin:x_,normal_fragment_maps:b_,normal_pars_fragment:M_,normal_pars_vertex:w_,normal_vertex:S_,normalmap_pars_fragment:E_,clearcoat_normal_fragment_begin:T_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:U_,dithering_pars_fragment:N_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:F_,shadowmap_pars_fragment:k_,shadowmap_pars_vertex:B_,shadowmap_vertex:z_,shadowmask_pars_fragment:H_,skinbase_vertex:V_,skinning_pars_vertex:G_,skinning_vertex:W_,skinnormal_vertex:$_,specularmap_fragment:X_,specularmap_pars_fragment:q_,tonemapping_fragment:j_,tonemapping_pars_fragment:Y_,transmission_fragment:Z_,transmission_pars_fragment:J_,uv_pars_fragment:K_,uv_pars_vertex:Q_,uv_vertex:ev,worldpos_vertex:tv,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:rv,cube_vert:ov,cube_frag:av,depth_vert:cv,depth_frag:lv,distanceRGBA_vert:hv,distanceRGBA_frag:uv,equirect_vert:dv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:_v,meshlambert_vert:vv,meshlambert_frag:yv,meshmatcap_vert:xv,meshmatcap_frag:bv,meshnormal_vert:Mv,meshnormal_frag:wv,meshphong_vert:Sv,meshphong_frag:Ev,meshphysical_vert:Tv,meshphysical_frag:Av,meshtoon_vert:Rv,meshtoon_frag:Cv,points_vert:Pv,points_frag:Iv,shadow_vert:Lv,shadow_frag:Dv,sprite_vert:Uv,sprite_frag:Nv},Ee={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ii={basic:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:mn([Ee.common,Ee.specularmap,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:mn([Ee.common,Ee.envmap,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.roughnessmap,Ee.metalnessmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:mn([Ee.common,Ee.aomap,Ee.lightmap,Ee.emissivemap,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.gradientmap,Ee.fog,Ee.lights,{emissive:{value:new ct(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,Ee.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:mn([Ee.points,Ee.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:mn([Ee.common,Ee.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:mn([Ee.common,Ee.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:mn([Ee.common,Ee.bumpmap,Ee.normalmap,Ee.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:mn([Ee.sprite,Ee.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:mn([Ee.common,Ee.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:mn([Ee.lights,Ee.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ii.physical={uniforms:mn([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Zo={r:0,b:0,g:0},Yi=new ri,Ov=new Bt;function Fv(i,e,t,n,s,r,o){let a=new ct(0),c=r===!0?0:1,h,u,d=null,m=0,f=null;function x(A){let R=A.isScene===!0?A.background:null;return R&&R.isTexture&&(R=(A.backgroundBlurriness>0?t:e).get(R)),R}function y(A){let R=!1,M=x(A);M===null?g(a,c):M&&M.isColor&&(g(M,1),R=!0);let z=i.xr.getEnvironmentBlendMode();z==="additive"?n.buffers.color.setClear(0,0,0,1,o):z==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,R){let M=x(R);M&&(M.isCubeTexture||M.mapping===Na)?(u===void 0&&(u=new ze(new oi(1,1,1),new ai({name:"BackgroundCubeMaterial",uniforms:nr(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(z,L,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Yi.copy(R.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ov.makeRotationFromEuler(Yi)),u.material.toneMapped=gt.getTransfer(M.colorSpace)!==At,(d!==M||m!==M.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,m=M.version,f=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new ze(new Pn(2,2),new ai({name:"BackgroundMaterial",uniforms:nr(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:Bi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.toneMapped=gt.getTransfer(M.colorSpace)!==At,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||m!==M.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,m=M.version,f=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function g(A,R){A.getRGB(Zo,Mf(i)),n.buffers.color.setClear(Zo.r,Zo.g,Zo.b,R,o)}return{getClearColor:function(){return a},setClearColor:function(A,R=1){a.set(A),c=R,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,g(a,c)},render:y,addToRenderList:v}}function kv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(S,F,j,J,P){let k=!1,H=d(J,j,F);r!==H&&(r=H,h(r.object)),k=f(S,J,j,P),k&&x(S,J,j,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,M(S,F,j,J),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function h(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function d(S,F,j){let J=j.wireframe===!0,P=n[S.id];P===void 0&&(P={},n[S.id]=P);let k=P[F.id];k===void 0&&(k={},P[F.id]=k);let H=k[J];return H===void 0&&(H=m(c()),k[J]=H),H}function m(S){let F=[],j=[],J=[];for(let P=0;P<t;P++)F[P]=0,j[P]=0,J[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:j,attributeDivisors:J,object:S,attributes:{},index:null}}function f(S,F,j,J){let P=r.attributes,k=F.attributes,H=0,te=j.getAttributes();for(let V in te)if(te[V].location>=0){let ne=P[V],ge=k[V];if(ge===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ge=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ge=S.instanceColor)),ne===void 0||ne.attribute!==ge||ge&&ne.data!==ge.data)return!0;H++}return r.attributesNum!==H||r.index!==J}function x(S,F,j,J){let P={},k=F.attributes,H=0,te=j.getAttributes();for(let V in te)if(te[V].location>=0){let ne=k[V];ne===void 0&&(V==="instanceMatrix"&&S.instanceMatrix&&(ne=S.instanceMatrix),V==="instanceColor"&&S.instanceColor&&(ne=S.instanceColor));let ge={};ge.attribute=ne,ne&&ne.data&&(ge.data=ne.data),P[V]=ge,H++}r.attributes=P,r.attributesNum=H,r.index=J}function y(){let S=r.newAttributes;for(let F=0,j=S.length;F<j;F++)S[F]=0}function v(S){g(S,0)}function g(S,F){let j=r.newAttributes,J=r.enabledAttributes,P=r.attributeDivisors;j[S]=1,J[S]===0&&(i.enableVertexAttribArray(S),J[S]=1),P[S]!==F&&(i.vertexAttribDivisor(S,F),P[S]=F)}function A(){let S=r.newAttributes,F=r.enabledAttributes;for(let j=0,J=F.length;j<J;j++)F[j]!==S[j]&&(i.disableVertexAttribArray(j),F[j]=0)}function R(S,F,j,J,P,k,H){H===!0?i.vertexAttribIPointer(S,F,j,P,k):i.vertexAttribPointer(S,F,j,J,P,k)}function M(S,F,j,J){y();let P=J.attributes,k=j.getAttributes(),H=F.defaultAttributeValues;for(let te in k){let V=k[te];if(V.location>=0){let ue=P[te];if(ue===void 0&&(te==="instanceMatrix"&&S.instanceMatrix&&(ue=S.instanceMatrix),te==="instanceColor"&&S.instanceColor&&(ue=S.instanceColor)),ue!==void 0){let ne=ue.normalized,ge=ue.itemSize,we=e.get(ue);if(we===void 0)continue;let Ze=we.buffer,K=we.type,oe=we.bytesPerElement,Me=K===i.INT||K===i.UNSIGNED_INT||ue.gpuType===Lh;if(ue.isInterleavedBufferAttribute){let fe=ue.data,Ie=fe.stride,Xe=ue.offset;if(fe.isInstancedInterleavedBuffer){for(let Ue=0;Ue<V.locationSize;Ue++)g(V.location+Ue,fe.meshPerAttribute);S.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ue=0;Ue<V.locationSize;Ue++)v(V.location+Ue);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let Ue=0;Ue<V.locationSize;Ue++)R(V.location+Ue,ge/V.locationSize,K,ne,Ie*oe,(Xe+ge/V.locationSize*Ue)*oe,Me)}else{if(ue.isInstancedBufferAttribute){for(let fe=0;fe<V.locationSize;fe++)g(V.location+fe,ue.meshPerAttribute);S.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let fe=0;fe<V.locationSize;fe++)v(V.location+fe);i.bindBuffer(i.ARRAY_BUFFER,Ze);for(let fe=0;fe<V.locationSize;fe++)R(V.location+fe,ge/V.locationSize,K,ne,ge*oe,ge/V.locationSize*fe*oe,Me)}}else if(H!==void 0){let ne=H[te];if(ne!==void 0)switch(ne.length){case 2:i.vertexAttrib2fv(V.location,ne);break;case 3:i.vertexAttrib3fv(V.location,ne);break;case 4:i.vertexAttrib4fv(V.location,ne);break;default:i.vertexAttrib1fv(V.location,ne)}}}}A()}function z(){B();for(let S in n){let F=n[S];for(let j in F){let J=F[j];for(let P in J)u(J[P].object),delete J[P];delete F[j]}delete n[S]}}function L(S){if(n[S.id]===void 0)return;let F=n[S.id];for(let j in F){let J=F[j];for(let P in J)u(J[P].object),delete J[P];delete F[j]}delete n[S.id]}function U(S){for(let F in n){let j=n[F];if(j[S.id]===void 0)continue;let J=j[S.id];for(let P in J)u(J[P].object),delete J[P];delete j[S.id]}}function B(){b(),o=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:b,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfProgram:U,initAttributes:y,enableAttribute:v,disableUnusedAttributes:A}}function Bv(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function o(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),t.update(u,n,d))}function a(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let f=0;for(let x=0;x<d;x++)f+=u[x];t.update(f,n,1)}function c(h,u,d,m){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<h.length;x++)o(h[x],u[x],m[x]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,u,0,m,0,d);let x=0;for(let y=0;y<d;y++)x+=u[y]*m[y];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function zv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let U=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(U){return!(U!==Zn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(U){let B=U===jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==bi&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==vi&&!B)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),z=x>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:M,vertexTextures:z,maxSamples:L}}function Hv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Yn,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let f=d.length!==0||m||n!==0||s;return s=m,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){t=u(d,m,0)},this.setState=function(d,m,f){let x=d.clippingPlanes,y=d.clipIntersection,v=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!v)r?u(null):h();else{let A=r?0:n,R=A*4,M=g.clippingState||null;c.value=M,M=u(x,m,R,f);for(let z=0;z!==R;++z)M[z]=t[z];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,m,f,x){let y=d!==null?d.length:0,v=null;if(y!==0){if(v=c.value,x!==!0||v===null){let g=f+y*4,A=m.matrixWorldInverse;a.getNormalMatrix(A),(v===null||v.length<g)&&(v=new Float32Array(g));for(let R=0,M=f;R!==y;++R,M+=4)o.copy(d[R]).applyMatrix4(A,a),o.normal.toArray(v,M),v[M+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}function Vv(i){let e=new WeakMap;function t(o,a){return a===gl?o.mapping=Js:a===_l&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===gl||a===_l)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new Jl(c.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ma=class extends fa{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$s=4,Ad=[.125,.215,.35,.446,.526,.582],es=20,Zc=new ma,Rd=new ct,Jc=null,Kc=0,Qc=0,el=!1,Ji=(1+Math.sqrt(5))/2,Gs=1/Ji,Cd=[new D(-Ji,Gs,0),new D(Ji,Gs,0),new D(-Gs,0,Ji),new D(Gs,0,Ji),new D(0,Ji,-Gs),new D(0,Ji,Gs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],ga=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jc,Kc,Qc),this._renderer.xr.enabled=el,e.scissorTest=!1,Jo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jc=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),Qc=this._renderer.getActiveMipmapLevel(),el=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:si,minFilter:si,generateMipmaps:!1,type:jr,format:Zn,colorSpace:or,depthBuffer:!1},s=Pd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gv(r)),this._blurMaterial=Wv(r,e,t)}return s}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,Zc)}_sceneToCubeUV(e,t,n,s){let a=new an(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(Rd),u.toneMapping=ki,u.autoClear=!1;let f=new Mn({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),x=new ze(new oi,f),y=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,y=!0):(f.color.copy(Rd),y=!0);for(let g=0;g<6;g++){let A=g%3;A===0?(a.up.set(0,c[g],0),a.lookAt(h[g],0,0)):A===1?(a.up.set(0,0,c[g]),a.lookAt(0,h[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,h[g]));let R=this._cubeSize;Jo(s,A*R,g>2?R:0,R,R),u.setRenderTarget(s),y&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Js||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Jo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Zc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cd[(s-r-1)%Cd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ze(this._lodPlanes[s],h),m=h.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*es-1),y=r/x,v=isFinite(r)?1+Math.floor(u*y):es;v>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${es}`);let g=[],A=0;for(let U=0;U<es;++U){let B=U/y,b=Math.exp(-B*B/2);g.push(b),U===0?A+=b:U<v&&(A+=2*b)}for(let U=0;U<g.length;U++)g[U]=g[U]/A;m.envMap.value=e.texture,m.samples.value=v,m.weights.value=g,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:R}=this;m.dTheta.value=x,m.mipInt.value=R-n;let M=this._sizeLods[s],z=3*M*(s>R-$s?s-R+$s:0),L=4*(this._cubeSize-M);Jo(t,z,L,3*M,2*M),c.setRenderTarget(t),c.render(d,Zc)}};function Gv(i){let e=[],t=[],n=[],s=i,r=i-$s+1+Ad.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-$s?c=Ad[o-i+$s-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,d=1+h,m=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,x=6,y=3,v=2,g=1,A=new Float32Array(y*x*f),R=new Float32Array(v*x*f),M=new Float32Array(g*x*f);for(let L=0;L<f;L++){let U=L%3*2/3-1,B=L>2?0:-1,b=[U,B,0,U+2/3,B,0,U+2/3,B+1,0,U,B,0,U+2/3,B+1,0,U,B+1,0];A.set(b,y*x*L),R.set(m,v*x*L);let S=[L,L,L,L,L,L];M.set(S,g*x*L)}let z=new tn;z.setAttribute("position",new Bn(A,y)),z.setAttribute("uv",new Bn(R,v)),z.setAttribute("faceIndex",new Bn(M,g)),e.push(z),s>$s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Pd(i,e,t){let n=new wi(i,e,t);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Wv(i,e,t){let n=new Float32Array(es),s=new D(0,1,0);return new ai({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Id(){return new ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Ld(){return new ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function $v(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===gl||c===_l,u=c===Js||c===Ks;if(h||u){let d=e.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new ga(i)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let f=a.image;return h&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new ga(i)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Xv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Pr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qv(i,e,t,n){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);for(let x in m.morphAttributes){let y=m.morphAttributes[x];for(let v=0,g=y.length;v<g;v++)e.remove(y[v])}m.removeEventListener("dispose",o),delete s[m.id];let f=r.get(m);f&&(e.remove(f),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(d){let m=d.attributes;for(let x in m)e.update(m[x],i.ARRAY_BUFFER);let f=d.morphAttributes;for(let x in f){let y=f[x];for(let v=0,g=y.length;v<g;v++)e.update(y[v],i.ARRAY_BUFFER)}}function h(d){let m=[],f=d.index,x=d.attributes.position,y=0;if(f!==null){let A=f.array;y=f.version;for(let R=0,M=A.length;R<M;R+=3){let z=A[R+0],L=A[R+1],U=A[R+2];m.push(z,L,L,U,U,z)}}else if(x!==void 0){let A=x.array;y=x.version;for(let R=0,M=A.length/3-1;R<M;R+=3){let z=R+0,L=R+1,U=R+2;m.push(z,L,L,U,U,z)}}else return;let v=new(xf(m)?da:ua)(m,1);v.version=y;let g=r.get(d);g&&e.remove(g),r.set(d,v)}function u(d){let m=r.get(d);if(m){let f=d.index;f!==null&&m.version<f.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function jv(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,f){i.drawElements(n,f,r,m*o),t.update(f,n,1)}function h(m,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,m*o,x),t.update(f,n,x))}function u(m,f,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,x);let v=0;for(let g=0;g<x;g++)v+=f[g];t.update(v,n,1)}function d(m,f,x,y){if(x===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<m.length;g++)h(m[g]/o,f[g],y[g]);else{v.multiDrawElementsInstancedWEBGL(n,f,0,r,m,0,y,0,x);let g=0;for(let A=0;A<x;A++)g+=f[A]*y[A];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Yv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Zv(i,e,t){let n=new WeakMap,s=new Rt;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==d){let b=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],R=0;f===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let M=a.attributes.position.count*R,z=1;M>e.maxTextureSize&&(z=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let L=new Float32Array(M*z*4*d),U=new ha(L,M,z,d);U.type=vi,U.needsUpdate=!0;let B=R*4;for(let S=0;S<d;S++){let F=v[S],j=g[S],J=A[S],P=M*z*4*S;for(let k=0;k<F.count;k++){let H=k*B;f===!0&&(s.fromBufferAttribute(F,k),L[P+H+0]=s.x,L[P+H+1]=s.y,L[P+H+2]=s.z,L[P+H+3]=0),x===!0&&(s.fromBufferAttribute(j,k),L[P+H+4]=s.x,L[P+H+5]=s.y,L[P+H+6]=s.z,L[P+H+7]=0),y===!0&&(s.fromBufferAttribute(J,k),L[P+H+8]=s.x,L[P+H+9]=s.y,L[P+H+10]=s.z,L[P+H+11]=J.itemSize===4?s.w:1)}}m={count:d,texture:U,size:new xe(M,z)},n.set(a,m),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let y=0;y<h.length;y++)f+=h[y];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Jv(i,e,t,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var _a=class extends gn{constructor(e,t,n,s,r,o,a,c,h,u=qs){if(u!==qs&&u!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===qs&&(n=is),n===void 0&&u===er&&(n=Qs),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jn,this.minFilter=c!==void 0?c:Jn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sf=new gn,Dd=new _a(1,1),Ef=new ha,Tf=new Yl,Af=new pa,Ud=[],Nd=[],Od=new Float32Array(16),Fd=new Float32Array(9),kd=new Float32Array(4);function cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Fa(i,e){let t=Nd[e];t===void 0&&(t=new Int32Array(e),Nd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Kv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function ny(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),Yt(t,n)}}function iy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),Yt(t,n)}}function sy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),Yt(t,n)}}function ry(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function cy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function ly(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function fy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dd.compareFunction=yf,r=Dd):r=Sf,t.setTexture2D(e||r,s)}function py(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tf,s)}function my(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Af,s)}function gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ef,s)}function _y(i){switch(i){case 5126:return Kv;case 35664:return Qv;case 35665:return ey;case 35666:return ty;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return oy;case 35668:case 35672:return ay;case 35669:case 35673:return cy;case 5125:return ly;case 36294:return hy;case 36295:return uy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}function vy(i,e){i.uniform1fv(this.addr,e)}function yy(i,e){let t=cr(e,this.size,2);i.uniform2fv(this.addr,t)}function xy(i,e){let t=cr(e,this.size,3);i.uniform3fv(this.addr,t)}function by(i,e){let t=cr(e,this.size,4);i.uniform4fv(this.addr,t)}function My(i,e){let t=cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wy(i,e){let t=cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sy(i,e){let t=cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ey(i,e){i.uniform1iv(this.addr,e)}function Ty(i,e){i.uniform2iv(this.addr,e)}function Ay(i,e){i.uniform3iv(this.addr,e)}function Ry(i,e){i.uniform4iv(this.addr,e)}function Cy(i,e){i.uniform1uiv(this.addr,e)}function Py(i,e){i.uniform2uiv(this.addr,e)}function Iy(i,e){i.uniform3uiv(this.addr,e)}function Ly(i,e){i.uniform4uiv(this.addr,e)}function Dy(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sf,r[o])}function Uy(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Tf,r[o])}function Ny(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Af,r[o])}function Oy(i,e,t){let n=this.cache,s=e.length,r=Fa(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Ef,r[o])}function Fy(i){switch(i){case 5126:return vy;case 35664:return yy;case 35665:return xy;case 35666:return by;case 35674:return My;case 35675:return wy;case 35676:return Sy;case 5124:case 35670:return Ey;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ry;case 5125:return Cy;case 36294:return Py;case 36295:return Iy;case 36296:return Ly;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Oy}}var Kl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=_y(t.type)}},Ql=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fy(t.type)}},eh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},tl=/(\w+)(\])?(\[|\.)?/g;function Bd(i,e){i.seq.push(e),i.map[e.id]=e}function ky(i,e,t){let n=i.name,s=n.length;for(tl.lastIndex=0;;){let r=tl.exec(n),o=tl.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Bd(t,h===void 0?new Kl(a,i,e):new Ql(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new eh(a),Bd(t,d)),t=d}}}var Ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);ky(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var By=37297,zy=0;function Hy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Hd=new st;function Vy(i){gt._getMatrix(Hd,gt.workingColorSpace,i);let e=`mat3( ${Hd.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Oa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Hy(i.getShaderSource(e),o)}else return s}function Gy(i,e){let t=Vy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Wy(i,e){let t;switch(e){case tg:t="Linear";break;case ng:t="Reinhard";break;case ig:t="Cineon";break;case Ih:t="ACESFilmic";break;case rg:t="AgX";break;case og:t="Neutral";break;case sg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ko=new D;function $y(){gt.getLuminanceCoefficients(Ko);let i=Ko.x.toFixed(4),e=Ko.y.toFixed(4),t=Ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ir).join(`
`)}function qy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function jy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ir(i){return i!==""}function Gd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Wd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yy=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(i){return i.replace(Yy,Jy)}var Zy=new Map;function Jy(i,e){let t=ot[e];if(t===void 0){let n=Zy.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return th(t)}var Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $d(i){return i.replace(Ky,Qy)}function Qy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ex(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ua?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Um?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_i&&(e="SHADOWMAP_TYPE_VSM"),e}function tx(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Js:case Ks:e="ENVMAP_TYPE_CUBE";break;case Na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function ix(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case of:e="ENVMAP_BLENDING_MULTIPLY";break;case Qm:e="ENVMAP_BLENDING_MIX";break;case eg:e="ENVMAP_BLENDING_ADD";break}return e}function sx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function rx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ex(t),h=tx(t),u=nx(t),d=ix(t),m=sx(t),f=Xy(t),x=qy(r),y=s.createProgram(),v,g,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ir).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ir).join(`
`),g.length>0&&(g+=`
`)):(v=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ir).join(`
`),g=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ki?"#define TONE_MAPPING":"",t.toneMapping!==ki?ot.tonemapping_pars_fragment:"",t.toneMapping!==ki?Wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,Gy("linearToOutputTexel",t.outputColorSpace),$y(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ir).join(`
`)),o=th(o),o=Gd(o,t),o=Wd(o,t),a=th(a),a=Gd(a,t),a=Wd(a,t),o=$d(o),a=$d(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===rd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=A+v+o,M=A+g+a,z=zd(s,s.VERTEX_SHADER,R),L=zd(s,s.FRAGMENT_SHADER,M);s.attachShader(y,z),s.attachShader(y,L),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function U(F){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(y).trim(),J=s.getShaderInfoLog(z).trim(),P=s.getShaderInfoLog(L).trim(),k=!0,H=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,z,L);else{let te=Vd(s,z,"vertex"),V=Vd(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+j+`
`+te+`
`+V)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(J===""||P==="")&&(H=!1);H&&(F.diagnostics={runnable:k,programLog:j,vertexShader:{log:J,prefix:v},fragmentShader:{log:P,prefix:g}})}s.deleteShader(z),s.deleteShader(L),B=new Ys(s,y),b=jy(s,y)}let B;this.getUniforms=function(){return B===void 0&&U(this),B};let b;this.getAttributes=function(){return b===void 0&&U(this),b};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(y,By)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=z,this.fragmentShader=L,this}var ox=0,nh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ih(e),t.set(e,n)),n}},ih=class{constructor(e){this.id=ox++,this.code=e,this.usedTimes=0}};function ax(i,e,t,n,s,r,o){let a=new zr,c=new nh,h=new Set,u=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,f=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return h.add(b),b===0?"uv":`uv${b}`}function v(b,S,F,j,J){let P=j.fog,k=J.geometry,H=b.isMeshStandardMaterial?j.environment:null,te=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),V=te&&te.mapping===Na?te.image.height:null,ue=x[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ge=ne!==void 0?ne.length:0,we=0;k.morphAttributes.position!==void 0&&(we=1),k.morphAttributes.normal!==void 0&&(we=2),k.morphAttributes.color!==void 0&&(we=3);let Ze,K,oe,Me;if(ue){let ut=ii[ue];Ze=ut.vertexShader,K=ut.fragmentShader}else Ze=b.vertexShader,K=b.fragmentShader,c.update(b),oe=c.getVertexShaderID(b),Me=c.getFragmentShaderID(b);let fe=i.getRenderTarget(),Ie=i.state.buffers.depth.getReversed(),Xe=J.isInstancedMesh===!0,Ue=J.isBatchedMesh===!0,bt=!!b.map,We=!!b.matcap,Nt=!!te,q=!!b.aoMap,ln=!!b.lightMap,nt=!!b.bumpMap,it=!!b.normalMap,Ve=!!b.displacementMap,lt=!!b.emissiveMap,qe=!!b.metalnessMap,C=!!b.roughnessMap,w=b.anisotropy>0,Z=b.clearcoat>0,ae=b.dispersion>0,ce=b.iridescence>0,re=b.sheen>0,Le=b.transmission>0,be=w&&!!b.anisotropyMap,De=Z&&!!b.clearcoatMap,je=Z&&!!b.clearcoatNormalMap,de=Z&&!!b.clearcoatRoughnessMap,_e=ce&&!!b.iridescenceMap,Re=ce&&!!b.iridescenceThicknessMap,Je=re&&!!b.sheenColorMap,Oe=re&&!!b.sheenRoughnessMap,ht=!!b.specularMap,et=!!b.specularColorMap,Tt=!!b.specularIntensityMap,G=Le&&!!b.transmissionMap,Te=Le&&!!b.thicknessMap,se=!!b.gradientMap,he=!!b.alphaMap,Ce=b.alphaTest>0,Pe=!!b.alphaHash,tt=!!b.extensions,Mt=ki;b.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let ie={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:Ze,fragmentShader:K,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:Me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Ue,batchingColor:Ue&&J._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&J.instanceColor!==null,instancingMorph:Xe&&J.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:or,alphaToCoverage:!!b.alphaToCoverage,map:bt,matcap:We,envMap:Nt,envMapMode:Nt&&te.mapping,envMapCubeUVHeight:V,aoMap:q,lightMap:ln,bumpMap:nt,normalMap:it,displacementMap:m&&Ve,emissiveMap:lt,normalMapObjectSpace:it&&b.normalMapType===hg,normalMapTangentSpace:it&&b.normalMapType===vf,metalnessMap:qe,roughnessMap:C,anisotropy:w,anisotropyMap:be,clearcoat:Z,clearcoatMap:De,clearcoatNormalMap:je,clearcoatRoughnessMap:de,dispersion:ae,iridescence:ce,iridescenceMap:_e,iridescenceThicknessMap:Re,sheen:re,sheenColorMap:Je,sheenRoughnessMap:Oe,specularMap:ht,specularColorMap:et,specularIntensityMap:Tt,transmission:Le,transmissionMap:G,thicknessMap:Te,gradientMap:se,opaque:b.transparent===!1&&b.blending===Xs&&b.alphaToCoverage===!1,alphaMap:he,alphaTest:Ce,alphaHash:Pe,combine:b.combine,mapUv:bt&&y(b.map.channel),aoMapUv:q&&y(b.aoMap.channel),lightMapUv:ln&&y(b.lightMap.channel),bumpMapUv:nt&&y(b.bumpMap.channel),normalMapUv:it&&y(b.normalMap.channel),displacementMapUv:Ve&&y(b.displacementMap.channel),emissiveMapUv:lt&&y(b.emissiveMap.channel),metalnessMapUv:qe&&y(b.metalnessMap.channel),roughnessMapUv:C&&y(b.roughnessMap.channel),anisotropyMapUv:be&&y(b.anisotropyMap.channel),clearcoatMapUv:De&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:je&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Re&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&y(b.sheenRoughnessMap.channel),specularMapUv:ht&&y(b.specularMap.channel),specularColorMapUv:et&&y(b.specularColorMap.channel),specularIntensityMapUv:Tt&&y(b.specularIntensityMap.channel),transmissionMapUv:G&&y(b.transmissionMap.channel),thicknessMapUv:Te&&y(b.thicknessMap.channel),alphaMapUv:he&&y(b.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(it||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!k.attributes.uv&&(bt||he),fog:!!P,useFog:b.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ie,skinning:J.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:we,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:bt&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===At,decodeVideoTextureEmissive:lt&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===At,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===xn,flipSided:b.side===bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:tt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&b.extensions.multiDraw===!0||Ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ie.vertexUv1s=h.has(1),ie.vertexUv2s=h.has(2),ie.vertexUv3s=h.has(3),h.clear(),ie}function g(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let F in b.defines)S.push(F),S.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(A(S,b),R(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function A(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function R(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let S=x[b.type],F;if(S){let j=ii[S];F=Jg.clone(j.uniforms)}else F=b.uniforms;return F}function z(b,S){let F;for(let j=0,J=u.length;j<J;j++){let P=u[j];if(P.cacheKey===S){F=P,++F.usedTimes;break}}return F===void 0&&(F=new rx(i,S,b,r),u.push(F)),F}function L(b){if(--b.usedTimes===0){let S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function U(b){c.remove(b)}function B(){c.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:M,acquireProgram:z,releaseProgram:L,releaseShaderCache:U,programs:u,dispose:B}}function cx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function lx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function qd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,m,f,x,y,v){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:f,groupOrder:x,renderOrder:d.renderOrder,z:y,group:v},i[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=f,g.groupOrder=x,g.renderOrder=d.renderOrder,g.z=y,g.group=v),e++,g}function a(d,m,f,x,y,v){let g=o(d,m,f,x,y,v);f.transmission>0?n.push(g):f.transparent===!0?s.push(g):t.push(g)}function c(d,m,f,x,y,v){let g=o(d,m,f,x,y,v);f.transmission>0?n.unshift(g):f.transparent===!0?s.unshift(g):t.unshift(g)}function h(d,m){t.length>1&&t.sort(d||lx),n.length>1&&n.sort(m||qd),s.length>1&&s.sort(m||qd)}function u(){for(let d=e,m=i.length;d<m;d++){let f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function hx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new jd,i.set(n,[o])):s>=r.length?(o=new jd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ux(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new ct};break;case"SpotLight":t={position:new D,direction:new D,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var fx=0;function px(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mx(i){let e=new ux,t=dx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new D);let s=new D,r=new Bt,o=new Bt;function a(h){let u=0,d=0,m=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,x=0,y=0,v=0,g=0,A=0,R=0,M=0,z=0,L=0,U=0;h.sort(px);for(let b=0,S=h.length;b<S;b++){let F=h[b],j=F.color,J=F.intensity,P=F.distance,k=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=j.r*J,d+=j.g*J,m+=j.b*J;else if(F.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(F.sh.coefficients[H],J);U++}else if(F.isDirectionalLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let te=F.shadow,V=t.get(F);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=F.shadow.matrix,A++}n.directional[f]=H,f++}else if(F.isSpotLight){let H=e.get(F);H.position.setFromMatrixPosition(F.matrixWorld),H.color.copy(j).multiplyScalar(J),H.distance=P,H.coneCos=Math.cos(F.angle),H.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),H.decay=F.decay,n.spot[y]=H;let te=F.shadow;if(F.map&&(n.spotLightMap[z]=F.map,z++,te.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[y]=te.matrix,F.castShadow){let V=t.get(F);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,n.spotShadow[y]=V,n.spotShadowMap[y]=k,M++}y++}else if(F.isRectAreaLight){let H=e.get(F);H.color.copy(j).multiplyScalar(J),H.halfWidth.set(F.width*.5,0,0),H.halfHeight.set(0,F.height*.5,0),n.rectArea[v]=H,v++}else if(F.isPointLight){let H=e.get(F);if(H.color.copy(F.color).multiplyScalar(F.intensity),H.distance=F.distance,H.decay=F.decay,F.castShadow){let te=F.shadow,V=t.get(F);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,n.pointShadow[x]=V,n.pointShadowMap[x]=k,n.pointShadowMatrix[x]=F.shadow.matrix,R++}n.point[x]=H,x++}else if(F.isHemisphereLight){let H=e.get(F);H.skyColor.copy(F.color).multiplyScalar(J),H.groundColor.copy(F.groundColor).multiplyScalar(J),n.hemi[g]=H,g++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ee.LTC_FLOAT_1,n.rectAreaLTC2=Ee.LTC_FLOAT_2):(n.rectAreaLTC1=Ee.LTC_HALF_1,n.rectAreaLTC2=Ee.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=m;let B=n.hash;(B.directionalLength!==f||B.pointLength!==x||B.spotLength!==y||B.rectAreaLength!==v||B.hemiLength!==g||B.numDirectionalShadows!==A||B.numPointShadows!==R||B.numSpotShadows!==M||B.numSpotMaps!==z||B.numLightProbes!==U)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=v,n.point.length=x,n.hemi.length=g,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=M+z-L,n.spotLightMap.length=z,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=U,B.directionalLength=f,B.pointLength=x,B.spotLength=y,B.rectAreaLength=v,B.hemiLength=g,B.numDirectionalShadows=A,B.numPointShadows=R,B.numSpotShadows=M,B.numSpotMaps=z,B.numLightProbes=U,n.version=fx++)}function c(h,u){let d=0,m=0,f=0,x=0,y=0,v=u.matrixWorldInverse;for(let g=0,A=h.length;g<A;g++){let R=h[g];if(R.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),d++}else if(R.isSpotLight){let M=n.spot[f];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),f++}else if(R.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),o.identity(),r.copy(R.matrixWorld),r.premultiply(v),o.extractRotation(r),M.halfWidth.set(R.width*.5,0,0),M.halfHeight.set(0,R.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(R.isPointLight){let M=n.point[m];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),m++}else if(R.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(R.matrixWorld),M.direction.transformDirection(v),y++}}}return{setup:a,setupView:c,state:n}}function Yd(i){let e=new mx(i),t=[],n=[];function s(u){h.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Yd(i),e.set(s,[a])):r>=o.length?(a=new Yd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var sh=class extends rs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=cg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},rh=class extends rs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`;function yx(i,e,t){let n=new Hr,s=new xe,r=new xe,o=new Rt,a=new sh({depthPacking:lg}),c=new rh,h={},u=t.maxTextureSize,d={[Bi]:bn,[bn]:Bi,[xn]:xn},m=new ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xe},radius:{value:4}},vertexShader:_x,fragmentShader:vx}),f=m.clone();f.defines.HORIZONTAL_PASS=1;let x=new tn;x.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ze(x,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let g=this.type;this.render=function(L,U,B){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||L.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),j=i.state;j.setBlending(Fi),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let J=g!==_i&&this.type===_i,P=g===_i&&this.type!==_i;for(let k=0,H=L.length;k<H;k++){let te=L[k],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ue=V.getFrameExtents();if(s.multiply(ue),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ue.x),s.x=r.x*ue.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ue.y),s.y=r.y*ue.y,V.mapSize.y=r.y)),V.map===null||J===!0||P===!0){let ge=this.type!==_i?{minFilter:Jn,magFilter:Jn}:{};V.map!==null&&V.map.dispose(),V.map=new wi(s.x,s.y,ge),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let ne=V.getViewportCount();for(let ge=0;ge<ne;ge++){let we=V.getViewport(ge);o.set(r.x*we.x,r.y*we.y,r.x*we.z,r.y*we.w),j.viewport(o),V.updateMatrices(te,ge),n=V.getFrustum(),M(U,B,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===_i&&A(V,B),V.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(b,S,F)};function A(L,U){let B=e.update(y);m.defines.VSM_SAMPLES!==L.blurSamples&&(m.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new wi(s.x,s.y)),m.uniforms.shadow_pass.value=L.map.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(U,null,B,m,y,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(U,null,B,f,y,null)}function R(L,U,B,b){let S=null,F=B.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)S=F;else if(S=B.isPointLight===!0?c:a,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){let j=S.uuid,J=U.uuid,P=h[j];P===void 0&&(P={},h[j]=P);let k=P[J];k===void 0&&(k=S.clone(),P[J]=k,U.addEventListener("dispose",z)),S=k}if(S.visible=U.visible,S.wireframe=U.wireframe,b===_i?S.side=U.shadowSide!==null?U.shadowSide:U.side:S.side=U.shadowSide!==null?U.shadowSide:d[U.side],S.alphaMap=U.alphaMap,S.alphaTest=U.alphaTest,S.map=U.map,S.clipShadows=U.clipShadows,S.clippingPlanes=U.clippingPlanes,S.clipIntersection=U.clipIntersection,S.displacementMap=U.displacementMap,S.displacementScale=U.displacementScale,S.displacementBias=U.displacementBias,S.wireframeLinewidth=U.wireframeLinewidth,S.linewidth=U.linewidth,B.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let j=i.properties.get(S);j.light=B}return S}function M(L,U,B,b,S){if(L.visible===!1)return;if(L.layers.test(U.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===_i)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,L.matrixWorld);let J=e.update(L),P=L.material;if(Array.isArray(P)){let k=J.groups;for(let H=0,te=k.length;H<te;H++){let V=k[H],ue=P[V.materialIndex];if(ue&&ue.visible){let ne=R(L,ue,b,S);L.onBeforeShadow(i,L,U,B,J,ne,V),i.renderBufferDirect(B,null,J,ne,L,V),L.onAfterShadow(i,L,U,B,J,ne,V)}}}else if(P.visible){let k=R(L,P,b,S);L.onBeforeShadow(i,L,U,B,J,k,null),i.renderBufferDirect(B,null,J,k,L,null),L.onAfterShadow(i,L,U,B,J,k,null)}}let j=L.children;for(let J=0,P=j.length;J<P;J++)M(j[J],U,B,b,S)}function z(L){L.target.removeEventListener("dispose",z);for(let B in h){let b=h[B],S=L.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var xx={[ll]:hl,[ul]:pl,[dl]:ml,[Zs]:fl,[hl]:ll,[pl]:ul,[ml]:dl,[fl]:Zs};function bx(i,e){function t(){let G=!1,Te=new Rt,se=null,he=new Rt(0,0,0,0);return{setMask:function(Ce){se!==Ce&&!G&&(i.colorMask(Ce,Ce,Ce,Ce),se=Ce)},setLocked:function(Ce){G=Ce},setClear:function(Ce,Pe,tt,Mt,ie){ie===!0&&(Ce*=Mt,Pe*=Mt,tt*=Mt),Te.set(Ce,Pe,tt,Mt),he.equals(Te)===!1&&(i.clearColor(Ce,Pe,tt,Mt),he.copy(Te))},reset:function(){G=!1,se=null,he.set(-1,0,0,0)}}}function n(){let G=!1,Te=!1,se=null,he=null,Ce=null;return{setReversed:function(Pe){if(Te!==Pe){let tt=e.get("EXT_clip_control");Te?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT);let Mt=Ce;Ce=null,this.setClear(Mt)}Te=Pe},getReversed:function(){return Te},setTest:function(Pe){Pe?fe(i.DEPTH_TEST):Ie(i.DEPTH_TEST)},setMask:function(Pe){se!==Pe&&!G&&(i.depthMask(Pe),se=Pe)},setFunc:function(Pe){if(Te&&(Pe=xx[Pe]),he!==Pe){switch(Pe){case ll:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case dl:i.depthFunc(i.EQUAL);break;case fl:i.depthFunc(i.GEQUAL);break;case pl:i.depthFunc(i.GREATER);break;case ml:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}he=Pe}},setLocked:function(Pe){G=Pe},setClear:function(Pe){Ce!==Pe&&(Te&&(Pe=1-Pe),i.clearDepth(Pe),Ce=Pe)},reset:function(){G=!1,se=null,he=null,Ce=null,Te=!1}}}function s(){let G=!1,Te=null,se=null,he=null,Ce=null,Pe=null,tt=null,Mt=null,ie=null;return{setTest:function(ut){G||(ut?fe(i.STENCIL_TEST):Ie(i.STENCIL_TEST))},setMask:function(ut){Te!==ut&&!G&&(i.stencilMask(ut),Te=ut)},setFunc:function(ut,yn,Dn){(se!==ut||he!==yn||Ce!==Dn)&&(i.stencilFunc(ut,yn,Dn),se=ut,he=yn,Ce=Dn)},setOp:function(ut,yn,Dn){(Pe!==ut||tt!==yn||Mt!==Dn)&&(i.stencilOp(ut,yn,Dn),Pe=ut,tt=yn,Mt=Dn)},setLocked:function(ut){G=ut},setClear:function(ut){ie!==ut&&(i.clearStencil(ut),ie=ut)},reset:function(){G=!1,Te=null,se=null,he=null,Ce=null,Pe=null,tt=null,Mt=null,ie=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},d={},m=new WeakMap,f=[],x=null,y=!1,v=null,g=null,A=null,R=null,M=null,z=null,L=null,U=new ct(0,0,0),B=0,b=!1,S=null,F=null,j=null,J=null,P=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,te=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=te>=2);let ue=null,ne={},ge=i.getParameter(i.SCISSOR_BOX),we=i.getParameter(i.VIEWPORT),Ze=new Rt().fromArray(ge),K=new Rt().fromArray(we);function oe(G,Te,se,he){let Ce=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(G,Pe),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<se;tt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Te,0,i.RGBA,1,1,he,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(Te+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Pe}let Me={};Me[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Me[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Me[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(i.DEPTH_TEST),o.setFunc(Zs),nt(!1),it(Zu),fe(i.CULL_FACE),q(Fi);function fe(G){u[G]!==!0&&(i.enable(G),u[G]=!0)}function Ie(G){u[G]!==!1&&(i.disable(G),u[G]=!1)}function Xe(G,Te){return d[G]!==Te?(i.bindFramebuffer(G,Te),d[G]=Te,G===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Te),G===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Te),!0):!1}function Ue(G,Te){let se=f,he=!1;if(G){se=m.get(Te),se===void 0&&(se=[],m.set(Te,se));let Ce=G.textures;if(se.length!==Ce.length||se[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,tt=Ce.length;Pe<tt;Pe++)se[Pe]=i.COLOR_ATTACHMENT0+Pe;se.length=Ce.length,he=!0}}else se[0]!==i.BACK&&(se[0]=i.BACK,he=!0);he&&i.drawBuffers(se)}function bt(G){return x!==G?(i.useProgram(G),x=G,!0):!1}let We={[Ki]:i.FUNC_ADD,[Om]:i.FUNC_SUBTRACT,[Fm]:i.FUNC_REVERSE_SUBTRACT};We[km]=i.MIN,We[Bm]=i.MAX;let Nt={[zm]:i.ZERO,[Hm]:i.ONE,[Vm]:i.SRC_COLOR,[al]:i.SRC_ALPHA,[jm]:i.SRC_ALPHA_SATURATE,[Xm]:i.DST_COLOR,[Wm]:i.DST_ALPHA,[Gm]:i.ONE_MINUS_SRC_COLOR,[cl]:i.ONE_MINUS_SRC_ALPHA,[qm]:i.ONE_MINUS_DST_COLOR,[$m]:i.ONE_MINUS_DST_ALPHA,[Ym]:i.CONSTANT_COLOR,[Zm]:i.ONE_MINUS_CONSTANT_COLOR,[Jm]:i.CONSTANT_ALPHA,[Km]:i.ONE_MINUS_CONSTANT_ALPHA};function q(G,Te,se,he,Ce,Pe,tt,Mt,ie,ut){if(G===Fi){y===!0&&(Ie(i.BLEND),y=!1);return}if(y===!1&&(fe(i.BLEND),y=!0),G!==Nm){if(G!==v||ut!==b){if((g!==Ki||M!==Ki)&&(i.blendEquation(i.FUNC_ADD),g=Ki,M=Ki),ut)switch(G){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ju:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ju:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}A=null,R=null,z=null,L=null,U.set(0,0,0),B=0,v=G,b=ut}return}Ce=Ce||Te,Pe=Pe||se,tt=tt||he,(Te!==g||Ce!==M)&&(i.blendEquationSeparate(We[Te],We[Ce]),g=Te,M=Ce),(se!==A||he!==R||Pe!==z||tt!==L)&&(i.blendFuncSeparate(Nt[se],Nt[he],Nt[Pe],Nt[tt]),A=se,R=he,z=Pe,L=tt),(Mt.equals(U)===!1||ie!==B)&&(i.blendColor(Mt.r,Mt.g,Mt.b,ie),U.copy(Mt),B=ie),v=G,b=!1}function ln(G,Te){G.side===xn?Ie(i.CULL_FACE):fe(i.CULL_FACE);let se=G.side===bn;Te&&(se=!se),nt(se),G.blending===Xs&&G.transparent===!1?q(Fi):q(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);let he=G.stencilWrite;a.setTest(he),he&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),lt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):Ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(G){S!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),S=G)}function it(G){G!==Lm?(fe(i.CULL_FACE),G!==F&&(G===Zu?i.cullFace(i.BACK):G===Dm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ie(i.CULL_FACE),F=G}function Ve(G){G!==j&&(H&&i.lineWidth(G),j=G)}function lt(G,Te,se){G?(fe(i.POLYGON_OFFSET_FILL),(J!==Te||P!==se)&&(i.polygonOffset(Te,se),J=Te,P=se)):Ie(i.POLYGON_OFFSET_FILL)}function qe(G){G?fe(i.SCISSOR_TEST):Ie(i.SCISSOR_TEST)}function C(G){G===void 0&&(G=i.TEXTURE0+k-1),ue!==G&&(i.activeTexture(G),ue=G)}function w(G,Te,se){se===void 0&&(ue===null?se=i.TEXTURE0+k-1:se=ue);let he=ne[se];he===void 0&&(he={type:void 0,texture:void 0},ne[se]=he),(he.type!==G||he.texture!==Te)&&(ue!==se&&(i.activeTexture(se),ue=se),i.bindTexture(G,Te||Me[G]),he.type=G,he.texture=Te)}function Z(){let G=ne[ue];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ae(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Re(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Je(G){Ze.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Ze.copy(G))}function Oe(G){K.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),K.copy(G))}function ht(G,Te){let se=h.get(Te);se===void 0&&(se=new WeakMap,h.set(Te,se));let he=se.get(G);he===void 0&&(he=i.getUniformBlockIndex(Te,G.name),se.set(G,he))}function et(G,Te){let he=h.get(Te).get(G);c.get(Te)!==he&&(i.uniformBlockBinding(Te,he,G.__bindingPointIndex),c.set(Te,he))}function Tt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ue=null,ne={},d={},m=new WeakMap,f=[],x=null,y=!1,v=null,g=null,A=null,R=null,M=null,z=null,L=null,U=new ct(0,0,0),B=0,b=!1,S=null,F=null,j=null,J=null,P=null,Ze.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:fe,disable:Ie,bindFramebuffer:Xe,drawBuffers:Ue,useProgram:bt,setBlending:q,setMaterial:ln,setFlipSided:nt,setCullFace:it,setLineWidth:Ve,setPolygonOffset:lt,setScissorTest:qe,activeTexture:C,bindTexture:w,unbindTexture:Z,compressedTexImage2D:ae,compressedTexImage3D:ce,texImage2D:_e,texImage3D:Re,updateUBOMapping:ht,uniformBlockBinding:et,texStorage2D:je,texStorage3D:de,texSubImage2D:re,texSubImage3D:Le,compressedTexSubImage2D:be,compressedTexSubImage3D:De,scissor:Je,viewport:Oe,reset:Tt}}function Zd(i,e,t,n){let s=Mx(n);switch(t){case uf:return i*e;case ff:return i*e;case pf:return i*e*2;case mf:return i*e/s.components*s.byteLength;case Nh:return i*e/s.components*s.byteLength;case gf:return i*e*2/s.components*s.byteLength;case Oh:return i*e*2/s.components*s.byteLength;case df:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case Fh:return i*e*4/s.components*s.byteLength;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case bl:case wl:return Math.max(i,16)*Math.max(e,8)/4;case xl:case Ml:return Math.max(i,8)*Math.max(e,8)/2;case Sl:case El:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ra:case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case _f:case Gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Wl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Mx(i){switch(i){case bi:case cf:return{byteLength:1,components:1};case Fr:case lf:case jr:return{byteLength:2,components:1};case Dh:case Uh:return{byteLength:2,components:4};case is:case Lh:case vi:return{byteLength:4,components:1};case hf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function wx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new xe,u=new WeakMap,d,m=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,w){return f?new OffscreenCanvas(C,w):ca("canvas")}function y(C,w,Z){let ae=1,ce=qe(C);if((ce.width>Z||ce.height>Z)&&(ae=Z/Math.max(ce.width,ce.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let re=Math.floor(ae*ce.width),Le=Math.floor(ae*ce.height);d===void 0&&(d=x(re,Le));let be=w?x(re,Le):d;return be.width=re,be.height=Le,be.getContext("2d").drawImage(C,0,0,re,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+re+"x"+Le+")."),be}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),C;return C}function v(C){return C.generateMipmaps}function g(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(C,w,Z,ae,ce=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let re=w;if(w===i.RED&&(Z===i.FLOAT&&(re=i.R32F),Z===i.HALF_FLOAT&&(re=i.R16F),Z===i.UNSIGNED_BYTE&&(re=i.R8)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.R8UI),Z===i.UNSIGNED_SHORT&&(re=i.R16UI),Z===i.UNSIGNED_INT&&(re=i.R32UI),Z===i.BYTE&&(re=i.R8I),Z===i.SHORT&&(re=i.R16I),Z===i.INT&&(re=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(re=i.RG32F),Z===i.HALF_FLOAT&&(re=i.RG16F),Z===i.UNSIGNED_BYTE&&(re=i.RG8)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RG8UI),Z===i.UNSIGNED_SHORT&&(re=i.RG16UI),Z===i.UNSIGNED_INT&&(re=i.RG32UI),Z===i.BYTE&&(re=i.RG8I),Z===i.SHORT&&(re=i.RG16I),Z===i.INT&&(re=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGB16UI),Z===i.UNSIGNED_INT&&(re=i.RGB32UI),Z===i.BYTE&&(re=i.RGB8I),Z===i.SHORT&&(re=i.RGB16I),Z===i.INT&&(re=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),Z===i.UNSIGNED_INT&&(re=i.RGBA32UI),Z===i.BYTE&&(re=i.RGBA8I),Z===i.SHORT&&(re=i.RGBA16I),Z===i.INT&&(re=i.RGBA32I)),w===i.RGB&&Z===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),w===i.RGBA){let Le=ce?Oa:gt.getTransfer(ae);Z===i.FLOAT&&(re=i.RGBA32F),Z===i.HALF_FLOAT&&(re=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(re=Le===At?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function M(C,w){let Z;return C?w===null||w===is||w===Qs?Z=i.DEPTH24_STENCIL8:w===vi?Z=i.DEPTH32F_STENCIL8:w===Fr&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===is||w===Qs?Z=i.DEPTH_COMPONENT24:w===vi?Z=i.DEPTH_COMPONENT32F:w===Fr&&(Z=i.DEPTH_COMPONENT16),Z}function z(C,w){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Jn&&C.minFilter!==si?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function L(C){let w=C.target;w.removeEventListener("dispose",L),B(w),w.isVideoTexture&&u.delete(w)}function U(C){let w=C.target;w.removeEventListener("dispose",U),S(w)}function B(C){let w=n.get(C);if(w.__webglInit===void 0)return;let Z=C.source,ae=m.get(Z);if(ae){let ce=ae[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(C),Object.keys(ae).length===0&&m.delete(Z)}n.remove(C)}function b(C){let w=n.get(C);i.deleteTexture(w.__webglTexture);let Z=C.source,ae=m.get(Z);delete ae[w.__cacheKey],o.memory.textures--}function S(C){let w=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(w.__webglFramebuffer[ae]))for(let ce=0;ce<w.__webglFramebuffer[ae].length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ae][ce]);else i.deleteFramebuffer(w.__webglFramebuffer[ae]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ae])}else{if(Array.isArray(w.__webglFramebuffer))for(let ae=0;ae<w.__webglFramebuffer.length;ae++)i.deleteFramebuffer(w.__webglFramebuffer[ae]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ae=0;ae<w.__webglColorRenderbuffer.length;ae++)w.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ae]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let Z=C.textures;for(let ae=0,ce=Z.length;ae<ce;ae++){let re=n.get(Z[ae]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),o.memory.textures--),n.remove(Z[ae])}n.remove(C)}let F=0;function j(){F=0}function J(){let C=F;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function P(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function k(C,w){let Z=n.get(C);if(C.isVideoTexture&&Ve(C),C.isRenderTargetTexture===!1&&C.version>0&&Z.__version!==C.version){let ae=C.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(Z,C,w);return}}t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function H(C,w){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){K(Z,C,w);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function te(C,w){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){K(Z,C,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function V(C,w){let Z=n.get(C);if(C.version>0&&Z.__version!==C.version){oe(Z,C,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let ue={[vl]:i.REPEAT,[ts]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},ne={[Jn]:i.NEAREST,[ag]:i.NEAREST_MIPMAP_NEAREST,[Lo]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[ns]:i.LINEAR_MIPMAP_LINEAR},ge={[ug]:i.NEVER,[_g]:i.ALWAYS,[dg]:i.LESS,[yf]:i.LEQUAL,[fg]:i.EQUAL,[gg]:i.GEQUAL,[pg]:i.GREATER,[mg]:i.NOTEQUAL};function we(C,w){if(w.type===vi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===si||w.magFilter===Rc||w.magFilter===Lo||w.magFilter===ns||w.minFilter===si||w.minFilter===Rc||w.minFilter===Lo||w.minFilter===ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,ue[w.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,ue[w.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,ue[w.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ne[w.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ne[w.minFilter]),w.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,ge[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Jn||w.minFilter!==Lo&&w.minFilter!==ns||w.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ze(C,w){let Z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",L));let ae=w.source,ce=m.get(ae);ce===void 0&&(ce={},m.set(ae,ce));let re=P(w);if(re!==C.__cacheKey){ce[re]===void 0&&(ce[re]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ce[re].usedTimes++;let Le=ce[C.__cacheKey];Le!==void 0&&(ce[C.__cacheKey].usedTimes--,Le.usedTimes===0&&b(w)),C.__cacheKey=re,C.__webglTexture=ce[re].texture}return Z}function K(C,w,Z){let ae=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ae=i.TEXTURE_3D);let ce=Ze(C,w),re=w.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+Z);let Le=n.get(re);if(re.version!==Le.__version||ce===!0){t.activeTexture(i.TEXTURE0+Z);let be=gt.getPrimaries(gt.workingColorSpace),De=w.colorSpace===Oi?null:gt.getPrimaries(w.colorSpace),je=w.colorSpace===Oi||be===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let de=y(w.image,!1,s.maxTextureSize);de=lt(w,de);let _e=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),Je=R(w.internalFormat,_e,Re,w.colorSpace,w.isVideoTexture);we(ae,w);let Oe,ht=w.mipmaps,et=w.isVideoTexture!==!0,Tt=Le.__version===void 0||ce===!0,G=re.dataReady,Te=z(w,de);if(w.isDepthTexture)Je=M(w.format===er,w.type),Tt&&(et?t.texStorage2D(i.TEXTURE_2D,1,Je,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Je,de.width,de.height,0,_e,Re,null));else if(w.isDataTexture)if(ht.length>0){et&&Tt&&t.texStorage2D(i.TEXTURE_2D,Te,Je,ht[0].width,ht[0].height);for(let se=0,he=ht.length;se<he;se++)Oe=ht[se],et?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,_e,Re,Oe.data):t.texImage2D(i.TEXTURE_2D,se,Je,Oe.width,Oe.height,0,_e,Re,Oe.data);w.generateMipmaps=!1}else et?(Tt&&t.texStorage2D(i.TEXTURE_2D,Te,Je,de.width,de.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de.width,de.height,_e,Re,de.data)):t.texImage2D(i.TEXTURE_2D,0,Je,de.width,de.height,0,_e,Re,de.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){et&&Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Je,ht[0].width,ht[0].height,de.depth);for(let se=0,he=ht.length;se<he;se++)if(Oe=ht[se],w.format!==Zn)if(_e!==null)if(et){if(G)if(w.layerUpdates.size>0){let Ce=Zd(Oe.width,Oe.height,w.format,w.type);for(let Pe of w.layerUpdates){let tt=Oe.data.subarray(Pe*Ce/Oe.data.BYTES_PER_ELEMENT,(Pe+1)*Ce/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,Pe,Oe.width,Oe.height,1,_e,tt)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Oe.width,Oe.height,de.depth,_e,Oe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,se,Je,Oe.width,Oe.height,de.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else et?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,se,0,0,0,Oe.width,Oe.height,de.depth,_e,Re,Oe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,se,Je,Oe.width,Oe.height,de.depth,0,_e,Re,Oe.data)}else{et&&Tt&&t.texStorage2D(i.TEXTURE_2D,Te,Je,ht[0].width,ht[0].height);for(let se=0,he=ht.length;se<he;se++)Oe=ht[se],w.format!==Zn?_e!==null?et?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,_e,Oe.data):t.compressedTexImage2D(i.TEXTURE_2D,se,Je,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):et?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,Oe.width,Oe.height,_e,Re,Oe.data):t.texImage2D(i.TEXTURE_2D,se,Je,Oe.width,Oe.height,0,_e,Re,Oe.data)}else if(w.isDataArrayTexture)if(et){if(Tt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Te,Je,de.width,de.height,de.depth),G)if(w.layerUpdates.size>0){let se=Zd(de.width,de.height,w.format,w.type);for(let he of w.layerUpdates){let Ce=de.data.subarray(he*se/de.data.BYTES_PER_ELEMENT,(he+1)*se/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,de.width,de.height,1,_e,Re,Ce)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,_e,Re,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,de.width,de.height,de.depth,0,_e,Re,de.data);else if(w.isData3DTexture)et?(Tt&&t.texStorage3D(i.TEXTURE_3D,Te,Je,de.width,de.height,de.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,_e,Re,de.data)):t.texImage3D(i.TEXTURE_3D,0,Je,de.width,de.height,de.depth,0,_e,Re,de.data);else if(w.isFramebufferTexture){if(Tt)if(et)t.texStorage2D(i.TEXTURE_2D,Te,Je,de.width,de.height);else{let se=de.width,he=de.height;for(let Ce=0;Ce<Te;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,Je,se,he,0,_e,Re,null),se>>=1,he>>=1}}else if(ht.length>0){if(et&&Tt){let se=qe(ht[0]);t.texStorage2D(i.TEXTURE_2D,Te,Je,se.width,se.height)}for(let se=0,he=ht.length;se<he;se++)Oe=ht[se],et?G&&t.texSubImage2D(i.TEXTURE_2D,se,0,0,_e,Re,Oe):t.texImage2D(i.TEXTURE_2D,se,Je,_e,Re,Oe);w.generateMipmaps=!1}else if(et){if(Tt){let se=qe(de);t.texStorage2D(i.TEXTURE_2D,Te,Je,se.width,se.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Re,de)}else t.texImage2D(i.TEXTURE_2D,0,Je,_e,Re,de);v(w)&&g(ae),Le.__version=re.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function oe(C,w,Z){if(w.image.length!==6)return;let ae=Ze(C,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Z);let re=n.get(ce);if(ce.version!==re.__version||ae===!0){t.activeTexture(i.TEXTURE0+Z);let Le=gt.getPrimaries(gt.workingColorSpace),be=w.colorSpace===Oi?null:gt.getPrimaries(w.colorSpace),De=w.colorSpace===Oi||Le===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let je=w.isCompressedTexture||w.image[0].isCompressedTexture,de=w.image[0]&&w.image[0].isDataTexture,_e=[];for(let he=0;he<6;he++)!je&&!de?_e[he]=y(w.image[he],!0,s.maxCubemapSize):_e[he]=de?w.image[he].image:w.image[he],_e[he]=lt(w,_e[he]);let Re=_e[0],Je=r.convert(w.format,w.colorSpace),Oe=r.convert(w.type),ht=R(w.internalFormat,Je,Oe,w.colorSpace),et=w.isVideoTexture!==!0,Tt=re.__version===void 0||ae===!0,G=ce.dataReady,Te=z(w,Re);we(i.TEXTURE_CUBE_MAP,w);let se;if(je){et&&Tt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,ht,Re.width,Re.height);for(let he=0;he<6;he++){se=_e[he].mipmaps;for(let Ce=0;Ce<se.length;Ce++){let Pe=se[Ce];w.format!==Zn?Je!==null?et?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,0,0,Pe.width,Pe.height,Je,Pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,ht,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,0,0,Pe.width,Pe.height,Je,Oe,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,ht,Pe.width,Pe.height,0,Je,Oe,Pe.data)}}}else{if(se=w.mipmaps,et&&Tt){se.length>0&&Te++;let he=qe(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Te,ht,he.width,he.height)}for(let he=0;he<6;he++)if(de){et?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,_e[he].width,_e[he].height,Je,Oe,_e[he].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ht,_e[he].width,_e[he].height,0,Je,Oe,_e[he].data);for(let Ce=0;Ce<se.length;Ce++){let tt=se[Ce].image[he].image;et?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,0,0,tt.width,tt.height,Je,Oe,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,ht,tt.width,tt.height,0,Je,Oe,tt.data)}}else{et?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Je,Oe,_e[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,ht,Je,Oe,_e[he]);for(let Ce=0;Ce<se.length;Ce++){let Pe=se[Ce];et?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,0,0,Je,Oe,Pe.image[he]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,ht,Je,Oe,Pe.image[he])}}}v(w)&&g(i.TEXTURE_CUBE_MAP),re.__version=ce.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function Me(C,w,Z,ae,ce,re){let Le=r.convert(Z.format,Z.colorSpace),be=r.convert(Z.type),De=R(Z.internalFormat,Le,be,Z.colorSpace),je=n.get(w),de=n.get(Z);if(de.__renderTarget=w,!je.__hasExternalTextures){let _e=Math.max(1,w.width>>re),Re=Math.max(1,w.height>>re);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,re,De,_e,Re,w.depth,0,Le,be,null):t.texImage2D(ce,re,De,_e,Re,0,Le,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ce,de.__webglTexture,0,nt(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ce,de.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(C,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,C),w.depthBuffer){let ae=w.depthTexture,ce=ae&&ae.isDepthTexture?ae.type:null,re=M(w.stencilBuffer,ce),Le=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=nt(w);it(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,re,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,re,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,re,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Le,i.RENDERBUFFER,C)}else{let ae=w.textures;for(let ce=0;ce<ae.length;ce++){let re=ae[ce],Le=r.convert(re.format,re.colorSpace),be=r.convert(re.type),De=R(re.internalFormat,Le,be,re.colorSpace),je=nt(w);Z&&it(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,De,w.width,w.height):it(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,De,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,De,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ie(C,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ae=n.get(w.depthTexture);ae.__renderTarget=w,(!ae.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),k(w.depthTexture,0);let ce=ae.__webglTexture,re=nt(w);if(w.depthTexture.format===qs)it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ce,0);else if(w.depthTexture.format===er)it(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Xe(C){let w=n.get(C),Z=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let ae=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ae){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ae.removeEventListener("dispose",ce)};ae.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=ae}if(C.depthTexture&&!w.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Ie(w.__webglFramebuffer,C)}else if(Z){w.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ae]),w.__webglDepthbuffer[ae]===void 0)w.__webglDepthbuffer[ae]=i.createRenderbuffer(),fe(w.__webglDepthbuffer[ae],C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=w.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),fe(w.__webglDepthbuffer,C,!1);else{let ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ce),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,ce)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(C,w,Z){let ae=n.get(C);w!==void 0&&Me(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Xe(C)}function bt(C){let w=C.texture,Z=n.get(C),ae=n.get(w);C.addEventListener("dispose",U);let ce=C.textures,re=C.isWebGLCubeRenderTarget===!0,Le=ce.length>1;if(Le||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=w.version,o.memory.textures++),re){Z.__webglFramebuffer=[];for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer[be]=[];for(let De=0;De<w.mipmaps.length;De++)Z.__webglFramebuffer[be][De]=i.createFramebuffer()}else Z.__webglFramebuffer[be]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let be=0;be<w.mipmaps.length;be++)Z.__webglFramebuffer[be]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Le)for(let be=0,De=ce.length;be<De;be++){let je=n.get(ce[be]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&it(C)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let be=0;be<ce.length;be++){let De=ce[be];Z.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[be]);let je=r.convert(De.format,De.colorSpace),de=r.convert(De.type),_e=R(De.internalFormat,je,de,De.colorSpace,C.isXRRenderTarget===!0),Re=nt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Re,_e,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Z.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(Z.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),we(i.TEXTURE_CUBE_MAP,w);for(let be=0;be<6;be++)if(w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)Me(Z.__webglFramebuffer[be][De],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,De);else Me(Z.__webglFramebuffer[be],C,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);v(w)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let be=0,De=ce.length;be<De;be++){let je=ce[be],de=n.get(je);t.bindTexture(i.TEXTURE_2D,de.__webglTexture),we(i.TEXTURE_2D,je),Me(Z.__webglFramebuffer,C,je,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),v(je)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(be=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ae.__webglTexture),we(be,w),w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)Me(Z.__webglFramebuffer[De],C,w,i.COLOR_ATTACHMENT0,be,De);else Me(Z.__webglFramebuffer,C,w,i.COLOR_ATTACHMENT0,be,0);v(w)&&g(be),t.unbindTexture()}C.depthBuffer&&Xe(C)}function We(C){let w=C.textures;for(let Z=0,ae=w.length;Z<ae;Z++){let ce=w[Z];if(v(ce)){let re=A(C),Le=n.get(ce).__webglTexture;t.bindTexture(re,Le),g(re),t.unbindTexture()}}}let Nt=[],q=[];function ln(C){if(C.samples>0){if(it(C)===!1){let w=C.textures,Z=C.width,ae=C.height,ce=i.COLOR_BUFFER_BIT,re=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=n.get(C),be=w.length>1;if(be)for(let De=0;De<w.length;De++)t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let De=0;De<w.length;De++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Le.__webglColorRenderbuffer[De]);let je=n.get(w[De]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,Z,ae,0,0,Z,ae,ce,i.NEAREST),c===!0&&(Nt.length=0,q.length=0,Nt.push(i.COLOR_ATTACHMENT0+De),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Nt.push(re),q.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let De=0;De<w.length;De++){t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.RENDERBUFFER,Le.__webglColorRenderbuffer[De]);let je=n.get(w[De]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Le.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+De,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let w=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function nt(C){return Math.min(s.maxSamples,C.samples)}function it(C){let w=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ve(C){let w=o.render.frame;u.get(C)!==w&&(u.set(C,w),C.update())}function lt(C,w){let Z=C.colorSpace,ae=C.format,ce=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Z!==or&&Z!==Oi&&(gt.getTransfer(Z)===At?(ae!==Zn||ce!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),w}function qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=j,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=Ue,this.setupRenderTarget=bt,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=it}function Sx(i,e){function t(n,s=Oi){let r,o=gt.getTransfer(s);if(n===bi)return i.UNSIGNED_BYTE;if(n===Dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.BYTE;if(n===lf)return i.SHORT;if(n===Fr)return i.UNSIGNED_SHORT;if(n===Lh)return i.INT;if(n===is)return i.UNSIGNED_INT;if(n===vi)return i.FLOAT;if(n===jr)return i.HALF_FLOAT;if(n===uf)return i.ALPHA;if(n===df)return i.RGB;if(n===Zn)return i.RGBA;if(n===ff)return i.LUMINANCE;if(n===pf)return i.LUMINANCE_ALPHA;if(n===qs)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===mf)return i.RED;if(n===Nh)return i.RED_INTEGER;if(n===gf)return i.RG;if(n===Oh)return i.RG_INTEGER;if(n===Fh)return i.RGBA_INTEGER;if(n===ta||n===na||n===ia||n===sa)if(o===At)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===bl||n===Ml||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===El||n===Tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===El)return o===At?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Tl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Ol||n===Fl||n===kl||n===Bl||n===zl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zl)return o===At?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ra||n===Hl||n===Vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ra)return o===At?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===_f||n===Gl||n===Wl||n===$l)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ra)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var oh=class extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},wt=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ex={type:"move"},Ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let y of e.hand.values()){let v=t.getJointPose(y,n),g=this._getHandJoint(h,y);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=u.position.distanceTo(d.position),f=.02,x=.005;h.inputState.pinching&&m>f+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=f-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new gn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ai({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ch=class extends Mi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,d=null,m=null,f=null,x=null,y=new ah,v=t.getContextAttributes(),g=null,A=null,R=[],M=[],z=new xe,L=null,U=new an;U.viewport=new Rt;let B=new an;B.viewport=new Rt;let b=[U,B],S=new oh,F=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let oe=R[K];return oe===void 0&&(oe=new Ur,R[K]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(K){let oe=R[K];return oe===void 0&&(oe=new Ur,R[K]=oe),oe.getGripSpace()},this.getHand=function(K){let oe=R[K];return oe===void 0&&(oe=new Ur,R[K]=oe),oe.getHandSpace()};function J(K){let oe=M.indexOf(K.inputSource);if(oe===-1)return;let Me=R[oe];Me!==void 0&&(Me.update(K.inputSource,K.frame,h||o),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function P(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",k);for(let K=0;K<R.length;K++){let oe=M[K];oe!==null&&(M[K]=null,R[K].disconnect(oe))}F=null,j=null,y.reset(),e.setRenderTarget(g),f=null,m=null,d=null,s=null,A=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(z.width,z.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",P),s.addEventListener("inputsourceschange",k),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(z),s.renderState.layers===void 0){let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new wi(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,Me=null,fe=null;v.depth&&(fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?er:qs,Me=v.stencil?Qs:is);let Ie={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};d=new XRWebGLBinding(s,t),m=d.createProjectionLayer(Ie),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),A=new wi(m.textureWidth,m.textureHeight,{format:Zn,type:bi,depthTexture:new _a(m.textureWidth,m.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function k(K){for(let oe=0;oe<K.removed.length;oe++){let Me=K.removed[oe],fe=M.indexOf(Me);fe>=0&&(M[fe]=null,R[fe].disconnect(Me))}for(let oe=0;oe<K.added.length;oe++){let Me=K.added[oe],fe=M.indexOf(Me);if(fe===-1){for(let Xe=0;Xe<R.length;Xe++)if(Xe>=M.length){M.push(Me),fe=Xe;break}else if(M[Xe]===null){M[Xe]=Me,fe=Xe;break}if(fe===-1)break}let Ie=R[fe];Ie&&Ie.connect(Me)}}let H=new D,te=new D;function V(K,oe,Me){H.setFromMatrixPosition(oe.matrixWorld),te.setFromMatrixPosition(Me.matrixWorld);let fe=H.distanceTo(te),Ie=oe.projectionMatrix.elements,Xe=Me.projectionMatrix.elements,Ue=Ie[14]/(Ie[10]-1),bt=Ie[14]/(Ie[10]+1),We=(Ie[9]+1)/Ie[5],Nt=(Ie[9]-1)/Ie[5],q=(Ie[8]-1)/Ie[0],ln=(Xe[8]+1)/Xe[0],nt=Ue*q,it=Ue*ln,Ve=fe/(-q+ln),lt=Ve*-q;if(oe.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(lt),K.translateZ(Ve),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Ie[10]===-1)K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let qe=Ue+Ve,C=bt+Ve,w=nt-lt,Z=it+(fe-lt),ae=We*bt/C*qe,ce=Nt*bt/C*qe;K.projectionMatrix.makePerspective(w,Z,ae,ce,qe,C),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ue(K,oe){oe===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(oe.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let oe=K.near,Me=K.far;y.texture!==null&&(y.depthNear>0&&(oe=y.depthNear),y.depthFar>0&&(Me=y.depthFar)),S.near=B.near=U.near=oe,S.far=B.far=U.far=Me,(F!==S.near||j!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),F=S.near,j=S.far),U.layers.mask=K.layers.mask|2,B.layers.mask=K.layers.mask|4,S.layers.mask=U.layers.mask|B.layers.mask;let fe=K.parent,Ie=S.cameras;ue(S,fe);for(let Xe=0;Xe<Ie.length;Xe++)ue(Ie[Xe],fe);Ie.length===2?V(S,U,B):S.projectionMatrix.copy(U.projectionMatrix),ne(K,S,fe)};function ne(K,oe,Me){Me===null?K.matrix.copy(oe.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(oe.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(oe.projectionMatrix),K.projectionMatrixInverse.copy(oe.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=kr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(m===null&&f===null))return c},this.setFoveation=function(K){c=K,m!==null&&(m.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(S)};let ge=null;function we(K,oe){if(u=oe.getViewerPose(h||o),x=oe,u!==null){let Me=u.views;f!==null&&(e.setRenderTargetFramebuffer(A,f.framebuffer),e.setRenderTarget(A));let fe=!1;Me.length!==S.cameras.length&&(S.cameras.length=0,fe=!0);for(let Xe=0;Xe<Me.length;Xe++){let Ue=Me[Xe],bt=null;if(f!==null)bt=f.getViewport(Ue);else{let Nt=d.getViewSubImage(m,Ue);bt=Nt.viewport,Xe===0&&(e.setRenderTargetTextures(A,Nt.colorTexture,m.ignoreDepthValues?void 0:Nt.depthStencilTexture),e.setRenderTarget(A))}let We=b[Xe];We===void 0&&(We=new an,We.layers.enable(Xe),We.viewport=new Rt,b[Xe]=We),We.matrix.fromArray(Ue.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Ue.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(bt.x,bt.y,bt.width,bt.height),Xe===0&&(S.matrix.copy(We.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),fe===!0&&S.cameras.push(We)}let Ie=s.enabledFeatures;if(Ie&&Ie.includes("depth-sensing")){let Xe=d.getDepthInformation(Me[0]);Xe&&Xe.isValid&&Xe.texture&&y.init(e,Xe,s.renderState)}}for(let Me=0;Me<R.length;Me++){let fe=M[Me],Ie=R[Me];fe!==null&&Ie!==void 0&&Ie.update(fe,oe,h||o)}ge&&ge(K,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),x=null}let Ze=new wf;Ze.setAnimationLoop(we),this.setAnimationLoop=function(K){ge=K},this.dispose=function(){}}},Zi=new ri,Rx=new Bt;function Cx(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,Mf(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,A,R,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),d(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g)):g.isMeshStandardMaterial?(r(v,g),m(v,g),g.isMeshPhysicalMaterial&&f(v,g,M)):g.isMeshMatcapMaterial?(r(v,g),x(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),y(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(o(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?c(v,g,A,R):g.isSpriteMaterial?h(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===bn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===bn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let A=e.get(g),R=A.envMap,M=A.envMapRotation;R&&(v.envMap.value=R,Zi.copy(M),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),v.envMapRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Zi)),v.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function o(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function c(v,g,A,R){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*A,v.scale.value=R*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function d(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function m(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function f(v,g,A){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===bn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=A.texture,v.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,g){g.matcap&&(v.matcap.value=g.matcap)}function y(v,g){let A=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(A.matrixWorld),v.nearDistance.value=A.shadow.camera.near,v.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Px(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,R){let M=R.program;n.uniformBlockBinding(A,M)}function h(A,R){let M=s[A.id];M===void 0&&(x(A),M=u(A),s[A.id]=M,A.addEventListener("dispose",v));let z=R.program;n.updateUBOMapping(A,z);let L=e.render.frame;r[A.id]!==L&&(m(A),r[A.id]=L)}function u(A){let R=d();A.__bindingPointIndex=R;let M=i.createBuffer(),z=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,z,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,M),M}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let R=s[A.id],M=A.uniforms,z=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let L=0,U=M.length;L<U;L++){let B=Array.isArray(M[L])?M[L]:[M[L]];for(let b=0,S=B.length;b<S;b++){let F=B[b];if(f(F,L,b,z)===!0){let j=F.__offset,J=Array.isArray(F.value)?F.value:[F.value],P=0;for(let k=0;k<J.length;k++){let H=J[k],te=y(H);typeof H=="number"||typeof H=="boolean"?(F.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,j+P,F.__data)):H.isMatrix3?(F.__data[0]=H.elements[0],F.__data[1]=H.elements[1],F.__data[2]=H.elements[2],F.__data[3]=0,F.__data[4]=H.elements[3],F.__data[5]=H.elements[4],F.__data[6]=H.elements[5],F.__data[7]=0,F.__data[8]=H.elements[6],F.__data[9]=H.elements[7],F.__data[10]=H.elements[8],F.__data[11]=0):(H.toArray(F.__data,P),P+=te.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(A,R,M,z){let L=A.value,U=R+"_"+M;if(z[U]===void 0)return typeof L=="number"||typeof L=="boolean"?z[U]=L:z[U]=L.clone(),!0;{let B=z[U];if(typeof L=="number"||typeof L=="boolean"){if(B!==L)return z[U]=L,!0}else if(B.equals(L)===!1)return B.copy(L),!0}return!1}function x(A){let R=A.uniforms,M=0,z=16;for(let U=0,B=R.length;U<B;U++){let b=Array.isArray(R[U])?R[U]:[R[U]];for(let S=0,F=b.length;S<F;S++){let j=b[S],J=Array.isArray(j.value)?j.value:[j.value];for(let P=0,k=J.length;P<k;P++){let H=J[P],te=y(H),V=M%z,ue=V%te.boundary,ne=V+ue;M+=ue,ne!==0&&z-ne<te.storage&&(M+=z-ne),j.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=M,M+=te.storage}}}let L=M%z;return L>0&&(M+=z-L),A.__size=M,A.__cache={},this}function y(A){let R={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(R.boundary=4,R.storage=4):A.isVector2?(R.boundary=8,R.storage=8):A.isVector3||A.isColor?(R.boundary=16,R.storage=12):A.isVector4?(R.boundary=16,R.storage=16):A.isMatrix3?(R.boundary=48,R.storage=48):A.isMatrix4?(R.boundary=64,R.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),R}function v(A){let R=A.target;R.removeEventListener("dispose",v);let M=o.indexOf(R.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:h,dispose:g}}var va=class{constructor(e={}){let{canvas:t=Ug(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let x=new Uint32Array(4),y=new Int32Array(4),v=null,g=null,A=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this.toneMapping=ki,this.toneMappingExposure=1;let M=this,z=!1,L=0,U=0,B=null,b=-1,S=null,F=new Rt,j=new Rt,J=null,P=new ct(0),k=0,H=t.width,te=t.height,V=1,ue=null,ne=null,ge=new Rt(0,0,H,te),we=new Rt(0,0,H,te),Ze=!1,K=new Hr,oe=!1,Me=!1,fe=new Bt,Ie=new Bt,Xe=new D,Ue=new Rt,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function Nt(){return B===null?V:1}let q=n;function ln(E,W){return t.getContext(E,W)}try{let E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ph}`),t.addEventListener("webglcontextlost",he,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Pe,!1),q===null){let W="webgl2";if(q=ln(W,E),q===null)throw ln(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let nt,it,Ve,lt,qe,C,w,Z,ae,ce,re,Le,be,De,je,de,_e,Re,Je,Oe,ht,et,Tt,G;function Te(){nt=new Xv(q),nt.init(),et=new Sx(q,nt),it=new zv(q,nt,e,et),Ve=new bx(q,nt),it.reverseDepthBuffer&&m&&Ve.buffers.depth.setReversed(!0),lt=new Yv(q),qe=new cx,C=new wx(q,nt,Ve,qe,it,et,lt),w=new Vv(M),Z=new $v(M),ae=new n0(q),Tt=new kv(q,ae),ce=new qv(q,ae,lt,Tt),re=new Jv(q,ce,ae,lt),Je=new Zv(q,it,C),de=new Hv(qe),Le=new ax(M,w,Z,nt,it,Tt,de),be=new Cx(M,qe),De=new hx,je=new gx(nt),Re=new Fv(M,w,Z,Ve,re,f,c),_e=new yx(M,re,it),G=new Px(q,lt,it,Ve),Oe=new Bv(q,nt,lt),ht=new jv(q,nt,lt),lt.programs=Le.programs,M.capabilities=it,M.extensions=nt,M.properties=qe,M.renderLists=De,M.shadowMap=_e,M.state=Ve,M.info=lt}Te();let se=new ch(M,q);this.xr=se,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let E=nt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=nt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(H,te,!1))},this.getSize=function(E){return E.set(H,te)},this.setSize=function(E,W,Q=!0){if(se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,te=W,t.width=Math.floor(E*V),t.height=Math.floor(W*V),Q===!0&&(t.style.width=E+"px",t.style.height=W+"px"),this.setViewport(0,0,E,W)},this.getDrawingBufferSize=function(E){return E.set(H*V,te*V).floor()},this.setDrawingBufferSize=function(E,W,Q){H=E,te=W,V=Q,t.width=Math.floor(E*Q),t.height=Math.floor(W*Q),this.setViewport(0,0,E,W)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(ge)},this.setViewport=function(E,W,Q,ee){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,W,Q,ee),Ve.viewport(F.copy(ge).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(we)},this.setScissor=function(E,W,Q,ee){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,W,Q,ee),Ve.scissor(j.copy(we).multiplyScalar(V).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){Ve.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){ue=E},this.setTransparentSort=function(E){ne=E},this.getClearColor=function(E){return E.copy(Re.getClearColor())},this.setClearColor=function(){Re.setClearColor.apply(Re,arguments)},this.getClearAlpha=function(){return Re.getClearAlpha()},this.setClearAlpha=function(){Re.setClearAlpha.apply(Re,arguments)},this.clear=function(E=!0,W=!0,Q=!0){let ee=0;if(E){let $=!1;if(B!==null){let ve=B.texture.format;$=ve===Fh||ve===Oh||ve===Nh}if($){let ve=B.texture.type,Se=ve===bi||ve===is||ve===Fr||ve===Qs||ve===Dh||ve===Uh,Be=Re.getClearColor(),Fe=Re.getClearAlpha(),me=Be.r,Qe=Be.g,ke=Be.b;Se?(x[0]=me,x[1]=Qe,x[2]=ke,x[3]=Fe,q.clearBufferuiv(q.COLOR,0,x)):(y[0]=me,y[1]=Qe,y[2]=ke,y[3]=Fe,q.clearBufferiv(q.COLOR,0,y))}else ee|=q.COLOR_BUFFER_BIT}W&&(ee|=q.DEPTH_BUFFER_BIT),Q&&(ee|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",he,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Pe,!1),De.dispose(),je.dispose(),qe.dispose(),w.dispose(),Z.dispose(),re.dispose(),Tt.dispose(),G.dispose(),Le.dispose(),se.dispose(),se.removeEventListener("sessionstart",Ai),se.removeEventListener("sessionend",yr),An.stop()};function he(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;let E=lt.autoReset,W=_e.enabled,Q=_e.autoUpdate,ee=_e.needsUpdate,$=_e.type;Te(),lt.autoReset=E,_e.enabled=W,_e.autoUpdate=Q,_e.needsUpdate=ee,_e.type=$}function Pe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function tt(E){let W=E.target;W.removeEventListener("dispose",tt),Mt(W)}function Mt(E){ie(E),qe.remove(E)}function ie(E){let W=qe.get(E).programs;W!==void 0&&(W.forEach(function(Q){Le.releaseProgram(Q)}),E.isShaderMaterial&&Le.releaseShaderCache(E))}this.renderBufferDirect=function(E,W,Q,ee,$,ve){W===null&&(W=bt);let Se=$.isMesh&&$.matrixWorld.determinant()<0,Be=Ts(E,W,Q,ee,$);Ve.setMaterial(ee,Se);let Fe=Q.index,me=1;if(ee.wireframe===!0){if(Fe=ce.getWireframeAttribute(Q),Fe===void 0)return;me=2}let Qe=Q.drawRange,ke=Q.attributes.position,at=Qe.start*me,St=(Qe.start+Qe.count)*me;ve!==null&&(at=Math.max(at,ve.start*me),St=Math.min(St,(ve.start+ve.count)*me)),Fe!==null?(at=Math.max(at,0),St=Math.min(St,Fe.count)):ke!=null&&(at=Math.max(at,0),St=Math.min(St,ke.count));let vt=St-at;if(vt<0||vt===1/0)return;Tt.setup($,ee,Be,Q,Fe);let xt,dt=Oe;if(Fe!==null&&(xt=ae.get(Fe),dt=ht,dt.setIndex(xt)),$.isMesh)ee.wireframe===!0?(Ve.setLineWidth(ee.wireframeLinewidth*Nt()),dt.setMode(q.LINES)):dt.setMode(q.TRIANGLES);else if($.isLine){let He=ee.linewidth;He===void 0&&(He=1),Ve.setLineWidth(He*Nt()),$.isLineSegments?dt.setMode(q.LINES):$.isLineLoop?dt.setMode(q.LINE_LOOP):dt.setMode(q.LINE_STRIP)}else $.isPoints?dt.setMode(q.POINTS):$.isSprite&&dt.setMode(q.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)dt.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))dt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let He=$._multiDrawStarts,pt=$._multiDrawCounts,yt=$._multiDrawCount,Jt=Fe?ae.get(Fe).bytesPerElement:1,Nn=qe.get(ee).currentProgram.getUniforms();for(let Ft=0;Ft<yt;Ft++)Nn.setValue(q,"_gl_DrawID",Ft),dt.render(He[Ft]/Jt,pt[Ft])}else if($.isInstancedMesh)dt.renderInstances(at,vt,$.count);else if(Q.isInstancedBufferGeometry){let He=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,pt=Math.min(Q.instanceCount,He);dt.renderInstances(at,vt,pt)}else dt.render(at,vt)};function ut(E,W,Q){E.transparent===!0&&E.side===xn&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,$t(E,W,Q),E.side=Bi,E.needsUpdate=!0,$t(E,W,Q),E.side=xn):$t(E,W,Q)}this.compile=function(E,W,Q=null){Q===null&&(Q=E),g=je.get(Q),g.init(W),R.push(g),Q.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),E!==Q&&E.traverseVisible(function($){$.isLight&&$.layers.test(W.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();let ee=new Set;return E.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let ve=$.material;if(ve)if(Array.isArray(ve))for(let Se=0;Se<ve.length;Se++){let Be=ve[Se];ut(Be,Q,$),ee.add(Be)}else ut(ve,Q,$),ee.add(ve)}),R.pop(),g=null,ee},this.compileAsync=function(E,W,Q=null){let ee=this.compile(E,W,Q);return new Promise($=>{function ve(){if(ee.forEach(function(Se){qe.get(Se).currentProgram.isReady()&&ee.delete(Se)}),ee.size===0){$(E);return}setTimeout(ve,10)}nt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let yn=null;function Dn(E){yn&&yn(E)}function Ai(){An.stop()}function yr(){An.start()}let An=new wf;An.setAnimationLoop(Dn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(E){yn=E,se.setAnimationLoop(E),E===null?An.stop():An.start()},se.addEventListener("sessionstart",Ai),se.addEventListener("sessionend",yr),this.render=function(E,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(se.cameraAutoUpdate===!0&&se.updateCamera(W),W=se.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,W,B),g=je.get(E,R.length),g.init(W),R.push(g),Ie.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),K.setFromProjectionMatrix(Ie),Me=this.localClippingEnabled,oe=de.init(this.clippingPlanes,Me),v=De.get(E,A.length),v.init(),A.push(v),se.enabled===!0&&se.isPresenting===!0){let ve=M.xr.getDepthSensingMesh();ve!==null&&Gi(ve,W,-1/0,M.sortObjects)}Gi(E,W,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(ue,ne),We=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,We&&Re.addToRenderList(v,E),this.info.render.frame++,oe===!0&&de.beginShadows();let Q=g.state.shadowsArray;_e.render(Q,E,W),oe===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();let ee=v.opaque,$=v.transmissive;if(g.setupLights(),W.isArrayCamera){let ve=W.cameras;if($.length>0)for(let Se=0,Be=ve.length;Se<Be;Se++){let Fe=ve[Se];Un(ee,$,E,Fe)}We&&Re.render(E);for(let Se=0,Be=ve.length;Se<Be;Se++){let Fe=ve[Se];Mo(v,E,Fe,Fe.viewport)}}else $.length>0&&Un(ee,$,E,W),We&&Re.render(E),Mo(v,E,W);B!==null&&(C.updateMultisampleRenderTarget(B),C.updateRenderTargetMipmap(B)),E.isScene===!0&&E.onAfterRender(M,E,W),Tt.resetDefaultState(),b=-1,S=null,R.pop(),R.length>0?(g=R[R.length-1],oe===!0&&de.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,A.pop(),A.length>0?v=A[A.length-1]:v=null};function Gi(E,W,Q,ee){if(E.visible===!1)return;if(E.layers.test(W.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(W);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||K.intersectsSprite(E)){ee&&Ue.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ie);let Se=re.update(E),Be=E.material;Be.visible&&v.push(E,Se,Be,Q,Ue.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||K.intersectsObject(E))){let Se=re.update(E),Be=E.material;if(ee&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ue.copy(E.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ue.copy(Se.boundingSphere.center)),Ue.applyMatrix4(E.matrixWorld).applyMatrix4(Ie)),Array.isArray(Be)){let Fe=Se.groups;for(let me=0,Qe=Fe.length;me<Qe;me++){let ke=Fe[me],at=Be[ke.materialIndex];at&&at.visible&&v.push(E,Se,at,Q,Ue.z,ke)}}else Be.visible&&v.push(E,Se,Be,Q,Ue.z,null)}}let ve=E.children;for(let Se=0,Be=ve.length;Se<Be;Se++)Gi(ve[Se],W,Q,ee)}function Mo(E,W,Q,ee){let $=E.opaque,ve=E.transmissive,Se=E.transparent;g.setupLightsView(Q),oe===!0&&de.setGlobalState(M.clippingPlanes,Q),ee&&Ve.viewport(F.copy(ee)),$.length>0&&Gn($,W,Q),ve.length>0&&Gn(ve,W,Q),Se.length>0&&Gn(Se,W,Q),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function Un(E,W,Q,ee){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ee.id]===void 0&&(g.state.transmissionRenderTarget[ee.id]=new wi(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?jr:bi,minFilter:ns,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let ve=g.state.transmissionRenderTarget[ee.id],Se=ee.viewport||F;ve.setSize(Se.z,Se.w);let Be=M.getRenderTarget();M.setRenderTarget(ve),M.getClearColor(P),k=M.getClearAlpha(),k<1&&M.setClearColor(16777215,.5),M.clear(),We&&Re.render(Q);let Fe=M.toneMapping;M.toneMapping=ki;let me=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),g.setupLightsView(ee),oe===!0&&de.setGlobalState(M.clippingPlanes,ee),Gn(E,Q,ee),C.updateMultisampleRenderTarget(ve),C.updateRenderTargetMipmap(ve),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let ke=0,at=W.length;ke<at;ke++){let St=W[ke],vt=St.object,xt=St.geometry,dt=St.material,He=St.group;if(dt.side===xn&&vt.layers.test(ee.layers)){let pt=dt.side;dt.side=bn,dt.needsUpdate=!0,Wn(vt,Q,ee,xt,dt,He),dt.side=pt,dt.needsUpdate=!0,Qe=!0}}Qe===!0&&(C.updateMultisampleRenderTarget(ve),C.updateRenderTargetMipmap(ve))}M.setRenderTarget(Be),M.setClearColor(P,k),me!==void 0&&(ee.viewport=me),M.toneMapping=Fe}function Gn(E,W,Q){let ee=W.isScene===!0?W.overrideMaterial:null;for(let $=0,ve=E.length;$<ve;$++){let Se=E[$],Be=Se.object,Fe=Se.geometry,me=ee===null?Se.material:ee,Qe=Se.group;Be.layers.test(Q.layers)&&Wn(Be,W,Q,Fe,me,Qe)}}function Wn(E,W,Q,ee,$,ve){E.onBeforeRender(M,W,Q,ee,$,ve),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),$.onBeforeRender(M,W,Q,ee,E,ve),$.transparent===!0&&$.side===xn&&$.forceSinglePass===!1?($.side=bn,$.needsUpdate=!0,M.renderBufferDirect(Q,W,ee,$,E,ve),$.side=Bi,$.needsUpdate=!0,M.renderBufferDirect(Q,W,ee,$,E,ve),$.side=xn):M.renderBufferDirect(Q,W,ee,$,E,ve),E.onAfterRender(M,W,Q,ee,$,ve)}function $t(E,W,Q){W.isScene!==!0&&(W=bt);let ee=qe.get(E),$=g.state.lights,ve=g.state.shadowsArray,Se=$.state.version,Be=Le.getParameters(E,$.state,ve,W,Q),Fe=Le.getProgramCacheKey(Be),me=ee.programs;ee.environment=E.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(E.isMeshStandardMaterial?Z:w).get(E.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&E.envMap===null?W.environmentRotation:E.envMapRotation,me===void 0&&(E.addEventListener("dispose",tt),me=new Map,ee.programs=me);let Qe=me.get(Fe);if(Qe!==void 0){if(ee.currentProgram===Qe&&ee.lightsStateVersion===Se)return Ri(E,Be),Qe}else Be.uniforms=Le.getUniforms(E),E.onBeforeCompile(Be,M),Qe=Le.acquireProgram(Be,Fe),me.set(Fe,Qe),ee.uniforms=Be.uniforms;let ke=ee.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=de.uniform),Ri(E,Be),ee.needsLights=hc(E),ee.lightsStateVersion=Se,ee.needsLights&&(ke.ambientLightColor.value=$.state.ambient,ke.lightProbe.value=$.state.probe,ke.directionalLights.value=$.state.directional,ke.directionalLightShadows.value=$.state.directionalShadow,ke.spotLights.value=$.state.spot,ke.spotLightShadows.value=$.state.spotShadow,ke.rectAreaLights.value=$.state.rectArea,ke.ltc_1.value=$.state.rectAreaLTC1,ke.ltc_2.value=$.state.rectAreaLTC2,ke.pointLights.value=$.state.point,ke.pointLightShadows.value=$.state.pointShadow,ke.hemisphereLights.value=$.state.hemi,ke.directionalShadowMap.value=$.state.directionalShadowMap,ke.directionalShadowMatrix.value=$.state.directionalShadowMatrix,ke.spotShadowMap.value=$.state.spotShadowMap,ke.spotLightMatrix.value=$.state.spotLightMatrix,ke.spotLightMap.value=$.state.spotLightMap,ke.pointShadowMap.value=$.state.pointShadowMap,ke.pointShadowMatrix.value=$.state.pointShadowMatrix),ee.currentProgram=Qe,ee.uniformsList=null,Qe}function wo(E){if(E.uniformsList===null){let W=E.currentProgram.getUniforms();E.uniformsList=Ys.seqWithValue(W.seq,E.uniforms)}return E.uniformsList}function Ri(E,W){let Q=qe.get(E);Q.outputColorSpace=W.outputColorSpace,Q.batching=W.batching,Q.batchingColor=W.batchingColor,Q.instancing=W.instancing,Q.instancingColor=W.instancingColor,Q.instancingMorph=W.instancingMorph,Q.skinning=W.skinning,Q.morphTargets=W.morphTargets,Q.morphNormals=W.morphNormals,Q.morphColors=W.morphColors,Q.morphTargetsCount=W.morphTargetsCount,Q.numClippingPlanes=W.numClippingPlanes,Q.numIntersection=W.numClipIntersection,Q.vertexAlphas=W.vertexAlphas,Q.vertexTangents=W.vertexTangents,Q.toneMapping=W.toneMapping}function Ts(E,W,Q,ee,$){W.isScene!==!0&&(W=bt),C.resetTextureUnits();let ve=W.fog,Se=ee.isMeshStandardMaterial?W.environment:null,Be=B===null?M.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:or,Fe=(ee.isMeshStandardMaterial?Z:w).get(ee.envMap||Se),me=ee.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Qe=!!Q.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ke=!!Q.morphAttributes.position,at=!!Q.morphAttributes.normal,St=!!Q.morphAttributes.color,vt=ki;ee.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(vt=M.toneMapping);let xt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,dt=xt!==void 0?xt.length:0,He=qe.get(ee),pt=g.state.lights;if(oe===!0&&(Me===!0||E!==S)){let mt=E===S&&ee.id===b;de.setState(ee,E,mt)}let yt=!1;ee.version===He.__version?(He.needsLights&&He.lightsStateVersion!==pt.state.version||He.outputColorSpace!==Be||$.isBatchedMesh&&He.batching===!1||!$.isBatchedMesh&&He.batching===!0||$.isBatchedMesh&&He.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&He.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&He.instancing===!1||!$.isInstancedMesh&&He.instancing===!0||$.isSkinnedMesh&&He.skinning===!1||!$.isSkinnedMesh&&He.skinning===!0||$.isInstancedMesh&&He.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&He.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&He.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&He.instancingMorph===!1&&$.morphTexture!==null||He.envMap!==Fe||ee.fog===!0&&He.fog!==ve||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==de.numPlanes||He.numIntersection!==de.numIntersection)||He.vertexAlphas!==me||He.vertexTangents!==Qe||He.morphTargets!==ke||He.morphNormals!==at||He.morphColors!==St||He.toneMapping!==vt||He.morphTargetsCount!==dt)&&(yt=!0):(yt=!0,He.__version=ee.version);let Jt=He.currentProgram;yt===!0&&(Jt=$t(ee,W,$));let Nn=!1,Ft=!1,hi=!1,Et=Jt.getUniforms(),Vt=He.uniforms;if(Ve.useProgram(Jt.program)&&(Nn=!0,Ft=!0,hi=!0),ee.id!==b&&(b=ee.id,Ft=!0),Nn||S!==E){Ve.buffers.depth.getReversed()?(fe.copy(E.projectionMatrix),Og(fe),Fg(fe),Et.setValue(q,"projectionMatrix",fe)):Et.setValue(q,"projectionMatrix",E.projectionMatrix),Et.setValue(q,"viewMatrix",E.matrixWorldInverse);let un=Et.map.cameraPosition;un!==void 0&&un.setValue(q,Xe.setFromMatrixPosition(E.matrixWorld)),it.logarithmicDepthBuffer&&Et.setValue(q,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Et.setValue(q,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Ft=!0,hi=!0)}if($.isSkinnedMesh){Et.setOptional(q,$,"bindMatrix"),Et.setOptional(q,$,"bindMatrixInverse");let mt=$.skeleton;mt&&(mt.boneTexture===null&&mt.computeBoneTexture(),Et.setValue(q,"boneTexture",mt.boneTexture,C))}$.isBatchedMesh&&(Et.setOptional(q,$,"batchingTexture"),Et.setValue(q,"batchingTexture",$._matricesTexture,C),Et.setOptional(q,$,"batchingIdTexture"),Et.setValue(q,"batchingIdTexture",$._indirectTexture,C),Et.setOptional(q,$,"batchingColorTexture"),$._colorsTexture!==null&&Et.setValue(q,"batchingColorTexture",$._colorsTexture,C));let hn=Q.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&Je.update($,Q,Jt),(Ft||He.receiveShadow!==$.receiveShadow)&&(He.receiveShadow=$.receiveShadow,Et.setValue(q,"receiveShadow",$.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(Vt.envMap.value=Fe,Vt.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(Vt.envMapIntensity.value=W.environmentIntensity),Ft&&(Et.setValue(q,"toneMappingExposure",M.toneMappingExposure),He.needsLights&&lc(Vt,hi),ve&&ee.fog===!0&&be.refreshFogUniforms(Vt,ve),be.refreshMaterialUniforms(Vt,ee,V,te,g.state.transmissionRenderTarget[E.id]),Ys.upload(q,wo(He),Vt,C)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ys.upload(q,wo(He),Vt,C),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Et.setValue(q,"center",$.center),Et.setValue(q,"modelViewMatrix",$.modelViewMatrix),Et.setValue(q,"normalMatrix",$.normalMatrix),Et.setValue(q,"modelMatrix",$.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){let mt=ee.uniformsGroups;for(let un=0,en=mt.length;un<en;un++){let So=mt[un];G.update(So,Jt),G.bind(So,Jt)}}return Jt}function lc(E,W){E.ambientLightColor.needsUpdate=W,E.lightProbe.needsUpdate=W,E.directionalLights.needsUpdate=W,E.directionalLightShadows.needsUpdate=W,E.pointLights.needsUpdate=W,E.pointLightShadows.needsUpdate=W,E.spotLights.needsUpdate=W,E.spotLightShadows.needsUpdate=W,E.rectAreaLights.needsUpdate=W,E.hemisphereLights.needsUpdate=W}function hc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(E,W,Q){qe.get(E.texture).__webglTexture=W,qe.get(E.depthTexture).__webglTexture=Q;let ee=qe.get(E);ee.__hasExternalTextures=!0,ee.__autoAllocateDepthBuffer=Q===void 0,ee.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ee.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,W){let Q=qe.get(E);Q.__webglFramebuffer=W,Q.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(E,W=0,Q=0){B=E,L=W,U=Q;let ee=!0,$=null,ve=!1,Se=!1;if(E){let Fe=qe.get(E);if(Fe.__useDefaultFramebuffer!==void 0)Ve.bindFramebuffer(q.FRAMEBUFFER,null),ee=!1;else if(Fe.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Fe.__hasExternalTextures)C.rebindTextures(E,qe.get(E.texture).__webglTexture,qe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let ke=E.depthTexture;if(Fe.__boundDepthTexture!==ke){if(ke!==null&&qe.has(ke)&&(E.width!==ke.image.width||E.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}let me=E.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(Se=!0);let Qe=qe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Qe[W])?$=Qe[W][Q]:$=Qe[W],ve=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?$=qe.get(E).__webglMultisampledFramebuffer:Array.isArray(Qe)?$=Qe[Q]:$=Qe,F.copy(E.viewport),j.copy(E.scissor),J=E.scissorTest}else F.copy(ge).multiplyScalar(V).floor(),j.copy(we).multiplyScalar(V).floor(),J=Ze;if(Ve.bindFramebuffer(q.FRAMEBUFFER,$)&&ee&&Ve.drawBuffers(E,$),Ve.viewport(F),Ve.scissor(j),Ve.setScissorTest(J),ve){let Fe=qe.get(E.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+W,Fe.__webglTexture,Q)}else if(Se){let Fe=qe.get(E.texture),me=W||0;q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,Fe.__webglTexture,Q||0,me)}b=-1},this.readRenderTargetPixels=function(E,W,Q,ee,$,ve,Se){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Be=Be[Se]),Be){Ve.bindFramebuffer(q.FRAMEBUFFER,Be);try{let Fe=E.texture,me=Fe.format,Qe=Fe.type;if(!it.textureFormatReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=E.width-ee&&Q>=0&&Q<=E.height-$&&q.readPixels(W,Q,ee,$,et.convert(me),et.convert(Qe),ve)}finally{let Fe=B!==null?qe.get(B).__webglFramebuffer:null;Ve.bindFramebuffer(q.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(E,W,Q,ee,$,ve,Se){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=qe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Se!==void 0&&(Be=Be[Se]),Be){let Fe=E.texture,me=Fe.format,Qe=Fe.type;if(!it.textureFormatReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=E.width-ee&&Q>=0&&Q<=E.height-$){Ve.bindFramebuffer(q.FRAMEBUFFER,Be);let ke=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,ke),q.bufferData(q.PIXEL_PACK_BUFFER,ve.byteLength,q.STREAM_READ),q.readPixels(W,Q,ee,$,et.convert(me),et.convert(Qe),0);let at=B!==null?qe.get(B).__webglFramebuffer:null;Ve.bindFramebuffer(q.FRAMEBUFFER,at);let St=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await Ng(q,St,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,ke),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,ve),q.deleteBuffer(ke),q.deleteSync(St),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,W=null,Q=0){E.isTexture!==!0&&(Pr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1]);let ee=Math.pow(2,-Q),$=Math.floor(E.image.width*ee),ve=Math.floor(E.image.height*ee),Se=W!==null?W.x:0,Be=W!==null?W.y:0;C.setTexture2D(E,0),q.copyTexSubImage2D(q.TEXTURE_2D,Q,0,0,Se,Be,$,ve),Ve.unbindTexture()},this.copyTextureToTexture=function(E,W,Q=null,ee=null,$=0){E.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture function signature has changed."),ee=arguments[0]||null,E=arguments[1],W=arguments[2],$=arguments[3]||0,Q=null);let ve,Se,Be,Fe,me,Qe,ke,at,St,vt=E.isCompressedTexture?E.mipmaps[$]:E.image;Q!==null?(ve=Q.max.x-Q.min.x,Se=Q.max.y-Q.min.y,Be=Q.isBox3?Q.max.z-Q.min.z:1,Fe=Q.min.x,me=Q.min.y,Qe=Q.isBox3?Q.min.z:0):(ve=vt.width,Se=vt.height,Be=vt.depth||1,Fe=0,me=0,Qe=0),ee!==null?(ke=ee.x,at=ee.y,St=ee.z):(ke=0,at=0,St=0);let xt=et.convert(W.format),dt=et.convert(W.type),He;W.isData3DTexture?(C.setTexture3D(W,0),He=q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(C.setTexture2DArray(W,0),He=q.TEXTURE_2D_ARRAY):(C.setTexture2D(W,0),He=q.TEXTURE_2D),q.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,W.flipY),q.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),q.pixelStorei(q.UNPACK_ALIGNMENT,W.unpackAlignment);let pt=q.getParameter(q.UNPACK_ROW_LENGTH),yt=q.getParameter(q.UNPACK_IMAGE_HEIGHT),Jt=q.getParameter(q.UNPACK_SKIP_PIXELS),Nn=q.getParameter(q.UNPACK_SKIP_ROWS),Ft=q.getParameter(q.UNPACK_SKIP_IMAGES);q.pixelStorei(q.UNPACK_ROW_LENGTH,vt.width),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,vt.height),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Fe),q.pixelStorei(q.UNPACK_SKIP_ROWS,me),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Qe);let hi=E.isDataArrayTexture||E.isData3DTexture,Et=W.isDataArrayTexture||W.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Vt=qe.get(E),hn=qe.get(W),mt=qe.get(Vt.__renderTarget),un=qe.get(hn.__renderTarget);Ve.bindFramebuffer(q.READ_FRAMEBUFFER,mt.__webglFramebuffer),Ve.bindFramebuffer(q.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let en=0;en<Be;en++)hi&&q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qe.get(E).__webglTexture,$,Qe+en),E.isDepthTexture?(Et&&q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,qe.get(W).__webglTexture,$,St+en),q.blitFramebuffer(Fe,me,ve,Se,ke,at,ve,Se,q.DEPTH_BUFFER_BIT,q.NEAREST)):Et?q.copyTexSubImage3D(He,$,ke,at,St+en,Fe,me,ve,Se):q.copyTexSubImage2D(He,$,ke,at,St+en,Fe,me,ve,Se);Ve.bindFramebuffer(q.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Et?E.isDataTexture||E.isData3DTexture?q.texSubImage3D(He,$,ke,at,St,ve,Se,Be,xt,dt,vt.data):W.isCompressedArrayTexture?q.compressedTexSubImage3D(He,$,ke,at,St,ve,Se,Be,xt,vt.data):q.texSubImage3D(He,$,ke,at,St,ve,Se,Be,xt,dt,vt):E.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,$,ke,at,ve,Se,xt,dt,vt.data):E.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,$,ke,at,vt.width,vt.height,xt,vt.data):q.texSubImage2D(q.TEXTURE_2D,$,ke,at,ve,Se,xt,dt,vt);q.pixelStorei(q.UNPACK_ROW_LENGTH,pt),q.pixelStorei(q.UNPACK_IMAGE_HEIGHT,yt),q.pixelStorei(q.UNPACK_SKIP_PIXELS,Jt),q.pixelStorei(q.UNPACK_SKIP_ROWS,Nn),q.pixelStorei(q.UNPACK_SKIP_IMAGES,Ft),$===0&&W.generateMipmaps&&q.generateMipmap(He),Ve.unbindTexture()},this.copyTextureToTexture3D=function(E,W,Q=null,ee=null,$=0){return E.isTexture!==!0&&(Pr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Q=arguments[0]||null,ee=arguments[1]||null,E=arguments[2],W=arguments[3],$=arguments[4]||0),Pr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,W,Q,ee,$)},this.initRenderTarget=function(E){qe.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Ve.unbindTexture()},this.resetState=function(){L=0,U=0,B=null,Ve.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var ya=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new ct(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},xa=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Vr=class extends gn{constructor(e,t,n,s,r,o,a,c,h){super(e,t,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],m=n[s+1]-u,f=(o-u)/m;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new xe:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,c=new Bt;for(let f=0;f<=e;f++){let x=f/e;s[f]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),m<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(qt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(qt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gr=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new xe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,f=h-this.aY;c=m*u-f*d+this.aX,h=m*d+f*u+this.aY}return n.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},lh=class extends Gr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,d){let m=(o-r)/h-(a-r)/(h+u)+(a-o)/u,f=(a-o)/u-(c-o)/(u+d)+(c-a)/d;m*=u,f*=u,s(o,a,m,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Qo=new D,nl=new zh,il=new zh,sl=new zh,Wr=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(Qo.subVectors(s[0],s[1]).add(s[0]),h=Qo);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Qo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(d),f),y=Math.pow(d.distanceToSquared(m),f),v=Math.pow(m.distanceToSquared(u),f);y<1e-4&&(y=1),x<1e-4&&(x=y),v<1e-4&&(v=y),nl.initNonuniformCatmullRom(h.x,d.x,m.x,u.x,x,y,v),il.initNonuniformCatmullRom(h.y,d.y,m.y,u.y,x,y,v),sl.initNonuniformCatmullRom(h.z,d.z,m.z,u.z,x,y,v)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(h.x,d.x,m.x,u.x,this.tension),il.initCatmullRom(h.y,d.y,m.y,u.y,this.tension),sl.initCatmullRom(h.z,d.z,m.z,u.z,this.tension));return n.set(nl.calc(c),il.calc(c),sl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Ix(i,e){let t=1-i;return t*t*e}function Lx(i,e){return 2*(1-i)*i*e}function Dx(i,e){return i*i*e}function Nr(i,e,t,n){return Ix(i,e)+Lx(i,t)+Dx(i,n)}function Ux(i,e){let t=1-i;return t*t*t*e}function Nx(i,e){let t=1-i;return 3*t*t*i*e}function Ox(i,e){return 3*(1-i)*i*i*e}function Fx(i,e){return i*i*i*e}function Or(i,e,t,n,s){return Ux(i,e)+Nx(i,t)+Ox(i,n)+Fx(i,s)}var ba=class extends zn{constructor(e=new xe,t=new xe,n=new xe,s=new xe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},hh=class extends zn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(e,s.x,r.x,o.x,a.x),Or(e,s.y,r.y,o.y,a.y),Or(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ma=class extends zn{constructor(e=new xe,t=new xe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new xe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new xe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uh=class extends zn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends zn{constructor(e=new xe,t=new xe,n=new xe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new xe){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dh=class extends zn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y),Nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new xe){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Jd(a,c.x,h.x,u.x,d.x),Jd(a,c.y,h.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new xe().fromArray(s))}return this}},Kd=Object.freeze({__proto__:null,ArcCurve:lh,CatmullRomCurve3:Wr,CubicBezierCurve:ba,CubicBezierCurve3:hh,EllipseCurve:Gr,LineCurve:Ma,LineCurve3:uh,QuadraticBezierCurve:wa,QuadraticBezierCurve3:dh,SplineCurve:Sa}),fh=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Kd[s.type]().fromJSON(s))}return this}},ph=class extends fh{constructor(e){super(),this.type="Path",this.currentPoint=new xe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ma(this.currentPoint.clone(),new xe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new wa(this.currentPoint.clone(),new xe(e,t),new xe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ba(this.currentPoint.clone(),new xe(e,t),new xe(n,s),new xe(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let h=new Gr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},mh=class i extends tn{constructor(e=[new xe(0,-.5),new xe(.5,0),new xe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=qt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/t,d=new D,m=new xe,f=new D,x=new D,y=new D,v=0,g=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:v=e[A+1].x-e[A].x,g=e[A+1].y-e[A].y,f.x=g*1,f.y=-v,f.z=g*0,y.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:v=e[A+1].x-e[A].x,g=e[A+1].y-e[A].y,f.x=g*1,f.y=-v,f.z=g*0,x.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),c.push(f.x,f.y,f.z),y.copy(x)}for(let A=0;A<=t;A++){let R=n+A*u*s,M=Math.sin(R),z=Math.cos(R);for(let L=0;L<=e.length-1;L++){d.x=e[L].x*M,d.y=e[L].y,d.z=e[L].x*z,o.push(d.x,d.y,d.z),m.x=A/t,m.y=L/(e.length-1),a.push(m.x,m.y);let U=c[3*L+0]*M,B=c[3*L+1],b=c[3*L+0]*z;h.push(U,B,b)}}for(let A=0;A<t;A++)for(let R=0;R<e.length-1;R++){let M=R+A*e.length,z=M,L=M+e.length,U=M+e.length+1,B=M+1;r.push(z,L,B),r.push(U,B,L)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},os=class i extends mh{constructor(e=1,t=1,n=4,s=8){let r=new ph;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},ir=class i extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],h=new D,u=new xe;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){let f=n+d/t*s;h.x=e*Math.cos(f),h.y=e*Math.sin(f),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},wn=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],f=[],x=0,y=[],v=n/2,g=0;A(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(f,2));function A(){let M=new D,z=new D,L=0,U=(t-e)/n;for(let B=0;B<=r;B++){let b=[],S=B/r,F=S*(t-e)+e;for(let j=0;j<=s;j++){let J=j/s,P=J*c+a,k=Math.sin(P),H=Math.cos(P);z.x=F*k,z.y=-S*n+v,z.z=F*H,d.push(z.x,z.y,z.z),M.set(k,U,H).normalize(),m.push(M.x,M.y,M.z),f.push(J,1-S),b.push(x++)}y.push(b)}for(let B=0;B<s;B++)for(let b=0;b<r;b++){let S=y[b][B],F=y[b+1][B],j=y[b+1][B+1],J=y[b][B+1];(e>0||b!==0)&&(u.push(S,F,J),L+=3),(t>0||b!==r-1)&&(u.push(F,j,J),L+=3)}h.addGroup(g,L,0),g+=L}function R(M){let z=x,L=new xe,U=new D,B=0,b=M===!0?e:t,S=M===!0?1:-1;for(let j=1;j<=s;j++)d.push(0,v*S,0),m.push(0,S,0),f.push(.5,.5),x++;let F=x;for(let j=0;j<=s;j++){let P=j/s*c+a,k=Math.cos(P),H=Math.sin(P);U.x=b*H,U.y=v*S,U.z=b*k,d.push(U.x,U.y,U.z),m.push(0,S,0),L.x=k*.5+.5,L.y=H*.5*S+.5,f.push(L.x,L.y),x++}for(let j=0;j<s;j++){let J=z+j,P=F+j;M===!0?u.push(P,P+1,J):u.push(P+1,P,J),B+=3}h.addGroup(g,B,M===!0?1:2),g+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ea=class i extends wn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},gh=class i extends tn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let R=new D,M=new D,z=new D;for(let L=0;L<t.length;L+=3)f(t[L+0],R),f(t[L+1],M),f(t[L+2],z),c(R,M,z,A)}function c(A,R,M,z){let L=z+1,U=[];for(let B=0;B<=L;B++){U[B]=[];let b=A.clone().lerp(M,B/L),S=R.clone().lerp(M,B/L),F=L-B;for(let j=0;j<=F;j++)j===0&&B===L?U[B][j]=b:U[B][j]=b.clone().lerp(S,j/F)}for(let B=0;B<L;B++)for(let b=0;b<2*(L-B)-1;b++){let S=Math.floor(b/2);b%2===0?(m(U[B][S+1]),m(U[B+1][S]),m(U[B][S])):(m(U[B][S+1]),m(U[B+1][S+1]),m(U[B+1][S]))}}function h(A){let R=new D;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(A),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function u(){let A=new D;for(let R=0;R<r.length;R+=3){A.x=r[R+0],A.y=r[R+1],A.z=r[R+2];let M=v(A)/2/Math.PI+.5,z=g(A)/Math.PI+.5;o.push(M,1-z)}x(),d()}function d(){for(let A=0;A<o.length;A+=6){let R=o[A+0],M=o[A+2],z=o[A+4],L=Math.max(R,M,z),U=Math.min(R,M,z);L>.9&&U<.1&&(R<.2&&(o[A+0]+=1),M<.2&&(o[A+2]+=1),z<.2&&(o[A+4]+=1))}}function m(A){r.push(A.x,A.y,A.z)}function f(A,R){let M=A*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function x(){let A=new D,R=new D,M=new D,z=new D,L=new xe,U=new xe,B=new xe;for(let b=0,S=0;b<r.length;b+=9,S+=6){A.set(r[b+0],r[b+1],r[b+2]),R.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),L.set(o[S+0],o[S+1]),U.set(o[S+2],o[S+3]),B.set(o[S+4],o[S+5]),z.copy(A).add(R).add(M).divideScalar(3);let F=v(z);y(L,S+0,A,F),y(U,S+2,R,F),y(B,S+4,M,F)}}function y(A,R,M,z){z<0&&A.x===1&&(o[R]=A.x-1),M.x===0&&M.z===0&&(o[R]=z/2/Math.PI+.5)}function v(A){return Math.atan2(A.z,-A.x)}function g(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Si=class i extends gh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $r=class i extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],h=[],u=[],d=e,m=(t-e)/s,f=new D,x=new xe;for(let y=0;y<=s;y++){for(let v=0;v<=n;v++){let g=r+v/n*o;f.x=d*Math.cos(g),f.y=d*Math.sin(g),c.push(f.x,f.y,f.z),h.push(0,0,1),x.x=(f.x/t+1)/2,x.y=(f.y/t+1)/2,u.push(x.x,x.y)}d+=m}for(let y=0;y<s;y++){let v=y*(n+1);for(let g=0;g<n;g++){let A=g+v,R=A,M=A+n+1,z=A+n+2,L=A+1;a.push(R,M,L),a.push(M,z,L)}}this.setIndex(a),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var In=class i extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],d=new D,m=new D,f=[],x=[],y=[],v=[];for(let g=0;g<=n;g++){let A=[],R=g/n,M=0;g===0&&o===0?M=.5/t:g===n&&c===Math.PI&&(M=-.5/t);for(let z=0;z<=t;z++){let L=z/t;d.x=-e*Math.cos(s+L*r)*Math.sin(o+R*a),d.y=e*Math.cos(o+R*a),d.z=e*Math.sin(s+L*r)*Math.sin(o+R*a),x.push(d.x,d.y,d.z),m.copy(d).normalize(),y.push(m.x,m.y,m.z),v.push(L+M,1-R),A.push(h++)}u.push(A)}for(let g=0;g<n;g++)for(let A=0;A<t;A++){let R=u[g][A+1],M=u[g][A],z=u[g+1][A],L=u[g+1][A+1];(g!==0||o>0)&&f.push(R,M,L),(g!==n-1||c<Math.PI)&&f.push(M,z,L)}this.setIndex(f),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var sr=class i extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],u=new D,d=new D,m=new D;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){let y=x/s*r,v=f/n*Math.PI*2;d.x=(e+t*Math.cos(v))*Math.cos(y),d.y=(e+t*Math.cos(v))*Math.sin(y),d.z=t*Math.sin(v),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),h.push(x/s),h.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){let y=(s+1)*f+x-1,v=(s+1)*(f-1)+x-1,g=(s+1)*(f-1)+x,A=(s+1)*f+x;o.push(y,v,A),o.push(v,g,A)}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var cn=class extends rs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vf,this.normalScale=new xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function ea(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var rr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},_h=class extends rr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ed,endingEnd:ed}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case td:r=e,a=2*t-n;break;case nd:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case td:o=e,c=2*n-t;break;case nd:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,f=this._weightNext,x=(n-t)/(s-t),y=x*x,v=y*x,g=-m*v+2*m*y-m*x,A=(1+m)*v+(-1.5-2*m)*y+(-.5+m)*x+1,R=(-1-f)*v+(1.5+f)*y+.5*x,M=f*v-f*y;for(let z=0;z!==a;++z)r[z]=g*o[u+z]+A*o[h+z]+R*o[c+z]+M*o[d+z];return r}},vh=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(n-t)/(s-t),d=1-u;for(let m=0;m!==a;++m)r[m]=o[h+m]*d+o[c+m]*u;return r}},yh=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ea(t,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ea(e.times,Array),values:ea(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new _h(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case oa:t=this.InterpolantFactoryMethodDiscrete;break;case Xl:t=this.InterpolantFactoryMethodLinear;break;case Cc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oa;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&kx(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Cc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)c=!0;else{let d=a*n,m=d-n,f=d+n;for(let x=0;x!==n;++x){let y=t[d+x];if(y!==t[m+x]||y!==t[f+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,m=o*n;for(let f=0;f!==n;++f)t[m+f]=t[d+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=Xl;var as=class extends Qn{constructor(e,t,n){super(e,t,n)}};as.prototype.ValueTypeName="bool";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=oa;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var xh=class extends Qn{};xh.prototype.ValueTypeName="color";var bh=class extends Qn{};bh.prototype.ValueTypeName="number";var Mh=class extends rr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)Kn.slerpFlat(r,0,o,h-a,o,h,c);return r}},Ta=class extends Qn{InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion";Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var cs=class extends Qn{constructor(e,t,n){super(e,t,n)}};cs.prototype.ValueTypeName="string";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=oa;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var wh=class extends Qn{};wh.prototype.ValueTypeName="vector";var Sh=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=h.length;d<m;d+=2){let f=h[d],x=h[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return x}return null}}},Bx=new Sh,Eh=class{constructor(e){this.manager=e!==void 0?e:Bx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Xr=class extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Aa=class extends Xr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},rl=new Bt,Qd=new D,ef=new D,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xe(512,512),this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hr,this._frameExtents=new xe(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ef.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ef),t.updateMatrixWorld(),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var tf=new Bt,Cr=new D,ol=new D,Th=class extends Ra{constructor(){super(new an(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new xe(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Cr),ol.copy(n.position),ol.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ol),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),tf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tf)}},Ca=class extends Xr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ah=class extends Ra{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Pa=class extends Xr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Ah}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ia=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=nf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=nf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function nf(){return performance.now()}var Hh="\\[\\]\\.:\\/",zx=new RegExp("["+Hh+"]","g"),Vh="[^"+Hh+"]",Hx="[^"+Hh.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",Vh),Gx=/(WCOD+)?/.source.replace("WCOD",Hx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),$x=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),Xx=new RegExp("^"+Vx+Gx+Wx+$x+"$"),qx=["material","materials","bones","map"],Rh=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zx,"")}static parseTrackName(e){let t=Xx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);qx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Rh;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lM=new Float32Array(1);var sf=new Bt,La=class{constructor(e,t,n=0,s=1/0){this.ray=new tr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return sf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sf),this}intersectObject(e,t=!0,n=[]){return Ch(e,this,n,t),n.sort(rf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ch(e[s],this,n,t);return n.sort(rf),n}};function rf(i,e){return i.distance-e.distance}function Ch(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Ch(r[o],e,t,!0)}}var qr=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(qt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Da=class extends Mi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ph}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ph);var Rf=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>Promise.resolve().then(()=>(zi(),ds)).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)};var Yr=class extends Error{constructor(e,t="FunctionsError",n){super(e),this.name=t,this.context=n}},ka=class extends Yr{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}},Ba=class extends Yr{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}},za=class extends Yr{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}},Ha;(function(i){i.Any="any",i.ApNortheast1="ap-northeast-1",i.ApNortheast2="ap-northeast-2",i.ApSouth1="ap-south-1",i.ApSoutheast1="ap-southeast-1",i.ApSoutheast2="ap-southeast-2",i.CaCentral1="ca-central-1",i.EuCentral1="eu-central-1",i.EuWest1="eu-west-1",i.EuWest2="eu-west-2",i.EuWest3="eu-west-3",i.SaEast1="sa-east-1",i.UsEast1="us-east-1",i.UsWest1="us-west-1",i.UsWest2="us-west-2"})(Ha||(Ha={}));var Qx=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},Zr=class{constructor(e,{headers:t={},customFetch:n,region:s=Ha.Any}={}){this.url=e,this.headers=t,this.region=s,this.fetch=Rf(n)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var n;return Qx(this,void 0,void 0,function*(){try{let{headers:s,method:r,body:o}=t,a={},{region:c}=t;c||(c=this.region),c&&c!=="any"&&(a["x-region"]=c);let h;o&&(s&&!Object.prototype.hasOwnProperty.call(s,"Content-Type")||!s)&&(typeof Blob<"u"&&o instanceof Blob||o instanceof ArrayBuffer?(a["Content-Type"]="application/octet-stream",h=o):typeof o=="string"?(a["Content-Type"]="text/plain",h=o):typeof FormData<"u"&&o instanceof FormData?h=o:(a["Content-Type"]="application/json",h=JSON.stringify(o)));let u=yield this.fetch(`${this.url}/${e}`,{method:r||"POST",headers:Object.assign(Object.assign(Object.assign({},a),this.headers),s),body:h}).catch(x=>{throw new ka(x)}),d=u.headers.get("x-relay-error");if(d&&d==="true")throw new Ba(u);if(!u.ok)throw new za(u);let m=((n=u.headers.get("Content-Type"))!==null&&n!==void 0?n:"text/plain").split(";")[0].trim(),f;return m==="application/json"?f=yield u.json():m==="application/octet-stream"?f=yield u.blob():m==="text/event-stream"?f=u:m==="multipart/form-data"?f=yield u.formData():f=yield u.text(),{data:f,error:null}}catch(s){return{data:null,error:s}}})}};var Hf=Yu(zf(),1),{PostgrestClient:Vf,PostgrestQueryBuilder:TM,PostgrestFilterBuilder:AM,PostgrestTransformBuilder:RM,PostgrestBuilder:CM}=Hf.default;var Gf="2.10.2";var Wf={"X-Client-Info":`realtime-js/${Gf}`},$f="1.0.0",Xa=1e4,Xf=1e3,fs;(function(i){i[i.connecting=0]="connecting",i[i.open=1]="open",i[i.closing=2]="closing",i[i.closed=3]="closed"})(fs||(fs={}));var Sn;(function(i){i.closed="closed",i.errored="errored",i.joined="joined",i.joining="joining",i.leaving="leaving"})(Sn||(Sn={}));var Ln;(function(i){i.close="phx_close",i.error="phx_error",i.join="phx_join",i.reply="phx_reply",i.leave="phx_leave",i.access_token="access_token"})(Ln||(Ln={}));var $a;(function(i){i.websocket="websocket"})($a||($a={}));var Hi;(function(i){i.Connecting="connecting",i.Open="open",i.Closing="closing",i.Closed="closed"})(Hi||(Hi={}));var so=class{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{})}_binaryDecode(e){let t=new DataView(e),n=new TextDecoder;return this._decodeBroadcast(e,t,n)}_decodeBroadcast(e,t,n){let s=t.getUint8(1),r=t.getUint8(2),o=this.HEADER_LENGTH+2,a=n.decode(e.slice(o,o+s));o=o+s;let c=n.decode(e.slice(o,o+r));o=o+r;let h=JSON.parse(n.decode(e.slice(o,e.byteLength)));return{ref:null,topic:a,event:c,payload:h}}};var ps=class{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}};var Ut;(function(i){i.abstime="abstime",i.bool="bool",i.date="date",i.daterange="daterange",i.float4="float4",i.float8="float8",i.int2="int2",i.int4="int4",i.int4range="int4range",i.int8="int8",i.int8range="int8range",i.json="json",i.jsonb="jsonb",i.money="money",i.numeric="numeric",i.oid="oid",i.reltime="reltime",i.text="text",i.time="time",i.timestamp="timestamp",i.timestamptz="timestamptz",i.timetz="timetz",i.tsrange="tsrange",i.tstzrange="tstzrange"})(Ut||(Ut={}));var nu=(i,e,t={})=>{var n;let s=(n=t.skipTypes)!==null&&n!==void 0?n:[];return Object.keys(e).reduce((r,o)=>(r[o]=ub(o,i,e,s),r),{})},ub=(i,e,t,n)=>{let s=e.find(a=>a.name===i),r=s?.type,o=t[i];return r&&!n.includes(r)?qf(r,o):tu(o)},qf=(i,e)=>{if(i.charAt(0)==="_"){let t=i.slice(1,i.length);return mb(e,t)}switch(i){case Ut.bool:return db(e);case Ut.float4:case Ut.float8:case Ut.int2:case Ut.int4:case Ut.int8:case Ut.numeric:case Ut.oid:return fb(e);case Ut.json:case Ut.jsonb:return pb(e);case Ut.timestamp:return gb(e);case Ut.abstime:case Ut.date:case Ut.daterange:case Ut.int4range:case Ut.int8range:case Ut.money:case Ut.reltime:case Ut.text:case Ut.time:case Ut.timestamptz:case Ut.timetz:case Ut.tsrange:case Ut.tstzrange:return tu(e);default:return tu(e)}},tu=i=>i,db=i=>{switch(i){case"t":return!0;case"f":return!1;default:return i}},fb=i=>{if(typeof i=="string"){let e=parseFloat(i);if(!Number.isNaN(e))return e}return i},pb=i=>{if(typeof i=="string")try{return JSON.parse(i)}catch(e){return console.log(`JSON parse error: ${e}`),i}return i},mb=(i,e)=>{if(typeof i!="string")return i;let t=i.length-1,n=i[t];if(i[0]==="{"&&n==="}"){let r,o=i.slice(1,t);try{r=JSON.parse("["+o+"]")}catch{r=o?o.split(","):[]}return r.map(a=>qf(e,a))}return i},gb=i=>typeof i=="string"?i.replace(" ","T"):i,qa=i=>{let e=i;return e=e.replace(/^ws/i,"http"),e=e.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),e.replace(/\/+$/,"")};var ms=class{constructor(e,t,n={},s=Xa){this.channel=e,this.event=t,this.payload=n,this.timeout=s,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var n;return this._hasReceived(e)&&t((n=this.receivedResp)===null||n===void 0?void 0:n.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);let e=t=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)};this.channel._on(this.refEvent,{},e),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter(n=>n.status===e).forEach(n=>n.callback(t))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}};var iu;(function(i){i.SYNC="sync",i.JOIN="join",i.LEAVE="leave"})(iu||(iu={}));var hr=class i{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};let n=t?.events||{state:"presence_state",diff:"presence_diff"};this.channel._on(n.state,{},s=>{let{onJoin:r,onLeave:o,onSync:a}=this.caller;this.joinRef=this.channel._joinRef(),this.state=i.syncState(this.state,s,r,o),this.pendingDiffs.forEach(c=>{this.state=i.syncDiff(this.state,c,r,o)}),this.pendingDiffs=[],a()}),this.channel._on(n.diff,{},s=>{let{onJoin:r,onLeave:o,onSync:a}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=i.syncDiff(this.state,s,r,o),a())}),this.onJoin((s,r,o)=>{this.channel._trigger("presence",{event:"join",key:s,currentPresences:r,newPresences:o})}),this.onLeave((s,r,o)=>{this.channel._trigger("presence",{event:"leave",key:s,currentPresences:r,leftPresences:o})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(e,t,n,s){let r=this.cloneDeep(e),o=this.transformState(t),a={},c={};return this.map(r,(h,u)=>{o[h]||(c[h]=u)}),this.map(o,(h,u)=>{let d=r[h];if(d){let m=u.map(v=>v.presence_ref),f=d.map(v=>v.presence_ref),x=u.filter(v=>f.indexOf(v.presence_ref)<0),y=d.filter(v=>m.indexOf(v.presence_ref)<0);x.length>0&&(a[h]=x),y.length>0&&(c[h]=y)}else a[h]=u}),this.syncDiff(r,{joins:a,leaves:c},n,s)}static syncDiff(e,t,n,s){let{joins:r,leaves:o}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return n||(n=()=>{}),s||(s=()=>{}),this.map(r,(a,c)=>{var h;let u=(h=e[a])!==null&&h!==void 0?h:[];if(e[a]=this.cloneDeep(c),u.length>0){let d=e[a].map(f=>f.presence_ref),m=u.filter(f=>d.indexOf(f.presence_ref)<0);e[a].unshift(...m)}n(a,u,c)}),this.map(o,(a,c)=>{let h=e[a];if(!h)return;let u=c.map(d=>d.presence_ref);h=h.filter(d=>u.indexOf(d.presence_ref)<0),e[a]=h,s(a,h,c),h.length===0&&delete e[a]}),e}static map(e,t){return Object.getOwnPropertyNames(e).map(n=>t(n,e[n]))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,n)=>{let s=e[n];return"metas"in s?t[n]=s.metas.map(r=>(r.presence_ref=r.phx_ref,delete r.phx_ref,delete r.phx_ref_prev,r)):t[n]=s,t},{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}};var su;(function(i){i.ALL="*",i.INSERT="INSERT",i.UPDATE="UPDATE",i.DELETE="DELETE"})(su||(su={}));var ru;(function(i){i.BROADCAST="broadcast",i.PRESENCE="presence",i.POSTGRES_CHANGES="postgres_changes"})(ru||(ru={}));var ou;(function(i){i.SUBSCRIBED="SUBSCRIBED",i.TIMED_OUT="TIMED_OUT",i.CLOSED="CLOSED",i.CHANNEL_ERROR="CHANNEL_ERROR"})(ou||(ou={}));var ur=class i{constructor(e,t={config:{}},n){this.topic=e,this.params=t,this.socket=n,this.bindings={},this.state=Sn.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new ms(this,Ln.join,this.params,this.timeout),this.rejoinTimer=new ps(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=Sn.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(s=>s.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=Sn.closed,this.socket._remove(this)}),this._onError(s=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,s),this.state=Sn.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=Sn.errored,this.rejoinTimer.scheduleTimeout())}),this._on(Ln.reply,{},(s,r)=>{this._trigger(this._replyEventName(r),s)}),this.presence=new hr(this),this.broadcastEndpointURL=qa(this.socket.endPoint)+"/api/broadcast"}subscribe(e,t=this.timeout){var n,s;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{let{config:{broadcast:r,presence:o,private:a}}=this.params;this._onError(u=>e&&e("CHANNEL_ERROR",u)),this._onClose(()=>e&&e("CLOSED"));let c={},h={broadcast:r,presence:o,postgres_changes:(s=(n=this.bindings.postgres_changes)===null||n===void 0?void 0:n.map(u=>u.filter))!==null&&s!==void 0?s:[],private:a};this.socket.accessToken&&(c.access_token=this.socket.accessToken),this.updateJoinPayload(Object.assign({config:h},c)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",({postgres_changes:u})=>{var d;if(this.socket.accessToken&&this.socket.setAuth(this.socket.accessToken),u===void 0){e&&e("SUBSCRIBED");return}else{let m=this.bindings.postgres_changes,f=(d=m?.length)!==null&&d!==void 0?d:0,x=[];for(let y=0;y<f;y++){let v=m[y],{filter:{event:g,schema:A,table:R,filter:M}}=v,z=u&&u[y];if(z&&z.event===g&&z.schema===A&&z.table===R&&z.filter===M)x.push(Object.assign(Object.assign({},v),{id:z.id}));else{this.unsubscribe(),e&&e("CHANNEL_ERROR",new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=x,e&&e("SUBSCRIBED");return}}).receive("error",u=>{e&&e("CHANNEL_ERROR",new Error(JSON.stringify(Object.values(u).join(", ")||"error")))}).receive("timeout",()=>{e&&e("TIMED_OUT")})}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,n){return this._on(e,t,n)}async send(e,t={}){var n,s;if(!this._canPush()&&e.type==="broadcast"){let{event:r,payload:o}=e,a={method:"POST",headers:{Authorization:this.socket.accessToken?`Bearer ${this.socket.accessToken}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:r,payload:o}]})};try{let c=await this._fetchWithTimeout(this.broadcastEndpointURL,a,(n=t.timeout)!==null&&n!==void 0?n:this.timeout);return await((s=c.body)===null||s===void 0?void 0:s.cancel()),c.ok?"ok":"error"}catch(c){return c.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var o,a,c;let h=this._push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(a=(o=this.params)===null||o===void 0?void 0:o.config)===null||a===void 0?void 0:a.broadcast)===null||c===void 0)&&c.ack)&&r("ok"),h.receive("ok",()=>r("ok")),h.receive("error",()=>r("error")),h.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=Sn.leaving;let t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(Ln.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise(n=>{let s=new ms(this,Ln.leave,{},e);s.receive("ok",()=>{t(),n("ok")}).receive("timeout",()=>{t(),n("timed out")}).receive("error",()=>{n("error")}),s.send(),this._canPush()||s.trigger("ok",{})})}async _fetchWithTimeout(e,t,n){let s=new AbortController,r=setTimeout(()=>s.abort(),n),o=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:s.signal}));return clearTimeout(r),o}_push(e,t,n=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let s=new ms(this,e,t,n);return this._canPush()?s.send():(s.startTimeout(),this.pushBuffer.push(s)),s}_onMessage(e,t,n){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,n){var s,r;let o=e.toLocaleLowerCase(),{close:a,error:c,leave:h,join:u}=Ln;if(n&&[a,c,h,u].indexOf(o)>=0&&n!==this._joinRef())return;let m=this._onMessage(o,t,n);if(t&&!m)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(o)?(s=this.bindings.postgres_changes)===null||s===void 0||s.filter(f=>{var x,y,v;return((x=f.filter)===null||x===void 0?void 0:x.event)==="*"||((v=(y=f.filter)===null||y===void 0?void 0:y.event)===null||v===void 0?void 0:v.toLocaleLowerCase())===o}).map(f=>f.callback(m,n)):(r=this.bindings[o])===null||r===void 0||r.filter(f=>{var x,y,v,g,A,R;if(["broadcast","presence","postgres_changes"].includes(o))if("id"in f){let M=f.id,z=(x=f.filter)===null||x===void 0?void 0:x.event;return M&&((y=t.ids)===null||y===void 0?void 0:y.includes(M))&&(z==="*"||z?.toLocaleLowerCase()===((v=t.data)===null||v===void 0?void 0:v.type.toLocaleLowerCase()))}else{let M=(A=(g=f?.filter)===null||g===void 0?void 0:g.event)===null||A===void 0?void 0:A.toLocaleLowerCase();return M==="*"||M===((R=t?.event)===null||R===void 0?void 0:R.toLocaleLowerCase())}else return f.type.toLocaleLowerCase()===o}).map(f=>{if(typeof m=="object"&&"ids"in m){let x=m.data,{schema:y,table:v,commit_timestamp:g,type:A,errors:R}=x;m=Object.assign(Object.assign({},{schema:y,table:v,commit_timestamp:g,eventType:A,new:{},old:{},errors:R}),this._getPayloadRecords(x))}f.callback(m,n)})}_isClosed(){return this.state===Sn.closed}_isJoined(){return this.state===Sn.joined}_isJoining(){return this.state===Sn.joining}_isLeaving(){return this.state===Sn.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,n){let s=e.toLocaleLowerCase(),r={type:s,filter:t,callback:n};return this.bindings[s]?this.bindings[s].push(r):this.bindings[s]=[r],this}_off(e,t){let n=e.toLocaleLowerCase();return this.bindings[n]=this.bindings[n].filter(s=>{var r;return!(((r=s.type)===null||r===void 0?void 0:r.toLocaleLowerCase())===n&&i.isEqual(s.filter,t))}),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(e[n]!==t[n])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(Ln.close,{},e)}_onError(e){this._on(Ln.error,{},t=>e(t))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=Sn.joining,this.joinPush.resend(e))}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=nu(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=nu(e.columns,e.old_record)),t}};var vb=()=>{},yb=typeof WebSocket<"u",dr=class{constructor(e,t){var n;this.accessToken=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=Wf,this.params={},this.timeout=Xa,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=vb,this.conn=null,this.sendBuffer=[],this.serializer=new so,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this._resolveFetch=r=>{let o;return r?o=r:typeof fetch>"u"?o=(...a)=>Promise.resolve().then(()=>(zi(),ds)).then(({default:c})=>c(...a)):o=fetch,(...a)=>o(...a)},this.endPoint=`${e}/${$a.websocket}`,this.httpEndpoint=qa(e),t?.transport?this.transport=t.transport:this.transport=null,t?.params&&(this.params=t.params),t?.headers&&(this.headers=Object.assign(Object.assign({},this.headers),t.headers)),t?.timeout&&(this.timeout=t.timeout),t?.logger&&(this.logger=t.logger),t?.heartbeatIntervalMs&&(this.heartbeatIntervalMs=t.heartbeatIntervalMs);let s=(n=t?.params)===null||n===void 0?void 0:n.apikey;s&&(this.accessToken=s,this.apiKey=s),this.reconnectAfterMs=t?.reconnectAfterMs?t.reconnectAfterMs:r=>[1e3,2e3,5e3,1e4][r-1]||1e4,this.encode=t?.encode?t.encode:(r,o)=>o(JSON.stringify(r)),this.decode=t?.decode?t.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new ps(async()=>{this.disconnect(),this.connect()},this.reconnectAfterMs),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!this.conn){if(this.transport){this.conn=new this.transport(this._endPointURL(),void 0,{headers:this.headers});return}if(yb){this.conn=new WebSocket(this._endPointURL()),this.setupConnection();return}this.conn=new au(this._endPointURL(),void 0,{close:()=>{this.conn=null}}),Promise.resolve().then(()=>Yu(Yf())).then(({default:e})=>{this.conn=new e(this._endPointURL(),void 0,{headers:this.headers}),this.setupConnection()})}}disconnect(e,t){this.conn&&(this.conn.onclose=function(){},e?this.conn.close(e,t??""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){let e=await Promise.all(this.channels.map(t=>t.unsubscribe()));return this.disconnect(),e}log(e,t,n){this.logger(e,t,n)}connectionState(){switch(this.conn&&this.conn.readyState){case fs.connecting:return Hi.Connecting;case fs.open:return Hi.Open;case fs.closing:return Hi.Closing;default:return Hi.Closed}}isConnected(){return this.connectionState()===Hi.Open}channel(e,t={config:{}}){let n=new ur(`realtime:${e}`,t,this);return this.channels.push(n),n}push(e){let{topic:t,event:n,payload:s,ref:r}=e,o=()=>{this.encode(e,a=>{var c;(c=this.conn)===null||c===void 0||c.send(a)})};this.log("push",`${t} ${n} (${r})`,s),this.isConnected()?o():this.sendBuffer.push(o)}setAuth(e){this.accessToken=e,this.channels.forEach(t=>{e&&t.updateJoinPayload({access_token:e}),t.joinedOnce&&t._isJoined()&&t._push(Ln.access_token,{access_token:e})})}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find(n=>n.topic===e&&(n._isJoined()||n._isJoining()));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter(t=>t._joinRef()!==e._joinRef())}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_endPointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:$f}))}_onConnMessage(e){this.decode(e.data,t=>{let{topic:n,event:s,payload:r,ref:o}=t;(o&&o===this.pendingHeartbeatRef||s===r?.type)&&(this.pendingHeartbeatRef=null),this.log("receive",`${r.status||""} ${n} ${s} ${o&&"("+o+")"||""}`,r),this.channels.filter(a=>a._isMember(n)).forEach(a=>a._trigger(s,r,o)),this.stateChangeCallbacks.message.forEach(a=>a(t))})}_onConnOpen(){this.log("transport",`connected to ${this._endPointURL()}`),this._flushSendBuffer(),this.reconnectTimer.reset(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this._sendHeartbeat(),this.heartbeatIntervalMs),this.stateChangeCallbacks.open.forEach(e=>e())}_onConnClose(e){this.log("transport","close",e),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach(t=>t(e))}_onConnError(e){this.log("transport",e.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach(t=>t(e))}_triggerChanError(){this.channels.forEach(e=>e._trigger(Ln.error))}_appendParams(e,t){if(Object.keys(t).length===0)return e;let n=e.match(/\?/)?"&":"?",s=new URLSearchParams(t);return`${e}${n}${s}`}_flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}_sendHeartbeat(){var e;if(this.isConnected()){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),(e=this.conn)===null||e===void 0||e.close(Xf,"hearbeat timeout");return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth(this.accessToken)}}},au=class{constructor(e,t,n){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=fs.connecting,this.send=()=>{},this.url=null,this.url=e,this.close=n.close}};var fr=class extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}};function Wt(i){return typeof i=="object"&&i!==null&&"__isStorageError"in i}var ja=class extends fr{constructor(e,t){super(e),this.name="StorageApiError",this.status=t}toJSON(){return{name:this.name,message:this.message,status:this.status}}},gs=class extends fr{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}};var xb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},Za=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>Promise.resolve().then(()=>(zi(),ds)).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)},Zf=()=>xb(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield Promise.resolve().then(()=>(zi(),ds))).Response:Response}),Ya=i=>{if(Array.isArray(i))return i.map(t=>Ya(t));if(typeof i=="function"||i!==Object(i))return i;let e={};return Object.entries(i).forEach(([t,n])=>{let s=t.replace(/([-_][a-z])/gi,r=>r.toUpperCase().replace(/[-_]/g,""));e[s]=Ya(n)}),e};var _s=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},cu=i=>i.msg||i.message||i.error_description||i.error||JSON.stringify(i),bb=(i,e,t)=>_s(void 0,void 0,void 0,function*(){let n=yield Zf();i instanceof n&&!t?.noResolveJson?i.json().then(s=>{e(new ja(cu(s),i.status||500))}).catch(s=>{e(new gs(cu(s),s))}):e(new gs(cu(i),i))}),Mb=(i,e,t,n)=>{let s={method:i,headers:e?.headers||{}};return i==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json"},e?.headers),n&&(s.body=JSON.stringify(n)),Object.assign(Object.assign({},s),t))};function ro(i,e,t,n,s,r){return _s(this,void 0,void 0,function*(){return new Promise((o,a)=>{i(t,Mb(e,n,s,r)).then(c=>{if(!c.ok)throw c;return n?.noResolveJson?c:c.json()}).then(c=>o(c)).catch(c=>bb(c,a,n))})})}function pr(i,e,t,n){return _s(this,void 0,void 0,function*(){return ro(i,"GET",e,t,n)})}function ci(i,e,t,n,s){return _s(this,void 0,void 0,function*(){return ro(i,"POST",e,n,s,t)})}function Jf(i,e,t,n,s){return _s(this,void 0,void 0,function*(){return ro(i,"PUT",e,n,s,t)})}function Kf(i,e,t,n){return _s(this,void 0,void 0,function*(){return ro(i,"HEAD",e,Object.assign(Object.assign({},t),{noResolveJson:!0}),n)})}function Ja(i,e,t,n,s){return _s(this,void 0,void 0,function*(){return ro(i,"DELETE",e,n,s,t)})}var En=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},wb={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},Qf={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1},oo=class{constructor(e,t={},n,s){this.url=e,this.headers=t,this.bucketId=n,this.fetch=Za(s)}uploadOrUpdate(e,t,n,s){return En(this,void 0,void 0,function*(){try{let r,o=Object.assign(Object.assign({},Qf),s),a=Object.assign(Object.assign({},this.headers),e==="POST"&&{"x-upsert":String(o.upsert)}),c=o.metadata;typeof Blob<"u"&&n instanceof Blob?(r=new FormData,r.append("cacheControl",o.cacheControl),r.append("",n),c&&r.append("metadata",this.encodeMetadata(c))):typeof FormData<"u"&&n instanceof FormData?(r=n,r.append("cacheControl",o.cacheControl),c&&r.append("metadata",this.encodeMetadata(c))):(r=n,a["cache-control"]=`max-age=${o.cacheControl}`,a["content-type"]=o.contentType,c&&(a["x-metadata"]=this.toBase64(this.encodeMetadata(c)))),s?.headers&&(a=Object.assign(Object.assign({},a),s.headers));let h=this._removeEmptyFolders(t),u=this._getFinalPath(h),d=yield this.fetch(`${this.url}/object/${u}`,Object.assign({method:e,body:r,headers:a},o?.duplex?{duplex:o.duplex}:{})),m=yield d.json();return d.ok?{data:{path:h,id:m.Id,fullPath:m.Key},error:null}:{data:null,error:m}}catch(r){if(Wt(r))return{data:null,error:r};throw r}})}upload(e,t,n){return En(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",e,t,n)})}uploadToSignedUrl(e,t,n,s){return En(this,void 0,void 0,function*(){let r=this._removeEmptyFolders(e),o=this._getFinalPath(r),a=new URL(this.url+`/object/upload/sign/${o}`);a.searchParams.set("token",t);try{let c,h=Object.assign({upsert:Qf.upsert},s),u=Object.assign(Object.assign({},this.headers),{"x-upsert":String(h.upsert)});typeof Blob<"u"&&n instanceof Blob?(c=new FormData,c.append("cacheControl",h.cacheControl),c.append("",n)):typeof FormData<"u"&&n instanceof FormData?(c=n,c.append("cacheControl",h.cacheControl)):(c=n,u["cache-control"]=`max-age=${h.cacheControl}`,u["content-type"]=h.contentType);let d=yield this.fetch(a.toString(),{method:"PUT",body:c,headers:u}),m=yield d.json();return d.ok?{data:{path:r,fullPath:m.Key},error:null}:{data:null,error:m}}catch(c){if(Wt(c))return{data:null,error:c};throw c}})}createSignedUploadUrl(e,t){return En(this,void 0,void 0,function*(){try{let n=this._getFinalPath(e),s=Object.assign({},this.headers);t?.upsert&&(s["x-upsert"]="true");let r=yield ci(this.fetch,`${this.url}/object/upload/sign/${n}`,{},{headers:s}),o=new URL(this.url+r.url),a=o.searchParams.get("token");if(!a)throw new fr("No token returned by API");return{data:{signedUrl:o.toString(),path:e,token:a},error:null}}catch(n){if(Wt(n))return{data:null,error:n};throw n}})}update(e,t,n){return En(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",e,t,n)})}move(e,t,n){return En(this,void 0,void 0,function*(){try{return{data:yield ci(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket},{headers:this.headers}),error:null}}catch(s){if(Wt(s))return{data:null,error:s};throw s}})}copy(e,t,n){return En(this,void 0,void 0,function*(){try{return{data:{path:(yield ci(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket},{headers:this.headers})).Key},error:null}}catch(s){if(Wt(s))return{data:null,error:s};throw s}})}createSignedUrl(e,t,n){return En(this,void 0,void 0,function*(){try{let s=this._getFinalPath(e),r=yield ci(this.fetch,`${this.url}/object/sign/${s}`,Object.assign({expiresIn:t},n?.transform?{transform:n.transform}:{}),{headers:this.headers}),o=n?.download?`&download=${n.download===!0?"":n.download}`:"";return r={signedUrl:encodeURI(`${this.url}${r.signedURL}${o}`)},{data:r,error:null}}catch(s){if(Wt(s))return{data:null,error:s};throw s}})}createSignedUrls(e,t,n){return En(this,void 0,void 0,function*(){try{let s=yield ci(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),r=n?.download?`&download=${n.download===!0?"":n.download}`:"";return{data:s.map(o=>Object.assign(Object.assign({},o),{signedUrl:o.signedURL?encodeURI(`${this.url}${o.signedURL}${r}`):null})),error:null}}catch(s){if(Wt(s))return{data:null,error:s};throw s}})}download(e,t){return En(this,void 0,void 0,function*(){let s=typeof t?.transform<"u"?"render/image/authenticated":"object",r=this.transformOptsToQueryString(t?.transform||{}),o=r?`?${r}`:"";try{let a=this._getFinalPath(e);return{data:yield(yield pr(this.fetch,`${this.url}/${s}/${a}${o}`,{headers:this.headers,noResolveJson:!0})).blob(),error:null}}catch(a){if(Wt(a))return{data:null,error:a};throw a}})}info(e){return En(this,void 0,void 0,function*(){let t=this._getFinalPath(e);try{let n=yield pr(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:Ya(n),error:null}}catch(n){if(Wt(n))return{data:null,error:n};throw n}})}exists(e){return En(this,void 0,void 0,function*(){let t=this._getFinalPath(e);try{return yield Kf(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(n){if(Wt(n)&&n instanceof gs){let s=n.originalError;if([400,404].includes(s?.status))return{data:!1,error:n}}throw n}})}getPublicUrl(e,t){let n=this._getFinalPath(e),s=[],r=t?.download?`download=${t.download===!0?"":t.download}`:"";r!==""&&s.push(r);let a=typeof t?.transform<"u"?"render/image":"object",c=this.transformOptsToQueryString(t?.transform||{});c!==""&&s.push(c);let h=s.join("&");return h!==""&&(h=`?${h}`),{data:{publicUrl:encodeURI(`${this.url}/${a}/public/${n}${h}`)}}}remove(e){return En(this,void 0,void 0,function*(){try{return{data:yield Ja(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(t){if(Wt(t))return{data:null,error:t};throw t}})}list(e,t,n){return En(this,void 0,void 0,function*(){try{let s=Object.assign(Object.assign(Object.assign({},wb),t),{prefix:e||""});return{data:yield ci(this.fetch,`${this.url}/object/list/${this.bucketId}`,s,{headers:this.headers},n),error:null}}catch(s){if(Wt(s))return{data:null,error:s};throw s}})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){let t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}};var ep="2.7.0";var tp={"X-Client-Info":`storage-js/${ep}`};var mr=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},ao=class{constructor(e,t={},n){this.url=e,this.headers=Object.assign(Object.assign({},tp),t),this.fetch=Za(n)}listBuckets(){return mr(this,void 0,void 0,function*(){try{return{data:yield pr(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(Wt(e))return{data:null,error:e};throw e}})}getBucket(e){return mr(this,void 0,void 0,function*(){try{return{data:yield pr(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(t){if(Wt(t))return{data:null,error:t};throw t}})}createBucket(e,t={public:!1}){return mr(this,void 0,void 0,function*(){try{return{data:yield ci(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if(Wt(n))return{data:null,error:n};throw n}})}updateBucket(e,t){return mr(this,void 0,void 0,function*(){try{return{data:yield Jf(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if(Wt(n))return{data:null,error:n};throw n}})}emptyBucket(e){return mr(this,void 0,void 0,function*(){try{return{data:yield ci(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(t){if(Wt(t))return{data:null,error:t};throw t}})}deleteBucket(e){return mr(this,void 0,void 0,function*(){try{return{data:yield Ja(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(t){if(Wt(t))return{data:null,error:t};throw t}})}};var co=class extends ao{constructor(e,t={},n){super(e,t,n)}from(e){return new oo(this.url,this.headers,e,this.fetch)}};var np="2.45.4";var lo="";typeof Deno<"u"?lo="deno":typeof document<"u"?lo="web":typeof navigator<"u"&&navigator.product==="ReactNative"?lo="react-native":lo="node";var Sb={"X-Client-Info":`supabase-js-${lo}/${np}`},ip={headers:Sb},sp={schema:"public"},rp={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},op={};zi();var Eb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},Tb=i=>{let e;return i?e=i:typeof fetch>"u"?e=Gh:e=fetch,(...t)=>e(...t)},Ab=()=>typeof Headers>"u"?Wh:Headers,ap=(i,e,t)=>{let n=Tb(t),s=Ab();return(r,o)=>Eb(void 0,void 0,void 0,function*(){var a;let c=(a=yield e())!==null&&a!==void 0?a:i,h=new s(o?.headers);return h.has("apikey")||h.set("apikey",i),h.has("Authorization")||h.set("Authorization",`Bearer ${c}`),n(r,Object.assign(Object.assign({},o),{headers:h}))})};var Rb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})};function cp(i){return i.replace(/\/$/,"")}function lp(i,e){let{db:t,auth:n,realtime:s,global:r}=i,{db:o,auth:a,realtime:c,global:h}=e,u={db:Object.assign(Object.assign({},o),t),auth:Object.assign(Object.assign({},a),n),realtime:Object.assign(Object.assign({},c),s),global:Object.assign(Object.assign({},h),r),accessToken:()=>Rb(this,void 0,void 0,function*(){return""})};return i.accessToken?u.accessToken=i.accessToken:delete u.accessToken,u}var Ka="2.65.0";var hp="http://localhost:9999",up="supabase.auth.token";var dp={"X-Client-Info":`gotrue-js/${Ka}`},lu=10;var ho="X-Supabase-Api-Version",hu={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}};function fp(i){return Math.round(Date.now()/1e3)+i}function pp(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(i){let e=Math.random()*16|0;return(i=="x"?e:e&3|8).toString(16)})}var Hn=()=>typeof document<"u",vs={tested:!1,writable:!1},Vi=()=>{if(!Hn())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(vs.tested)return vs.writable;let i=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(i,i),globalThis.localStorage.removeItem(i),vs.tested=!0,vs.writable=!0}catch{vs.tested=!0,vs.writable=!1}return vs.writable};function Qa(i){let e={},t=new URL(i);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((s,r)=>{e[r]=s})}catch{}return t.searchParams.forEach((n,s)=>{e[s]=n}),e}var ec=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>Promise.resolve().then(()=>(zi(),ds)).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)},mp=i=>typeof i=="object"&&i!==null&&"status"in i&&"ok"in i&&"json"in i&&typeof i.json=="function",uu=async(i,e,t)=>{await i.setItem(e,JSON.stringify(t))},fo=async(i,e)=>{let t=await i.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return t}},po=async(i,e)=>{await i.removeItem(e)};function Cb(i){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",t="",n,s,r,o,a,c,h,u=0;for(i=i.replace("-","+").replace("_","/");u<i.length;)o=e.indexOf(i.charAt(u++)),a=e.indexOf(i.charAt(u++)),c=e.indexOf(i.charAt(u++)),h=e.indexOf(i.charAt(u++)),n=o<<2|a>>4,s=(a&15)<<4|c>>2,r=(c&3)<<6|h,t=t+String.fromCharCode(n),c!=64&&s!=0&&(t=t+String.fromCharCode(s)),h!=64&&r!=0&&(t=t+String.fromCharCode(r));return t}var uo=class i{constructor(){this.promise=new i.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}};uo.promiseConstructor=Promise;function du(i){let e=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}=?$|[a-z0-9_-]{2}(==)?$)$/i,t=i.split(".");if(t.length!==3)throw new Error("JWT is not valid: not a JWT structure");if(!e.test(t[1]))throw new Error("JWT is not valid: payload is not in base64url format");let n=t[1];return JSON.parse(Cb(n))}async function gp(i){return await new Promise(e=>{setTimeout(()=>e(null),i)})}function _p(i,e){return new Promise((n,s)=>{(async()=>{for(let r=0;r<1/0;r++)try{let o=await i(r);if(!e(r,null,o)){n(o);return}}catch(o){if(!e(r,o)){s(o);return}}})()})}function Pb(i){return("0"+i.toString(16)).substr(-2)}function Ib(){let e=new Uint32Array(56);if(typeof crypto>"u"){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",n=t.length,s="";for(let r=0;r<56;r++)s+=t.charAt(Math.floor(Math.random()*n));return s}return crypto.getRandomValues(e),Array.from(e,Pb).join("")}async function Lb(i){let t=new TextEncoder().encode(i),n=await crypto.subtle.digest("SHA-256",t),s=new Uint8Array(n);return Array.from(s).map(r=>String.fromCharCode(r)).join("")}function Db(i){return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function Ub(i){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),i;let t=await Lb(i);return Db(t)}async function ys(i,e,t=!1){let n=Ib(),s=n;t&&(s+="/PASSWORD_RECOVERY"),await uu(i,`${e}-code-verifier`,s);let r=await Ub(n);return[r,n===r?"plain":"s256"]}var Nb=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function vp(i){let e=i.headers.get(ho);if(!e||!e.match(Nb))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}var mo=class extends Error{constructor(e,t,n){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=n}};function rt(i){return typeof i=="object"&&i!==null&&"__isAuthError"in i}var tc=class extends mo{constructor(e,t,n){super(e,t,n),this.name="AuthApiError",this.status=t,this.code=n}};function yp(i){return rt(i)&&i.name==="AuthApiError"}var gr=class extends mo{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}},Ei=class extends mo{constructor(e,t,n,s){super(e,n,s),this.name=t,this.status=n}},Vn=class extends Ei{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}};function xp(i){return rt(i)&&i.name==="AuthSessionMissingError"}var _r=class extends Ei{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}},xs=class extends Ei{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}},bs=class extends Ei{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}},go=class extends Ei{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}},vr=class extends Ei{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}};function nc(i){return rt(i)&&i.name==="AuthRetryableFetchError"}var _o=class extends Ei{constructor(e,t,n){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=n}};var Ob=function(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t},Ms=i=>i.msg||i.message||i.error_description||i.error||JSON.stringify(i),Fb=[502,503,504];async function bp(i){var e;if(!mp(i))throw new vr(Ms(i),0);if(Fb.includes(i.status))throw new vr(Ms(i),i.status);let t;try{t=await i.json()}catch(r){throw new gr(Ms(r),r)}let n,s=vp(i);if(s&&s.getTime()>=hu["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?n=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(n=t.error_code),n){if(n==="weak_password")throw new _o(Ms(t),i.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(n==="session_not_found")throw new Vn}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((r,o)=>r&&typeof o=="string",!0))throw new _o(Ms(t),i.status,t.weak_password.reasons);throw new tc(Ms(t),i.status||500,n)}var kb=(i,e,t,n)=>{let s={method:i,headers:e?.headers||{}};return i==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),s.body=JSON.stringify(n),Object.assign(Object.assign({},s),t))};async function ft(i,e,t,n){var s;let r=Object.assign({},n?.headers);r[ho]||(r[ho]=hu["2024-01-01"].name),n?.jwt&&(r.Authorization=`Bearer ${n.jwt}`);let o=(s=n?.query)!==null&&s!==void 0?s:{};n?.redirectTo&&(o.redirect_to=n.redirectTo);let a=Object.keys(o).length?"?"+new URLSearchParams(o).toString():"",c=await Bb(i,e,t+a,{headers:r,noResolveJson:n?.noResolveJson},{},n?.body);return n?.xform?n?.xform(c):{data:Object.assign({},c),error:null}}async function Bb(i,e,t,n,s,r){let o=kb(e,n,s,r),a;try{a=await i(t,Object.assign({},o))}catch(c){throw console.error(c),new vr(Ms(c),0)}if(a.ok||await bp(a),n?.noResolveJson)return a;try{return await a.json()}catch(c){await bp(c)}}function Ti(i){var e;let t=null;zb(i)&&(t=Object.assign({},i),i.expires_at||(t.expires_at=fp(i.expires_in)));let n=(e=i.user)!==null&&e!==void 0?e:i;return{data:{session:t,user:n},error:null}}function fu(i){let e=Ti(i);return!e.error&&i.weak_password&&typeof i.weak_password=="object"&&Array.isArray(i.weak_password.reasons)&&i.weak_password.reasons.length&&i.weak_password.message&&typeof i.weak_password.message=="string"&&i.weak_password.reasons.reduce((t,n)=>t&&typeof n=="string",!0)&&(e.data.weak_password=i.weak_password),e}function li(i){var e;return{data:{user:(e=i.user)!==null&&e!==void 0?e:i},error:null}}function Mp(i){return{data:i,error:null}}function wp(i){let{action_link:e,email_otp:t,hashed_token:n,redirect_to:s,verification_type:r}=i,o=Ob(i,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),a={action_link:e,email_otp:t,hashed_token:n,redirect_to:s,verification_type:r},c=Object.assign({},o);return{data:{properties:a,user:c},error:null}}function Sp(i){return i}function zb(i){return i.access_token&&i.refresh_token&&i.expires_in}var Hb=function(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t},ws=class{constructor({url:e="",headers:t={},fetch:n}){this.url=e,this.headers=t,this.fetch=ec(n),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t="global"){try{return await ft(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(n){if(rt(n))return{data:null,error:n};throw n}}async inviteUserByEmail(e,t={}){try{return await ft(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:li})}catch(n){if(rt(n))return{data:{user:null},error:n};throw n}}async generateLink(e){try{let{options:t}=e,n=Hb(e,["options"]),s=Object.assign(Object.assign({},n),t);return"newEmail"in n&&(s.new_email=n?.newEmail,delete s.newEmail),await ft(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:s,headers:this.headers,xform:wp,redirectTo:t?.redirectTo})}catch(t){if(rt(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await ft(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:li})}catch(t){if(rt(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,n,s,r,o,a,c;try{let h={nextPage:null,lastPage:0,total:0},u=await ft(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(n=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&n!==void 0?n:"",per_page:(r=(s=e?.perPage)===null||s===void 0?void 0:s.toString())!==null&&r!==void 0?r:""},xform:Sp});if(u.error)throw u.error;let d=await u.json(),m=(o=u.headers.get("x-total-count"))!==null&&o!==void 0?o:0,f=(c=(a=u.headers.get("link"))===null||a===void 0?void 0:a.split(","))!==null&&c!==void 0?c:[];return f.length>0&&(f.forEach(x=>{let y=parseInt(x.split(";")[0].split("=")[1].substring(0,1)),v=JSON.parse(x.split(";")[1].split("=")[1]);h[`${v}Page`]=y}),h.total=parseInt(m)),{data:Object.assign(Object.assign({},d),h),error:null}}catch(h){if(rt(h))return{data:{users:[]},error:h};throw h}}async getUserById(e){try{return await ft(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:li})}catch(t){if(rt(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){try{return await ft(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:li})}catch(n){if(rt(n))return{data:{user:null},error:n};throw n}}async deleteUser(e,t=!1){try{return await ft(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:li})}catch(n){if(rt(n))return{data:{user:null},error:n};throw n}}async _listFactors(e){try{let{data:t,error:n}=await ft(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:s=>({data:{factors:s},error:null})});return{data:t,error:n}}catch(t){if(rt(t))return{data:null,error:t};throw t}}async _deleteFactor(e){try{return{data:await ft(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(rt(t))return{data:null,error:t};throw t}}};var Ep={getItem:i=>Vi()?globalThis.localStorage.getItem(i):null,setItem:(i,e)=>{Vi()&&globalThis.localStorage.setItem(i,e)},removeItem:i=>{Vi()&&globalThis.localStorage.removeItem(i)}};function pu(i={}){return{getItem:e=>i[e]||null,setItem:(e,t)=>{i[e]=t},removeItem:e=>{delete i[e]}}}function Tp(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}var Ss={debug:!!(globalThis&&Vi()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")},vo=class extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}},ic=class extends vo{};async function mu(i,e,t){Ss.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",i,e);let n=new globalThis.AbortController;return e>0&&setTimeout(()=>{n.abort(),Ss.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",i)},e),await globalThis.navigator.locks.request(i,e===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:n.signal},async s=>{if(s){Ss.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",i,s.name);try{return await t()}finally{Ss.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",i,s.name)}}else{if(e===0)throw Ss.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",i),new ic(`Acquiring an exclusive Navigator LockManager lock "${i}" immediately failed`);if(Ss.debug)try{let r=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(r,null,"  "))}catch(r){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",r)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}})}Tp();var Vb={url:hp,storageKey:up,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:dp,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1},yo=30*1e3,Ap=3;async function Rp(i,e,t){return await t()}var Es=class i{constructor(e){var t,n;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=i.nextInstanceID,i.nextInstanceID+=1,this.instanceID>0&&Hn()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");let s=Object.assign(Object.assign({},Vb),e);if(this.logDebugMessages=!!s.debug,typeof s.debug=="function"&&(this.logger=s.debug),this.persistSession=s.persistSession,this.storageKey=s.storageKey,this.autoRefreshToken=s.autoRefreshToken,this.admin=new ws({url:s.url,headers:s.headers,fetch:s.fetch}),this.url=s.url,this.headers=s.headers,this.fetch=ec(s.fetch),this.lock=s.lock||Rp,this.detectSessionInUrl=s.detectSessionInUrl,this.flowType=s.flowType,this.hasCustomAuthorizationHeader=s.hasCustomAuthorizationHeader,s.lock?this.lock=s.lock:Hn()&&(!((t=globalThis?.navigator)===null||t===void 0)&&t.locks)?this.lock=mu:this.lock=Rp,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?s.storage?this.storage=s.storage:Vi()?this.storage=Ep:(this.memoryStorage={},this.storage=pu(this.memoryStorage)):(this.memoryStorage={},this.storage=pu(this.memoryStorage)),Hn()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(r){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",r)}(n=this.broadcastChannel)===null||n===void 0||n.addEventListener("message",async r=>{this._debug("received broadcast notification from other tab or client",r),await this._notifyAllSubscribers(r.data.event,r.data.session,!1)})}this.initialize()}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${Ka}) ${new Date().toISOString()}`,...e),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){try{let e=Hn()?await this._isPKCEFlow():!1;if(this._debug("#_initialize()","begin","is PKCE flow",e),e||this.detectSessionInUrl&&this._isImplicitGrantFlow()){let{data:t,error:n}=await this._getSessionFromURL(e);if(n)return this._debug("#_initialize()","error detecting session from URL",n),n?.message==="Identity is already linked"||n?.message==="Identity is already linked to another user"?{error:n}:(await this._removeSession(),{error:n});let{session:s,redirectType:r}=t;return this._debug("#_initialize()","detected session in URL",s,"redirect type",r),await this._saveSession(s),setTimeout(async()=>{r==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",s):await this._notifyAllSubscribers("SIGNED_IN",s)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(e){return rt(e)?{error:e}:{error:new gr("Unexpected error during initialization",e)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,n,s;try{let r=await ft(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(n=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&n!==void 0?n:{},gotrue_meta_security:{captcha_token:(s=e?.options)===null||s===void 0?void 0:s.captchaToken}},xform:Ti}),{data:o,error:a}=r;if(a||!o)return{data:{user:null,session:null},error:a};let c=o.session,h=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",c)),{data:{user:h,session:c},error:null}}catch(r){if(rt(r))return{data:{user:null,session:null},error:r};throw r}}async signUp(e){var t,n,s;try{let r;if("email"in e){let{email:u,password:d,options:m}=e,f=null,x=null;this.flowType==="pkce"&&([f,x]=await ys(this.storage,this.storageKey)),r=await ft(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:m?.emailRedirectTo,body:{email:u,password:d,data:(t=m?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:m?.captchaToken},code_challenge:f,code_challenge_method:x},xform:Ti})}else if("phone"in e){let{phone:u,password:d,options:m}=e;r=await ft(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:u,password:d,data:(n=m?.data)!==null&&n!==void 0?n:{},channel:(s=m?.channel)!==null&&s!==void 0?s:"sms",gotrue_meta_security:{captcha_token:m?.captchaToken}},xform:Ti})}else throw new xs("You must provide either an email or phone number and a password");let{data:o,error:a}=r;if(a||!o)return{data:{user:null,session:null},error:a};let c=o.session,h=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",c)),{data:{user:h,session:c},error:null}}catch(r){if(rt(r))return{data:{user:null,session:null},error:r};throw r}}async signInWithPassword(e){try{let t;if("email"in e){let{email:r,password:o,options:a}=e;t=await ft(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:r,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:fu})}else if("phone"in e){let{phone:r,password:o,options:a}=e;t=await ft(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:r,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:fu})}else throw new xs("You must provide either an email or phone number and a password");let{data:n,error:s}=t;return s?{data:{user:null,session:null},error:s}:!n||!n.session||!n.user?{data:{user:null,session:null},error:new _r}:(n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",n.session)),{data:Object.assign({user:n.user,session:n.session},n.weak_password?{weakPassword:n.weak_password}:null),error:s})}catch(t){if(rt(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOAuth(e){var t,n,s,r;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(n=e.options)===null||n===void 0?void 0:n.scopes,queryParams:(s=e.options)===null||s===void 0?void 0:s.queryParams,skipBrowserRedirect:(r=e.options)===null||r===void 0?void 0:r.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}async _exchangeCodeForSession(e){let t=await fo(this.storage,`${this.storageKey}-code-verifier`),[n,s]=(t??"").split("/");try{let{data:r,error:o}=await ft(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:n},xform:Ti});if(await po(this.storage,`${this.storageKey}-code-verifier`),o)throw o;return!r||!r.session||!r.user?{data:{user:null,session:null,redirectType:null},error:new _r}:(r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),{data:Object.assign(Object.assign({},r),{redirectType:s??null}),error:o})}catch(r){if(rt(r))return{data:{user:null,session:null,redirectType:null},error:r};throw r}}async signInWithIdToken(e){try{let{options:t,provider:n,token:s,access_token:r,nonce:o}=e,a=await ft(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:n,id_token:s,access_token:r,nonce:o,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:Ti}),{data:c,error:h}=a;return h?{data:{user:null,session:null},error:h}:!c||!c.session||!c.user?{data:{user:null,session:null},error:new _r}:(c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),{data:c,error:h})}catch(t){if(rt(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOtp(e){var t,n,s,r,o;try{if("email"in e){let{email:a,options:c}=e,h=null,u=null;this.flowType==="pkce"&&([h,u]=await ys(this.storage,this.storageKey));let{error:d}=await ft(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:a,data:(t=c?.data)!==null&&t!==void 0?t:{},create_user:(n=c?.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:c?.captchaToken},code_challenge:h,code_challenge_method:u},redirectTo:c?.emailRedirectTo});return{data:{user:null,session:null},error:d}}if("phone"in e){let{phone:a,options:c}=e,{data:h,error:u}=await ft(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:a,data:(s=c?.data)!==null&&s!==void 0?s:{},create_user:(r=c?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:c?.captchaToken},channel:(o=c?.channel)!==null&&o!==void 0?o:"sms"}});return{data:{user:null,session:null,messageId:h?.message_id},error:u}}throw new xs("You must provide either an email or phone number.")}catch(a){if(rt(a))return{data:{user:null,session:null},error:a};throw a}}async verifyOtp(e){var t,n;try{let s,r;"options"in e&&(s=(t=e.options)===null||t===void 0?void 0:t.redirectTo,r=(n=e.options)===null||n===void 0?void 0:n.captchaToken);let{data:o,error:a}=await ft(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:r}}),redirectTo:s,xform:Ti});if(a)throw a;if(!o)throw new Error("An error occurred on token verification.");let c=o.session,h=o.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),{data:{user:h,session:c},error:null}}catch(s){if(rt(s))return{data:{user:null,session:null},error:s};throw s}}async signInWithSSO(e){var t,n,s;try{let r=null,o=null;return this.flowType==="pkce"&&([r,o]=await ys(this.storage,this.storageKey)),await ft(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:(n=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&n!==void 0?n:void 0}),!((s=e?.options)===null||s===void 0)&&s.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:r,code_challenge_method:o}),headers:this.headers,xform:Mp})}catch(r){if(rt(r))return{data:null,error:r};throw r}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)throw n;if(!t)throw new Vn;let{error:s}=await ft(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:s}})}catch(e){if(rt(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{let t=`${this.url}/resend`;if("email"in e){let{email:n,type:s,options:r}=e,{error:o}=await ft(this.fetch,"POST",t,{headers:this.headers,body:{email:n,type:s,gotrue_meta_security:{captcha_token:r?.captchaToken}},redirectTo:r?.emailRedirectTo});return{data:{user:null,session:null},error:o}}else if("phone"in e){let{phone:n,type:s,options:r}=e,{data:o,error:a}=await ft(this.fetch,"POST",t,{headers:this.headers,body:{phone:n,type:s,gotrue_meta_security:{captcha_token:r?.captchaToken}}});return{data:{user:null,session:null,messageId:o?.message_id},error:a}}throw new xs("You must provide either an email or phone number and a type")}catch(t){if(rt(t))return{data:{user:null,session:null},error:t};throw t}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){let n=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),s=(async()=>(await n,await t()))();return this.pendingInLock.push((async()=>{try{await s}catch{}})()),s}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;let n=t();for(this.pendingInLock.push((async()=>{try{await n}catch{}})()),await n;this.pendingInLock.length;){let s=[...this.pendingInLock];await Promise.all(s),this.pendingInLock.splice(0,s.length)}return await n}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{let t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null,t=await fo(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};let n=e.expires_at?e.expires_at<=Date.now()/1e3:!1;if(this._debug("#__loadSession()",`session has${n?"":" not"} expired`,"expires_at",e.expires_at),!n){if(this.storage.isServer){let o=this.suppressGetSessionWarning;e=new Proxy(e,{get:(c,h,u)=>(!o&&h==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and many not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),o=!0,this.suppressGetSessionWarning=!0),Reflect.get(c,h,u))})}return{data:{session:e},error:null}}let{session:s,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{session:null},error:r}:{data:{session:s},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(e){try{return e?await ft(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:li}):await this._useSession(async t=>{var n,s,r;let{data:o,error:a}=t;if(a)throw a;return!(!((n=o.session)===null||n===void 0)&&n.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new Vn}:await ft(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(r=(s=o.session)===null||s===void 0?void 0:s.access_token)!==null&&r!==void 0?r:void 0,xform:li})})}catch(t){if(rt(t))return xp(t)&&(await this._removeSession(),await po(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{data:{user:null},error:t};throw t}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async n=>{let{data:s,error:r}=n;if(r)throw r;if(!s.session)throw new Vn;let o=s.session,a=null,c=null;this.flowType==="pkce"&&e.email!=null&&([a,c]=await ys(this.storage,this.storageKey));let{data:h,error:u}=await ft(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:t?.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:a,code_challenge_method:c}),jwt:o.access_token,xform:li});if(u)throw u;return o.user=h.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),{data:{user:o.user},error:null}})}catch(n){if(rt(n))return{data:{user:null},error:n};throw n}}_decodeJWT(e){return du(e)}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new Vn;let t=Date.now()/1e3,n=t,s=!0,r=null,o=du(e.access_token);if(o.exp&&(n=o.exp,s=n<=t),s){let{session:a,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return{data:{user:null,session:null},error:c};if(!a)return{data:{user:null,session:null},error:null};r=a}else{let{data:a,error:c}=await this._getUser(e.access_token);if(c)throw c;r={access_token:e.access_token,refresh_token:e.refresh_token,user:a.user,token_type:"bearer",expires_in:n-t,expires_at:n},await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)}return{data:{user:r.user,session:r},error:null}}catch(t){if(rt(t))return{data:{session:null,user:null},error:t};throw t}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{var n;if(!e){let{data:o,error:a}=t;if(a)throw a;e=(n=o.session)!==null&&n!==void 0?n:void 0}if(!e?.refresh_token)throw new Vn;let{session:s,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{user:null,session:null},error:r}:s?{data:{user:s.user,session:s},error:null}:{data:{user:null,session:null},error:null}})}catch(t){if(rt(t))return{data:{user:null,session:null},error:t};throw t}}async _getSessionFromURL(e){try{if(!Hn())throw new bs("No browser detected.");if(this.flowType==="implicit"&&!this._isImplicitGrantFlow())throw new bs("Not a valid implicit grant flow url.");if(this.flowType=="pkce"&&!e)throw new go("Not a valid PKCE flow url.");let t=Qa(window.location.href);if(e){if(!t.code)throw new go("No code detected.");let{data:A,error:R}=await this._exchangeCodeForSession(t.code);if(R)throw R;let M=new URL(window.location.href);return M.searchParams.delete("code"),window.history.replaceState(window.history.state,"",M.toString()),{data:{session:A.session,redirectType:null},error:null}}if(t.error||t.error_description||t.error_code)throw new bs(t.error_description||"Error in URL with unspecified error_description",{error:t.error||"unspecified_error",code:t.error_code||"unspecified_code"});let{provider_token:n,provider_refresh_token:s,access_token:r,refresh_token:o,expires_in:a,expires_at:c,token_type:h}=t;if(!r||!a||!o||!h)throw new bs("No session defined in URL");let u=Math.round(Date.now()/1e3),d=parseInt(a),m=u+d;c&&(m=parseInt(c));let f=m-u;f*1e3<=yo&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${f}s, should have been closer to ${d}s`);let x=m-d;u-x>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",x,m,u):u-x<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",x,m,u);let{data:y,error:v}=await this._getUser(r);if(v)throw v;let g={provider_token:n,provider_refresh_token:s,access_token:r,expires_in:d,expires_at:m,refresh_token:o,token_type:h,user:y.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:g,redirectType:t.type},error:null}}catch(t){if(rt(t))return{data:{session:null,redirectType:null},error:t};throw t}}_isImplicitGrantFlow(){let e=Qa(window.location.href);return!!(Hn()&&(e.access_token||e.error_description))}async _isPKCEFlow(){let e=Qa(window.location.href),t=await fo(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:"global"}){return await this._useSession(async t=>{var n;let{data:s,error:r}=t;if(r)return{error:r};let o=(n=s.session)===null||n===void 0?void 0:n.access_token;if(o){let{error:a}=await this.admin.signOut(o,e);if(a&&!(yp(a)&&(a.status===404||a.status===401||a.status===403)))return{error:a}}return e!=="others"&&(await this._removeSession(),await po(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{error:null}})}onAuthStateChange(e){let t=pp(),n={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,n),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(t)})))(),{data:{subscription:n}}}async _emitInitialSession(e){return await this._useSession(async t=>{var n,s;try{let{data:{session:r},error:o}=t;if(o)throw o;await((n=this.stateChangeEmitters.get(e))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}catch(r){await((s=this.stateChangeEmitters.get(e))===null||s===void 0?void 0:s.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",r),console.error(r)}})}async resetPasswordForEmail(e,t={}){let n=null,s=null;this.flowType==="pkce"&&([n,s]=await ys(this.storage,this.storageKey,!0));try{return await ft(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:n,code_challenge_method:s,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(r){if(rt(r))return{data:null,error:r};throw r}}async getUserIdentities(){var e;try{let{data:t,error:n}=await this.getUser();if(n)throw n;return{data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null}}catch(t){if(rt(t))return{data:null,error:t};throw t}}async linkIdentity(e){var t;try{let{data:n,error:s}=await this._useSession(async r=>{var o,a,c,h,u;let{data:d,error:m}=r;if(m)throw m;let f=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(a=e.options)===null||a===void 0?void 0:a.scopes,queryParams:(c=e.options)===null||c===void 0?void 0:c.queryParams,skipBrowserRedirect:!0});return await ft(this.fetch,"GET",f,{headers:this.headers,jwt:(u=(h=d.session)===null||h===void 0?void 0:h.access_token)!==null&&u!==void 0?u:void 0})});if(s)throw s;return Hn()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(n?.url),{data:{provider:e.provider,url:n?.url},error:null}}catch(n){if(rt(n))return{data:{provider:e.provider,url:null},error:n};throw n}}async unlinkIdentity(e){try{return await this._useSession(async t=>{var n,s;let{data:r,error:o}=t;if(o)throw o;return await ft(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(s=(n=r.session)===null||n===void 0?void 0:n.access_token)!==null&&s!==void 0?s:void 0})})}catch(t){if(rt(t))return{data:null,error:t};throw t}}async _refreshAccessToken(e){let t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{let n=Date.now();return await _p(async s=>(s>0&&await gp(200*Math.pow(2,s-1)),this._debug(t,"refreshing attempt",s),await ft(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:Ti})),(s,r)=>{let o=200*Math.pow(2,s);return r&&nc(r)&&Date.now()+o-n<yo})}catch(n){if(this._debug(t,"error",n),rt(n))return{data:{session:null,user:null},error:n};throw n}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){let n=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",n),Hn()&&!t.skipBrowserRedirect&&window.location.assign(n),{data:{provider:e,url:n},error:null}}async _recoverAndRefresh(){var e;let t="#_recoverAndRefresh()";this._debug(t,"begin");try{let n=await fo(this.storage,this.storageKey);if(this._debug(t,"session from storage",n),!this._isValidSession(n)){this._debug(t,"session is not valid"),n!==null&&await this._removeSession();return}let s=Math.round(Date.now()/1e3),r=((e=n.expires_at)!==null&&e!==void 0?e:1/0)<s+lu;if(this._debug(t,`session has${r?"":" not"} expired with margin of ${lu}s`),r){if(this.autoRefreshToken&&n.refresh_token){let{error:o}=await this._callRefreshToken(n.refresh_token);o&&(console.error(o),nc(o)||(this._debug(t,"refresh failed with a non-retryable error, removing the session",o),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",n)}catch(n){this._debug(t,"error",n),console.error(n);return}finally{this._debug(t,"end")}}async _callRefreshToken(e){var t,n;if(!e)throw new Vn;if(this.refreshingDeferred)return this.refreshingDeferred.promise;let s=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(s,"begin");try{this.refreshingDeferred=new uo;let{data:r,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!r.session)throw new Vn;await this._saveSession(r.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",r.session);let a={session:r.session,error:null};return this.refreshingDeferred.resolve(a),a}catch(r){if(this._debug(s,"error",r),rt(r)){let o={session:null,error:r};return nc(r)||(await this._removeSession(),await this._notifyAllSubscribers("SIGNED_OUT",null)),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(o),o}throw(n=this.refreshingDeferred)===null||n===void 0||n.reject(r),r}finally{this.refreshingDeferred=null,this._debug(s,"end")}}async _notifyAllSubscribers(e,t,n=!0){let s=`#_notifyAllSubscribers(${e})`;this._debug(s,"begin",t,`broadcast = ${n}`);try{this.broadcastChannel&&n&&this.broadcastChannel.postMessage({event:e,session:t});let r=[],o=Array.from(this.stateChangeEmitters.values()).map(async a=>{try{await a.callback(e,t)}catch(c){r.push(c)}});if(await Promise.all(o),r.length>0){for(let a=0;a<r.length;a+=1)console.error(r[a]);throw r[0]}}finally{this._debug(s,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0,await uu(this.storage,this.storageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await po(this.storage,this.storageKey)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");let e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&Hn()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");let e=setInterval(()=>this._autoRefreshTokenTick(),yo);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");let e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{let e=Date.now();try{return await this._useSession(async t=>{let{data:{session:n}}=t;if(!n||!n.refresh_token||!n.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let s=Math.floor((n.expires_at*1e3-e)/yo);this._debug("#_autoRefreshTokenTick()",`access token expires in ${s} ticks, a tick lasts ${yo}ms, refresh threshold is ${Ap} ticks`),s<=Ap&&await this._callRefreshToken(n.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e.isAcquireTimeout||e instanceof vo)this._debug("auto refresh token tick lock not available");else throw e}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!Hn()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){let t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,n){let s=[`provider=${encodeURIComponent(t)}`];if(n?.redirectTo&&s.push(`redirect_to=${encodeURIComponent(n.redirectTo)}`),n?.scopes&&s.push(`scopes=${encodeURIComponent(n.scopes)}`),this.flowType==="pkce"){let[r,o]=await ys(this.storage,this.storageKey),a=new URLSearchParams({code_challenge:`${encodeURIComponent(r)}`,code_challenge_method:`${encodeURIComponent(o)}`});s.push(a.toString())}if(n?.queryParams){let r=new URLSearchParams(n.queryParams);s.push(r.toString())}return n?.skipBrowserRedirect&&s.push(`skip_http_redirect=${n.skipBrowserRedirect}`),`${e}?${s.join("&")}`}async _unenroll(e){try{return await this._useSession(async t=>{var n;let{data:s,error:r}=t;return r?{data:null,error:r}:await ft(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token})})}catch(t){if(rt(t))return{data:null,error:t};throw t}}async _enroll(e){try{return await this._useSession(async t=>{var n,s;let{data:r,error:o}=t;if(o)return{data:null,error:o};let a=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:{issuer:e.issuer}),{data:c,error:h}=await ft(this.fetch,"POST",`${this.url}/factors`,{body:a,headers:this.headers,jwt:(n=r?.session)===null||n===void 0?void 0:n.access_token});return h?{data:null,error:h}:(e.factorType==="phone"&&delete c.totp,e.factorType==="totp"&&(!((s=c?.totp)===null||s===void 0)&&s.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),{data:c,error:null})})}catch(t){if(rt(t))return{data:null,error:t};throw t}}async _verify(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var n;let{data:s,error:r}=t;if(r)return{data:null,error:r};let{data:o,error:a}=await ft(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token});return a?{data:null,error:a}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+o.expires_in},o)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",o),{data:o,error:a})})}catch(t){if(rt(t))return{data:null,error:t};throw t}})}async _challenge(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var n;let{data:s,error:r}=t;return r?{data:null,error:r}:await ft(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token})})}catch(t){if(rt(t))return{data:null,error:t};throw t}})}async _challengeAndVerify(e){let{data:t,error:n}=await this._challenge({factorId:e.factorId});return n?{data:null,error:n}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){let{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};let n=e?.factors||[],s=n.filter(o=>o.factor_type==="totp"&&o.status==="verified"),r=n.filter(o=>o.factor_type==="phone"&&o.status==="verified");return{data:{all:n,totp:s,phone:r},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async e=>{var t,n;let{data:{session:s},error:r}=e;if(r)return{data:null,error:r};if(!s)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let o=this._decodeJWT(s.access_token),a=null;o.aal&&(a=o.aal);let c=a;((n=(t=s.user.factors)===null||t===void 0?void 0:t.filter(d=>d.status==="verified"))!==null&&n!==void 0?n:[]).length>0&&(c="aal2");let u=o.amr||[];return{data:{currentLevel:a,nextLevel:c,currentAuthenticationMethods:u},error:null}}))}};Es.nextInstanceID=0;var Gb=Es,gu=Gb;var sc=class extends gu{constructor(e){super(e)}};var Wb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},xo=class{constructor(e,t,n){var s,r,o;if(this.supabaseUrl=e,this.supabaseKey=t,!e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supabaseKey is required.");let a=cp(e);this.realtimeUrl=`${a}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${a}/auth/v1`,this.storageUrl=`${a}/storage/v1`,this.functionsUrl=`${a}/functions/v1`;let c=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,h={db:sp,realtime:op,auth:Object.assign(Object.assign({},rp),{storageKey:c}),global:ip},u=lp(n??{},h);this.storageKey=(s=u.auth.storageKey)!==null&&s!==void 0?s:"",this.headers=(r=u.global.headers)!==null&&r!==void 0?r:{},u.accessToken?(this.accessToken=u.accessToken,this.auth=new Proxy({},{get:(d,m)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(m)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((o=u.auth)!==null&&o!==void 0?o:{},this.headers,u.global.fetch),this.fetch=ap(t,this._getAccessToken.bind(this),u.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers},u.realtime)),this.rest=new Vf(`${a}/rest/v1`,{headers:this.headers,schema:u.db.schema,fetch:this.fetch}),u.accessToken||this._listenForAuthEvents()}get functions(){return new Zr(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new co(this.storageUrl,this.headers,this.fetch)}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},n={}){return this.rest.rpc(e,t,n)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return Wb(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();let{data:n}=yield this.auth.getSession();return(t=(e=n.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:null})}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:s,storageKey:r,flowType:o,lock:a,debug:c},h,u){var d;let m={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new sc({url:this.authUrl,headers:Object.assign(Object.assign({},m),h),storageKey:r,autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:s,flowType:o,lock:a,debug:c,fetch:u,hasCustomAuthorizationHeader:(d="Authorization"in this.headers)!==null&&d!==void 0?d:!1})}_initRealtimeClient(e){return new dr(this.realtimeUrl,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,n)=>{this._handleTokenChanged(t,"CLIENT",n?.access_token)})}_handleTokenChanged(e,t,n){(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==n?(this.realtime.setAuth(n??null),this.changedAccessToken=n):e==="SIGNED_OUT"&&(this.realtime.setAuth(this.supabaseKey),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};var Cp=(i,e,t)=>new xo(i,e,t);var Pp={type:"change"},vu={type:"start"},Lp={type:"end"},rc=new tr,Ip=new Yn,$b=Math.cos(70*us.DEG2RAD),Zt=new D,Tn=2*Math.PI,Ct={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_u=1e-6,oc=class extends Da{constructor(e,t=null){super(e,t),this.state=Ct.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ls.ROTATE,MIDDLE:ls.DOLLY,RIGHT:ls.PAN},this.touches={ONE:hs.ROTATE,TWO:hs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Kn,this._lastTargetPosition=new D,this._quat=new Kn().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qr,this._sphericalDelta=new qr,this._scale=1,this._panOffset=new D,this._rotateStart=new xe,this._rotateEnd=new xe,this._rotateDelta=new xe,this._panStart=new xe,this._panEnd=new xe,this._panDelta=new xe,this._dollyStart=new xe,this._dollyEnd=new xe,this._dollyDelta=new xe,this._dollyDirection=new D,this._mouse=new xe,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qb.bind(this),this._onPointerDown=Xb.bind(this),this._onPointerUp=jb.bind(this),this._onContextMenu=tM.bind(this),this._onMouseWheel=Jb.bind(this),this._onKeyDown=Kb.bind(this),this._onTouchStart=Qb.bind(this),this._onTouchMove=eM.bind(this),this._onMouseDown=Yb.bind(this),this._onMouseMove=Zb.bind(this),this._interceptControlDown=nM.bind(this),this._interceptControlUp=iM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pp),this.update(),this.state=Ct.NONE}update(e=null){let t=this.object.position;Zt.copy(t).sub(this.target),Zt.applyQuaternion(this._quat),this._spherical.setFromVector3(Zt),this.autoRotate&&this.state===Ct.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Zt.setFromSpherical(this._spherical),Zt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Zt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let h=new D(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(rc.origin.copy(this.object.position),rc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rc.direction))<$b?this.object.lookAt(this.target):(Ip.setFromNormalAndCoplanarPoint(this.object.up,this.target),rc.intersectPlane(Ip,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_u||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_u||this._lastTargetPosition.distanceToSquared(this.target)>_u?(this.dispatchEvent(Pp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Tn/60*this.autoRotateSpeed*e:Tn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Zt.setFromMatrixColumn(t,0),Zt.multiplyScalar(-e),this._panOffset.add(Zt)}_panUp(e,t){this.screenSpacePanning===!0?Zt.setFromMatrixColumn(t,1):(Zt.setFromMatrixColumn(t,0),Zt.crossVectors(this.object.up,Zt)),Zt.multiplyScalar(e),this._panOffset.add(Zt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Zt.copy(s).sub(this.target);let r=Zt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Tn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new xe,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Xb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function qb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function jb(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Lp),this.state=Ct.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Yb(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ls.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ct.DOLLY;break;case ls.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ct.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ct.ROTATE}break;case ls.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ct.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ct.PAN}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(vu)}function Zb(i){switch(this.state){case Ct.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ct.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ct.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Jb(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ct.NONE||(i.preventDefault(),this.dispatchEvent(vu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Lp))}function Kb(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Qb(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case hs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ct.TOUCH_ROTATE;break;case hs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ct.TOUCH_PAN;break;default:this.state=Ct.NONE}break;case 2:switch(this.touches.TWO){case hs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ct.TOUCH_DOLLY_PAN;break;case hs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ct.TOUCH_DOLLY_ROTATE;break;default:this.state=Ct.NONE}break;default:this.state=Ct.NONE}this.state!==Ct.NONE&&this.dispatchEvent(vu)}function eM(i){switch(this._trackPointer(i),this.state){case Ct.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ct.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ct.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ct.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ct.NONE}}function tM(i){this.enabled!==!1&&i.preventDefault()}function nM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function iM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sM=`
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
`,ac='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',Ye=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),Np=i=>{let e=new Date(i);return e.setMinutes(e.getMinutes()-e.getTimezoneOffset()),e.toISOString().slice(0,10)},bo=()=>Np(new Date),rM=(i,e)=>{let t=new Date(i+"T12:00:00");return t.setDate(t.getDate()+e),Np(t)},yu=i=>new Date(i).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),cc=i=>String(i||"").replace(/^[⏱✅💸]\s*/u,"");function Dp(i){let e=Math.round((Date.now()-new Date(i))/6e4);if(e<1)return"agora";if(e<60)return`h\xE1 ${e} min`;let t=Math.round(e/60);if(t<24)return`h\xE1 ${t} h`;let n=Math.round(t/24);return n===1?"ontem":`h\xE1 ${n} dias`}function Up(i){if(!i)return"sem prazo";let e=Math.round((new Date(i+"T12:00:00")-new Date(bo()+"T12:00:00"))/864e5);return e<-1?`atrasada h\xE1 ${-e} dias`:e===-1?"venceu ontem":e===0?"vence hoje":e===1?"vence amanh\xE3":`vence ${i.slice(8)}/${i.slice(5,7)}`}var oM={atrasado:"la",chegando:"wa",no_prazo:"ok"};function Op(i,e={}){if(!document.getElementById("md-css")){let P=document.createElement("style");P.id="md-css",P.textContent=sM,document.head.appendChild(P)}let t=document.createElement("div");t.className="md-ov",t.hidden=!0,t.innerHTML='<div class="md-sh" role="dialog" aria-modal="true" aria-labelledby="md-tt"><div class="md-hd" id="md-hd"></div><div class="md-bd" id="md-bd"></div></div>',document.body.appendChild(t);let n=t.querySelector("#md-hd"),s=t.querySelector("#md-bd");t.addEventListener("click",P=>{P.target===t&&S()}),document.addEventListener("keydown",P=>{!t.hidden&&P.key==="Escape"&&b()}),["keydown","keyup","keypress","pointerdown","touchstart","wheel"].forEach(P=>t.addEventListener(P,k=>k.stopPropagation(),{passive:!0}));let r={dia:bo(),ev:[],reg:{},itens:[],tarefas:[],feitas:[],bots:[],esc:[],stack:[],aba:"aconteceu",para:void 0,userId:null},o=P=>r.bots.find(k=>k.id===P),a=P=>P?o(P)?.nome||"Setor":"Voc\xEA",c=P=>P?o(P)?.emoji||"\u{1F916}":"\u{1F64B}",h=(P,k)=>r.tarefas.find(H=>H.origem===P&&H.origem_id===k);function u(P){let k=document.createElement("div");k.className="md-toast",k.textContent=P,document.body.appendChild(k),setTimeout(()=>k.remove(),1700)}function d(){let P={},k=[];for(let H of r.bots){let te=H.escritorio_id+"|"+H.nome;P[te]||(P[te]=1,k.push(H))}return k}let m=P=>{let k=o(P);return k?r.bots.filter(H=>H.escritorio_id===k.escritorio_id&&H.nome===k.nome).map(H=>H.id):[P]};async function f(){let P=new Date(r.dia+"T00:00:00"),k=new Date(r.dia+"T00:00:00");k.setDate(k.getDate()+1);let H=new Date;H.setDate(H.getDate()-7);let[te,V,ue,ne,ge,we,Ze]=await Promise.all([i.auth.getUser(),i.from("agenda_eventos").select("id,calendario,titulo,descricao,inicio,fim,dia_inteiro,recorrente,local").gte("inicio",P.toISOString()).lt("inicio",k.toISOString()).order("inicio"),i.from("itens_situacao").select("id,bot_id,titulo,prazo,xp,situacao,status,escritorio_id").eq("ativo",!0).neq("status","fechado").in("situacao",["atrasado","chegando","no_prazo"]),i.from("tarefas").select("id,titulo,origem,origem_id,setor_id,status,prazo,xp,criado_em,atualizado_em,feito_em").eq("status","aberta").order("atualizado_em",{ascending:!1}),i.from("tarefas").select("id,titulo,origem,origem_id,setor_id,status,feito_em,atualizado_em").eq("status","feita").gte("feito_em",H.toISOString()).order("feito_em",{ascending:!1}).limit(30),i.from("bots").select("id,nome,emoji,tipo,sala,escritorio_id,missao").eq("ativo",!0).order("nome"),i.from("escritorios").select("id,nome,ordem").order("ordem")]);for(let Me of[V,ue,ne,ge,we])if(Me.error)throw Me.error;let K=await i.from("pendencia_marcas").select("item_id"),oe=new Set((K.data||[]).map(Me=>Me.item_id));r.userId=te.data?.user?.id||null,r.ev=V.data,r.itens=ue.data.filter(Me=>!oe.has(Me.id)),r.tarefas=ne.data,r.feitas=ge.data,r.bots=we.data,r.esc=Ze.data||[],r.reg={},r.ev.length&&((await i.from("agenda_registros").select("evento_id,feito,relato").in("evento_id",r.ev.map(fe=>fe.id))).data||[]).forEach(fe=>{r.reg[fe.evento_id]=fe}),e.onChange?.(x())}function x(){let P=bo();return{agenda:r.dia===P?r.ev.filter(H=>!r.reg[H.id]?.feito).length:0,tarefas:r.tarefas.length,notion:r.itens.filter(H=>H.prazo&&H.prazo<=P).length}}function y(P,{back:k=!1,sub:H=""}={}){n.innerHTML=`${k?'<button class="md-ib" data-md="voltar" aria-label="Voltar">\u2039</button>':""}<h2 id="md-tt">${Ye(P)}${H?`<div class="md-m" style="font-size:12.5px">${Ye(H)}</div>`:""}</h2><button class="md-ib" data-md="fechar" aria-label="Fechar">\xD7</button>`}function v(P){let k=r.reg[P.id]||{},H=h("agenda",P.id),te=(H?`<span class="md-tag">\u2192 ${Ye(a(H.setor_id))}</span>`:"")+(k.relato?'<span class="md-tag wa">anotado</span>':"");return`<div class="md-row"><button class="md-ck ${k.feito?"on":""}" data-md="ckev" data-id="${Ye(P.id)}" aria-pressed="${!!k.feito}" aria-label="Aconteceu: ${Ye(cc(P.titulo))}">${ac}</button>
      <div class="md-h">${P.dia_inteiro?"dia":Ye(yu(P.inicio))}</div>
      <button class="md-op" data-md="abrir" data-k="ev" data-id="${Ye(P.id)}"><div class="md-t ${k.feito?"done":""}">${Ye(cc(P.titulo))}${te}</div><div class="md-m">${/prosperi/i.test(P.calendario)?"Agenda da escola":"Sua agenda"}${P.local?" \xB7 "+Ye(P.local):""}</div></button></div>`}function g(P){let k=o(P.bot_id),H=h("notion",P.id);return`<div class="md-row"><button class="md-ck" data-md="ckit" data-id="${Ye(P.id)}" aria-label="Feito: ${Ye(P.titulo)}">${ac}</button>
      <button class="md-op" data-md="abrir" data-k="it" data-id="${Ye(P.id)}"><div class="md-t">${Ye(P.titulo||"Sem t\xEDtulo")}${H?`<span class="md-tag">\u2192 ${Ye(a(H.setor_id))}</span>`:""}</div><div class="md-m"><span class="md-tag ${oM[P.situacao]||"ok"}" style="margin:0 4px 0 0">${Ye(Up(P.prazo))}</span>${Ye(k?k.emoji+" "+k.nome:"Notion")}${P.status==="respondido"?" \xB7 em andamento":""}</div></button></div>`}function A(P,k=!1){return`<div class="md-row"><button class="md-ck ${k?"on":""}" data-md="cktf" data-id="${P.id}" ${k?"disabled":""} aria-label="Resolvida: ${Ye(P.titulo)}">${ac}</button>
      <button class="md-op" data-md="abrir" data-k="tf" data-id="${P.id}"><div class="md-t ${k?"done":""}">${Ye(P.titulo)}</div><div class="md-m">${Ye(c(P.setor_id)+" "+a(P.setor_id))} \xB7 ${k?"resolvida "+Dp(P.feito_em):"mexida "+Dp(P.atualizado_em)}${P.origem==="agenda"?" \xB7 da agenda":P.origem==="notion"?" \xB7 do Notion":""}</div></button></div>`}function R(){let P=bo(),k=r.dia===P,H=new Date(r.dia+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"});y("Meu dia",{sub:H.charAt(0).toUpperCase()+H.slice(1)});let te=r.itens.filter(ne=>k?ne.prazo&&ne.prazo<=P:ne.prazo===r.dia).sort((ne,ge)=>String(ne.prazo).localeCompare(String(ge.prazo))),V={};r.tarefas.forEach(ne=>{let ge=ne.setor_id?o(ne.setor_id)?.escritorio_id+"|"+a(ne.setor_id):"voce";(V[ge]=V[ge]||{id:ne.setor_id,n:0}).n++});let ue=r.ev.filter(ne=>r.reg[ne.id]?.feito).length;s.innerHTML=`
      <div class="md-chips" style="justify-content:space-between;align-items:center"><button class="md-chip" data-md="dia" data-n="-1" aria-label="Dia anterior">\u2039 Ontem</button>${k?"":'<button class="md-chip" data-md="dia" data-n="0">Hoje</button>'}<button class="md-chip" data-md="dia" data-n="1" aria-label="Pr\xF3ximo dia">Amanh\xE3 \u203A</button></div>
      <form class="md-add" data-md="novo"><label style="flex:1"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Nova tarefa</span><input class="md-in" name="t" maxlength="300" placeholder="Anotar algo r\xE1pido (ex.: ma\xE7aneta do 6\xBA ano)" autocomplete="off"></label><button class="md-btn ac" type="submit">Anotar</button></form>
      <div class="md-sec"><h3>Agenda</h3><span>${r.ev.length?`${ue} de ${r.ev.length} feitos`:""}</span></div>
      ${r.ev.map(v).join("")||'<div class="md-empty">Nada na agenda neste dia.</div>'}
      <div class="md-sec"><h3>${k?"Notion \xB7 vence hoje ou atrasado":"Notion \xB7 vence neste dia"}</h3><span>${te.length||""}</span></div>
      ${te.map(g).join("")||'<div class="md-empty">Nada do Notion para este dia.</div>'}
      <div class="md-sec"><h3>Com os setores</h3><span>${r.tarefas.length} abertas</span></div>
      ${Object.keys(V).length?`<div class="md-chips">${Object.values(V).map(ne=>`<button class="md-chip" data-md="setor" data-id="${Ye(ne.id||"")}">${Ye(c(ne.id)+" "+a(ne.id))}<b>${ne.n}</b></button>`).join("")}</div>`:""}
      ${r.tarefas.slice(0,12).map(ne=>A(ne)).join("")||'<div class="md-empty">Nada direcionado ainda. Toque num compromisso e use \u201CDirecionar\u201D.</div>'}
      ${r.tarefas.length>12?`<div class="md-empty">E mais ${r.tarefas.length-12}: toque num setor acima.</div>`:""}
      ${r.feitas.length?`<div class="md-sec"><h3>Resolvidas \xB7 voltaram pra voc\xEA</h3><span>\xFAltimos 7 dias</span></div>${r.feitas.slice(0,10).map(ne=>A(ne,!0)).join("")}`:""}
      <p class="md-m" style="margin-top:22px;white-space:normal">Agenda do Google (sua e da escola) e Notion. Anote na agenda na correria; aqui voc\xEA marca, escreve o que aconteceu e direciona pro setor.</p>`}function M(P){let k=P?m(P):[null],H=r.tarefas.filter(ue=>k.includes(ue.setor_id)),te=P?r.itens.filter(ue=>k.includes(ue.bot_id)):[],V=o(P);y(`${c(P)} ${a(P)}`,{back:!0,sub:V?.missao||(P?"":"Voltou para voc\xEA / sem setor")}),s.innerHTML=`<div class="md-sec"><h3>Direcionadas</h3><span>${H.length}</span></div>${H.map(ue=>A(ue)).join("")||'<div class="md-empty">Nenhuma tarefa direcionada aqui.</div>'}
      ${te.length?`<div class="md-sec"><h3>Do Notion</h3><span>${te.length}</span></div>${te.map(g).join("")}`:""}
      ${P?`<form class="md-add" data-md="novo" data-para="${Ye(P)}" style="margin-top:18px"><input class="md-in" name="t" maxlength="300" placeholder="Nova tarefa para ${Ye(a(P))}" aria-label="Nova tarefa para ${Ye(a(P))}" autocomplete="off"><button class="md-btn ac" type="submit">Criar</button></form>`:""}`}function z(P){let k=r.esc.length?r.esc:[{id:null,nome:""}],H=d(),te=`<div class="md-chips"><button class="md-chip ${r.para===null?"on":""}" data-md="para" data-id="">\u{1F64B} Voc\xEA (administrativo)</button></div>`;for(let V of k){let ue=H.filter(ne=>!V.id||ne.escritorio_id===V.id);ue.length&&(te+=`<div class="md-grp">${Ye(V.nome)}</div><div class="md-chips">${ue.map(ne=>`<button class="md-chip ${r.para===ne.id?"on":""}" data-md="para" data-id="${Ye(ne.id)}" ${m(P||"").includes(ne.id)&&P?'aria-describedby="md-aqui"':""}>${Ye((ne.emoji||"\u{1F916}")+" "+ne.nome)}${m(P||"").includes(ne.id)&&P?" \xB7 aqui":""}</button>`).join("")}</div>`)}return te}async function L(P,k){let H="",te="",V="",ue=!1,ne=null,ge=null,we=null;if(P==="ev"){if(we=r.ev.find(Ue=>Ue.id===k),!we)return b();H=cc(we.titulo),te=(we.dia_inteiro?"Dia todo":yu(we.inicio)+(we.fim?"\u2013"+yu(we.fim):""))+" \xB7 "+(/prosperi/i.test(we.calendario)?"Agenda da escola":"Sua agenda")+(we.local?" \xB7 "+we.local:""),V=we.descricao||"",ue=!!r.reg[k]?.feito,ne=h("agenda",k)}else if(P==="it"){if(ge=r.itens.find(bt=>bt.id===k),!ge)return b();H=ge.titulo;let Ue=o(ge.bot_id);te=`Notion \xB7 ${Up(ge.prazo)}${Ue?" \xB7 "+Ue.nome:""}${ge.status==="respondido"?" \xB7 em andamento":""}`,ne=h("notion",k)}else{if(ne=r.tarefas.find(Ue=>Ue.id===k)||r.feitas.find(Ue=>Ue.id===k),ne||(ne=(await i.from("tarefas").select("*").eq("id",k).maybeSingle()).data),!ne)return b();H=ne.titulo,ue=ne.status==="feita",te=`${c(ne.setor_id)} Com ${a(ne.setor_id)}${ne.origem==="agenda"?" \xB7 veio da agenda":ne.origem==="notion"?" \xB7 veio do Notion":""}`}let Ze=[];ne&&(Ze=(await i.from("tarefa_passos").select("tipo,de_setor,para_setor,texto,criado_em").eq("tarefa_id",ne.id).order("criado_em")).data||[]),y(P==="ev"?"Compromisso":P==="it"?"Tarefa do Notion":"Tarefa",{back:!0});let K=P==="ev"&&r.reg[k]?.relato||"",oe=ne?`<div class="md-sec"><h3>Caminho</h3><span>${ne.status==="feita"?"resolvida":"com "+Ye(a(ne.setor_id))}</span></div><ul class="md-tl">${Ze.map(Ue=>{let bt=Ue.tipo==="feita"?"f":Ue.tipo==="nota"?"n":"",We=Ue.tipo==="nota"?`Nota em ${Ye(a(Ue.de_setor))}`:Ue.tipo==="feita"?`Resolvida${Ue.de_setor?" por "+Ye(a(Ue.de_setor)):""}`:Ue.tipo==="criada"?"Anotada":`${Ue.tipo==="reaberta"?"Reaberta \u2192 ":"\u2192 "}${Ye(a(Ue.para_setor))}`;return`<li class="${bt}"><b>${We}</b>${Ue.texto?` \xB7 ${Ye(Ue.texto)}`:""}<small>${new Date(Ue.criado_em).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</small></li>`}).join("")}</ul>`:"",Me=P==="tf"?"Anotar":"O que aconteceu",fe=P==="tf"&&r.sug&&r.sug[k],Ie={evento:"\u{1F4C5} Parece um compromisso",check:"\u2705 Parece uma pend\xEAncia de check",briefing:"\u{1F9ED} Pede um briefing e algu\xE9m para tocar"},Xe=fe?fe.carregando?'<div class="md-desc">\u2728 A IA est\xE1 lendo sua anota\xE7\xE3o\u2026</div>':fe.falhou?"":`<div class="md-desc" style="border:1px solid var(--ac,#3b82f6)"><b>${Ie[fe.tipo]||""}</b>${fe.motivo?" \xB7 "+Ye(fe.motivo):""}<div style="margin-top:6px">${Ye(fe.resumo||"")}</div>${fe.quando?`<div class="md-m" style="margin-top:6px">Quando: ${Ye(fe.quando)}${fe.hora?" "+Ye(fe.hora):""}</div>`:""}${fe.tipo==="evento"&&fe.quando?`<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="md-btn ok" style="flex:1" data-md="criarev" data-cal="prosperi" data-id="${Ye(k)}">Criar na agenda Prosperi</button><button class="md-btn gh" style="flex:1" data-md="criarev" data-cal="pessoal" data-id="${Ye(k)}">Criar na Pessoal</button></div>`:""}${fe.para?`<div style="display:flex;gap:8px;margin-top:10px"><button class="md-btn ok" style="flex:1" data-md="aprovarsug" data-id="${Ye(k)}">Aprovar: mandar para ${Ye(fe.para_nome||a(fe.para))}</button><button class="md-btn gh" data-md="ignorarsug" data-id="${Ye(k)}">Ignorar</button></div>`:'<div class="md-m" style="margin-top:6px">Sem respons\xE1vel sugerido. Escolha abaixo em Direcionar.</div>'}</div>`:"";s.innerHTML=`<div class="md-big">${Ye(H)}</div><div class="md-meta">${Ye(te)}</div>${Xe}${V?`<div class="md-desc">${Ye(V.slice(0,1500))}</div>`:""}
      <div style="display:flex;gap:8px;margin-top:14px">${ue?`<button class="md-btn gh" style="flex:1" data-md="desfazer" data-k="${P}" data-id="${Ye(k)}">${P==="tf"?"Reabrir":"Desmarcar"}</button>`:`<button class="md-btn ok" style="flex:1" data-md="feito" data-k="${P}" data-id="${Ye(k)}">${ac.replace("<svg",'<svg width="18" height="18" style="vertical-align:-3px;margin-right:6px"')}${P==="ev"?"Aconteceu / feito":"Resolvido"}</button>`}</div>
      <div class="md-tabs" role="tablist"><button role="tab" aria-selected="${r.aba==="aconteceu"}" class="${r.aba==="aconteceu"?"on":""}" data-md="aba" data-a="aconteceu">${Me}</button><button role="tab" aria-selected="${r.aba==="direcionar"}" class="${r.aba==="direcionar"?"on":""}" data-md="aba" data-a="direcionar">Direcionar</button></div>
      ${r.aba==="aconteceu"?`<form data-md="salvarnota" data-k="${P}" data-id="${Ye(k)}"><label class="md-m" style="display:block;margin-bottom:6px" for="md-nota">${P==="ev"?"Como foi, o que ficou decidido":P==="it"?"Sua resposta (vai para o Notion)":"Nota para o caminho desta tarefa"}</label><textarea class="md-ta" id="md-nota" name="n" maxlength="4000">${Ye(K)}</textarea><button class="md-btn" style="width:100%;margin-top:8px" type="submit">Salvar</button></form>`:`<div class="md-m" style="margin-bottom:4px">Para quem vai${ne?` \xB7 hoje est\xE1 com ${Ye(a(ne.setor_id))}`:""}</div>${z(ne?.setor_id)}
           <form data-md="enviar" data-k="${P}" data-id="${Ye(k)}"><label class="md-m" style="display:block;margin:10px 0 6px" for="md-instr">Instru\xE7\xE3o (opcional)</label><textarea class="md-ta" id="md-instr" name="i" maxlength="4000" placeholder="Ex.: comprar ma\xE7aneta tubular cromada, mandar foto do modelo"></textarea><button class="md-btn ac" style="width:100%;margin-top:8px" type="submit">Direcionar${r.para!==void 0?" para "+Ye(a(r.para)):""}</button><div class="md-err" id="md-err"></div></form>`}
      ${oe}`}async function U(){let P=r.stack[r.stack.length-1]||{v:"lista"};try{P.v==="lista"?R():P.v==="setor"?M(P.id):await L(P.k,P.id)}catch(k){s.innerHTML=`<div class="md-err">N\xE3o consegui mostrar: ${Ye(k.message||k)}</div>`}}function B(P){r.stack.push(P),r.aba="aconteceu",r.para=void 0,U(),s.scrollTop=0}function b(){r.stack.length?(r.stack.pop(),r.para=void 0,U()):S()}function S(){t.hidden=!0,r.stack=[],e.onClose?.()}async function F(){try{await f()}catch{u("Sem conex\xE3o agora")}U()}async function j(P,k){let H=await i.rpc(P,k);if(H.error)throw H.error;return H.data?.xp_total!=null&&e.onXP?.(H.data.xp_total),H.data}t.addEventListener("click",async P=>{let k=P.target.closest("[data-md]");if(!k||k.tagName==="FORM")return;let H=k.dataset.md,te=k.dataset.id;try{if(H==="fechar")S();else if(H==="voltar")b();else if(H==="dia"){let V=+k.dataset.n;r.dia=V===0?bo():rM(r.dia,V),s.innerHTML='<div class="md-empty">Carregando\u2026</div>',await F()}else if(H==="abrir")B({v:"det",k:k.dataset.k,id:te});else if(H==="setor")B({v:"setor",id:te||null});else if(H==="aba")r.aba=k.dataset.a,U();else if(H==="criarev"){let V=r.sug?.[te];V?.quando&&(k.disabled=!0,await j("evento_criar",{p_titulo:V.titulo,p_dia:V.quando,p_hora:V.hora||null,p_duracao_min:60,p_calendario:k.dataset.cal,p_descricao:V.resumo||null}),delete r.sug[te],u("Evento enviado ao Google \xB7 aparece em instantes"),setTimeout(()=>F().catch(()=>{}),9e3),U())}else if(H==="ignorarsug")delete r.sug[te],U();else if(H==="aprovarsug"){let V=r.sug?.[te];V?.para&&(await j("tarefa_direcionar",{p_tarefa:te,p_para:V.para,p_texto:V.resumo||null}),delete r.sug[te],u("Foi para "+a(V.para)),await f(),U())}else if(H==="para")r.para=te||null,U();else if(H==="ckev"){let V=!r.reg[te]?.feito;k.classList.toggle("on",V),await j("agenda_registrar",{p_evento:te,p_feito:V}),r.reg[te]={...r.reg[te]||{},feito:V},V&&u("Feito"),U(),e.onChange?.(x())}else if(H==="ckit"){k.classList.add("on");let V=h("notion",te);V?await j("tarefa_concluir",{p_tarefa:V.id,p_texto:null}):await j("campus_confirmar_item",{p_item:te,p_obs:"confirmado no Meu dia"}),u("Feito \xB7 foi pro Notion"),await F()}else if(H==="cktf")k.classList.add("on"),await j("tarefa_concluir",{p_tarefa:te,p_texto:null}),u("Resolvida"),await F();else if(H==="feito"){k.disabled=!0;let V=k.dataset.k;if(V==="ev")await j("agenda_registrar",{p_evento:te,p_feito:!0});else if(V==="it"){let ue=h("notion",te);ue?await j("tarefa_concluir",{p_tarefa:ue.id,p_texto:null}):await j("campus_confirmar_item",{p_item:te,p_obs:"confirmado no Meu dia"})}else await j("tarefa_concluir",{p_tarefa:te,p_texto:null});u(V==="ev"?"Feito":"Resolvida"),await f(),V==="it"&&r.stack.pop(),U()}else if(H==="desfazer"){if(k.dataset.k==="ev")await j("agenda_registrar",{p_evento:te,p_feito:!1});else{let ue=r.feitas.find(ne=>ne.id===te);await j("tarefa_direcionar",{p_tarefa:te,p_para:ue?.setor_id??null,p_texto:"reaberta"})}await F()}}catch(V){u("N\xE3o salvou: "+(V.message||V)),await F()}}),t.addEventListener("submit",async P=>{P.preventDefault();let k=P.target,H=k.dataset.md,te=k.dataset.id,V=k.dataset.k,ue=k.querySelector("[type=submit]");ue&&(ue.disabled=!0);try{if(H==="novo"){let ne=k.t.value.trim();if(!ne){ue.disabled=!1;return}let ge=await j("tarefa_criar",{p_titulo:ne,p_para:k.dataset.para||null,p_texto:null,p_origem:"app",p_origem_id:null,p_prazo:r.dia});k.dataset.para||(r.sug=r.sug||{},r.sug[ge.id]={carregando:!0},i.functions.invoke("captura-triagem",{body:{texto:ne}}).then(we=>{r.sug[ge.id]=we.error||!we.data||we.data.erro?{falhou:!0}:we.data,U()}).catch(()=>{r.sug[ge.id]={falhou:!0},U()})),await f(),u(k.dataset.para?"Criada para "+a(k.dataset.para):"Anotada \xB7 a IA est\xE1 sugerindo o que fazer"),k.dataset.para||(r.stack.push({v:"det",k:"tf",id:ge.id}),r.aba="direcionar",r.para=void 0),U()}else if(H==="salvarnota"){let ne=k.n.value.trim();if(V==="ev")await j("agenda_registrar",{p_evento:te,p_feito:null,p_relato:ne});else if(ne)if(V==="it"){let ge=await i.from("respostas").insert({user_id:r.userId,item_id:te,resposta:"texto",extra:ne});if(ge.error)throw ge.error}else await j("tarefa_nota",{p_tarefa:te,p_texto:ne});else{ue.disabled=!1;return}u(V==="it"?"Salvo \xB7 vai para o Notion":"Salvo"),await f(),U()}else if(H==="enviar"){if(r.para===void 0){k.querySelector("#md-err").textContent="Escolha para quem vai.",ue.disabled=!1;return}let ne=k.i.value.trim()||null;if(V==="tf")await j("tarefa_direcionar",{p_tarefa:te,p_para:r.para,p_texto:ne});else{let ge=V==="ev"?r.ev.find(Ze=>Ze.id===te):r.itens.find(Ze=>Ze.id===te),we=await j("tarefa_criar",{p_titulo:cc(ge?.titulo)||"Sem t\xEDtulo",p_para:r.para,p_texto:ne,p_origem:V==="ev"?"agenda":"notion",p_origem_id:te,p_prazo:V==="it"?ge?.prazo||null:r.dia})}u(r.para?"Foi para "+a(r.para):"Voltou para voc\xEA"),await f(),r.aba="aconteceu",r.para=void 0,U()}}catch(ne){u("N\xE3o salvou: "+(ne.message||ne)),ue&&(ue.disabled=!1)}});async function J(P){t.hidden=!1,r.stack=P?[P]:[],r.aba="aconteceu",r.para=void 0,n.innerHTML="",s.innerHTML='<div class="md-empty">Carregando seu dia\u2026</div>',await F(),setTimeout(()=>t.querySelector(".md-ib")?.focus(),50)}return{abrir:()=>J(null),abrirSetor:P=>J({v:"setor",id:P}),abrirTarefa:P=>J({v:"det",k:"tf",id:P}),atualizar:async()=>{try{await f()}catch{}return x()},tarefasDo:P=>r.tarefas.filter(k=>P.includes(k.setor_id)),get aberto(){return!t.hidden}}}{let y=function(l,p,_,T,I,N,Y,X,pe={}){let O=new ze(x,typeof I=="string"?f(I):I);return O.scale.set(p,_,T),O.position.set(N,Y+_/2,X),O.castShadow=pe.cast!==!1,O.receiveShadow=!0,pe.ry&&(O.rotation.y=pe.ry),l.add(O),O},v=function(l,p,_,T,I,N,Y,X,pe=12){let O=new ze(new wn(p,_,T,pe),typeof I=="string"?f(I):I);return O.position.set(N,Y+T/2,X),O.castShadow=!0,O.receiveShadow=!0,l.add(O),O},g=function(l,p,_,T,I,N,Y,X=0){let pe=new ze(new Pn(p,_),typeof T=="string"?f(T):T);return pe.rotation.x=-Math.PI/2,pe.rotation.z=X,pe.position.set(I,N,Y),pe.receiveShadow=!0,l.add(pe),pe},A=function(l,{w:p=1024,h:_=256,bg:T=null,fg:I="#fff",font:N="800 150px Plus Jakarta Sans, sans-serif"}={}){let Y=document.createElement("canvas");Y.width=p,Y.height=_;let X=Y.getContext("2d");T&&(X.fillStyle=T,X.fillRect(0,0,p,_)),X.fillStyle=I,X.font=N;let pe=X.measureText(l).width;pe>p*.9&&(X.font=N.replace(/\d+px/,le=>Math.floor(parseInt(le)*p*.9/pe)+"px")),X.textAlign="center",X.textBaseline="middle",X.fillText(l,p/2,_/2+6);let O=new Vr(Y);return O.colorSpace=on,O.anisotropy=4,O},B=function(l,p,{w:_=1024,h:T=160,bg:I=null}={}){let N=document.createElement("canvas");N.width=_,N.height=T;let Y=N.getContext("2d"),X=new Vr(N);X.colorSpace=on,X.anisotropy=4;let pe=()=>{Y.clearRect(0,0,_,T),I&&(Y.fillStyle=I,Y.fillRect(0,0,_,T));let O=p!==null&&z.complete&&z.naturalWidth,le=O?T*.8*z.naturalWidth/z.naturalHeight:0,Ne=T*.62;Y.font=`800 ${Ne}px Plus Jakarta Sans, sans-serif`;let Ae=Y.measureText(l).width,ye=_*.92-le-(O?T*.15:0);Ae>ye&&(Ne*=ye/Ae,Y.font=`800 ${Ne}px Plus Jakarta Sans, sans-serif`,Ae=Y.measureText(l).width);let Ge=(_-(Ae+le+(O?T*.15:0)))/2;O&&(Y.drawImage(z,Ge,T*.1,le,T*.8),Ge+=le+T*.15),Y.textBaseline="middle";let $e=0;for(let Ot of l)Y.fillStyle=Ot===" "||Ot==="\xB7"?"#334155":M[$e++%5],Y.fillText(Ot,Ge,T/2+4),Ge+=Y.measureText(Ot).width;X.needsUpdate=!0};return pe(),U.push(pe),X},P=function(l,p,_,T,I){let N=new wt;return y(N,4.2,.8,1.9,I,0,.35,0),y(N,2.4,.7,1.7,"#1e293b",-.2,1.12,0),[-1.3,1.3].forEach(Y=>[-.95,.95].forEach(X=>{let pe=v(N,.36,.36,.25,"#111",Y,.02,X,10);pe.rotation.x=Math.PI/2,pe.position.y=.36})),N.position.set(p,0,_),N.rotation.y=T,l.add(N),N},te=function(l,p,_=1){let T=new wt;v(T,.18*_,.26*_,2.2*_,"#8b5a2b",0,0,0,7);let I=new ze(new Si(1.6*_,0),f(H[Math.floor(Math.abs(l*7+p*3))%4],{flatShading:!0}));I.position.y=3.2*_,I.castShadow=!0,T.add(I),T.position.set(l,0,p),b.add(T)},nt=function(l,p,_,T,I,N){let Y=new wt;Y.position.set(_,0,T),Y.rotation.y=I,l.add(Y);let X=y(Y,1.6,.06,.8,"#f5f5f4",0,.74,0);y(Y,.06,.74,.7,"#9ca3af",-.74,0,0),y(Y,.06,.74,.7,"#9ca3af",.74,0,0),y(Y,.9,.5,.05,"#111827",0,.82,-.25);let pe=y(Y,.84,.44,.01,f("#38bdf8",{emissive:"#0ea5e9",emissiveIntensity:.5}),0,.85,-.22,{cast:!1});y(Y,.4,.04,.15,"#d1d5db",0,.8,.05);let O=new wt;O.position.set(0,0,.85),Y.add(O),y(O,.5,.08,.5,"#334155",0,.42,0),y(O,.5,.55,.08,"#334155",0,.5,.24),v(O,.04,.04,.42,"#64748b",0,0,0,6);let le=_+Math.sin(I)*.85,Ne=T+Math.cos(I)*.85,Ae={id:We.length,f:p,x:le,z:Ne,ry:I+Math.PI,room:N,who:null,scr:pe};return We.push(Ae),X.userData.seat=Ae,R.push(X),Ae},it=function(l,p,_,T,I,N,Y="#475569"){let X=new wt;X.position.set(_,0,T),X.rotation.y=I,l.add(X),y(X,.5,.08,.5,Y,0,.42,0),y(X,.5,.5,.08,Y,0,.5,-.24),[-.2,.2].forEach(O=>[-.2,.2].forEach(le=>y(X,.05,.42,.05,"#334155",O,0,le)));let pe={id:We.length,f:p,x:_,z:T,ry:I,room:N,who:null};return We.push(pe),pe},Ve=function(l,p,_,T,I){let N=new wt;N.position.set(p,0,_),N.rotation.y=T,l.add(N),y(N,2.2,.45,.9,I,0,0,0),y(N,2.2,.55,.25,I,0,.45,-.33),y(N,.25,.3,.9,I,-1,.45,0),y(N,.25,.3,.9,I,1,.45,0)},lt=function(l,p,_,T=1){v(l,.28*T,.22*T,.5*T,"#f5f5f4",p,0,_,8);let I=new ze(new Si(.55*T,0),f("#22c55e",{flatShading:!0}));I.position.set(p,.95*T,_),I.castShadow=!0,l.add(I)},qe=function(l,p,_){let I=_.s<0?K+1.6:2.6,N=_.s<0?-2.6:oe-1.6,Y=(_.x0+_.x1)/2,X=(I+N)/2,pe=_.x1-_.x0;if(_.t==="desks"){for(let O=_.x0+2.2;O<=_.x1-1.8;O+=2.6)if(!(Math.abs(O-Y)<1.4))for(let le=I+.6;le<=N-1.2;le+=2.8)nt(l,p,O,le,0,_.k);lt(l,_.x0+.7,_.s<0?K+.7:oe-.7),lt(l,_.x1-.7,_.s<0?K+.7:oe-.7)}if(_.t==="dir"){let O=nt(l,p,Y-4,X-1,0,_.k);O.kaio=!0,nt(l,p,Y+3,X-1,0,_.k),Ve(l,Y,X+3.2,Math.PI,"#78350f"),y(l,1.6,.4,.8,"#d6d3d1",Y,0,X+1.8),y(l,6,2.2,.4,"#7c5a3a",Y,0,K+.4),lt(l,_.x0+.8,K+.8,1.3),lt(l,_.x1-.8,K+.8,1.3)}if(_.t==="meet"){let O=Math.min(pe-4,9);y(l,O,.08,2,"#f5f5f4",Y,.74,X),y(l,O-.6,.74,.3,"#9ca3af",Y,0,X);for(let le=Y-O/2+.7;le<=Y+O/2-.6;le+=1.2)it(l,p,le,X-1.4,0,_.k),it(l,p,le,X+1.4,Math.PI,_.k);y(l,4,2,.1,f("#0f172a",{emissive:"#1e3a8a",emissiveIntensity:.3}),Y,1,_.s<0?K+.3:oe-.3)}if(_.t==="cafe"){y(l,8,1.05,.9,"#78350f",Y,0,K+1),y(l,8,.06,1,"#f5f5f4",Y,1.05,K+1);for(let O=_.x0+3;O<_.x1-1.5;O+=3.2)for(let le=I+3;le<N;le+=3)v(l,.6,.6,.06,"#f5f5f4",O,.74,le,16),v(l,.06,.06,.74,"#57534e",O,0,le,6),it(l,p,O-.9,le,Math.PI/2,_.k,"#f59e0b"),it(l,p,O+.9,le,-Math.PI/2,_.k,"#f59e0b")}if(_.t==="kitchen"){y(l,pe-3,.95,.8,"#e5e7eb",Y-.8,0,K+1),y(l,pe-3,.06,.9,"#94a3b8",Y-.8,.95,K+1);for(let O=0;O<4;O++)y(l,.5,.03,.5,"#111827",_.x0+1.8+O%2*.8,1.01,K+.8+Math.floor(O/2)*0);y(l,1.2,2.1,.9,"#f8fafc",_.x1-1.2,0,K+1),y(l,.05,.9,.05,"#94a3b8",_.x1-1.75,.9,K+1.5),y(l,3,.9,1.1,"#fde68a",Y,0,X-1.7),y(l,3.2,.06,1.25,"#f5f5f4",Y,.9,X-1.7),[-.9,.9].forEach(O=>v(l,.25,.25,.06,"#f59e0b",Y+O*1.2,.55,X-.5,12)),[-3,3].forEach(O=>nt(l,p,Y+O,-4.9,0,_.k)),lt(l,_.x0+.8,-3.2,1.1),lt(l,_.x1-.8,-3.2,1.1)}if(_.t==="lib"){for(let O=_.x0+1;O<_.x1-.8;O+=2.1){y(l,1.9,2.4,.5,"#7c5a3a",O+.95,0,K+.4);for(let le=0;le<4;le++)y(l,1.7,.35,.35,["#ef4444","#3b82f6","#eab308","#22c55e"][le],O+.95,.25+le*.55,K+.5,{cast:!1})}y(l,4,.08,1.6,"#d6b48a",Y,.74,X+1);for(let O=-1;O<=1;O++)it(l,p,Y+O*1.3,X,0,_.k),it(l,p,Y+O*1.3,X+2,Math.PI,_.k)}if(_.t==="lounge"&&(Ve(l,Y-2.5,X,Math.PI/2,"#0ea5e9"),Ve(l,Y+2.5,X,-Math.PI/2,"#0ea5e9"),y(l,2,.4,1,"#f5f5f4",Y,0,X),lt(l,_.x0+.8,X,1.2),lt(l,_.x1-.8,X,1.2),y(l,3,1.7,.1,f("#111827",{emissive:"#334155",emissiveIntensity:.3}),Y,.8,_.s<0?K+.3:oe-.3)),_.t==="bench")for(let O=_.x0+2;O<_.x1-1.5;O+=2.6)nt(l,p,O,X-1,0,_.k),nt(l,p,O,X+1.6,Math.PI,_.k);if(_.t==="lobby"){let O=new ze(new Pn(2.6,2.9),new Mn({map:L,transparent:!0}));O.position.set(-2.6,1.9,1.62),l.add(O),y(l,2.8,3.4,.1,"#ffffff",-2.6,0,1.55),y(l,2.8,3.4,.1,"#ffffff",2.6,0,1.55),y(l,2.4,3.4,.1,M[3],2.6,0,1.6,{cast:!1}).scale.set(2.4,.3,.02),y(l,2.4,1.1,1,M[1],-2.4,0,4.5),y(l,2.8,.08,1.2,"#f5f5f4",-2.4,1.1,4.5),Ve(l,-2.2,9,Math.PI/2,"#0f766e"),Ve(l,2.2,9,-Math.PI/2,"#0f766e"),lt(l,-3.2,12,1.4),lt(l,3.2,12,1.4)}if(_.t==="ai"){y(l,pe-2,2.6,.2,f("#0b1220",{emissive:"#0891b2",emissiveIntensity:.55}),Y,.2,oe-.4);for(let le=_.x0+2.5;le<_.x1-2;le+=3.2)nt(l,p,le,X,Math.PI,_.k);let O=new ze(new Si(.8,1),f("#22d3ee",{emissive:"#22d3ee",emissiveIntensity:1.2,flatShading:!0}));O.position.set(Y,2.2,X-1.5),O.userData.spin=!0,l.add(O)}if(_.t==="deck"){for(let le=_.x0+2;le<_.x1-1;le+=5)lt(l,le,oe-.9,1.5);Ve(l,Y-4,X,0,"#f5f5f4"),Ve(l,Y+3,X,0,"#f5f5f4"),v(l,.06,.06,2.6,"#57534e",Y-.5,0,X+1.8,6);let O=new ze(new Ea(1.8,.7,8),f("#f97316",{flatShading:!0}));O.position.set(Y-.5,2.8,X+1.8),O.castShadow=!0,l.add(O);for(let le=_.x0+3;le<_.x1;le+=6)it(l,p,le,X-2,0,_.k,"#f5f5f4")}},Z=function(l){let p=w;p.t+=l;let _=C.userData.rot,T=p.phase==="pousado"?p.t>p.wait-3?Math.min(1,(p.t-(p.wait-3))/3):Math.max(0,1-p.t/3):1;if(_.rotation.y+=l*28*T,C.userData.tr.rotation.z+=l*40*T,p.phase==="pousado"&&p.t>p.wait&&(p.phase="subindo",p.t=0),p.phase==="subindo"&&(C.position.y=p.y0+Math.min(1,p.t/4)**2*22,p.t>4&&(p.phase="voando",p.t=0)),p.phase==="voando"){let N=p.t/16*Math.PI*2,Y=60;C.position.set(p.x+Math.sin(N)*Y,p.y0+22,p.z+(1-Math.cos(N))*Y*.7);let X=Math.cos(N),pe=.7*Math.sin(N);C.rotation.set(0,Math.atan2(-pe,X),-.14),p.t>16&&(p.phase="descendo",p.t=0,C.position.set(p.x,p.y0+22,p.z))}p.phase==="descendo"&&(C.position.y=p.y0+(1-Math.min(1,p.t/5))**2*22,C.rotation.z=-.05*(1-Math.min(1,p.t/5)),p.t>5&&(p.phase="pousado",p.t=0,p.wait=45+Math.random()*45,C.position.y=p.y0,C.rotation.set(0,C.rotation.y,0)))},tt=function({shirt:l="#2563eb",pants:p="#1f2937",skin:_="#e0ac7e",hair:T="#3f2a1d",bot:I=null,corte:N="curto",acessorio:Y="",sapato:X="#111827"}={}){let pe=new wt,O=new wt;pe.add(O);let le=[-.11,.11].map(ye=>{let Ge=new wt;Ge.position.set(ye,.86,0);let $e=new ze(Te,f(p));return $e.position.y=-.43,$e.castShadow=!0,Ge.add($e),O.add(Ge),Ge}),Ne=new ze(Tt,f(I||l));Ne.scale.set(1,1,.72),Ne.position.y=1.18,Ne.castShadow=!0,O.add(Ne);let Ae=[-.3,.3].map(ye=>{let Ge=new wt;Ge.position.set(ye,1.42,0);let $e=new ze(G,f(I?"#e5e7eb":l));return $e.position.y=-.3,$e.castShadow=!0,Ge.add($e),O.add(Ge),Ge});if(I){let ye=new ze(se,f(I,{flatShading:!0}));ye.rotation.x=Math.PI/2,ye.rotation.y=Math.PI/6,ye.position.y=1.78,ye.castShadow=!0,O.add(ye),[-.09,.09].forEach($e=>{let Ot=new ze(Ce,f("#fff"));Ot.position.set($e,1.8,.17),O.add(Ot);let nn=new ze(Pe,f("#111"));nn.position.set($e,1.8,.22),O.add(nn)});let Ge=new ze(Ce,f(I,{emissive:I,emissiveIntensity:.6}));Ge.position.y=2.07,O.add(Ge),y(O,.02,.12,.02,"#94a3b8",0,1.95,0)}else{let ye=new ze(he,f(_));ye.position.y=1.74,ye.castShadow=!0,O.add(ye);let Ge=f(T);if(N!=="careca"){let $e=new ze(new In(N==="cacheado"?.235:.21,12,8,0,Math.PI*2,0,Math.PI/2),Ge);$e.position.y=1.77,N==="cacheado"&&$e.scale.set(1.08,1.15,1.08),O.add($e)}if(N==="longo"){let $e=new ze(new oi(.4,.42,.12),Ge);$e.position.set(0,1.6,-.13),O.add($e)}if(N==="rabo"){let $e=new ze(new os(.06,.26,3,6),Ge);$e.position.set(0,1.62,-.24),$e.rotation.x=.35,O.add($e)}if(N==="coque"){let $e=new ze(new In(.1,10,8),Ge);$e.position.set(0,1.98,-.08),O.add($e)}if(Y==="oculos"&&([-.08,.08].forEach($e=>{let Ot=new ze(new sr(.05,.012,6,12),f("#111"));Ot.position.set($e,1.76,.19),O.add(Ot)}),y(O,.06,.012,.012,"#111",0,1.76,.2)),Y==="bone"){let $e=new ze(new In(.22,12,8,0,Math.PI*2,0,Math.PI/2),f(l));$e.position.y=1.8,O.add($e),y(O,.3,.025,.18,l,0,1.81,.18)}Y==="cracha"&&(y(O,.1,.13,.02,"#f8fafc",.08,1.15,.17),y(O,.1,.03,.021,"#2F5BFF",.08,1.2,.171))}return[-.11,.11].forEach((ye,Ge)=>{let $e=new ze(new oi(.13,.08,.22),f(I?"#475569":X));$e.position.set(0,-.84,.04),le[Ge].add($e)}),{g:pe,body:O,legs:le,arms:Ae}},Dn=function(l){return l.o?.02:Me(l.f)},Ai=function(l,p,_){return Nt[l].find(T=>p>T.x0&&p<T.x1&&_>T.zA&&_<T.zB)||null},yr=function(l,p){return l>we-1&&l<Ze+1&&p>K-1&&p<oe+1},An=function(l,p){for(let _=0;_<=20;_++){let T=_/20;if(yr(l.x+(p.x-l.x)*T,l.z+(p.z-l.z)*T))return!0}return!1},Gi=function(l,p){if(!An(l,p))return[p];let _=[{x:-26,z:-17},{x:26,z:-17},{x:26,z:17},{x:-26,z:17}].map(T=>({...T,f:0,o:!0}));for(let T of _)if(!An(l,T)&&!An(T,p))return[T,p];for(let T=0;T<4;T++){let I=_[T];if(!An(l,I)){for(let N of[_[(T+1)%4],_[(T+3)%4]])if(!An(N,p))return[I,N,p]}}return[p]},Mo=function(l,p){if(!l.o&&!p.o&&l.f===p.f&&Ai(l.f,l.x,l.z)===Ai(p.f,p.x,p.z))return[{f:p.f,x:p.x,z:p.z,o:!1}];let _=[],T=(X,pe,O,le=!1)=>_.push({f:X,x:pe,z:O,o:le}),I=l;if(l.o){if(p.o)return Gi(l,p);Gi(l,{f:0,x:0,z:16,o:!0}).forEach(X=>_.push(X)),T(0,0,12),T(0,0,5),T(0,0,0),I={f:0,x:0,z:0}}else{let X=Ai(l.f,l.x,l.z);X?(T(l.f,X.cx,X.s*2.4),T(l.f,X.cx,0)):T(l.f,l.x,0)}if(p.o)return(I.f!==0||l.f!==0)&&(T(l.f,0,0),T(0,0,0)),T(0,0,5),T(0,0,12),T(0,0,16,!0),Gi({x:0,z:16},p).forEach(X=>_.push(X)),_;let N=l.o?0:l.f;N!==p.f&&(T(N,0,0),T(p.f,0,0));let Y=Ai(p.f,p.x,p.z);return Y?(T(p.f,Y.cx,0),T(p.f,Y.cx,Y.s*2.4)):T(p.f,p.x,0),_.push({f:p.f,x:p.x,z:p.z,o:!1}),_},Un=function(l){let p=tt(l.look||{});b.add(p.g);let _={...l,m:p,f:l.f??0,x:l.x??0,z:l.z??15,o:l.o??!0,path:[],state:"idle",timer:2+Math.random()*4,seat:null,sit:!1,speed:l.speed||1.6,phase:Math.random()*9};return p.g.position.set(_.x,Dn(_),_.z),Mt.push(_),_},Gn=function(l,p,_){l.seat&&(l.seat.who=null,l.seat=null),l.sit=!1,l.path=Mo({f:l.f,x:l.x,z:l.z,o:l.o},p),l.then=_,l.state="walk"},Wn=function(l,p){Gn(l,{f:p.f,x:p.x,z:p.z,o:!!p.o},()=>{l.seat=p,p.who=l,l.sit=!0,l.m.g.rotation.y=p.ry,l.state="sit",l.timer=l.isPlayer?1e9:25+Math.random()*40}),p.who=l},Ri=function(l){return We.find(p=>p.room===l&&!p.who&&!p.kaio&&p.scr)||We.find(p=>p.room===l&&!p.who&&!p.kaio)||We.find(p=>p.room===l&&!p.kaio&&p.who&&p.who.staff&&(p.who.seat=null,p.who.state="idle",p.who.timer=0,p.who.home=We.find(_=>_.scr&&!_.who&&_.room==="foco")||p.who.home,p.who.sit=!1,p.who=null,!0))},Ts=function(l){let p=Po(l.id),_=l.visual||{};return l.tipo!=="pessoa"?{bot:_.camisa||l.cor}:{shirt:_.camisa||l.cor,skin:_.pele||ut[p%5],pants:_.calca||["#1f2937","#334155","#1e3a8a"][p%3],hair:_.cabelo||["#1c1917","#78350f","#facc15","#a8a29e"][p%4],corte:_.corte||["curto","longo","rabo","coque"][p%4],acessorio:_.acessorio||"",sapato:_.sapato||"#111827"}},lc=function(l,p){let _=l.m.g.position.clone(),T=l.m.g.rotation.y;b.remove(l.m.g),l.visual=p;let I=tt(Ts(l));I.g.position.copy(_),I.g.rotation.y=T,b.add(I.g),l.m=I,l.tennis&&at(l,"#a6cf4a")},hc=function(l){let p={...l.visual||{}},_=Ts(l),T=l.tipo==="pessoa",I={pele:["#ffdbac","#f1c27d","#e0ac69","#c68642","#8d5524","#5c3a21"],cabelo:["#1c1917","#3f2a1d","#78350f","#b45309","#facc15","#a8a29e","#f8fafc","#7c3aed"],camisa:["#e3423b","#2F5BFF","#10b981","#f59e0b","#8b5cf6","#ec4899","#0f172a","#f8fafc","#0ea5e9","#14532d"],calca:["#1f2937","#334155","#1e3a8a","#78350f","#f8fafc","#57534e"],sapato:["#111827","#f8fafc","#78350f","#e3423b"]},N={pele:"Pele",cabelo:"Cabelo",camisa:T?"Camisa":"Cor do corpo",calca:"Cal\xE7a",sapato:"Sapato"},Y=T?["pele","cabelo","camisa","calca","sapato"]:["camisa"],X={pele:_.skin,cabelo:_.hair,camisa:_.shirt||_.bot,calca:_.pants,sapato:_.sapato},pe=Ae=>`<div class="sub" style="margin:10px 0 4px;font-weight:800">${N[Ae]}</div><div style="display:flex;gap:8px;flex-wrap:wrap">${I[Ae].map(ye=>`<button class="sw" data-k="${Ae}" data-c="${ye}" aria-label="${N[Ae]} ${ye}" aria-pressed="${(p[Ae]||X[Ae])===ye}" style="width:36px;height:36px;border-radius:50%;background:${ye};border:3px solid ${(p[Ae]||X[Ae])===ye?"#2F5BFF":"rgba(255,255,255,.5)"};cursor:pointer"></button>`).join("")}</div>`,O=(Ae,ye)=>`<div class="sub" style="margin:10px 0 4px;font-weight:800">${Ae==="corte"?"Cabelo (corte)":"Acess\xF3rio"}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${ye.map(([Ge,$e])=>`<button class="btn ${((p[Ae]??_[Ae])||"")===Ge?"":"ghost"}" data-op="${Ae}" data-v="${Ge}" style="min-height:38px;padding:0 12px">${$e}</button>`).join("")}</div>`;dn(`<h2>Visual \xB7 ${Ke(l.nome)}</h2><div class="sub">Muda s\xF3 a apar\xEAncia no campus</div>${Y.map(pe).join("")}${T?O("corte",[["curto","Curto"],["longo","Longo"],["rabo","Rabo"],["coque","Coque"],["cacheado","Cacheado"],["careca","Careca"]])+O("acessorio",[["","Nada"],["oculos","\xD3culos"],["cracha","Crach\xE1"],["bone","Bon\xE9"]]):""}<div class="row"><button class="btn" id="vSave">Salvar visual</button><button class="btn ghost" id="vBack">Voltar</button></div>`);let le=$t.find(Ae=>Ae.id===l.id)||l,Ne=()=>{lc(le,{...p})};Kt.querySelectorAll(".sw").forEach(Ae=>Ae.onclick=()=>{p[Ae.dataset.k]=Ae.dataset.c,Kt.querySelectorAll(`.sw[data-k="${Ae.dataset.k}"]`).forEach(ye=>{let Ge=ye===Ae;ye.style.borderColor=Ge?"#2F5BFF":"rgba(255,255,255,.5)",ye.setAttribute("aria-pressed",Ge)}),Ne()}),Kt.querySelectorAll("[data-op]").forEach(Ae=>Ae.onclick=()=>{p[Ae.dataset.op]=Ae.dataset.v,Kt.querySelectorAll(`[data-op="${Ae.dataset.op}"]`).forEach(ye=>ye.classList.toggle("ghost",ye!==Ae)),Ne()}),document.getElementById("vBack").onclick=()=>Ci(le),document.getElementById("vSave").onclick=async()=>{if(!Ht){Pt("S\xF3 no app ao vivo");return}let Ae=await It.rpc("bot_visual",{p_bot:l.id,p_visual:p});if(Ae.error){Pt("N\xE3o salvou");return}l.visual=Ae.data.visual,le.visual=Ae.data.visual;let ye=(i[t]?.bots||[]).find(Ge=>Ge.id===l.id);ye&&(ye.visual=Ae.data.visual),Pt("Visual salvo"),Ci(le)}},$=function(){for(;W.children.length;)W.remove(W.children[0]);ee.forEach(p=>p.el.remove()),ee.length=0,Q.filter(p=>p.escritorio_id===t&&p.tipo==="ala").forEach((p,_)=>{let T=new wt;T.position.set(40+_*26,0,-34),W.add(T);let I=20,N=14,Y=3.6,X=p.andares||2,pe=p.cor||"#3b82f6";for(let le=0;le<X;le++){let Ne=le*Y;y(T,I+.6,.3,N+.6,le%2?"#e2e8f0":"#cbd5e1",0,Ne-.3,0),g(T,I-.2,N-.2,"#f1f5f9",0,Ne+.02,0);for(let[Ae,ye,Ge,$e]of[[I,0,-N/2,0],[I,0,N/2,0],[N,-I/2,0,Math.PI/2],[N,I/2,0,Math.PI/2]]){let Ot=new ze(x,Xe);Ot.scale.set(Ae,Y-.3,.06),Ot.position.set(ye,Ne+(Y-.3)/2,Ge),Ot.rotation.y=$e,T.add(Ot)}for(let[Ae,ye]of[[-I/2,-N/2],[I/2,-N/2],[-I/2,N/2],[I/2,N/2],[0,-N/2],[0,N/2]])y(T,.35,Y-.3,.35,pe,Ae,Ne,ye)}y(T,I+.8,.35,N+.8,pe,0,X*Y-.3,0),y(T,6,2.4,.12,"#64748b",0,0,N/2+.1);let O=document.createElement("div");O.className="room",O.textContent=p.nome,O.style.pointerEvents="auto",O.onclick=le=>{le.stopPropagation(),Pt("Ala "+p.nome+" constru\xEDda \xB7 salas e agentes entram na pr\xF3xima etapa")},Jt.appendChild(O),ee.push({el:O,pos:new D(40+_*26,X*Y+2,-34)})})},ve=function(){dn('<h2>Construir</h2><div class="sub">Cria uma nova ala neste mundo. Nada \xE9 apagado.</div><form id="cf2" class="form"><label>Nome da ala<input id="cn" maxlength="40" required placeholder="Ex.: Salas de aula"></label><label>Andares<select id="ca"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label><label>Cor<input id="cc2" type="color" value="#3b82f6"></label><div class="row"><button class="btn" type="submit">Construir</button></div><div class="sub" id="cm" style="margin-top:8px"></div></form>'),document.getElementById("cf2").onsubmit=async l=>{l.preventDefault();let p=document.getElementById("cm");if(!Ht){p.textContent="S\xF3 no app ao vivo";return}let _={escritorio_id:t,tipo:"ala",nome:document.getElementById("cn").value.trim(),andares:+document.getElementById("ca").value,cor:document.getElementById("cc2").value};p.textContent="Construindo\u2026";let T=await It.from("campus_estruturas").insert(_).select().single();if(T.error){p.textContent="N\xE3o deu: "+T.error.message;return}Q.push(T.data),$(),zt(),Pt("Ala constru\xEDda")}},Se=function(){$t.forEach(l=>{b.remove(l.m.g),l.seat&&(l.seat.who=null),Mt.splice(Mt.indexOf(l),1),l.tag?.remove()}),$t=[];for(let l of i[t].bots){if(l.sala==="tenis"){let I=Un({...l,look:Ts(l),o:!0,f:0,x:je-9,z:de,speed:4});I.tennis=!0,at(I,"#a6cf4a"),$t.push(I);continue}let p=Ri(l.sala)||Ri("foco")||We.find(I=>!I.who&&I.scr&&!I.kaio);if(!p)continue;let _=Po(l.id),T=Un({...l,look:Ts(l),o:!1,f:p.f,x:p.x,z:p.z});T.seat=p,p.who=T,T.sit=!0,T.state="sit",T.timer=8+Math.random()*30,T.m.g.rotation.y=p.ry,T.home=p,$t.push(T)}$t.forEach(l=>{let p=document.createElement("div");p.className="tag "+{ok:"",wa:"warn",la:"late"}[l.st],p.innerHTML="<i></i>",p.append(l.emo+" "+l.nome),p.onclick=_=>{_.stopPropagation(),Ci(l)},Jt.appendChild(p),l.tag=p}),E.visible=i[t].kind==="pessoal",$(),V.material.map=B(i[t].placa,"",{bg:"#ffffff"}),V.material.needsUpdate=!0,q.forEach(l=>l.el.textContent=e[t][l.k]),fc(),typeof Mr=="function"&&Mr()},Be=function(l){if(!(l.isPlayer||l.tennis||l.npc)){if(l.state==="sit"&&l.timer<=0){let p=[()=>{let _=We.find(T=>T.room==="cafe"&&!T.who);_&&Wn(l,_)},()=>{let _=et[Math.floor(Math.random()*et.length)];Gn(l,{f:0,x:_.x+(Math.random()-.5)*2,z:_.z+1.5,o:!0},()=>{l.state="idle",l.timer=10+Math.random()*10})},()=>{let _=De.filter(T=>!T.who)[Math.floor(Math.random()*6)];_&&Wn(l,_)},()=>{let _=We.find(T=>(T.room==="reuniao"||T.room==="conselho")&&!T.who);_&&Wn(l,_)},()=>{let _=We.find(T=>T.room==="deck"&&!T.who);_&&Wn(l,_)}];p[Math.floor(Math.random()*p.length)](),l.state==="sit"&&(l.timer=10)}else l.state==="idle"&&l.timer<=0?(l.returning=!0,Wn(l,l.home.who&&l.home.who!==l&&Ri(l.home.room)||l.home)):l.state==="sit"&&l.seat&&l.seat!==l.home&&l.timer<=0;l.state==="sit"&&l.seat!==l.home&&l.timer<=0&&Wn(l,l.home)}},at=function(l,p){let _=new wt,T=new ze(new wn(.025,.03,.3,6),f("#1f2937"));T.position.y=-.15,_.add(T);let I=new ze(new sr(.16,.025,6,18),f(p));I.position.y=-.47,_.add(I);let N=new ze(new ir(.15,14),new Mn({color:"#f8fafc",transparent:!0,opacity:.45,side:xn}));return N.position.y=-.47,_.add(N),_.position.set(0,-.62,.05),_.rotation.x=.4,l.m.arms[1].add(_),l.racket=_,_},hi=function(l,p,_){if(!_){l.style.display="none";return}if(Ft.copy(p).project(h),Ft.z>1||Math.abs(Ft.x)>1.1||Math.abs(Ft.y)>1.1){l.style.display="none";return}l.style.display="",l.style.transform=`translate(${(Ft.x*.5+.5)*innerWidth}px,${(-Ft.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`},Et=function(l,p,_){if(!_){l.style.display="none";return}if(Ft.copy(p).project(h),Ft.z>1){l.style.display="none";return}l.style.display="",l.style.transform=`translate(${(Ft.x*.5+.5)*innerWidth}px,${(-Ft.y*.5+.5)*innerHeight}px) translate(-50%,-50%)`},un=function(l,p,_=1.1){mt.on=!0,mt.t=0,mt.d=_,mt.p0.copy(h.position),mt.p1.copy(l),mt.t0.copy(u.target),mt.t1.copy(p)},en=function(l,p){Vt=l,p||(hn=!1),fe.forEach((_,T)=>_.visible=l<0||T<=l),Ie.visible=l<0,document.querySelectorAll("#floors button").forEach(_=>_.classList.toggle("on",+_.dataset.f===l)),!p&&(l<0?un(new D(95,80,142),new D(4,0,16)):innerWidth<innerHeight?un(new D(44,Me(l)+50,10),new D(1,Me(l),0)):un(new D(8,Me(l)+36,30),new D(0,Me(l),-1)))},kp=function(l){bu.set(l.clientX/innerWidth*2-1,-(l.clientY/innerHeight)*2+1),xu.setFromCamera(bu,h);let p=[];Mt.forEach(I=>{I.m.g.visible&&I.m.g.traverse(N=>{N.isMesh&&(N.userData.agent=I,p.push(N))})});let _=xu.intersectObjects([...p,...R],!1).find(I=>Fp(I.object));if(!_)return;let T=_.object.userData;if(T.agent&&!T.agent.npc&&!T.agent.staff&&!T.agent.isPlayer){Ci(T.agent);return}if(T.seat){if(Vt<0){en(T.seat.f);return}if(T.seat.who&&T.seat.who!==ie){Pt("Mesa ocupada");return}Wn(ie,T.seat),ie.then2=()=>Su(),xr();return}if(T.floor!==void 0){if(Vt<0){en(2);return}let I=_.point;Mu(I),Gn(ie,{f:T.floor,x:us.clamp(I.x,we+.6,Ze-.6),z:us.clamp(I.z,K+.6,oe-.6),o:!1}),xr();return}if(T.ground){let I=_.point;if(yr(I.x,I.z))return;Mu(I),Gn(ie,{f:0,x:I.x,z:I.z,o:!0}),xr()}},Mu=function(l){let p=new wt,_=new Mn({color:"#3b82f6",transparent:!0,opacity:.95,depthTest:!1,side:xn}),T=_.clone(),I=new ze(Bp,_),N=new ze(zp,T);I.rotation.x=N.rotation.x=-Math.PI/2,I.renderOrder=N.renderOrder=999,p.add(I,N),p.position.set(l.x,l.y+.08,l.z),c.add(p),Eo.push({g:p,r:I,d:N,m1:_,m2:T,t:0})},Hp=function(l){for(let p=Eo.length-1;p>=0;p--){let _=Eo[p];_.t+=l;let T=Math.min(1,_.t/.7);_.r.scale.setScalar(2.2-1.5*(1-Math.pow(1-T,3))),_.m1.opacity=.95*(1-T*T),_.m2.opacity=.95*(1-T),T>=1&&(c.remove(_.g),_.m1.dispose(),_.m2.dispose(),Eo.splice(p,1))}},xr=function(){Vp.style.opacity=0},dn=function(l){Kt.innerHTML=l,wu.classList.add("open")},zt=function(){wu.classList.remove("open"),document.querySelectorAll("#tabs button").forEach(l=>l.classList.toggle("on",l.dataset.t==="campus"))},dc=function(l){return l.tarefas.map((p,_)=>`<div class="task"><span class="d" style="background:${p[3]?"var(--cy)":uc[p[1]]}"></span><div class="n">${Ke(p[0])}<small>${p[3]?"confirmada":Gp[p[1]]} \xB7 +${p[2]} XP${p[6]&&!p[3]?" \xB7 voc\xEA respondeu: "+Ke(p[6]):""}</small></div><button class="btn" data-b="${l.id}" data-i="${_}" ${p[3]?"disabled":""}>${p[3]?"Feito":"Confirmar"}</button></div>`).join("")},Ci=function(l){om(l);let p=l.o?"ao ar livre":["t\xE9rreo","1\xBA andar","2\xBA andar"][l.f];dn(`<h2>${Ke(l.emo)} ${Ke(l.nome)}</h2><div class="sub">${Ke(l.papel)} \xB7 ${Ke(l.sala==="tenis"?"Quadra de t\xEAnis":e[t][l.sala])} \xB7 ${p}</div>${dc(l)}${Ht&&Fn?(()=>{let _=Fn.tarefasDo(l.ids||[l.id]);return`<div class="sub" style="margin-top:10px;font-weight:800">Direcionadas para ${Ke(l.nome)} \xB7 ${_.length}</div>`+_.map(T=>`<div class="task"><span class="d" style="background:var(--cy)"></span><div class="n">${Ke(T.titulo)}<small>mexida ${new Date(T.atualizado_em).toLocaleDateString("pt-BR")}</small></div><button class="btn" data-tf="${T.id}">Abrir</button></div>`).join("")+'<div class="row"><button class="btn" id="mdB">Setor no Meu dia</button></div>'})():""}
  <div class="row"><button class="btn ghost" id="seeB">Ver no campus</button><button class="btn ghost" id="callB">Chamar at\xE9 voc\xEA</button></div><div class="row"><button class="btn ghost" id="visB">Mudar visual</button></div>${Ht?(l.tarefas.length?"":'<div class="note">Sem tarefas abertas.</div>')+'<div class="row"><button class="btn ghost" id="rmB">Tirar da equipe</button></div>':'<div class="note">Dados de exemplo. No app, o XP s\xF3 entra quando a tarefa \xE9 confirmada com evid\xEAncia.</div>'}`),Ht&&Fn&&(document.getElementById("mdB").onclick=()=>{zt(),Fn.abrirSetor(l.id)},Kt.querySelectorAll("[data-tf]").forEach(_=>_.onclick=()=>{zt(),Fn.abrirTarefa(_.dataset.tf)})),Ht&&(document.getElementById("rmB").onclick=()=>{let _=document.getElementById("rmB");_.dataset.ok?bm(l):(_.dataset.ok=1,_.textContent="Toque de novo para confirmar")}),document.getElementById("visB").onclick=()=>hc(l),document.getElementById("seeB").onclick=()=>{zt(),l.o||en(l.f),setTimeout(()=>un(l.m.g.position.clone().add(new D(7,9,11)),l.m.g.position.clone()),l.o?0:1150)},document.getElementById("callB").onclick=()=>{if(l.tennis){Pt(l.nome+" est\xE1 jogando"),zt();return}let _=ie,T=_.m.g.rotation.y;Gn(l,{f:_.o?0:_.f,x:_.x+Math.sin(T)*1.4,z:_.z+Math.cos(T)*1.4,o:_.o},()=>{l.state="idle",l.timer=45,l.m.g.rotation.y=Math.atan2(ie.x-l.x,ie.z-l.z),Pt(l.nome+" chegou")}),Pt(l.nome+" est\xE1 indo at\xE9 voc\xEA"),zt()}},Su=function(){if(Ht&&Sc()){Fn.abrir();return}let l=i[t].bots.filter(p=>p.tarefas.some(_=>!_[3]&&_[1]!=="ok"));dn(`<h2>Sua mesa</h2><div class="sub">${Ke(e[t][ie.seat?.room]||"")} \xB7 o que pede a sua aten\xE7\xE3o</div>${l.map(p=>dc(p).replace(/<div class="n">/g,`<div class="n"><small>${Ke(p.emo+" "+p.nome)}</small>`)).join("")||'<div class="note">Nada pendente. Bom trabalho.</div>'}<div class="row"><button class="btn ghost" id="up">Levantar</button></div>`),document.getElementById("up").onclick=()=>{zt();let p=Ai(ie.f,ie.x,ie.z);Gn(ie,{f:ie.f,x:p?p.cx:ie.x,z:p?p.s*3.5:0,o:!1})}},fc=function(){let l=i[t].bots.flatMap(p=>p.tarefas.filter(_=>!_[3]));document.getElementById("nOk").textContent=l.filter(p=>p[1]==="ok").length,document.getElementById("nWa").textContent=l.filter(p=>p[1]==="wa").length,document.getElementById("nLa").textContent=l.filter(p=>p[1]==="la").length,document.getElementById("relSub").textContent=i[t].bots.length+" na equipe"},Eu=function(l){let p=Math.floor(n/100)+1;n+=l;let _=Math.floor(n/100)+1;Rs(),Pt(_>p?"N\xEDvel "+_+"!":"+"+l+" XP")},Rs=function(){let l=Math.floor(n/100)+1;document.getElementById("lv").textContent=l,document.getElementById("xpn").textContent=n,document.getElementById("xpNext").textContent="faltam "+(l*100-n)+" para o n\xEDvel "+(l+1),document.querySelector("#bar i").style.width=n%100+"%"},Pt=function(l){pc.textContent=l,pc.classList.add("show"),clearTimeout(Tu),Tu=setTimeout(()=>pc.classList.remove("show"),1300)},Xp=function(l,p){let _=l.m;if(l.state==="walk"&&l.path.length){let N=l.path[0];if(N.f!==l.f&&!N.o&&!l.o)l.f=N.f,l.x=N.x,l.z=N.z,l.path.shift();else{let Y=N.x-l.x,X=N.z-l.z,pe=Math.hypot(Y,X),O=l.speed*p;pe<=O?(l.x=N.x,l.z=N.z,l.o=N.o,l.f=N.o?0:N.f,l.path.shift()):(l.x+=Y/pe*O,l.z+=X/pe*O,_.g.rotation.y=Math.atan2(Y,X))}if(!l.path.length){l.state="idle",l.timer=6+Math.random()*8;let Y=l.then;if(l.then=null,Y&&Y(),l===ie&&ie.then2&&ie.sit){let X=ie.then2;ie.then2=null,X()}}}let T=l.state==="walk"&&l.path.length||l.manual>0;l.phase+=p*(T?l.speed*5:0);let I=T?Math.sin(l.phase)*.65:0;l.sit?(_.legs.forEach(N=>N.rotation.x=-Math.PI/2),_.body.position.y=-.4+(l.seat&&l.seat.h||0),_.arms.forEach((N,Y)=>N.rotation.x=-.9+Math.sin(To*6+Y*2)*.08)):(_.legs[0].rotation.x=I,_.legs[1].rotation.x=-I,_.arms[0].rotation.x=-I*.8,_.arms[1].rotation.x=I*.8,_.body.position.y=T?Math.abs(Math.sin(l.phase))*.06:0),l.jump&&(l.jump=Math.max(0,l.jump-p*1.6),_.body.position.y+=Math.sin(l.jump*Math.PI)*.8),_.g.position.set(l.x,Dn(l),l.z),_.g.visible=So(l),l.timer-=p},qp=function(l){if(me.x+=me.vx*l,me.z+=me.vz*l,me.vx*=Math.pow(.45,l),me.vz*=Math.pow(.45,l),(me.z<re+.3||me.z>Le-.3)&&(me.vz*=-1,me.z=us.clamp(me.z,re+.3,Le-.3)),me.x<ae+.3||me.x>ce-.3)if(Math.abs(me.z)<2.5){let p=me.x>47?0:1;Qe[p]++,me.last==="kaio"&&Pt("Gola\xE7o!"),me.x=47,me.z=0,me.vx=me.vz=0,Nn[0].el.textContent="Quadra society \xB7 "+Qe[0]+" x "+Qe[1]}else me.vx*=-1,me.x=us.clamp(me.x,ae+.3,ce-.3);Fe.position.set(me.x,.22,me.z),Fe.rotation.x+=me.vz*l*3,Fe.rotation.z-=me.vx*l*3,[0,1].forEach(p=>{let _=ke.filter(N=>N.team===p),T=_[0],I=1e9;_.forEach(N=>{let Y=Math.hypot(N.x-me.x,N.z-me.z);Y<I&&(I=Y,T=N)}),_.forEach(N=>{let Y=N===T?me.x-(p?-.4:.4):N.home.x+(me.x-47)*.4,X=N===T?me.z:N.home.z+me.z*.3,pe=Y-N.x,O=X-N.z;if(Math.hypot(pe,O)>.25?(N.state="walk",N.path=[{f:0,x:Y,z:X,o:!0}],N.speed=N===T?4.2:2.4):(N.state="idle",N.path=[],Au(N,me.x-N.x,me.z-N.z)),N===T&&I<.7&&Math.hypot(me.vx,me.vz)<4){let Ne=p?ae:ce,Ae=Math.random()<.15?Ne:_[Math.floor(Math.random()*5)].x,ye=Math.random()<.35?(Math.random()-.5)*4:_[Math.floor(Math.random()*5)].z,Ge=Ae-me.x,$e=ye-me.z,Ot=Math.hypot(Ge,$e)||1,nn=8+Math.random()*6;me.vx=Ge/Ot*nn,me.vz=$e/Ot*nn,me.last=p}})})},Au=function(l,p,_){l.m.g.rotation.y=Math.atan2(p,_)},Yp=function(l){let p=jp(),_=xt?null:p||vt,T=je-10.5;if(p||xt){let O={x:je-13.5,z:de+(p&&!xt?-7:7)};(xt?p?[vt,p]:[vt]:[vt]).forEach((Ne,Ae)=>{let ye=O.x,Ge=O.z+Ae*1.2;Math.hypot(Ne.x-ye,Ne.z-Ge)>.3?(Ne.state="walk",Ne.path=[{f:0,x:ye,z:Ge,o:!0}]):(Ne.state="idle",Ne.path=[],Ne.m.g.rotation.y=Math.PI/2)})}if(ie.racket||at(ie,"#f2d84b"),ie.racket.visible=xt,vt.racket.visible=!!(!p||xt),pt.t+=l/(xt?1.7:1.4),pt.t>=1){if(xt&&pt.dir<0){let O=Math.hypot(ie.x-T,ie.z-pt.z1)<2.2||Math.abs(ie.z-pt.z1)<1.6&&ie.x<je-2;O?ie.m.arms[1].rotation.x=-2:(dt[1]++,Pt("Ponto do advers\xE1rio")),O||(pt.z1=de)}xt&&pt.dir>0&&Math.random()<.18&&(dt[0]++,Pt("Ponto seu!")),Nn[1].el.textContent=xt?"T\xEAnis \xB7 Voc\xEA "+dt[0]+" x "+dt[1]:"Quadra de t\xEAnis",pt.t=0,pt.dir*=-1,pt.z0=pt.z1,pt.z1=de+(Math.random()-.5)*(xt?7:8)}let I=je-10.5,N=je+10.5,Y=pt.dir>0?I+(N-I)*pt.t:N-(N-I)*pt.t,X=pt.z0+(pt.z1-pt.z0)*pt.t;He.position.set(Y,.3+Math.sin(pt.t*Math.PI)*2.4,X);let pe=(O,le,Ne)=>{if(!O)return;let Ae=pt.dir===Ne?pt.z1:O.z,ye=Ae-O.z;Math.abs(ye)>.2?(O.state="walk",O.path=[{f:0,x:le,z:Ae,o:!0}]):(O.state="idle",O.path=[]),Au(O,-Ne*-1*Ne,0),O.m.g.rotation.y=Ne>0?Math.PI/2:-Math.PI/2,O.m.arms[1].rotation.x=pt.t>.85&&pt.dir===Ne?-2:-.4};pe(_,I,-1),pe(St,N,1)},Zp=function(l){l.state!=="walk"&&l.timer<=0&&(l.state="walk",l.path=[{f:0,x:_e+(Math.random()-.5)*36,z:Re+(Math.random()-.5)*44,o:!0}],l.timer=4+Math.random()*6)},Ru=function(){let l=innerWidth,p=innerHeight;o.setSize(l,p,!1),h.aspect=l/p,h.fov=l<p?55:42,h.updateProjectionMatrix()},Jp=function(l,p,_,T,I,N,Y,X){let pe=(_-l)*(X-N)-(T-p)*(Y-I);if(Math.abs(pe)<1e-9)return!1;let O=((I-l)*(X-N)-(N-p)*(Y-I))/pe,le=((I-l)*(T-p)-(N-p)*(_-l))/pe;return O>=0&&O<=1&&le>=0&&le<=1},Pu=function(l,p,_,T,I){let N=T-p,Y=I-_,X=Math.hypot(N,Y)||1,pe=T+N/X*.35,O=I+Y/X*.35;return Cu[l].some(le=>Jp(p,_,pe,O,le[0],le[1],le[2],le[3]))},Lu=function(l){let p=Wi.getBoundingClientRect(),_=p.left+p.width/2,T=p.top+p.height/2,I=l.clientX-_,N=l.clientY-T,Y=Math.hypot(I,N),X=p.width/2-8;Y>X&&(I*=X/Y,N*=X/Y),On.x=I/X,On.y=N/X,Iu.style.transform=`translate(${I}px,${N}px)`},Du=function(l){let p=document.getElementById("joy");p.style.display=l?"":"none",mc.textContent=l?"Ocultar controle":"Mostrar controle",mc.style.bottom=l?"calc(240px + env(safe-area-inset-bottom))":"calc(132px + env(safe-area-inset-bottom))";try{localStorage.setItem("campus.joy",l?"1":"0")}catch{}},br=function(){hn=!0;let l=ie.m.g.position;!ie.o&&Vt!==ie.f&&en(ie.f,!0),ie.o&&Vt<0;let p=innerWidth<innerHeight;un(l.clone().add(new D(p?9:12,p?15:11,p?13:16)),l.clone().add(new D(0,1,0)),.8),gc.copy(l),document.getElementById("fol").classList.add("on")},Qp=function(l){let p=On.x,_=On.y;(ei.w||ei.arrowup)&&(_=-1),(ei.s||ei.arrowdown)&&(_=1),(ei.a||ei.arrowleft)&&(p=-1),(ei.d||ei.arrowright)&&(p=1);let T=Math.min(1,Math.hypot(p,_));if(ie.manual=0,T>.12){hn||br(),(ie.sit||ie.state==="walk")&&(ie.seat&&(ie.seat.who=null,ie.seat=null),ie.sit=!1,ie.path=[],ie.state="idle",ie.then=null,ie.then2=null);let I=u.target.x-h.position.x,N=u.target.z-h.position.z,Y=Math.hypot(I,N)||1,X={x:I/Y,z:N/Y},pe={x:-X.z,z:X.x},O=X.x*-_+pe.x*p,le=X.z*-_+pe.z*p,Ne=Math.hypot(O,le)||1,Ae=4.6*T*l,ye=ie.x+O/Ne*Ae,Ge=ie.z+le/Ne*Ae,$e=ie.o?0:ie.f,Ot=ie.o?$e===0:!0,nn=(Lt,Dt)=>(ie.o||ie.f===0?!Pu(0,ie.x,ie.z,Lt,Dt):!Pu($e,ie.x,ie.z,Lt,Dt))?(ie.x=Lt,ie.z=Dt,!0):!1;if(nn(ye,Ge)||nn(ye,ie.z)||nn(ie.x,Ge),ie.o||ie.f===0){let Lt=!Kp(ie.x,ie.z);Lt!==ie.o&&(ie.o=Lt,ie.f=0)}xt&&(!ie.o||ie.x>je+1||ie.x<je-17||Math.abs(ie.z-de)>10)&&(xt=!1,Nn[1].el.textContent="Quadra de t\xEAnis"),ie.m.g.rotation.y=Math.atan2(O,le),ie.manual=T,ie.state="idle",ie.timer=99}if(hn){let I=ie.m.g.position,N=I.clone().sub(gc);mt.on?(mt.p1.add(N),mt.t1.add(N)):(h.position.add(N),u.target.add(N)),gc.copy(I),!ie.o&&Vt!==ie.f&&en(ie.f,!0)}},tm=function(l,p){return l.o&&p.o||!l.o&&!p.o&&l.f===p.f},Fu=function(){let l=null,p=ie;if(p.m.g.visible)if(p.sit)l=p.seat&&p.seat.room==="ia"?{t:"Usar o Jarvis",fn:ku}:p.seat&&p.seat.room==="arquibancada"?{t:"Levantar",fn:xc}:{t:"Levantar",fn:xc};else{let _=[...$t,...ti].find(T=>tm(T,p)&&yc(T,p.x,p.z,2.4));if(_)l={t:(_.pessoa?"Falar com ":"Conversar com ")+_.nome,fn:()=>{nm(_),_.pessoa?Mc(_):Ci(_,!0)}};else if(p.o&&Math.hypot(me.x-p.x,me.z-p.z)<1.8)l={t:"Chutar a bola",fn:im};else if(xt)l={t:"Parar de jogar",fn:()=>{xt=!1,Nn[1].el.textContent="Quadra de t\xEAnis"}};else if(p.o&&p.x>je-15&&p.x<je&&Math.abs(p.z-de)<8)l={t:"Jogar t\xEAnis",fn:()=>{xt=!0,dt[0]=dt[1]=0,ie.x=je-10.5,ie.z=de,br(),Pt("Ande at\xE9 a bolinha para rebater")}};else if(!p.o&&yc(p,0,-.6,2))l={t:"Elevador",fn:rm};else{let T=We.filter(I=>!I.who&&(I.o?p.o:!p.o&&I.f===p.f)&&yc(I,p.x,p.z,1.6)).sort((I,N)=>Math.hypot(I.x-p.x,I.z-p.z)-Math.hypot(N.x-p.x,N.z-p.z))[0];T&&(l={t:T.room==="ia"?"Sentar no Jarvis":T.room==="arquibancada"?"Sentar e assistir":"Sentar",fn:()=>{Wn(ie,T),ie.then2=T.room==="ia"?ku:T.room==="arquibancada"?sm:Su}})}}vc=l,_c.style.display=l?"":"none",l&&(_c.textContent=l.t)},xc=function(){zt();let l=ie.seat;l&&(l.who=null,ie.seat=null),ie.sit=!1,ie.state="idle",l&&(ie.x+=Math.sin(l.ry)*.9,ie.z+=Math.cos(l.ry)*.9)},nm=function(l){l.sit||(l.m.g.rotation.y=Math.atan2(ie.x-l.x,ie.z-l.z)),ie.m.g.rotation.y=Math.atan2(l.x-ie.x,l.z-ie.z),l.state==="idle"&&(l.timer=Math.max(l.timer,8))},im=function(){let l=ie.m.g.rotation.y;me.vx=Math.sin(l)*15,me.vz=Math.cos(l)*15,me.last="kaio",ie.m.arms[0].rotation.x=-1.2},sm=function(){hn=!1,document.getElementById("fol").classList.remove("on"),un(new D(47,9,Le+13),new D(47,0,0),1.2),Pt("Bom jogo!")},rm=function(){dn(`<h2>Elevador</h2><div class="sub">Para qual andar?</div><div class="row">${["T\xE9rreo","1\xBA andar","2\xBA andar"].map((l,p)=>`<button class="btn ${p===ie.f?"ghost":""}" data-el="${p}">${l}</button>`).join("")}</div>`),Kt.querySelectorAll("[data-el]").forEach(l=>l.onclick=()=>{let p=+l.dataset.el;zt(),ie.f=p,ie.o=!1,ie.x=0,ie.z=.4,en(p,!0),br()})},om=function(l){!l||l.pessoa||Ao.has(l.sala)||(Ao.add(l.sala),!Ou&&Ao.size>=5&&(Ou=!0,setTimeout(()=>Eu(50),600)))},ku=function(){let l=i[t].bots,p=l.flatMap(_=>_.tarefas.map((T,I)=>({b:_,t:T,i:I})).filter(T=>!T.t[3]&&T.t[1]==="la"));dn(`<h2>Central Jarvis</h2><div class="sub">Vis\xE3o geral de ${Ke(i[t].nome)} agora</div>`+l.map(_=>{let T=_.tarefas.filter(N=>!N[3]),I=N=>T.filter(Y=>Y[1]===N).length;return`<div class="task"><span class="d" style="background:${uc[_.st]}"></span><div class="n">${Ke(_.emo+" "+_.nome)}<small>${I("la")} atrasadas \xB7 ${I("wa")} chegando \xB7 ${I("ok")} no prazo</small></div></div>`}).join("")+`<div class="row"><button class="btn" id="cobrar" ${p.length?"":"disabled"}>Cobrar atrasados (${p.length})</button><button class="btn ghost" id="up">Levantar</button></div><div class="note">Exemplo. No app real o Jarvis manda a cobran\xE7a pelo canal de cada bot.</div>`),document.getElementById("up").onclick=xc,document.getElementById("cobrar").onclick=()=>{let _=[...new Set(p.map(T=>T.b.nome))].join(", ");Pt("Cobran\xE7a enviada"),Kt.querySelector(".note").textContent="Jarvis cobrou: "+_+"."}},Mr=function(){ti.forEach(l=>{b.remove(l.m.g),l.seat&&(l.seat.who=null),Mt.splice(Mt.indexOf(l),1),l.tag.remove()}),ti=[],Ro().forEach((l,p)=>{let _=Ri(l.sala)||Ri("foco");if(!_)return;let T=Un({pessoa:!0,staff:!0,nome:l.nome,papel:l.papel,sala:l.sala,o:!1,f:_.f,x:_.x,z:_.z,speed:1.5,look:{shirt:M[p%6],skin:ut[p%5],pants:"#1f2937",hair:["#1c1917","#78350f","#facc15"][p%3]}});T.seat=_,_.who=T,T.sit=!0,T.state="sit",T.timer=30+Math.random()*60,T.m.g.rotation.y=_.ry,T.home=_,T.pid=l.id;let I=document.createElement("div");I.className="tag pes",I.innerHTML="<i></i>",I.append(l.nome),I.onclick=N=>{N.stopPropagation(),Mc(T)},Jt.appendChild(I),T.tag=I,ti.push(T)})},hm=function(){Kt.insertAdjacentHTML("beforeend",'<div class="row"><button class="btn" id="addP">Adicionar pessoa</button></div>'),document.getElementById("addP").onclick=um,ti.forEach(l=>{}),ti.length&&Kt.insertAdjacentHTML("beforeend",'<div class="sub" style="margin-top:14px">Pessoas</div>'+ti.map(l=>`<div class="bot" data-pid="${Ke(l.pid)}"><div class="av" style="background:#ffffff14">\u{1F464}</div><div class="n" style="flex:1"><b>${Ke(l.nome)}</b><small style="display:block;color:var(--mut)">${Ke(l.papel||"")} \xB7 ${Ke(e[t][l.sala]||"")}</small></div></div>`).join("")),Kt.querySelectorAll("[data-pid]").forEach(l=>l.onclick=()=>Mc(ti.find(p=>p.pid===l.dataset.pid)))},um=function(){dn(`<h2>Adicionar pessoa</h2><div class="sub">Ela ganha uma mesa no campus</div>
  <form id="fp" class="form"><label>Nome<input id="pn" required maxlength="30" autocomplete="off"></label><label>Fun\xE7\xE3o<input id="pr" maxlength="40" placeholder="ex.: Secret\xE1ria" autocomplete="off"></label>
  <label>Sala<select id="ps">${lm().map(l=>`<option value="${l}">${Ke(e[t][l])}</option>`).join("")}</select></label><div class="row"><button class="btn" type="submit">Adicionar</button></div></form>
  <div class="note">Por enquanto fica s\xF3 neste aparelho. Para a pessoa entrar de verdade, o pr\xF3ximo passo \xE9 o convite por e-mail ligado ao banco.</div>`),document.getElementById("fp").onsubmit=l=>{l.preventDefault();let p=document.getElementById("pn").value.trim();if(!p)return;let _=Ro();_.push({id:Date.now().toString(36),nome:p,papel:document.getElementById("pr").value.trim(),sala:document.getElementById("ps").value}),bc(_),Mr(),zt(),Pt(p+" entrou na equipe")}},Mc=function(l){l&&(dn(`<h2>\u{1F464} ${Ke(l.nome)}</h2><div class="sub">${Ke(l.papel||"Equipe")} \xB7 ${Ke(e[t][l.sala]||"")}</div><div class="say">\u201COi! Ainda n\xE3o tenho tarefas aqui no Jarvis.\u201D</div><div class="row"><button class="btn ghost" id="rmP">Remover da equipe</button></div>`),document.getElementById("rmP").onclick=()=>{bc(Ro().filter(p=>p.id!==l.pid)),Mr(),zt()})},Sc=function(){return!Fn&&It&&(Fn=Op(It,{onXP:l=>{n=l,Rs()},onChange:l=>{let p=document.getElementById("mdN");p&&(p.textContent=l.tarefas+l.agenda);let _=document.getElementById("mdTopN");_&&(_.textContent=l.agenda+l.notion||"")},onClose:()=>{Ht&&Gu().then(()=>{let l=i[t]?.bots||[];$t.forEach(p=>{let _=l.find(T=>T.id===p.id);_&&(p.tarefas=_.tarefas,p.st=_.st,p.tag&&(p.tag.className="tag "+{ok:"",wa:"warn",la:"late"}[_.st]))}),fc(),Rs()}).catch(()=>{})}})),Fn},Co=function(l,p){if(wr.innerHTML="",wr.append(l),p){let _=document.createElement("button");_.textContent=p.t,_.onclick=p.fn,wr.append(_)}wr.style.display=""},Ec=function(l,p){return Promise.race([l,new Promise((_,T)=>setTimeout(()=>T(new Error("tempo esgotado")),p))])},Wu=function(){let l=document.getElementById("offices");l.innerHTML="";for(let[p,_]of Object.entries(i)){let T=document.createElement("button");if(T.className=p===t?"on":"",_.kind==="escola"||p==="escola"){let I=document.createElement("img");I.src="logo.png",I.alt="",I.style.cssText="height:18px;vertical-align:-4px;margin-right:6px",T.append(I)}T.append(_.nome),T.onclick=()=>{p!==t&&(zt(),pm(p))},l.append(T)}if(Ht){let p=document.createElement("button");p.textContent="\uFF0B Construir",p.onclick=()=>ve(),l.append(p)}},pm=function(l){let p=i[l],_=document.getElementById("worldFx");_||(_=document.createElement("div"),_.id="worldFx",_.style.cssText="position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;color:#fff;font:800 34px system-ui;letter-spacing:.12em;pointer-events:none;opacity:0;transition:opacity .35s;clip-path:circle(0% at 50% 50%)",document.body.appendChild(_)),_.style.background=p.kind==="pessoal"?"radial-gradient(circle,#1e3a8a,#0b1020)":"radial-gradient(circle,#166534,#0b1020)",_.innerHTML="<div>"+p.placa+'</div><div style="font-size:13px;font-weight:600;letter-spacing:.2em;opacity:.8">'+(p.kind==="pessoal"?"MUNDO PESSOAL":"MUNDO PROSPERI")+"</div>",_.style.transition="clip-path .5s ease-in, opacity .35s",_.style.opacity="1",_.style.clipPath="circle(150% at 50% 50%)",setTimeout(()=>{t=l,Wu(),Se()},520),setTimeout(()=>{_.style.transition="opacity .5s",_.style.opacity="0"},1100),setTimeout(()=>{_.style.clipPath="circle(0% at 50% 50%)"},1700)},gm=function(){dn('<h2>Entrar no Jarvis</h2><div class="sub">Mandamos um c\xF3digo para o seu e-mail</div><form id="lf" class="form"><label>E-mail<input id="le" type="email" required autocomplete="email" inputmode="email"></label><div class="row"><button class="btn" type="submit">Enviar c\xF3digo</button></div></form><div class="note" id="lmsg"></div>'),document.getElementById("lf").onsubmit=async l=>{l.preventDefault();let p=document.getElementById("le").value.trim(),_=document.getElementById("lmsg");_.textContent="Enviando\u2026";let T=await It.auth.signInWithOtp({email:p,options:{shouldCreateUser:!1}});if(T.error){_.textContent="N\xE3o deu: "+T.error.message;return}Kt.innerHTML=`<h2>Digite o c\xF3digo</h2><div class="sub">Enviado para ${Ke(p)}</div><form id="cf" class="form"><label>C\xF3digo<input id="cc" inputmode="numeric" autocomplete="one-time-code" required maxlength="10"></label><div class="row"><button class="btn" type="submit">Entrar</button></div></form><div class="note" id="cmsg"></div>`,document.getElementById("cf").onsubmit=async I=>{I.preventDefault();let N=document.getElementById("cmsg");N.textContent="Conferindo\u2026";let Y=await It.auth.verifyOtp({email:p,token:document.getElementById("cc").value.replace(/\s/g,""),type:"email"});if(Y.error){N.textContent="C\xF3digo n\xE3o confere: "+Y.error.message;return}Vu=Y.data.session,zt(),Pt("Bem-vindo, Kaio"),Sr()}}},vm=function(){let l=[...new Set([...We.filter(_=>_.scr&&!_.kaio).map(_=>_.room),"diretoria"])];dn(`<h2>Adicionar \xE0 equipe</h2><div class="sub">${Ke(i[t].nome)}</div>
  <form id="fa" class="form"><label>Tipo<select id="at"><option value="bot">Agente de IA</option><option value="pessoa">Pessoa</option></select></label>
  <label>Nome<input id="an" required maxlength="40" autocomplete="off" placeholder="ex.: Criadora de conte\xFAdo"></label>
  <label>Fun\xE7\xE3o<input id="ap" maxlength="80" autocomplete="off" placeholder="ex.: posts e v\xEDdeos da rematr\xEDcula"></label>
  <label>Sala<select id="as">${l.map(_=>`<option value="${_}" ${_==="marketing"?"selected":""}>${Ke(e[t][_]||_)}</option>`).join("")}</select></label>
  <label id="amw">Especialidade (biblioteca de agentes)<select id="am"><option value="">Nenhuma</option>${wc.map(_=>`<option value="${Ke(_.slug)}">${Ke((_.emoji||"")+" "+_.nome)}</option>`).join("")}</select></label>
  <div class="row"><button class="btn" type="submit">Adicionar</button></div></form><div class="note" id="amsg">${Ht?"Fica salvo no banco e aparece em todos os seus aparelhos.":"Modo demonstra\xE7\xE3o: fica s\xF3 neste aparelho."}</div>`);let p=document.getElementById("at");p.onchange=()=>document.getElementById("amw").style.display=p.value==="bot"?"":"none",document.getElementById("fa").onsubmit=async _=>{_.preventDefault();let T=document.getElementById("an").value.trim();if(!T)return;let I=p.value,N=document.getElementById("ap").value.trim(),Y=document.getElementById("as").value,X=document.getElementById("am").value||null;if(!Ht){let O=Ro();O.push({id:Date.now().toString(36),nome:T,papel:N,sala:Y}),bc(O),Mr(),zt(),Pt(T+" entrou na equipe");return}document.getElementById("amsg").textContent="Salvando\u2026";let pe=await It.rpc("campus_criar_agente",{p_escritorio:t,p_nome:T,p_sala:Y,p_papel:N||null,p_tipo:I,p_emoji:null,p_modelo:I==="bot"?X:null,p_cor:M[Po(T)%6]});if(pe.error){document.getElementById("amsg").textContent="N\xE3o salvou: "+pe.error.message;return}zt(),Pt(T+" entrou na equipe"),await Sr()}},ym=function(l){if(!Ht){Pt("Entre para falar com o setor");return}let p=$t.filter(O=>O.sala===l&&!O.tennis),_=ti.filter(O=>O.sala===l),T=p.find(O=>O.tipo!=="pessoa"),I=e[t]?.[l]||l;if(!T){dn(`<h2>${Ke(I)}</h2><div class="sub">Setor sem agente</div><div class="note">Adicione um agente de IA nesta sala (bot\xE3o + / Adicionar \xE0 equipe) para poder passar pend\xEAncias ao setor.</div>`);return}let N=T.ids&&T.ids[0]||T.id,Y=[...p,..._];dn(`<h2>\u{1F3E2} ${Ke(I)}</h2><div class="sub">Setor \xB7 ${Y.length} na equipe</div>
   <div class="note" style="margin:6px 0 10px">${Y.map(O=>Ke((O.emo||"\u{1F464}")+" "+O.nome)).join(" \xB7 ")}</div>
   <div class="sub" style="margin:6px 0">Falar com o setor inteiro \xB7 ${Ke(T.nome)} divide as tarefas</div><div id="sc2" class="lc"></div>
   <form id="scf" class="lcf" style="margin-bottom:14px"><label style="flex:1;display:flex"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Mensagem</span><input id="sci" maxlength="4000" autocomplete="off" placeholder="Passe as pend\xEAncias do setor"></label><button class="btn" type="submit">Enviar</button></form>`),clearInterval(Tc);let X=document.getElementById("sc2"),pe=async()=>{if(!document.getElementById("sc2")){clearInterval(Tc);return}let O=await It.from("conversa_mensagens").select("autor,texto,status,criado_em").eq("sala",l).eq("escritorio_id",t).order("criado_em",{ascending:!1}).limit(8);if(O.error)return;let le=O.data.reverse(),Ne=le[le.length-1],Ae=Ne&&Ne.autor==="kaio"&&["pendente","lendo"].includes(Ne.status);X.innerHTML=le.map(ye=>`<div class="lb ${ye.autor==="kaio"?"me":""}">${Ke(ye.texto)}</div>`).join("")+(Ae?`<div class="lb w">${Ke(T.nome)} est\xE1 organizando o setor\u2026</div>`:"")||'<div class="note">Mande a primeira mensagem para o setor.</div>',X.scrollTop=X.scrollHeight};pe(),Tc=setInterval(pe,3e3),document.getElementById("scf").onsubmit=async O=>{O.preventDefault();let le=document.getElementById("sci"),Ne=le.value.trim();if(!Ne)return;le.value="";let Ae=(await It.auth.getUser()).data.user;if((await It.from("conversa_mensagens").insert({user_id:Ae.id,escritorio_id:t,bot_id:N,autor:"kaio",texto:Ne,sala:l})).error){Pt("N\xE3o enviou"),le.value=Ne;return}pe()}},$u=function(){let l=Math.min($p.getDelta(),.05);if(To+=l,mt.on){mt.t+=l/mt.d;let _=mt.t>=1?1:1-Math.pow(1-mt.t,3);h.position.lerpVectors(mt.p0,mt.p1,_),u.target.lerpVectors(mt.t0,mt.t1,_),mt.t>=1&&(mt.on=!1)}Qp(l),u.update(),qp(l),Yp(l);for(let _ of Mt)_.wander&&Zp(_),Be(_),Xp(_,l);Z(l),C.visible=Ie.visible||w.phase!=="pousado",k.forEach(_=>{_.g.position.x+=_.d*_.v*l,_.g.position.x>120&&(_.g.position.x=-120),_.g.position.x<-120&&(_.g.position.x=120)}),ht.forEach((_,T)=>_.rotation.x=Math.sin(To*2+T)*.5),b.traverse,fe[2].children.forEach(_=>{_.userData.spin&&(_.rotation.y+=l,_.position.y=2.2+Math.sin(To*2)*.15)}),We.forEach(_=>{_.scr&&(_.scr.material=_.who?Mm:wm)});let p=h.position.distanceTo(u.target);$t.forEach(_=>hi(_.tag,_.m.g.position.clone().setY(_.m.g.position.y+(_.sit?2.1:2.5)),_.m.g.visible)),hi(ie.tag,ie.m.g.position.clone().setY(ie.m.g.position.y+(ie.sit?2.1:2.5)),ie.m.g.visible),q.forEach(_=>Et(_.el,_.pos,Vt===_.f&&p<70)),ee.forEach(_=>Et(_.el,_.pos,p<110)),Nn.forEach(_=>Et(_.el,_.pos,Vt<0||p>60||hn)),++em%6===0&&Fu(),ti.forEach(_=>hi(_.tag,_.m.g.position.clone().setY(_.m.g.position.y+(_.sit?2.1:2.5)),_.m.g.visible)),++a%3===0&&(o.shadowMap.needsUpdate=!0),Hp(l),o.render(c,h),requestAnimationFrame($u)},i={escola:{nome:"Escola Prosperi",placa:"ESCOLA PROSPERI",kind:"escola",bots:[{id:"zeus",nome:"Zeus",emo:"\u26A1",cor:"#facc15",sala:"diretoria",st:"ok",papel:"Dire\xE7\xE3o geral",tarefas:[["Aprovar or\xE7amento de material 2027","ok",30],["Revisar contratos de fornecedores","wa",20]]},{id:"jarvis",nome:"Jarvis",emo:"\u{1F916}",cor:"#22d3ee",sala:"ia",st:"ok",papel:"Central de IA \xB7 resumo das 5h40",tarefas:[["Resumo falado das 5h40","ok",10],["Cobrar quem est\xE1 atrasado","ok",10]]},{id:"plutus",nome:"Plutus",emo:"\u{1F4B0}",cor:"#22c55e",sala:"financeiro",st:"la",papel:"Financeiro",tarefas:[["Conferir boletos vencidos","la",30],["Fechar caixa da semana","wa",20],["Lan\xE7ar notas no TecSof","ok",10]]},{id:"hermes",nome:"Hermes",emo:"\u{1F4E3}",cor:"#f97316",sala:"marketing",st:"wa",papel:"Marketing e comercial",tarefas:[["Post de rematr\xEDcula no Instagram","wa",20],["Fechar sistema da Rabbit (sexta)","ok",20]]},{id:"remat",nome:"Rematr\xEDculas",emo:"\u{1F392}",cor:"#ef4444",sala:"secretaria",st:"la",papel:"Secretaria",tarefas:[["Ligar para 5 fam\xEDlias pendentes","la",30],["Separar contratos assinados","ok",10]]},{id:"demeter",nome:"Dem\xE9ter & Atena",emo:"\u{1F3DB}\uFE0F",cor:"#a78bfa",sala:"coord",st:"ok",papel:"Coordena\xE7\xE3o pedag\xF3gica",tarefas:[["Revisar planejamento do 6\xBA ano","ok",20],["Curadoria liter\xE1ria 2027","wa",20]]},{id:"manut",nome:"Manuten\xE7\xE3o",emo:"\u{1F527}",cor:"#94a3b8",sala:"operacoes",st:"wa",papel:"Manuten\xE7\xE3o e servi\xE7os gerais",tarefas:[["Trocar l\xE2mpadas do corredor","wa",10],["Or\xE7amento da fachada","ok",20]]}]},pessoal:{nome:"Pessoal",placa:"KRBC",kind:"pessoal",bots:[{id:"jarvis",nome:"Jarvis",emo:"\u{1F916}",cor:"#22d3ee",sala:"ia",st:"ok",papel:"Central de IA",tarefas:[["Resumo falado das 5h40","ok",10]]},{id:"apolo",nome:"Apolo & Cronos",emo:"\u{1F9ED}",cor:"#60a5fa",sala:"coord",st:"wa",papel:"Agenda e rotina",tarefas:[["Planejar a semana","wa",20],["Revisar h\xE1bitos do m\xEAs","ok",10]]},{id:"jordan",nome:"Jordan Belfort",emo:"\u{1F4C8}",cor:"#22c55e",sala:"financeiro",st:"ok",papel:"Investimentos",tarefas:[["Revisar carteira","ok",20]]},{id:"jubileu",nome:"Jubileu",emo:"\u231A",cor:"#eab308",sala:"marketing",st:"wa",papel:"Rel\xF3gios",tarefas:[["Avaliar rel\xF3gio anunciado","wa",20]]},{id:"dumont",nome:"Santos Dumont",emo:"\u2708\uFE0F",cor:"#38bdf8",sala:"operacoes",st:"la",papel:"Avia\xE7\xE3o \xB7 aulas de PP",tarefas:[["Revisar mat\xE9ria da \xFAltima aula","la",20]]},{id:"federer",nome:"Federer",emo:"\u{1F3BE}",cor:"#a3e635",sala:"tenis",st:"ok",papel:"T\xEAnis e esporte",tarefas:[["Treino de t\xEAnis 18h","ok",20]]}]}},e={escola:{bib:"Biblioteca",coord:"Coordena\xE7\xE3o pedag\xF3gica",cafe:"Refeit\xF3rio & caf\xE9",cozinha:"Cozinha",secretaria:"Secretaria",lobby:"Recep\xE7\xE3o",prof:"Sala dos professores",financeiro:"Financeiro",reuniao:"Sala de reuni\xE3o",lounge:"Lounge",marketing:"Marketing & comercial",foco:"Ilha de foco",operacoes:"Manuten\xE7\xE3o & opera\xE7\xF5es",diretoria:"Diretoria",conselho:"Sala do conselho",ia:"Jarvis \xB7 Central de IA",deck:"Terra\xE7o"},pessoal:{bib:"Biblioteca",coord:"Agenda & rotina",cafe:"Cozinha & caf\xE9",cozinha:"Cozinha",secretaria:"Casa & documentos",lobby:"Entrada",prof:"Est\xFAdio",financeiro:"Investimentos",reuniao:"Sala de reuni\xE3o",lounge:"Lounge",marketing:"Rel\xF3gios",foco:"Ilha de foco",operacoes:"Avia\xE7\xE3o",diretoria:"Seu escrit\xF3rio",conselho:"Sala de projetos",ia:"Jarvis \xB7 Central de IA",deck:"Terra\xE7o"}},t="escola",n=220,s=document.getElementById("c"),r=/iPhone|iPad|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<900,o=new va({canvas:s,antialias:!0,powerPreference:"default"});o.setPixelRatio(Math.min(devicePixelRatio,1.5)),s.addEventListener("webglcontextlost",l=>{l.preventDefault();let p=document.createElement("div");p.id="load",p.innerHTML='<div style="padding:24px;text-align:center">O 3D foi pausado pelo aparelho (mem\xF3ria).<br><button onclick="location.reload()" style="margin-top:12px;padding:10px 18px;border-radius:12px;border:0;font-weight:700">Recarregar</button></div>',document.body.appendChild(p)}),o.shadowMap.enabled=!0,o.shadowMap.type=Ua,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0;let a=0;o.toneMapping=Ih,o.toneMappingExposure=1.05;let c=new xa;c.background=new ct("#a9dcf7"),c.fog=new ya("#a9dcf7",180,420);let h=new an(42,1,.5,900);h.position.set(95,80,142);let u=new oc(h,s);u.target.set(4,0,16),u.enableDamping=!0,u.dampingFactor=.08,u.maxPolarAngle=1.35,u.minDistance=7,u.maxDistance=260,u.screenSpacePanning=!1,c.add(new Aa("#dff3ff","#6b8f4e",1.1));let d=new Pa("#fff4e0",2.4);d.position.set(60,110,45),d.castShadow=!0,d.shadow.mapSize.set(r?1024:2048,r?1024:2048),Object.assign(d.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:10,far:320}),d.shadow.bias=-4e-4,d.shadow.normalBias=.04,c.add(d);let m={},f=(l,p={})=>{let _=l+JSON.stringify(p);return m[_]||(m[_]=new cn({color:l,roughness:.85,...p}))},x=new oi(1,1,1),R=[],M=["#7b5aa6","#3a8fd6","#a6cf4a","#ef8b3b","#e3423b","#f2d84b"],z=new Image,L=new gn(z);L.colorSpace=on;let U=[];z.onload=()=>{L.needsUpdate=!0,U.forEach(l=>l())},z.src="logo.png";let b=new wt;c.add(b);let S=g(b,520,520,"#7fc35d",0,0,0);S.userData.ground=!0,R.push(S),g(b,240,14,"#3b3f46",0,.02,70);for(let l=-115;l<120;l+=9)g(b,4,.35,"#f5f5f4",l,.04,70);g(b,240,3,"#d6d3d1",0,.03,61.5),g(b,240,3,"#d6d3d1",0,.03,78.5);let F=-2,j=44;g(b,52,24,"#4b5058",F,.025,j);for(let l=0;l<10;l++)g(b,.2,7,"#f5f5f4",F-22.5+l*5,.04,j-6.5),g(b,.2,7,"#f5f5f4",F-22.5+l*5,.04,j+6.5);g(b,8,8,"#4b5058",F,.026,j+16);let J=["#e3423b","#f8fafc","#1e293b","#3a8fd6","#a3a3a3","#f2d84b","#7b5aa6","#a6cf4a"];for(let l=0;l<9;l++)l%3!==1&&P(b,F-20+l*5,j-6.5,Math.PI/2,J[l%8]),l%4!==2&&P(b,F-20+l*5,j+6.5,-Math.PI/2,J[(l+3)%8]);let k=[0,1,2,3].map(l=>({g:P(b,-100+l*60,l%2?73:67,l%2?0:Math.PI,J[(l+1)%8]),d:l%2?1:-1,v:9+l*2}));[["#7b5aa6",-30],["#3a8fd6",-15],["#a6cf4a",0],["#ef8b3b",15],["#e3423b",30]].forEach(([l,p])=>{g(b,10,6,"#6aa84f",p,.03,-30);for(let _=0;_<6;_++){let T=new ze(new Si(.45,0),f(l,{flatShading:!0}));T.position.set(p-3.5+_*1.4,.4,-30+(_%2?1.2:-1.2)),b.add(T)}});let H=["#4ade80","#22c55e","#65a30d","#86efac"];for(let l=-110;l<115;l+=11)te(l,-48,1),Math.abs(l+2)>8&&te(l,59,1),te(l+5,82,1.1);for(let l=-46;l<60;l+=10)te(-96,l,1.2),te(96,l,1.2);g(b,30,12,"#e7e5e4",0,.03,20),[-11.5,11.5].forEach(l=>{g(b,3.2,8,"#e7e5e4",l,.03,29);for(let p=0;p<4;p++)g(b,2.6,.45,"#f8fafc",l,.045,33.2+p*1.1)}),g(b,70,3.4,"#e7e5e4",-48,.03,20),g(b,64,3.4,"#e7e5e4",42,.03,20),g(b,3.4,60,"#e7e5e4",-30,.03,-8);let V=new ze(new Pn(16,2.5),new Mn({map:B("ESCOLA PROSPERI","",{bg:"#ffffff"}),toneMapped:!1}));y(b,17,3.1,.6,"#ffffff",0,0,27.5);for(let l=0;l<5;l++)y(b,17/5,.35,.62,M[l],-6.8+l*3.4,0,27.5);V.position.set(0,1.75,27.85),b.add(V);for(let l=-12;l<=12;l+=6)if(l){v(b,.6,.7,.7,"#a8a29e",l,0,15.8);let p=new ze(new Si(.75,0),f(M[(l/6+2+5)%5|0],{flatShading:!0}));p.position.set(l,1.2,15.8),b.add(p)}let ue=4.2,ne=44,ge=26,we=-22,Ze=22,K=-13,oe=13,Me=l=>l*ue+.3,fe=[0,1,2].map(()=>{let l=new wt;return b.add(l),l}),Ie=new wt;b.add(Ie);let Xe=new cn({color:"#bfe6ff",transparent:!0,opacity:.22,roughness:.05,metalness:.2,depthWrite:!1}),Ue=new cn({color:"#e0f2fe",transparent:!0,opacity:.28,roughness:.05,depthWrite:!1}),bt="#e5e7eb",We=[],Nt=[[],[],[]],q=[],ln=[[{k:"bib",x0:-22,x1:-12,s:-1,t:"lib",c:"#d6b48a"},{k:"coord",x0:-12,x1:-3,s:-1,t:"desks",c:"#c7d2fe"},{k:"cafe",x0:3,x1:12,s:-1,t:"cafe",c:"#e8c9a0"},{k:"cozinha",x0:12,x1:22,s:-1,t:"kitchen",c:"#fef3c7"},{k:"secretaria",x0:-22,x1:-4,s:1,t:"desks",c:"#fde2c4"},{k:"lobby",x0:-4,x1:4,s:1,t:"lobby",c:"#ececec",open:!0},{k:"prof",x0:4,x1:22,s:1,t:"lounge",c:"#d9f99d"}],[{k:"financeiro",x0:-22,x1:-3,s:-1,t:"desks",c:"#bbf7d0"},{k:"reuniao",x0:3,x1:13,s:-1,t:"meet",c:"#ddd6fe"},{k:"lounge",x0:13,x1:22,s:-1,t:"lounge",c:"#fecdd3"},{k:"marketing",x0:-22,x1:-6,s:1,t:"desks",c:"#fed7aa"},{k:"foco",x0:-6,x1:6,s:1,t:"bench",c:"#e0f2fe"},{k:"operacoes",x0:6,x1:22,s:1,t:"desks",c:"#e5e7eb"}],[{k:"diretoria",x0:-22,x1:-3,s:-1,t:"dir",c:"#d6b48a"},{k:"conselho",x0:3,x1:22,s:-1,t:"meet",c:"#c7d2fe"},{k:"ia",x0:-22,x1:-6,s:1,t:"ai",c:"#0f2a33"},{k:"deck",x0:-6,x1:22,s:1,t:"deck",c:"#b07b4f",open:!0}]];for(let l=0;l<3;l++){let p=fe[l],_=Me(l);p.position.y=_;let T=y(p,ne+.6,.3,ge+.6,["#f2d84b","#3a8fd6","#a6cf4a"][l],0,-.3,0);T.userData.floor=l,R.push(T),g(p,ne,3,"#e5e7eb",0,.012,0),y(p,6,2.8,.3,"#cbd5e1",0,0,-1.65),y(p,.3,2.8,11.4,"#cbd5e1",-3,0,-7.3),y(p,.3,2.8,11.4,"#cbd5e1",3,0,-7.3),y(p,6,2.8,.3,"#cbd5e1",0,0,K+.15),g(p,5.6,11,"#94a3b8",0,.02,-7.3),y(p,1.6,2.4,.05,"#64748b",0,0,-1.47,{cast:!1});for(let X=0;X<8;X++)y(p,2.4,.25*(X+1),.9,"#e2e8f0",-1.4,0,-11.5+X*.9);for(let X of ln[l]){let pe=X.s<0?K:1.5,O=X.s<0?-1.5:oe,le=(X.x0+X.x1)/2;g(p,X.x1-X.x0-.1,O-pe-.1,X.c,le,.015,(pe+O)/2),Nt[l].push({...X,zA:pe,zB:O,cx:le});let Ne=X.s<0?-1.5:1.5,Ae=(X.x1-X.x0-1.8)/2;if(!X.open){let ye=M[(Math.round(le)+l*3+20)%5];y(p,.16,2.75,.22,ye,le-.95,0,Ne),y(p,.16,2.75,.22,ye,le+.95,0,Ne),y(p,2.06,.22,.22,ye,le,2.6,Ne),g(p,1.7,1.4,ye,le,.02,Ne+(X.s<0?-.75:.75)).material=f(ye,{transparent:!0,opacity:.45})}X.open||(y(p,Ae,2.6,.08,Ue,X.x0+Ae/2,0,Ne,{cast:!1}),y(p,Ae,2.6,.08,Ue,X.x1-Ae/2,0,Ne,{cast:!1}),y(p,X.x1-X.x0,.08,.12,bt,le,2.6,Ne)),X.x0>we+.1&&!(l===0&&X.k==="lobby")&&y(p,.08,2.6,O-pe,Ue,X.x0,0,(pe+O)/2,{cast:!1}),qe(p,l,X),q.push({k:X.k,f:l,pos:new D(le,_+3,(pe+O)/2)})}let I=ue-.3,N=(X,pe,O,le)=>{let Ne=new ze(x,Xe);Ne.scale.set(X,I,.06),Ne.position.set(pe,I/2,O),Ne.rotation.y=le,p.add(Ne)};l===0?(N(18,-13,oe,0),N(18,13,oe,0)):l===2?N(16,-14,oe,0):N(ne,0,oe,0),N(ne,0,K,0),N(ge,we,0,Math.PI/2),N(ge,Ze,0,Math.PI/2);let Y=l;for(let X=we;X<=Ze;X+=2.2){let pe=M[Y++%5];!(l===0&&Math.abs(X)<4)&&!(l===2&&X>-6)&&y(p,.22,I,.3,pe,X,0,oe+.1),y(p,.22,I,.3,pe,X,0,K-.1)}for(let X=K;X<=oe;X+=2.2){let pe=M[Y++%5];y(p,.3,I,.22,pe,we-.1,0,X),y(p,.3,I,.22,pe,Ze+.1,0,X)}l===2&&(y(p,28,1.1,.08,Xe,8,0,oe,{cast:!1}),y(p,28,.08,.12,bt,8,1.1,oe))}{let l=Me(3);Ie.position.y=l,y(Ie,ne+.6,.3,ge+.6,"#e2e8f0",0,-.3,0);for(let T=0;T<5;T++){let I=(ne+.6)/5,N=we-.3+I*(T+.5);y(Ie,I,.9,.3,M[T],N,0,K-.15),y(Ie,I,.9,.3,M[4-T],N,0,oe+.15)}y(Ie,.3,.9,ge,M[1],we-.15,0,0),y(Ie,.3,.9,ge,M[3],Ze+.15,0,0);for(let T=-19;T<-3;T+=2.4)for(let I=-10;I<=-3;I+=2.6){let N=y(Ie,2,.08,1.4,f("#1e3a8a",{metalness:.4,roughness:.3}),T,.6,I);N.rotation.x=-.3}g(Ie,22,10,"#b07b4f",9,.02,5);for(let T=0;T<20;T+=4)te(0,0,0);for(let T=1;T<19;T+=4.5){let I=new wt;v(I,.12,.16,1.2,"#8b5a2b",0,0,0,6);let N=new ze(new Si(1,0),f("#22c55e",{flatShading:!0}));N.position.y=1.8,N.castShadow=!0,I.add(N),I.position.set(T,0,8),Ie.add(I)}v(Ie,3.6,3.6,.06,"#334155",15,0,-6,24),g(Ie,.8,3.4,"#facc15",15,.08,-6),g(Ie,2.4,.8,"#facc15",15,.08,-6),y(Ie,6,3,4,"#64748b",0,0,-7);let p=new ze(new Pn(22,3.4),new Mn({map:B("PROSPERI",null),transparent:!0})),_=new ze(new Pn(8,9),new Mn({map:L,transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(-12,.06,6),Ie.add(_),p.position.set(-8,2.4,oe+.35),Ie.add(p),Ie.userData.logo=p,y(Ie,22.5,2.6,.2,"#ffffff",-8,.7,oe+.15)}{let l=fe[0];[-4.1,4.1].forEach((_,T)=>y(l,.5,3.8,.5,M[T?4:1],_,0,oe+.3)),y(l,8.7,.6,.5,M[0],0,3.6,oe+.3);let p=new ze(new Pn(6,.5),new Mn({map:B("ENTRADA",null),transparent:!0}));p.position.set(0,3.9,oe+.57),l.add(p),g(b,8,4,M[5],0,.035,oe+3)}let C=new wt;{let l=new ze(new In(1.1,14,10),f("#e3423b"));l.scale.set(1.6,1,1),l.castShadow=!0,C.add(l);let p=new ze(new In(.75,12,8),f("#bfe6ff",{roughness:.1,metalness:.3}));p.position.set(1.05,.15,0),p.scale.set(1,.8,.95),C.add(p),y(C,3.4,.28,.28,"#e3423b",-2.6,.1,0),y(C,.18,1,.7,"#f2d84b",-4.2,.1,0),[-.7,.7].forEach(I=>y(C,2.6,.1,.1,"#334155",0,-1.15,I)),[-.6,.6].forEach(I=>[-.7,.7].forEach(N=>y(C,.08,.5,.08,"#334155",I,-1.1,N)));let _=new wt;_.position.y=1.25,C.add(_),y(_,7,.06,.3,"#1f2937",0,0,0),y(_,.3,.06,7,"#1f2937",0,0,0),v(C,.08,.08,.35,"#1f2937",0,.95,0,6),C.userData.rot=_;let T=new wt;T.position.set(-4.2,.3,.38),C.add(T),y(T,.06,1.4,.12,"#1f2937",0,-.7,0),C.userData.tr=T,[1,-1].forEach(I=>{let N=new ze(new Pn(1.15,1.3),new Mn({map:L,transparent:!0,depthWrite:!1}));N.position.set(-.15,.05,I*1.13),N.rotation.y=I>0?0:Math.PI,C.add(N)})}C.rotation.order="YXZ";let w={x:15,z:-6,y0:Me(3)+1.25,t:0,phase:"pousado",wait:30};C.position.set(w.x,w.y0,w.z),b.add(C),y(b,ne+2,.3,ge+2,"#cbd5e1",0,0,0);let ae=32,ce=62,re=-11,Le=11;g(b,ce-ae+4,Le-re+4,"#15803d",(ae+ce)/2,.03,0);for(let l=0;l<6;l++)g(b,(ce-ae)/6,Le-re,l%2?"#16a34a":"#22a34d",ae+(l+.5)*(ce-ae)/6,.035,0);let be=(l,p,_,T)=>g(b,l,p,"#f8fafc",_,.04,T);be(ce-ae,.15,47,re),be(ce-ae,.15,47,Le),be(.15,Le-re,ae,0),be(.15,Le-re,ce,0),be(.15,Le-re,47,0);{let l=new ze(new $r(2.9,3.05,40),f("#f8fafc"));l.rotation.x=-Math.PI/2,l.position.set(47,.045,0),b.add(l)}[ae,ce].forEach((l,p)=>{let _=p?1:-1;y(b,.12,2,.12,"#f8fafc",l+_*.8,0,-2.5),y(b,.12,2,.12,"#f8fafc",l+_*.8,0,2.5),y(b,.12,.12,5.1,"#f8fafc",l+_*.8,2,0),be(.15,9,l-_*4,0)});for(let l=ae-2;l<=ce+2;l+=3)y(b,.08,4,.08,"#334155",l,0,re-2),y(b,.08,4,.08,"#334155",l,0,Le+2);y(b,ce-ae+4,4,.03,new cn({color:"#334155",transparent:!0,opacity:.18}),47,0,re-2,{cast:!1}),y(b,ce-ae+4,4,.03,new cn({color:"#334155",transparent:!0,opacity:.18}),47,0,Le+2,{cast:!1});let De=[];for(let l=0;l<2;l++){let p=Le+3.6+l*1.4,_=l*.5;y(b,18,_+.05,1.2,"#cbd5e1",47,0,p+.2);let T=y(b,18,.12,.5,M[l+1],47,_+.33,p);for(let I=39;I<=55;I+=1.6){let N={id:We.length,f:0,o:!0,x:I,z:p+.05,ry:Math.PI,room:"arquibancada",who:null,h:_};We.push(N),De.push(N)}T.userData.seat=De[De.length-3],R.push(T)}let je=46,de=34;g(b,30,16,"#2563eb",je,.03,de),g(b,23.8,11,"#1d4ed8",je,.035,de),[[23.8,.1,0,-5.5],[23.8,.1,0,5.5],[23.8,.1,0,-4.1],[23.8,.1,0,4.1],[.1,11,-11.9,0],[.1,11,11.9,0],[.1,8.2,-6.4,0],[.1,8.2,6.4,0],[12.8,.1,0,0]].forEach(([l,p,_,T])=>g(b,l,p,"#f8fafc",je+_,.04,de+T)),y(b,.08,1,11.8,f("#f8fafc",{transparent:!0,opacity:.6}),je,0,de,{cast:!1});let _e=-58,Re=-6;g(b,52,62,"#86d16a",_e,.02,Re);let Je=new ze(new ir(7,28),f("#38bdf8",{roughness:.15,metalness:.1}));Je.rotation.x=-Math.PI/2,Je.position.set(_e-8,.05,Re-14),b.add(Je),g(b,18,14,"#fde68a",_e+10,.04,Re+16),y(b,.1,2.4,.1,"#f8fafc",_e+6,0,Re+16),y(b,.1,2.4,.1,"#f8fafc",_e+14,0,Re+16),y(b,8,.05,.02,"#f8fafc",_e+10,2.2,Re+16),y(b,3,2.4,3,"#f43f5e",_e+8,0,Re-2);let Oe=y(b,1,.1,4,"#facc15",_e+8,1.2,Re+1.6);Oe.rotation.x=.55,y(b,.15,2.6,.15,"#0ea5e9",_e-4,0,Re-1),y(b,.15,2.6,.15,"#0ea5e9",_e+1,0,Re-1),y(b,5.2,.15,.15,"#0ea5e9",_e-1.5,2.6,Re-1);let ht=[];[-3,0].forEach(l=>{let p=new wt;p.position.set(_e+l+.5,2.6,Re-1),y(p,.02,1.9,.02,"#94a3b8",-.25,-1.9,0),y(p,.02,1.9,.02,"#94a3b8",.25,-1.9,0),y(p,.6,.06,.3,"#f43f5e",0,-1.95,0),b.add(p),ht.push(p)});for(let l=0;l<26;l++){let p=l*2.4,_=14+l*37%10;te(_e+Math.cos(p)*_*1.3,Re+Math.sin(p)*_*1.5,.9+l%3*.2)}let et=[];[[_e-14,Re+4],[_e+2,Re-14],[_e-2,Re+12],[_e+14,Re-6]].forEach(([l,p],_)=>{y(b,2,.45,.6,"#92400e",l,0,p),et.push({x:l,z:p+.6,ry:Math.PI})}),g(b,3,40,"#e7e5e4",_e+4,.035,Re),g(b,30,3,"#e7e5e4",_e,.035,Re+6);let Tt=new os(.22,.38,4,8),G=new os(.07,.45,3,6),Te=new os(.09,.62,3,6),se=new wn(.26,.26,.36,6),he=new In(.2,12,10),Ce=new In(.055,8,6),Pe=new In(.028,6,5),Mt=[],ie=null,ut=["#f1c27d","#e0ac69","#c68642","#8d5524","#ffdbac"],yn=["#ef4444","#f59e0b","#10b981","#3b82f6","#8b5cf6","#ec4899","#f8fafc"],$t=[],wo={};ln.forEach((l,p)=>l.forEach(_=>wo[_.k]=p));let E=new wt;E.position.set(-62,0,0),E.visible=!1,b.add(E);{let l=new cn({color:"#dfe5ea",metalness:.55,roughness:.35,flatShading:!0}),p=new cn({color:"#243447",metalness:.85,roughness:.18,flatShading:!0}),_=new cn({color:"#f8fafc",metalness:.1,roughness:.5}),T=new cn({color:"#e3423b",roughness:.6}),I=new cn({color:"#38bdf8",metalness:.3,roughness:.15,transparent:!0,opacity:.85}),N=(Lt,Dt,fn,ui,$n)=>{let Xt=new ze(Lt,Dt);return Xt.position.set(fn,ui,$n),Xt.castShadow=!0,Xt.receiveShadow=!0,E.add(Xt),Xt};N(new wn(26,26,.3,48),I,0,.05,0),N(new wn(21,21,.5,48),f("#e7e5e4"),0,.2,0),N(new wn(3.2,9,8,10),l,0,4.5,0),N(new wn(19,3.2,9,14),p,0,12.5,0),N(new wn(19.6,19.6,.9,48),_,0,17.4,0),N(new wn(18,18,.35,48),_,0,17.9,0);let Y=N(new sr(19.6,.28,8,64),_,0,17.85,0);Y.rotation.x=Math.PI/2;let X=[[24,.5,22],[22,1.2,10],[14,2.6,2],[6,4.4,-3],[1,6.6,-1],[-2,8.4,3]].map(Lt=>new D(...Lt)),pe=new Wr(X,!1,"catmullrom",.5),O=60,le=1.6,Ne=[],Ae=[],ye=[],Ge=[];for(let Lt=0;Lt<=O;Lt++){let Dt=Lt/O,fn=pe.getPoint(Dt),ui=pe.getTangent(Dt),$n=new D(-ui.z,0,ui.x).normalize().multiplyScalar(le);if(Ne.push(fn.x-$n.x,fn.y,fn.z-$n.z,fn.x+$n.x,fn.y,fn.z+$n.z),ye.push(fn.clone().sub($n)),Ge.push(fn.clone().add($n)),Lt<O){let Xt=Lt*2;Ae.push(Xt,Xt+1,Xt+2,Xt+1,Xt+3,Xt+2)}}let $e=new tn;$e.setAttribute("position",new _t(Ne,3)),$e.setIndex(Ae),$e.computeVertexNormals();let Ot=new ze($e,new cn({color:"#e3423b",roughness:.6,side:xn}));Ot.receiveShadow=!0,E.add(Ot);for(let Lt of[ye,Ge]){let Dt=[],fn=[];Lt.forEach((Xt,qu)=>{if(Dt.push(Xt.x,Xt.y,Xt.z,Xt.x,Xt.y+.9,Xt.z),qu<Lt.length-1){let Cs=qu*2;fn.push(Cs,Cs+1,Cs+2,Cs+1,Cs+3,Cs+2)}});let ui=new tn;ui.setAttribute("position",new _t(Dt,3)),ui.setIndex(fn),ui.computeVertexNormals();let $n=new ze(ui,new cn({color:"#f8fafc",roughness:.5,side:xn}));$n.castShadow=!0,E.add($n)}for(let Lt of[[22,0,10],[14,0,2],[6,0,-3]]){let Dt=pe.getPoint(Lt[0]===22?.25:Lt[0]===14?.45:.62).y,fn=N(new wn(.5,.7,Dt,10),_,Lt[0],Dt/2,Lt[2])}N(new oi(5,3.2,.3),new cn({color:"#93c5fd",transparent:!0,opacity:.5,metalness:.6,roughness:.1}),-2,10,5.5);let nn=new ze(new Pn(14,3.5),new Mn({map:B("KRBC","",{bg:"#ffffff"})}));nn.position.set(0,17.9+.2,19.9),nn.rotation.x=-Math.PI/2.6,E.add(nn)}let W=new wt;b.add(W);let Q=[],ee=[],Fe=new ze(new In(.22,10,8),f("#f8fafc"));Fe.castShadow=!0,b.add(Fe);let me={x:47,z:0,vx:0,vz:0,last:null},Qe=[0,0],ke=[];for(let l=0;l<10;l++){let p=l<5?0:1,_=p?50+l%5%3*4:44-l%5%3*4,T=-7+l%5*3.5,I=Un({npc:!0,o:!0,f:0,x:_,z:T,speed:3.4,look:{shirt:p?"#f8fafc":"#eab308",pants:p?"#1d4ed8":"#111827",skin:ut[l%5],hair:"#1c1917"}});I.home={x:_,z:T},I.team=p,ke.push(I)}let St=Un({npc:!0,o:!0,f:0,x:je+9,z:de,speed:4,look:{shirt:"#f8fafc",pants:"#f8fafc",skin:ut[1]}}),vt=Un({npc:!0,o:!0,f:0,x:je-9,z:de,speed:4,look:{shirt:"#ef8b3b",pants:"#1f2937",skin:ut[3],hair:"#1c1917"}}),xt=!1,dt=[0,0];at(St,"#e3423b"),at(vt,"#3a8fd6");let He=new ze(new In(.09,8,6),f("#d9f99d",{emissive:"#a3e635",emissiveIntensity:.4}));b.add(He);let pt={t:0,dir:1,z0:de,z1:de},yt=[];for(let l=0;l<7;l++){let p=Un({npc:!0,o:!0,f:0,x:_e+(Math.random()-.5)*30,z:Re+(Math.random()-.5)*36,speed:1.1+Math.random()*.6,look:{shirt:yn[l%7],skin:ut[l%5],pants:l%2?"#1e3a8a":"#374151",hair:["#1c1917","#78350f","#facc15"][l%3]}});l>3&&p.m.g.scale.setScalar(.7),yt.push(p),p.wander=!0}{let l=We.filter(_=>_.scr&&!_.kaio&&!["ia","diretoria"].includes(_.room)),p=0;l.forEach((_,T)=>{if(T%3!==0||p>=22)return;p++;let I=Un({staff:!0,o:!1,f:_.f,x:_.x,z:_.z,speed:1.4,look:{shirt:yn[T%7],skin:ut[T%5],pants:["#1f2937","#334155","#1e3a8a"][T%3],hair:["#1c1917","#78350f","#facc15","#a8a29e"][T%4]}});I.seat=_,_.who=I,I.sit=!0,I.state="sit",I.timer=20+Math.random()*90,I.m.g.rotation.y=_.ry,I.home=_})}ie=Un({isPlayer:!0,nome:"Voc\xEA",o:!1,f:2,x:-14,z:-6,speed:2.6,look:{shirt:"#0f172a",pants:"#334155",skin:"#e0ac7e",hair:"#1c1917"}});{let l=We.find(p=>p.kaio);ie.x=l.x,ie.z=l.z,ie.seat=l,l.who=ie,ie.sit=!0,ie.state="sit",ie.timer=1e9,ie.m.g.rotation.y=l.ry}let Jt=document.getElementById("labels");q.forEach(l=>{let p=document.createElement("div");p.className="room",p.style.pointerEvents="auto",p.style.cursor="pointer",p.onclick=_=>{_.stopPropagation(),ym(l.k)},Jt.appendChild(p),l.el=p});let Nn=[["Quadra society",47,3,re-4],["Quadra de t\xEAnis",je,3,de-9],["Parque",_e,4,Re-24],["Beach play",_e+10,2,Re+16],["Estacionamento",F,2,j],["Entrada",0,3,18]].map(([l,p,_,T])=>{let I=document.createElement("div");return I.className="room out",I.textContent=l,Jt.appendChild(I),{el:I,pos:new D(p,_,T)}});ie.tag=document.createElement("div"),ie.tag.className="tag me",ie.tag.innerHTML="<i></i>Voc\xEA",Jt.appendChild(ie.tag);let Ft=new D,Vt=-1,hn=!1,mt={on:!1,t:0,p0:new D,p1:new D,t0:new D,t1:new D},So=l=>l.o?!0:Vt===l.f,xu=new La,bu=new xe,As=null;s.addEventListener("pointerdown",l=>{As={x:l.clientX,y:l.clientY,t:performance.now()}}),s.addEventListener("pointerup",l=>{if(!As)return;Math.hypot(l.clientX-As.x,l.clientY-As.y)<8&&performance.now()-As.t<450&&kp(l),As=null});let Fp=l=>{for(;l;){if(!l.visible)return!1;l=l.parent}return!0},Eo=[],Bp=new $r(.55,.75,32),zp=new ir(.14,16),Vp=document.getElementById("hint"),wu=document.getElementById("sheet"),Kt=document.getElementById("sc"),Ke=l=>String(l).replace(/[&<>"']/g,p=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[p]),uc={ok:"var(--ok)",wa:"var(--wa)",la:"var(--la)"},Gp={ok:"no prazo",wa:"chegando",la:"atrasada"};document.getElementById("sx").onclick=zt,Kt.addEventListener("click",l=>{let p=l.target.closest("[data-b]");if(!p)return;let _=i[t].bots.find(I=>I.id===p.dataset.b),T=_.tarefas[+p.dataset.i];T[3]||_m(_,T,p).then(I=>{if(!I)return;p.disabled=!0,p.textContent="Feito",p.closest(".task").querySelector(".d").style.background="var(--cy)";let N=$t.find(Y=>Y.id===_.id);if(N){N.jump=1;let Y=_.tarefas.filter(X=>!X[3]);_.st=Y.some(X=>X[1]==="la")?"la":Y.some(X=>X[1]==="wa")?"wa":"ok",N.st=_.st,N.tag.className="tag "+{ok:"",wa:"warn",la:"late"}[_.st]}fc()})});let pc=document.getElementById("toast"),Tu,Wp=()=>{let l=i[t].bots.flatMap(I=>I.tarefas),p=l.filter(I=>I[3]).length,_=l.filter(I=>I[1]==="la"),T=_.filter(I=>I[3]).length;return[["Confirmar 3 tarefas hoje",Math.min(p,3),3,50],["Zerar as atrasadas",T,_.length||1,80],["Ronda: conversar com 5 setores",Math.min(Ao.size,5),5,50],["Sentar na arquibancada",ie.seat&&ie.seat.room==="arquibancada"?1:0,1,0]]};document.querySelectorAll("#tabs button").forEach(l=>l.onclick=()=>{document.querySelectorAll("#tabs button").forEach(_=>_.classList.toggle("on",_===l));let p=l.dataset.t;if(p==="campus"&&(zt(),en(-1)),p==="tarefas"&&Ht&&Sc()){zt(),Fn.abrir();return}p==="tarefas"&&dn(`<h2>Tarefas</h2><div class="sub">${Ke(i[t].nome)} \xB7 toque em Confirmar quando estiver feito</div>`+i[t].bots.map(_=>dc(_).replace(/<div class="n">/g,`<div class="n"><small>${Ke(_.emo+" "+_.nome)}</small>`)).join("")+(Ht?"":'<div class="note">Dados de exemplo.</div>')),p==="missoes"&&dn('<h2>Miss\xF5es do dia</h2><div class="sub">Recompensa s\xF3 com trabalho confirmado</div>'+Wp().map(_=>`<div class="task"><div class="n">${Ke(_[0])}<small>${_[1]}/${_[2]} \xB7 +${_[3]} XP</small><div class="prog"><i style="width:${Math.round(_[1]/_[2]*100)}%"></i></div></div></div>`).join("")),p==="bots"&&(dn(`<h2>Equipe</h2><div class="sub">${Ke(i[t].nome)}</div>`+$t.map(_=>`<div class="bot" data-id="${_.id}"><div class="av" style="background:${_.cor}33">${Ke(_.emo)}</div><div class="n" style="flex:1"><b>${Ke(_.nome)}</b><small style="display:block;color:var(--mut)">${Ke(_.papel)}</small></div><span class="d" style="width:10px;height:10px;border-radius:50%;background:${uc[_.st]}"></span></div>`).join("")),Kt.querySelectorAll(".bot").forEach(_=>_.onclick=()=>Ci($t.find(T=>T.id===_.dataset.id))),Ht?(Kt.insertAdjacentHTML("beforeend",'<div class="row"><button class="btn" id="addA">Adicionar \xE0 equipe</button></div>'),document.getElementById("addA").onclick=vm):hm())}),document.querySelectorAll("#floors button").forEach(l=>l.onclick=()=>en(+l.dataset.f)),document.querySelectorAll("#offices button[data-o]").forEach(l=>l.onclick=()=>{l.dataset.o!==t&&(t=l.dataset.o,document.querySelectorAll("#offices button").forEach(p=>p.classList.toggle("on",p===l)),zt(),Se())});let $p=new Ia,To=0,jp=()=>$t.find(l=>l.tennis);addEventListener("resize",Ru),Ru(),(()=>{let l=new Date().getHours();return l>=18||l<6})()&&(c.background.set("#0b1630"),c.fog.color.set("#0b1630"),d.intensity=.5,d.color.set("#9db4ff"),c.children.find(l=>l.isHemisphereLight).intensity=.45,fe.forEach((l,p)=>{let _=new Ca("#ffe7b0",40,40);_.position.set(0,3.4,0),l.add(_)}),Xe.color.set("#ffd58a"),Xe.opacity=.3,Xe.emissive=new ct("#ffb347"),Xe.emissiveIntensity=.35);let Cu=[[],[],[]];for(let l=0;l<3;l++){let p=Cu[l];for(let _ of Nt[l]){let T=_.s<0?-1.5:1.5;_.open||p.push([_.x0,T,_.cx-.9,T],[_.cx+.9,T,_.x1,T]),_.x0>we+.1&&!(l===0&&_.k==="lobby")&&p.push([_.x0,_.zA,_.x0,_.zB])}p.push([we,K,Ze,K],[we,K,we,oe],[Ze,K,Ze,oe]),l===0?p.push([we,oe,-4,oe],[4,oe,Ze,oe],[-4,1.55,-1.2,1.55],[1.2,1.55,4,1.55]):p.push([we,oe,Ze,oe]),p.push([-3,K,-3,-1.5],[3,K,3,-1.5],[-3,-1.5,3,-1.5])}let Kp=(l,p)=>l>we&&l<Ze&&p>K&&p<oe,On={x:0,y:0,on:!1},Wi=document.getElementById("joy"),Iu=Wi.querySelector("i"),mc=document.getElementById("joyT");mc.onclick=()=>{let l=document.getElementById("joy").style.display==="none";Du(l),l||(On.on=!1,On.x=On.y=0)};let Uu="1";try{Uu=localStorage.getItem("campus.joy")||"1"}catch{}Du(Uu!=="0"),Wi.addEventListener("pointerdown",l=>{On.on=!0,Wi.setPointerCapture(l.pointerId),Lu(l),xr(),hn||br()}),Wi.addEventListener("pointermove",l=>{On.on&&Lu(l)});let Nu=()=>{On.on=!1,On.x=On.y=0,Iu.style.transform=""};Wi.addEventListener("pointerup",Nu),Wi.addEventListener("pointercancel",Nu);let ei={};addEventListener("keydown",l=>{ei[l.key.toLowerCase()]=!0}),addEventListener("keyup",l=>{ei[l.key.toLowerCase()]=!1});let gc=new D;document.getElementById("fol").onclick=()=>{hn?(hn=!1,document.getElementById("fol").classList.remove("on")):br()};let _c=document.getElementById("act"),vc=null,em=0,Ao=new Set,Ou=!1,yc=(l,p,_,T)=>Math.hypot(l.x-p,l.z-_)<T;_c.onclick=()=>{vc&&vc.fn(),Fu()};let am={la:["T\xF4 atrasado nisso, me d\xE1 uma for\xE7a?","Isso aqui venceu, preciso da sua decis\xE3o."],wa:["T\xE1 chegando o prazo, j\xE1 t\xF4 em cima.","Faltam poucos dias, vou fechar."],ok:["Tudo em dia por aqui!","Sem pend\xEAncia, chefe."]},cm=Ci;Ci=function(l,p){if(cm(l),Ht&&!l.pessoa&&xm(l),p&&!Ht){let _=am[l.st];Kt.querySelector(".sub").insertAdjacentHTML("afterend",`<div class="say">\u201C${Ke(_[Math.floor(Math.random()*_.length)])}\u201D</div>`)}};let ti=[],Bu=()=>"jarvis.campus.pessoas."+t,Ro=()=>{try{return JSON.parse(localStorage.getItem(Bu())||"[]")}catch{return[]}},bc=l=>{try{localStorage.setItem(Bu(),JSON.stringify(l))}catch{}},lm=()=>[...new Set(We.filter(l=>l.scr&&!l.kaio).map(l=>l.room))],zu="https://qydpjcudcnirhybwlnhs.supabase.co",Hu="sb_publishable_41C_vG_CaaYvwiNhyGb88A_yQgSwqC1",It=null,Ht=!1,Vu=null,wc=[];try{It=Cp(zu,Hu,{auth:{persistSession:!0,storageKey:"jarvis.sb",autoRefreshToken:!0}})}catch{It=null}let Fn=null,wr=document.getElementById("mode"),dm={atrasado:"la",chegando:"wa",no_prazo:"ok"},fm={gestao:"coord",comercial:"marketing",dinheiro:"financeiro",manutencao:"operacoes",central:"ia",pessoal:"coord","smash-point":"tenis"},Po=l=>{let p=0;for(let _ of String(l))p=p*31+_.charCodeAt(0)|0;return Math.abs(p)};async function Gu(){let[l,p,_,T,I,N,Y]=await Promise.all([It.from("escritorios").select("id,nome,emoji,cor,tipo,ordem").order("ordem"),It.from("bots").select("id,nome,emoji,sala,tipo,cor,missao,modelo_slug,escritorio_id,area_id,visual").eq("ativo",!0),It.from("itens_situacao").select("id,bot_id,titulo,prazo,xp,situacao,status,escritorio_id").eq("ativo",!0).in("situacao",["atrasado","chegando","no_prazo"]),It.from("respostas").select("item_id,resposta,extra,criado_em").order("criado_em",{ascending:!1}).limit(600),It.from("xp_eventos").select("pontos"),It.from("agente_modelos").select("slug,nome,emoji,divisao").order("nome"),It.from("pendencia_marcas").select("item_id")]);for(let O of[l,p,_,I])if(O.error)throw O.error;let X=new Set((Y&&Y.data||[]).map(O=>O.item_id));_.data=_.data.filter(O=>!X.has(O.id)),wc=N.data||[];let pe={};(T&&T.data||[]).forEach(O=>{pe[O.item_id]||(pe[O.item_id]=O.resposta==="texto"||!O.resposta?O.extra||"":O.resposta)});for(let O of Object.keys(i))delete i[O];for(let O of l.data){let le=/pessoal/i.test(O.nome)||O.tipo==="pessoal"?"pessoal":"escola";e[O.id]=e[le];let Ne={},Ae=[];for(let ye of p.data.filter(Ge=>Ge.escritorio_id===O.id)){let Ge=ye.sala||fm[ye.area_id]||"foco",$e=ye.nome+"|"+Ge,Ot=_.data.filter(Dt=>Dt.bot_id===ye.id&&Dt.status!=="fechado").map(Dt=>[Dt.titulo||"Sem t\xEDtulo",dm[Dt.situacao]||"ok",Dt.xp||10,!1,Dt.id,Dt.prazo,Dt.status==="respondido"?String(pe[Dt.id]||"respondida").slice(0,60):""]);if(Ne[$e]){Ne[$e].tarefas.push(...Ot),Ne[$e].ids.push(ye.id);continue}let nn=wc.find(Dt=>Dt.slug===ye.modelo_slug),Lt={id:ye.id,ids:[ye.id],nome:ye.nome,emo:ye.emoji||(ye.tipo==="pessoa"?"\u{1F464}":"\u{1F916}"),cor:ye.cor||M[Po(ye.id)%6],sala:Ge,tipo:ye.tipo||"bot",papel:ye.missao||(nn?nn.nome:ye.tipo==="pessoa"?"Equipe":"Agente"),tarefas:Ot,criado:ye.id.startsWith("app-"),visual:ye.visual||{}};Ne[$e]=Lt,Ae.push(Lt)}Ae.forEach(ye=>{ye.tarefas.sort((Ge,$e)=>({la:0,wa:1,ok:2})[Ge[1]]-{la:0,wa:1,ok:2}[$e[1]]),ye.st=ye.tarefas.some(Ge=>Ge[1]==="la")?"la":ye.tarefas.some(Ge=>Ge[1]==="wa")?"wa":"ok"}),i[O.id]={nome:O.nome,placa:le==="pessoal"?"KRBC":(le==="escola"&&!/^escola/i.test(O.nome)?"ESCOLA ":"")+O.nome.toUpperCase(),kind:le,bots:Ae}}try{Q=(await It.from("campus_estruturas").select("*").order("criado_em")).data||[]}catch{Q=[]}n=(I.data||[]).reduce((O,le)=>O+(le.pontos||0),0),i[t]||(t=Object.keys(i).find(O=>i[O].kind==="escola")||Object.keys(i)[0])}async function Sr(){try{await Ec(Gu(),9e3),Ht=!0,Wu(),Se(),Rs(),wr.style.display="none",Sc()?.atualizar();let l=document.getElementById("mdTop");l&&(l.hidden=!1,l.onclick=T=>{T.stopPropagation(),zt(),Fn.abrir()});let p=document.getElementById("rel");p&&(p.style.cursor="pointer",p.onclick=()=>{zt(),Fn.abrir()});let _=document.querySelector("#tabs [data-t=tarefas]");_&&!_.dataset.md&&(_.dataset.md=1,_.lastChild.textContent="Meu dia",_.insertAdjacentHTML("beforeend",' <b id="mdN" style="font-size:10px"></b>'))}catch{Ht=!1,Co("N\xE3o consegui ler o banco agora. Mostrando exemplo.",{t:"Tentar de novo",fn:Sr})}}async function mm(){if(!It){Co("Modo demonstra\xE7\xE3o");return}let l=null;try{l=(await Ec(It.auth.getSession(),4e3)).data.session}catch{l=null}if(l)return Vu=l,Sr();try{let p=await Ec(fetch(zu+"/auth/v1/health",{headers:{apikey:Hu}}),4e3);if(!p.ok&&p.status!==401)throw 0;Co("Modo demonstra\xE7\xE3o",{t:"Entrar",fn:gm})}catch{Co("Modo demonstra\xE7\xE3o \xB7 os dados reais abrem no app do Jarvis")}}async function _m(l,p,_){if(!Ht||!p[4])return p[3]=!0,Eu(p[2]),!0;_.disabled=!0,_.textContent="Salvando\u2026";let T=await It.rpc("campus_confirmar_item",{p_item:p[4],p_obs:"confirmado no campus"});if(T.error)return _.disabled=!1,_.textContent="Confirmar",Pt("N\xE3o salvou"),!1;p[3]=!0;let I=Math.floor(n/100)+1,N=Math.max(0,(T.data.xp_total||n)-n);n=T.data.xp_total??n,Rs();let Y=Math.floor(n/100)+1;return Pt(Y>I?"N\xEDvel "+Y+"!":N?"+"+N+" XP":"Confirmado"),!0}let Tc=null,Ac=null;async function xm(l){clearInterval(Ac);let p=Kt.querySelector(".say")||Kt.querySelector(".sub"),_=l.tipo==="pessoa";p.insertAdjacentHTML("afterend",`<div class="sub" style="margin:6px 0 6px">${_?"Recados para "+Ke(l.nome)+" \xB7 ela l\xEA quando entrar no Jarvis":"Conversa com "+Ke(l.nome)}</div><div id="lc" class="lc"></div>
   <form id="lcf" class="lcf" style="margin-bottom:14px"><label style="flex:1;display:flex"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Mensagem</span><input id="lci" maxlength="4000" autocomplete="off" placeholder="${_?"Deixe um recado para ":"Escreva para "}${Ke(l.nome)}"></label><button class="btn" type="submit">Enviar</button></form>`);let T=document.getElementById("lc"),I=async()=>{if(!document.getElementById("lc")){clearInterval(Ac);return}let N=document.getElementById("lc"),Y=await It.from("conversa_mensagens").select("autor,texto,status,criado_em").is("sala",null).in("bot_id",l.ids||[l.id]).order("criado_em",{ascending:!1}).limit(6);if(Y.error)return;let X=Y.data.reverse().filter(le=>!(_&&le.autor==="bot")),pe=X[X.length-1],O=!_&&pe&&pe.autor==="kaio"&&["pendente","lendo"].includes(pe.status);T.innerHTML=X.map(le=>`<div class="lb ${le.autor==="kaio"?"me":""}">${Ke(le.texto)}</div>`).join("")+(O?`<div class="lb w">${pe.status==="lendo"?Ke(l.nome)+" est\xE1 lendo\u2026":Date.now()-new Date(pe.criado_em)>18e4?"Entregue. Ainda sem resposta: o OpenBot responde quando o computador est\xE1 ligado.":"Entregue. Aguardando "+Ke(l.nome)+"\u2026"}</div>`:"")||(_?'<div class="note">Nenhum recado ainda.</div>':'<div class="note">Mande a primeira mensagem.</div>')};await I(),T.scrollTop=T.scrollHeight,Ac=setInterval(()=>I().then(()=>{T.scrollTop=T.scrollHeight}),4e3),document.getElementById("lcf").onsubmit=async N=>{N.preventDefault();let Y=document.getElementById("lci"),X=Y.value.trim();if(!X)return;Y.value="";let pe=(await It.auth.getUser()).data.user;if((await It.from("conversa_mensagens").insert({user_id:pe.id,bot_id:l.id,autor:"kaio",texto:X})).error){Pt("N\xE3o enviou"),Y.value=X;return}I()}}async function bm(l){if(!Ht)return;if((await It.from("bots").update({ativo:!1}).in("id",l.ids||[l.id])).error){Pt("N\xE3o removeu");return}zt(),Pt(l.nome+" saiu da equipe"),Sr()}Se(),Rs(),setTimeout(xr,7e3),mm(),/\/campus\//.test(location.pathname)&&(document.getElementById("sair").hidden=!1);let Mm=f("#38bdf8",{emissive:"#0ea5e9",emissiveIntensity:.9}),wm=f("#1f2937");$u();let Xu=document.getElementById("load");Xu.style.opacity=0,setTimeout(()=>Xu.remove(),700)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
