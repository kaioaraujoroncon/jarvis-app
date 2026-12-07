(()=>{var Pm=Object.create;var ko=Object.defineProperty;var Im=Object.getOwnPropertyDescriptor;var Lm=Object.getOwnPropertyNames;var Dm=Object.getPrototypeOf,Um=Object.prototype.hasOwnProperty;var Nm=(i,e)=>()=>(i&&(e=i(i=0)),e);var ri=(i,e)=>()=>(e||i((e={exports:{}}).exports,e),e.exports),Om=(i,e)=>{for(var t in e)ko(i,t,{get:e[t],enumerable:!0})},Ku=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Lm(e))!Um.call(i,s)&&s!==t&&ko(i,s,{get:()=>e[s],enumerable:!(n=Im(e,s))||n.enumerable});return i};var Qu=(i,e,t)=>(t=i!=null?Pm(Dm(i)):{},Ku(e||!i||!i.__esModule?ko(t,"default",{value:i,enumerable:!0}):t,i)),km=i=>Ku(ko({},"__esModule",{value:!0}),i);var xs={};Om(xs,{Headers:()=>Yh,Request:()=>ib,Response:()=>sb,default:()=>jh,fetch:()=>nb});var tb,mr,nb,jh,Yh,ib,sb,Xi=Nm(()=>{"use strict";tb=function(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("unable to locate global object")},mr=tb(),nb=mr.fetch,jh=mr.fetch.bind(mr),Yh=mr.Headers,ib=mr.Request,sb=mr.Response});var Df=ri(Jh=>{"use strict";Object.defineProperty(Jh,"__esModule",{value:!0});var Zh=class extends Error{constructor(e){super(e.message),this.name="PostgrestError",this.details=e.details,this.hint=e.hint,this.code=e.code}};Jh.default=Zh});var Qh=ri(so=>{"use strict";var Uf=so&&so.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(so,"__esModule",{value:!0});var ob=Uf((Xi(),km(xs))),ab=Uf(Df()),Kh=class{constructor(e){this.shouldThrowOnError=!1,this.method=e.method,this.url=e.url,this.headers=e.headers,this.schema=e.schema,this.body=e.body,this.shouldThrowOnError=e.shouldThrowOnError,this.signal=e.signal,this.isMaybeSingle=e.isMaybeSingle,e.fetch?this.fetch=e.fetch:typeof fetch>"u"?this.fetch=ob.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=Object.assign({},this.headers),this.headers[e]=t,this}then(e,t){this.schema===void 0||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),this.method!=="GET"&&this.method!=="HEAD"&&(this.headers["Content-Type"]="application/json");let n=this.fetch,s=n(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then(async r=>{var o,a,c;let h=null,u=null,d=null,m=r.status,p=r.statusText;if(r.ok){if(this.method!=="HEAD"){let g=await r.text();g===""||(this.headers.Accept==="text/csv"||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?u=g:u=JSON.parse(g))}let y=(o=this.headers.Prefer)===null||o===void 0?void 0:o.match(/count=(exact|planned|estimated)/),v=(a=r.headers.get("content-range"))===null||a===void 0?void 0:a.split("/");y&&v&&v.length>1&&(d=parseInt(v[1])),this.isMaybeSingle&&this.method==="GET"&&Array.isArray(u)&&(u.length>1?(h={code:"PGRST116",details:`Results contain ${u.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},u=null,d=null,m=406,p="Not Acceptable"):u.length===1?u=u[0]:u=null)}else{let y=await r.text();try{h=JSON.parse(y),Array.isArray(h)&&r.status===404&&(u=[],h=null,m=200,p="OK")}catch{r.status===404&&y===""?(m=204,p="No Content"):h={message:y}}if(h&&this.isMaybeSingle&&(!((c=h?.details)===null||c===void 0)&&c.includes("0 rows"))&&(h=null,m=200,p="OK"),h&&this.shouldThrowOnError)throw new ab.default(h)}return{error:h,data:u,count:d,status:m,statusText:p}});return this.shouldThrowOnError||(s=s.catch(r=>{var o,a,c;return{error:{message:`${(o=r?.name)!==null&&o!==void 0?o:"FetchError"}: ${r?.message}`,details:`${(a=r?.stack)!==null&&a!==void 0?a:""}`,hint:"",code:`${(c=r?.code)!==null&&c!==void 0?c:""}`},data:null,count:null,status:0,statusText:""}})),s.then(e,t)}};so.default=Kh});var tu=ri(ro=>{"use strict";var cb=ro&&ro.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(ro,"__esModule",{value:!0});var lb=cb(Qh()),eu=class extends lb.default{select(e){let t=!1,n=(e??"*").split("").map(s=>/\s/.test(s)&&!t?"":(s==='"'&&(t=!t),s)).join("");return this.url.searchParams.set("select",n),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(e,{ascending:t=!0,nullsFirst:n,foreignTable:s,referencedTable:r=s}={}){let o=r?`${r}.order`:"order",a=this.url.searchParams.get(o);return this.url.searchParams.set(o,`${a?`${a},`:""}${e}.${t?"asc":"desc"}${n===void 0?"":n?".nullsfirst":".nullslast"}`),this}limit(e,{foreignTable:t,referencedTable:n=t}={}){let s=typeof n>"u"?"limit":`${n}.limit`;return this.url.searchParams.set(s,`${e}`),this}range(e,t,{foreignTable:n,referencedTable:s=n}={}){let r=typeof s>"u"?"offset":`${s}.offset`,o=typeof s>"u"?"limit":`${s}.limit`;return this.url.searchParams.set(r,`${e}`),this.url.searchParams.set(o,`${t-e+1}`),this}abortSignal(e){return this.signal=e,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return this.method==="GET"?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:e=!1,verbose:t=!1,settings:n=!1,buffers:s=!1,wal:r=!1,format:o="text"}={}){var a;let c=[e?"analyze":null,t?"verbose":null,n?"settings":null,s?"buffers":null,r?"wal":null].filter(Boolean).join("|"),h=(a=this.headers.Accept)!==null&&a!==void 0?a:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${o}; for="${h}"; options=${c};`,o==="json"?this:this}rollback(){var e;return((e=this.headers.Prefer)!==null&&e!==void 0?e:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}};ro.default=eu});var qa=ri(oo=>{"use strict";var hb=oo&&oo.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(oo,"__esModule",{value:!0});var ub=hb(tu()),nu=class extends ub.default{eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){return this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParams.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),this}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeAllOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(",")}}`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${t.join(",")}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilike.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(all).{${t.join(",")}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.append(e,`ilike(any).{${t.join(",")}}`),this}is(e,t){return this.url.searchParams.append(e,`is.${t}`),this}in(e,t){let n=Array.from(new Set(t)).map(s=>typeof s=="string"&&new RegExp("[,()]").test(s)?`"${s}"`:`${s}`).join(",");return this.url.searchParams.append(e,`in.(${n})`),this}contains(e,t){return typeof t=="string"?this.url.searchParams.append(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join(",")}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}containedBy(e,t){return typeof t=="string"?this.url.searchParams.append(e,`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(",")}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}rangeGt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t){return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.url.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.url.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return typeof t=="string"?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.append(e,`ov.{${t.join(",")}}`),this}textSearch(e,t,{config:n,type:s}={}){let r="";s==="plain"?r="pl":s==="phrase"?r="ph":s==="websearch"&&(r="w");let o=n===void 0?"":`(${n})`;return this.url.searchParams.append(e,`${r}fts${o}.${t}`),this}match(e){return Object.entries(e).forEach(([t,n])=>{this.url.searchParams.append(t,`eq.${n}`)}),this}not(e,t,n){return this.url.searchParams.append(e,`not.${t}.${n}`),this}or(e,{foreignTable:t,referencedTable:n=t}={}){let s=n?`${n}.or`:"or";return this.url.searchParams.append(s,`(${e})`),this}filter(e,t,n){return this.url.searchParams.append(e,`${t}.${n}`),this}};oo.default=nu});var su=ri(co=>{"use strict";var db=co&&co.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(co,"__esModule",{value:!0});var ao=db(qa()),iu=class{constructor(e,{headers:t={},schema:n,fetch:s}){this.url=e,this.headers=t,this.schema=n,this.fetch=s}select(e,{head:t=!1,count:n}={}){let s=t?"HEAD":"GET",r=!1,o=(e??"*").split("").map(a=>/\s/.test(a)&&!r?"":(a==='"'&&(r=!r),a)).join("");return this.url.searchParams.set("select",o),n&&(this.headers.Prefer=`count=${n}`),new ao.default({method:s,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(e,{count:t,defaultToNull:n=!0}={}){let s="POST",r=[];if(this.headers.Prefer&&r.push(this.headers.Prefer),t&&r.push(`count=${t}`),n||r.push("missing=default"),this.headers.Prefer=r.join(","),Array.isArray(e)){let o=e.reduce((a,c)=>a.concat(Object.keys(c)),[]);if(o.length>0){let a=[...new Set(o)].map(c=>`"${c}"`);this.url.searchParams.set("columns",a.join(","))}}return new ao.default({method:s,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}upsert(e,{onConflict:t,ignoreDuplicates:n=!1,count:s,defaultToNull:r=!0}={}){let o="POST",a=[`resolution=${n?"ignore":"merge"}-duplicates`];if(t!==void 0&&this.url.searchParams.set("on_conflict",t),this.headers.Prefer&&a.push(this.headers.Prefer),s&&a.push(`count=${s}`),r||a.push("missing=default"),this.headers.Prefer=a.join(","),Array.isArray(e)){let c=e.reduce((h,u)=>h.concat(Object.keys(u)),[]);if(c.length>0){let h=[...new Set(c)].map(u=>`"${u}"`);this.url.searchParams.set("columns",h.join(","))}}return new ao.default({method:o,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}update(e,{count:t}={}){let n="PATCH",s=[];return this.headers.Prefer&&s.push(this.headers.Prefer),t&&s.push(`count=${t}`),this.headers.Prefer=s.join(","),new ao.default({method:n,url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}delete({count:e}={}){let t="DELETE",n=[];return e&&n.push(`count=${e}`),this.headers.Prefer&&n.unshift(this.headers.Prefer),this.headers.Prefer=n.join(","),new ao.default({method:t,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}};co.default=iu});var Nf=ri(ja=>{"use strict";Object.defineProperty(ja,"__esModule",{value:!0});ja.version=void 0;ja.version="0.0.0-automated"});var Of=ri(Ya=>{"use strict";Object.defineProperty(Ya,"__esModule",{value:!0});Ya.DEFAULT_HEADERS=void 0;var fb=Nf();Ya.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${fb.version}`}});var Ff=ri(lo=>{"use strict";var kf=lo&&lo.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(lo,"__esModule",{value:!0});var pb=kf(su()),mb=kf(qa()),gb=Of(),ru=class i{constructor(e,{headers:t={},schema:n,fetch:s}={}){this.url=e,this.headers=Object.assign(Object.assign({},gb.DEFAULT_HEADERS),t),this.schemaName=n,this.fetch=s}from(e){let t=new URL(`${this.url}/${e}`);return new pb.default(t,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(e){return new i(this.url,{headers:this.headers,schema:e,fetch:this.fetch})}rpc(e,t={},{head:n=!1,get:s=!1,count:r}={}){let o,a=new URL(`${this.url}/rpc/${e}`),c;n||s?(o=n?"HEAD":"GET",Object.entries(t).filter(([u,d])=>d!==void 0).map(([u,d])=>[u,Array.isArray(d)?`{${d.join(",")}}`:`${d}`]).forEach(([u,d])=>{a.searchParams.append(u,d)})):(o="POST",c=t);let h=Object.assign({},this.headers);return r&&(h.Prefer=`count=${r}`),new mb.default({method:o,url:a,headers:h,schema:this.schemaName,body:c,fetch:this.fetch,allowEmpty:!1})}};lo.default=ru});var Wf=ri(xn=>{"use strict";var ho=xn&&xn.__importDefault||function(i){return i&&i.__esModule?i:{default:i}};Object.defineProperty(xn,"__esModule",{value:!0});xn.PostgrestBuilder=xn.PostgrestTransformBuilder=xn.PostgrestFilterBuilder=xn.PostgrestQueryBuilder=xn.PostgrestClient=void 0;var Bf=ho(Ff());xn.PostgrestClient=Bf.default;var zf=ho(su());xn.PostgrestQueryBuilder=zf.default;var Hf=ho(qa());xn.PostgrestFilterBuilder=Hf.default;var Vf=ho(tu());xn.PostgrestTransformBuilder=Vf.default;var Gf=ho(Qh());xn.PostgrestBuilder=Gf.default;xn.default={PostgrestClient:Bf.default,PostgrestQueryBuilder:zf.default,PostgrestFilterBuilder:Hf.default,PostgrestTransformBuilder:Vf.default,PostgrestBuilder:Gf.default}});var Qf=ri((YM,Kf)=>{"use strict";Kf.exports=function(){throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")}});var Nh="170",_s={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Fm=0,ed=1,Bm=2;var Ba=1,zm=2,bi=3,Wi=0,En=1,Sn=2,Vi=0,Qs=1,td=2,nd=3,id=4,Hm=5,os=100,Vm=101,Gm=102,Wm=103,$m=104,Xm=200,qm=201,jm=202,Ym=203,dl=204,fl=205,Zm=206,Jm=207,Km=208,Qm=209,eg=210,tg=211,ng=212,ig=213,sg=214,pl=0,ml=1,gl=2,ir=3,_l=4,vl=5,yl=6,xl=7,hf=0,rg=1,og=2,Gi=0,ag=1,cg=2,lg=3,Oh=4,hg=5,ug=6,dg=7;var uf=300,sr=301,rr=302,bl=303,Ml=304,za=306,wl=1e3,ls=1001,Sl=1002,Qn=1003,fg=1004;var Fo=1005;var ai=1006,Dc=1007;var hs=1008;var Ei=1009,df=1010,ff=1011,Gr=1012,kh=1013,us=1014,Mi=1015,to=1016,Fh=1017,Bh=1018,or=1020,pf=35902,mf=1021,gf=1022,Kn=1023,_f=1024,vf=1025,er=1026,ar=1027,yf=1028,zh=1029,xf=1030,Hh=1031;var Vh=1033,aa=33776,ca=33777,la=33778,ha=33779,El=35840,Tl=35841,Al=35842,Rl=35843,Cl=36196,Pl=37492,Il=37496,Ll=37808,Dl=37809,Ul=37810,Nl=37811,Ol=37812,kl=37813,Fl=37814,Bl=37815,zl=37816,Hl=37817,Vl=37818,Gl=37819,Wl=37820,$l=37821,ua=36492,Xl=36494,ql=36495,bf=36283,jl=36284,Yl=36285,Zl=36286;var da=2300,Jl=2301,Uc=2302,sd=2400,rd=2401,od=2402;var pg=3200,mg=3201;var Mf=0,gg=1,Hi="",hn="srgb",dr="srgb-linear",Ha="linear",Tt="srgb";var ks=7680;var ad=519,_g=512,vg=513,yg=514,wf=515,xg=516,bg=517,Mg=518,wg=519,cd=35044;var ld="300 es",wi=2e3,fa=2001,Ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hd=1234567,Fr=Math.PI/180,Wr=180/Math.PI;function fr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function jt(i,e,t){return Math.max(e,Math.min(t,i))}function Gh(i,e){return(i%e+e)%e}function Sg(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Eg(i,e,t){return i!==e?(t-i)/(e-i):0}function Br(i,e,t){return(1-t)*i+t*e}function Tg(i,e,t,n){return Br(i,e,1-Math.exp(-t*n))}function Ag(i,e=1){return e-Math.abs(Gh(i,e*2)-e)}function Rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ig(i,e){return i+Math.random()*(e-i)}function Lg(i){return i*(.5-Math.random())}function Dg(i){i!==void 0&&(hd=i);let e=hd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ug(i){return i*Fr}function Ng(i){return i*Wr}function Og(i){return(i&i-1)===0&&i!==0}function kg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Fg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bg(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),h=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),m=o((e-n)/2),p=r((n-e)/2),x=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*m,a*h);break;case"YZY":i.set(c*m,a*u,c*d,a*h);break;case"ZXZ":i.set(c*d,c*m,a*u,a*h);break;case"XZX":i.set(a*u,c*x,c*p,a*h);break;case"YXY":i.set(c*p,a*u,c*x,a*h);break;case"ZYZ":i.set(c*x,c*p,a*u,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Js(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function mn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ys={DEG2RAD:Fr,RAD2DEG:Wr,generateUUID:fr,clamp:jt,euclideanModulo:Gh,mapLinear:Sg,inverseLerp:Eg,lerp:Br,damp:Tg,pingpong:Ag,smoothstep:Rg,smootherstep:Cg,randInt:Pg,randFloat:Ig,randFloatSpread:Lg,seededRandom:Dg,degToRad:Ug,radToDeg:Ng,isPowerOfTwo:Og,ceilPowerOfTwo:kg,floorPowerOfTwo:Fg,setQuaternionFromProperEuler:Bg,normalize:mn,denormalize:Js},we=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ot=class i{constructor(e,t,n,s,r,o,a,c,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h)}set(e,t,n,s,r,o,a,c,h){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],u=n[4],d=n[7],m=n[2],p=n[5],x=n[8],y=s[0],v=s[3],g=s[6],A=s[1],R=s[4],M=s[7],H=s[2],L=s[5],O=s[8];return r[0]=o*y+a*A+c*H,r[3]=o*v+a*R+c*L,r[6]=o*g+a*M+c*O,r[1]=h*y+u*A+d*H,r[4]=h*v+u*R+d*L,r[7]=h*g+u*M+d*O,r[2]=m*y+p*A+x*H,r[5]=m*v+p*R+x*L,r[8]=m*g+p*M+x*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8];return t*o*u-t*a*h-n*r*u+n*a*c+s*r*h-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=u*o-a*h,m=a*c-u*r,p=h*r-o*c,x=t*d+n*m+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=d*y,e[1]=(s*h-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=m*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=p*y,e[7]=(n*c-h*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new ot;function Sf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zg(){let i=pa("canvas");return i.style.display="block",i}var ud={};function Or(i){i in ud||(ud[i]=!0,console.warn(i))}function Hg(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Vg(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gg(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var gt={enabled:!0,workingColorSpace:dr,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Tt&&(i.r=Si(i.r),i.g=Si(i.g),i.b=Si(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Tt&&(i.r=tr(i.r),i.g=tr(i.g),i.b=tr(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hi?Ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var dd=[.64,.33,.3,.6,.15,.06],fd=[.2126,.7152,.0722],pd=[.3127,.329],md=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);gt.define({[dr]:{primaries:dd,whitePoint:pd,transfer:Ha,toXYZ:md,fromXYZ:gd,luminanceCoefficients:fd,workingColorSpaceConfig:{unpackColorSpace:hn},outputColorSpaceConfig:{drawingBufferColorSpace:hn}},[hn]:{primaries:dd,whitePoint:pd,transfer:Tt,toXYZ:md,fromXYZ:gd,luminanceCoefficients:fd,outputColorSpaceConfig:{drawingBufferColorSpace:hn}}});var Fs,Kl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fs===void 0&&(Fs=pa("canvas")),Fs.width=e.width,Fs.height=e.height;let n=Fs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=pa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wg=0,ma=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=fr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Oc(s[o].image)):r.push(Oc(s[o]))}else r=Oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $g=0,_n=class i extends Ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ls,s=ls,r=ai,o=hs,a=Kn,c=Ei,h=i.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=fr(),this.name="",this.source=new ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new we(0,0),this.repeat=new we(1,1),this.center=new we(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wl:e.x=e.x-Math.floor(e.x);break;case ls:e.x=e.x<0?0:1;break;case Sl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wl:e.y=e.y-Math.floor(e.y);break;case ls:e.y=e.y<0?0:1;break;case Sl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=uf;_n.DEFAULT_ANISOTROPY=1;var At=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,h=c[0],u=c[4],d=c[8],m=c[1],p=c[5],x=c[9],y=c[2],v=c[6],g=c[10];if(Math.abs(u-m)<.01&&Math.abs(d-y)<.01&&Math.abs(x-v)<.01){if(Math.abs(u+m)<.1&&Math.abs(d+y)<.1&&Math.abs(x+v)<.1&&Math.abs(h+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let R=(h+1)/2,M=(p+1)/2,H=(g+1)/2,L=(u+m)/4,O=(d+y)/4,z=(x+v)/4;return R>M&&R>H?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=L/n,r=O/n):M>H?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=z/s):H<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(H),n=O/r,s=z/r),this.set(n,s,r,t),this}let A=Math.sqrt((v-x)*(v-x)+(d-y)*(d-y)+(m-u)*(m-u));return Math.abs(A)<.001&&(A=1),this.x=(v-x)/A,this.y=(d-y)/A,this.z=(m-u)/A,this.w=Math.acos((h+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ql=class extends Ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ma(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends Ql{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var eh=class extends _n{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],h=n[s+1],u=n[s+2],d=n[s+3],m=r[o+0],p=r[o+1],x=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=m,e[t+1]=p,e[t+2]=x,e[t+3]=y;return}if(d!==y||c!==m||h!==p||u!==x){let v=1-a,g=c*m+h*p+u*x+d*y,A=g>=0?1:-1,R=1-g*g;if(R>Number.EPSILON){let H=Math.sqrt(R),L=Math.atan2(H,g*A);v=Math.sin(v*L)/H,a=Math.sin(a*L)/H}let M=a*A;if(c=c*v+m*M,h=h*v+p*M,u=u*v+x*M,d=d*v+y*M,v===1-a){let H=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=H,h*=H,u*=H,d*=H}}e[t]=c,e[t+1]=h,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o],m=r[o+1],p=r[o+2],x=r[o+3];return e[t]=a*x+u*d+c*p-h*m,e[t+1]=c*x+u*m+h*d-a*p,e[t+2]=h*x+u*p+a*m-c*d,e[t+3]=u*x-a*d-c*m-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),u=a(s/2),d=a(r/2),m=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=m*u*d+h*p*x,this._y=h*p*d-m*u*x,this._z=h*u*x+m*p*d,this._w=h*u*d-m*p*x;break;case"YXZ":this._x=m*u*d+h*p*x,this._y=h*p*d-m*u*x,this._z=h*u*x-m*p*d,this._w=h*u*d+m*p*x;break;case"ZXY":this._x=m*u*d-h*p*x,this._y=h*p*d+m*u*x,this._z=h*u*x+m*p*d,this._w=h*u*d-m*p*x;break;case"ZYX":this._x=m*u*d-h*p*x,this._y=h*p*d+m*u*x,this._z=h*u*x-m*p*d,this._w=h*u*d+m*p*x;break;case"YZX":this._x=m*u*d+h*p*x,this._y=h*p*d+m*u*x,this._z=h*u*x-m*p*d,this._w=h*u*d-m*p*x;break;case"XZY":this._x=m*u*d-h*p*x,this._y=h*p*d-m*u*x,this._z=h*u*x+m*p*d,this._w=h*u*d+m*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],u=t[6],d=t[10],m=n+a+d;if(m>0){let p=.5/Math.sqrt(m+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>d){let p=2*Math.sqrt(1+n-a-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>d){let p=2*Math.sqrt(1+a-n-d);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(jt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,u=t._w;return this._x=n*u+o*a+s*h-r*c,this._y=s*u+o*c+r*a-n*h,this._z=r*u+o*h+n*c-s*a,this._w=o*u-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,a),d=Math.sin((1-t)*u)/h,m=Math.sin(t*u)/h;return this._w=o*d+this._w*m,this._x=n*d+this._x*m,this._y=s*d+this._y*m,this._z=r*d+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*h+o*d-a*u,this.y=n+c*u+a*h-r*d,this.z=s+c*d+r*u-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kc.copy(this).projectOnVector(e),this.sub(kc)}reflect(e){return this.sub(kc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(jt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kc=new D,_d=new ei,ds=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,jn):jn.fromBufferAttribute(r,o),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Bo.copy(n.boundingBox)),Bo.applyMatrix4(e.matrixWorld),this.union(Bo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),zo.subVectors(this.max,Ir),Bs.subVectors(e.a,Ir),zs.subVectors(e.b,Ir),Hs.subVectors(e.c,Ir),Ni.subVectors(zs,Bs),Oi.subVectors(Hs,zs),Qi.subVectors(Bs,Hs);let t=[0,-Ni.z,Ni.y,0,-Oi.z,Oi.y,0,-Qi.z,Qi.y,Ni.z,0,-Ni.x,Oi.z,0,-Oi.x,Qi.z,0,-Qi.x,-Ni.y,Ni.x,0,-Oi.y,Oi.x,0,-Qi.y,Qi.x,0];return!Fc(t,Bs,zs,Hs,zo)||(t=[1,0,0,0,1,0,0,0,1],!Fc(t,Bs,zs,Hs,zo))?!1:(Ho.crossVectors(Ni,Oi),t=[Ho.x,Ho.y,Ho.z],Fc(t,Bs,zs,Hs,zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gi=[new D,new D,new D,new D,new D,new D,new D,new D],jn=new D,Bo=new ds,Bs=new D,zs=new D,Hs=new D,Ni=new D,Oi=new D,Qi=new D,Ir=new D,zo=new D,Ho=new D,es=new D;function Fc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){es.fromArray(i,r);let a=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),c=e.dot(es),h=t.dot(es),u=n.dot(es);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>a)return!1}return!0}var Xg=new ds,Lr=new D,Bc=new D,$r=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Lr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(Bc)),this.expandByPoint(Lr.copy(e.center).sub(Bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},_i=new D,zc=new D,Vo=new D,ki=new D,Hc=new D,Go=new D,Vc=new D,cr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zc.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(zc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=ki.dot(this.direction),c=-ki.dot(Vo),h=ki.lengthSq(),u=Math.abs(1-o*o),d,m,p,x;if(u>0)if(d=o*c-a,m=o*a-c,x=r*u,d>=0)if(m>=-x)if(m<=x){let y=1/u;d*=y,m*=y,p=d*(d+o*m+2*a)+m*(o*d+m+2*c)+h}else m=r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+h;else m=-r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+h;else m<=-x?(d=Math.max(0,-(-o*r+a)),m=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+m*(m+2*c)+h):m<=x?(d=0,m=Math.min(Math.max(-r,-c),r),p=m*(m+2*c)+h):(d=Math.max(0,-(o*r+a)),m=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+m*(m+2*c)+h);else m=o>0?-r:r,d=Math.max(0,-(o*m+a)),p=-d*d+m*(m+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zc).addScaledVector(Vo,m),p}intersectSphere(e,t){_i.subVectors(e.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,s=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,s=(e.min.x-m.x)*h),u>=0?(r=(e.min.y-m.y)*u,o=(e.max.y-m.y)*u):(r=(e.max.y-m.y)*u,o=(e.min.y-m.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-m.z)*d,c=(e.max.z-m.z)*d):(a=(e.max.z-m.z)*d,c=(e.min.z-m.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,n,s,r){Hc.subVectors(t,e),Go.subVectors(n,e),Vc.crossVectors(Hc,Go);let o=this.direction.dot(Vc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ki.subVectors(this.origin,e);let c=a*this.direction.dot(Go.crossVectors(ki,Go));if(c<0)return null;let h=a*this.direction.dot(Hc.cross(ki));if(h<0||c+h>o)return null;let u=-a*ki.dot(Vc);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class i{constructor(e,t,n,s,r,o,a,c,h,u,d,m,p,x,y,v){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h,u,d,m,p,x,y,v)}set(e,t,n,s,r,o,a,c,h,u,d,m,p,x,y,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=h,g[6]=u,g[10]=d,g[14]=m,g[3]=p,g[7]=x,g[11]=y,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let m=o*u,p=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=-c*d,t[8]=h,t[1]=p+x*h,t[5]=m-y*h,t[9]=-a*c,t[2]=y-m*h,t[6]=x+p*h,t[10]=o*c}else if(e.order==="YXZ"){let m=c*u,p=c*d,x=h*u,y=h*d;t[0]=m+y*a,t[4]=x*a-p,t[8]=o*h,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=y+m*a,t[10]=o*c}else if(e.order==="ZXY"){let m=c*u,p=c*d,x=h*u,y=h*d;t[0]=m-y*a,t[4]=-o*d,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=y-m*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let m=o*u,p=o*d,x=a*u,y=a*d;t[0]=c*u,t[4]=x*h-p,t[8]=m*h+y,t[1]=c*d,t[5]=y*h+m,t[9]=p*h-x,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let m=o*c,p=o*h,x=a*c,y=a*h;t[0]=c*u,t[4]=y-m*d,t[8]=x*d+p,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-h*u,t[6]=p*d+x,t[10]=m-y*d}else if(e.order==="XZY"){let m=o*c,p=o*h,x=a*c,y=a*h;t[0]=c*u,t[4]=-d,t[8]=h*u,t[1]=m*d+y,t[5]=o*u,t[9]=p*d-x,t[2]=x*d-p,t[6]=a*u,t[10]=y*d+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qg,e,jg)}lookAt(e,t,n){let s=this.elements;return Dn.subVectors(e,t),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Fi.crossVectors(n,Dn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Fi.crossVectors(n,Dn)),Fi.normalize(),Wo.crossVectors(Dn,Fi),s[0]=Fi.x,s[4]=Wo.x,s[8]=Dn.x,s[1]=Fi.y,s[5]=Wo.y,s[9]=Dn.y,s[2]=Fi.z,s[6]=Wo.z,s[10]=Dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],u=n[1],d=n[5],m=n[9],p=n[13],x=n[2],y=n[6],v=n[10],g=n[14],A=n[3],R=n[7],M=n[11],H=n[15],L=s[0],O=s[4],z=s[8],b=s[12],E=s[1],k=s[5],K=s[9],Z=s[13],Q=s[2],pe=s[6],P=s[10],B=s[14],F=s[3],se=s[7],ee=s[11],he=s[15];return r[0]=o*L+a*E+c*Q+h*F,r[4]=o*O+a*k+c*pe+h*se,r[8]=o*z+a*K+c*P+h*ee,r[12]=o*b+a*Z+c*B+h*he,r[1]=u*L+d*E+m*Q+p*F,r[5]=u*O+d*k+m*pe+p*se,r[9]=u*z+d*K+m*P+p*ee,r[13]=u*b+d*Z+m*B+p*he,r[2]=x*L+y*E+v*Q+g*F,r[6]=x*O+y*k+v*pe+g*se,r[10]=x*z+y*K+v*P+g*ee,r[14]=x*b+y*Z+v*B+g*he,r[3]=A*L+R*E+M*Q+H*F,r[7]=A*O+R*k+M*pe+H*se,r[11]=A*z+R*K+M*P+H*ee,r[15]=A*b+R*Z+M*B+H*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],u=e[2],d=e[6],m=e[10],p=e[14],x=e[3],y=e[7],v=e[11],g=e[15];return x*(+r*c*d-s*h*d-r*a*m+n*h*m+s*a*p-n*c*p)+y*(+t*c*p-t*h*m+r*o*m-s*o*p+s*h*u-r*c*u)+v*(+t*h*d-t*a*p-r*o*d+n*o*p+r*a*u-n*h*u)+g*(-s*a*u-t*c*d+t*a*m+s*o*d-n*o*m+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],u=e[8],d=e[9],m=e[10],p=e[11],x=e[12],y=e[13],v=e[14],g=e[15],A=d*v*h-y*m*h+y*c*p-a*v*p-d*c*g+a*m*g,R=x*m*h-u*v*h-x*c*p+o*v*p+u*c*g-o*m*g,M=u*y*h-x*d*h+x*a*p-o*y*p-u*a*g+o*d*g,H=x*d*c-u*y*c-x*a*m+o*y*m+u*a*v-o*d*v,L=t*A+n*R+s*M+r*H;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/L;return e[0]=A*O,e[1]=(y*m*r-d*v*r-y*s*p+n*v*p+d*s*g-n*m*g)*O,e[2]=(a*v*r-y*c*r+y*s*h-n*v*h-a*s*g+n*c*g)*O,e[3]=(d*c*r-a*m*r-d*s*h+n*m*h+a*s*p-n*c*p)*O,e[4]=R*O,e[5]=(u*v*r-x*m*r+x*s*p-t*v*p-u*s*g+t*m*g)*O,e[6]=(x*c*r-o*v*r-x*s*h+t*v*h+o*s*g-t*c*g)*O,e[7]=(o*m*r-u*c*r+u*s*h-t*m*h-o*s*p+t*c*p)*O,e[8]=M*O,e[9]=(x*d*r-u*y*r-x*n*p+t*y*p+u*n*g-t*d*g)*O,e[10]=(o*y*r-x*a*r+x*n*h-t*y*h-o*n*g+t*a*g)*O,e[11]=(u*a*r-o*d*r-u*n*h+t*d*h+o*n*p-t*a*p)*O,e[12]=H*O,e[13]=(u*y*s-x*d*s+x*n*m-t*y*m-u*n*v+t*d*v)*O,e[14]=(x*a*s-o*y*s-x*n*c+t*y*c+o*n*v-t*a*v)*O,e[15]=(o*d*s-u*a*s+u*n*c-t*d*c-o*n*m+t*a*m)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,h=r*o,u=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,u*a+n,u*c-s*o,0,h*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,u=o+o,d=a+a,m=r*h,p=r*u,x=r*d,y=o*u,v=o*d,g=a*d,A=c*h,R=c*u,M=c*d,H=n.x,L=n.y,O=n.z;return s[0]=(1-(y+g))*H,s[1]=(p+M)*H,s[2]=(x-R)*H,s[3]=0,s[4]=(p-M)*L,s[5]=(1-(m+g))*L,s[6]=(v+A)*L,s[7]=0,s[8]=(x+R)*O,s[9]=(v-A)*O,s[10]=(1-(m+y))*O,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),a=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Yn.copy(this);let h=1/r,u=1/o,d=1/a;return Yn.elements[0]*=h,Yn.elements[1]*=h,Yn.elements[2]*=h,Yn.elements[4]*=u,Yn.elements[5]*=u,Yn.elements[6]*=u,Yn.elements[8]*=d,Yn.elements[9]*=d,Yn.elements[10]*=d,t.setFromRotationMatrix(Yn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=wi){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),m=(n+s)/(n-s),p,x;if(a===wi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===fa)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=wi){let c=this.elements,h=1/(t-e),u=1/(n-s),d=1/(o-r),m=(t+e)*h,p=(n+s)*u,x,y;if(a===wi)x=(o+r)*d,y=-2*d;else if(a===fa)x=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-m,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new D,Yn=new Ft,qg=new D(0,0,0),jg=new D(1,1,1),Fi=new D,Wo=new D,Dn=new D,vd=new Ft,yd=new ei,ci=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],u=s[9],d=s[2],m=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(jt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(m,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return vd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(vd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yd.setFromEuler(this),this.setFromQuaternion(yd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ci.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yg=0,xd=new D,Gs=new ei,vi=new Ft,$o=new D,Dr=new D,Zg=new D,Jg=new ei,bd=new D(1,0,0),Md=new D(0,1,0),wd=new D(0,0,1),Sd={type:"added"},Kg={type:"removed"},Ws={type:"childadded",child:null},Gc={type:"childremoved",child:null},vn=class i extends Ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yg++}),this.uuid=fr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new ci,n=new ei,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ft},normalMatrix:{value:new ot}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(bd,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(wd,e)}translateOnAxis(e,t){return xd.copy(e).applyQuaternion(this.quaternion),this.position.add(xd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bd,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(wd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(Dr,$o,this.up):vi.lookAt($o,Dr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(vi),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Kg),Gc.child=e,this.dispatchEvent(Gc),Gc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,Zg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,Jg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),h=o(e.textures),u=o(e.images),d=o(e.shapes),m=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),m.length>0&&(n.skeletons=m),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let h in a){let u=a[h];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};vn.DEFAULT_UP=new D(0,1,0);vn.DEFAULT_MATRIX_AUTO_UPDATE=!0;vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zn=new D,yi=new D,Wc=new D,xi=new D,$s=new D,Xs=new D,Ed=new D,$c=new D,Xc=new D,qc=new D,jc=new At,Yc=new At,Zc=new At,as=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),yi.subVectors(n,t),Wc.subVectors(e,t);let o=Zn.dot(Zn),a=Zn.dot(yi),c=Zn.dot(Wc),h=yi.dot(yi),u=yi.dot(Wc),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;let m=1/d,p=(h*c-a*u)*m,x=(o*u-a*c)*m;return r.set(1-p-x,x,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xi.x),c.addScaledVector(o,xi.y),c.addScaledVector(a,xi.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return jc.setScalar(0),Yc.setScalar(0),Zc.setScalar(0),jc.fromBufferAttribute(e,t),Yc.fromBufferAttribute(e,n),Zc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(jc,r.x),o.addScaledVector(Yc,r.y),o.addScaledVector(Zc,r.z),o}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),yi.subVectors(e,t),Zn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Zn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;$s.subVectors(s,n),Xs.subVectors(r,n),$c.subVectors(e,n);let c=$s.dot($c),h=Xs.dot($c);if(c<=0&&h<=0)return t.copy(n);Xc.subVectors(e,s);let u=$s.dot(Xc),d=Xs.dot(Xc);if(u>=0&&d<=u)return t.copy(s);let m=c*d-u*h;if(m<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector($s,o);qc.subVectors(e,r);let p=$s.dot(qc),x=Xs.dot(qc);if(x>=0&&p<=x)return t.copy(r);let y=p*h-c*x;if(y<=0&&h>=0&&x<=0)return a=h/(h-x),t.copy(n).addScaledVector(Xs,a);let v=u*x-p*d;if(v<=0&&d-u>=0&&p-x>=0)return Ed.subVectors(r,s),a=(d-u)/(d-u+(p-x)),t.copy(s).addScaledVector(Ed,a);let g=1/(v+y+m);return o=y*g,a=m*g,t.copy(n).addScaledVector($s,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Xo={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var lt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=Gh(e,1),t=jt(t,0,1),n=jt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jc(o,r,e+1/3),this.g=Jc(o,r,e),this.b=Jc(o,r,e-1/3)}return gt.toWorkingColorSpace(this,s),this}setStyle(e,t=hn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hn){let n=Ef[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hn){return gt.fromWorkingColorSpace(ln.copy(this),e),Math.round(jt(ln.r*255,0,255))*65536+Math.round(jt(ln.g*255,0,255))*256+Math.round(jt(ln.b*255,0,255))}getHexString(e=hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.fromWorkingColorSpace(ln.copy(this),t);let n=ln.r,s=ln.g,r=ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,h,u=(a+o)/2;if(a===o)c=0,h=0;else{let d=o-a;switch(h=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=h,e.l=u,e}getRGB(e,t=gt.workingColorSpace){return gt.fromWorkingColorSpace(ln.copy(this),t),e.r=ln.r,e.g=ln.g,e.b=ln.b,e}getStyle(e=hn){gt.fromWorkingColorSpace(ln.copy(this),e);let t=ln.r,n=ln.g,s=ln.b;return e!==hn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Xo);let n=Br(Bi.h,Xo.h,t),s=Br(Bi.s,Xo.s,t),r=Br(Bi.l,Xo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new lt;lt.NAMES=Ef;var Qg=0,fs=class extends Ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qg++}),this.uuid=fr(),this.name="",this.blending=Qs,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dl,this.blendDst=fl,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new lt(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ks,this.stencilZFail=ks,this.stencilZPass=ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==dl&&(n.blendSrc=this.blendSrc),this.blendDst!==fl&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ir&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ad&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Tn=class extends fs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=hf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new D,qo=new we,Vn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=cd,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Js(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=mn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),n=mn(n,this.array),s=mn(s,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==cd&&(e.usage=this.usage),e}};var _a=class extends Vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var va=class extends Vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var _t=class extends Vn{constructor(e,t,n){super(new Float32Array(e),t,n)}},e0=0,Hn=new Ft,Kc=new vn,qs=new D,Un=new ds,Ur=new ds,sn=new D,on=class i extends Ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e0++}),this.uuid=fr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sf(e)?va:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new _t(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $r);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Un.min,Ur.min),Un.expandByPoint(sn),sn.addVectors(Un.max,Ur.max),Un.expandByPoint(sn)):(Un.expandByPoint(Ur.min),Un.expandByPoint(Ur.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let h=0,u=a.count;h<u;h++)sn.fromBufferAttribute(a,h),c&&(qs.fromBufferAttribute(e,h),sn.add(qs)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new D,c[z]=new D;let h=new D,u=new D,d=new D,m=new we,p=new we,x=new we,y=new D,v=new D;function g(z,b,E){h.fromBufferAttribute(n,z),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,E),m.fromBufferAttribute(r,z),p.fromBufferAttribute(r,b),x.fromBufferAttribute(r,E),u.sub(h),d.sub(h),p.sub(m),x.sub(m);let k=1/(p.x*x.y-x.x*p.y);isFinite(k)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(k),v.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(k),a[z].add(y),a[b].add(y),a[E].add(y),c[z].add(v),c[b].add(v),c[E].add(v))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let z=0,b=A.length;z<b;++z){let E=A[z],k=E.start,K=E.count;for(let Z=k,Q=k+K;Z<Q;Z+=3)g(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let R=new D,M=new D,H=new D,L=new D;function O(z){H.fromBufferAttribute(s,z),L.copy(H);let b=a[z];R.copy(b),R.sub(H.multiplyScalar(H.dot(b))).normalize(),M.crossVectors(L,b);let k=M.dot(c[z])<0?-1:1;o.setXYZW(z,R.x,R.y,R.z,k)}for(let z=0,b=A.length;z<b;++z){let E=A[z],k=E.start,K=E.count;for(let Z=k,Q=k+K;Z<Q;Z+=3)O(e.getX(Z+0)),O(e.getX(Z+1)),O(e.getX(Z+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,p=n.count;m<p;m++)n.setXYZ(m,0,0,0);let s=new D,r=new D,o=new D,a=new D,c=new D,h=new D,u=new D,d=new D;if(e)for(let m=0,p=e.count;m<p;m+=3){let x=e.getX(m+0),y=e.getX(m+1),v=e.getX(m+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,v),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),h.fromBufferAttribute(n,v),a.add(u),c.add(u),h.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let m=0,p=t.count;m<p;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),o.fromBufferAttribute(t,m+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let h=a.array,u=a.itemSize,d=a.normalized,m=new h.constructor(c.length*u),p=0,x=0;for(let y=0,v=c.length;y<v;y++){a.isInterleavedBufferAttribute?p=c[y]*a.data.stride+a.offset:p=c[y]*u;for(let g=0;g<u;g++)m[x++]=h[p++]}return new Vn(m,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],h=e(c,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let c=[],h=r[a];for(let u=0,d=h.length;u<d;u++){let m=h[u],p=e(m,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let h=n[c];e.data.attributes[c]=h.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,m=h.length;d<m;d++){let p=h[d];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(t))}let r=e.morphAttributes;for(let h in r){let u=[],d=r[h];for(let m=0,p=d.length;m<p;m++)u.push(d[m].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,u=o.length;h<u;h++){let d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Td=new Ft,ts=new cr,jo=new $r,Ad=new D,Yo=new D,Zo=new D,Jo=new D,Qc=new D,Ko=new D,Rd=new D,Qo=new D,He=class extends vn{constructor(e=new on,t=new Tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ko.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=a[c],d=r[c];u!==0&&(Qc.fromBufferAttribute(d,e),o?Ko.addScaledVector(Qc,u):Ko.addScaledVector(Qc.sub(t),u))}t.add(Ko)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jo.copy(n.boundingSphere),jo.applyMatrix4(r),ts.copy(e.ray).recast(e.near),!(jo.containsPoint(ts.origin)===!1&&(ts.intersectSphere(jo,Ad)===null||ts.origin.distanceToSquared(Ad)>(e.far-e.near)**2))&&(Td.copy(r).invert(),ts.copy(e.ray).applyMatrix4(Td),!(n.boundingBox!==null&&ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,m=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=m.length;x<y;x++){let v=m[x],g=o[v.materialIndex],A=Math.max(v.start,p.start),R=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let M=A,H=R;M<H;M+=3){let L=a.getX(M),O=a.getX(M+1),z=a.getX(M+2);s=ea(this,g,e,n,h,u,d,L,O,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let v=x,g=y;v<g;v+=3){let A=a.getX(v),R=a.getX(v+1),M=a.getX(v+2);s=ea(this,o,e,n,h,u,d,A,R,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=m.length;x<y;x++){let v=m[x],g=o[v.materialIndex],A=Math.max(v.start,p.start),R=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let M=A,H=R;M<H;M+=3){let L=M,O=M+1,z=M+2;s=ea(this,g,e,n,h,u,d,L,O,z),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let x=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let v=x,g=y;v<g;v+=3){let A=v,R=v+1,M=v+2;s=ea(this,o,e,n,h,u,d,A,R,M),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};function t0(i,e,t,n,s,r,o,a){let c;if(e.side===En?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Wi,a),c===null)return null;Qo.copy(a),Qo.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Qo);return h<t.near||h>t.far?null:{distance:h,point:Qo.clone(),object:i}}function ea(i,e,t,n,s,r,o,a,c,h){i.getVertexPosition(a,Yo),i.getVertexPosition(c,Zo),i.getVertexPosition(h,Jo);let u=t0(i,e,t,n,Yo,Zo,Jo,Rd);if(u){let d=new D;as.getBarycoord(Rd,Yo,Zo,Jo,d),s&&(u.uv=as.getInterpolatedAttribute(s,a,c,h,d,new we)),r&&(u.uv1=as.getInterpolatedAttribute(r,a,c,h,d,new we)),o&&(u.normal=as.getInterpolatedAttribute(o,a,c,h,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:c,c:h,normal:new D,materialIndex:0};as.getNormal(Yo,Zo,Jo,m.normal),u.face=m,u.barycoord=d}return u}var li=class i extends on{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],h=[],u=[],d=[],m=0,p=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function x(y,v,g,A,R,M,H,L,O,z,b){let E=M/O,k=H/z,K=M/2,Z=H/2,Q=L/2,pe=O+1,P=z+1,B=0,F=0,se=new D;for(let ee=0;ee<P;ee++){let he=ee*k-Z;for(let ie=0;ie<pe;ie++){let ke=ie*E-K;se[y]=ke*A,se[v]=he*R,se[g]=Q,h.push(se.x,se.y,se.z),se[y]=0,se[v]=0,se[g]=L>0?1:-1,u.push(se.x,se.y,se.z),d.push(ie/O),d.push(1-ee/z),B+=1}}for(let ee=0;ee<z;ee++)for(let he=0;he<O;he++){let ie=m+he+pe*ee,ke=m+he+pe*(ee+1),j=m+(he+1)+pe*(ee+1),oe=m+(he+1)+pe*ee;c.push(ie,ke,oe),c.push(ke,j,oe),F+=6}a.addGroup(p,F,b),p+=F,m+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function lr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function gn(i){let e={};for(let t=0;t<i.length;t++){let n=lr(i[t]);for(let s in n)e[s]=n[s]}return e}function n0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var i0={clone:lr,merge:gn},s0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,hi=class extends fs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lr(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ya=class extends vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=wi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zi=new D,Cd=new we,Pd=new we,un=class extends ya{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Fr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wr*2*Math.atan(Math.tan(Fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Cd,Pd),t.subVectors(Pd,Cd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Fr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},js=-90,Ys=1,th=class extends vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(js,Ys,e,t);s.layers=this.layers,this.add(s);let r=new un(js,Ys,e,t);r.layers=this.layers,this.add(r);let o=new un(js,Ys,e,t);o.layers=this.layers,this.add(o);let a=new un(js,Ys,e,t);a.layers=this.layers,this.add(a);let c=new un(js,Ys,e,t);c.layers=this.layers,this.add(c);let h=new un(js,Ys,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let h of t)this.remove(h);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,h,u]=this.children,d=e.getRenderTarget(),m=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,m,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},xa=class extends _n{constructor(e,t,n,s,r,o,a,c,h,u){e=e!==void 0?e:[],t=t!==void 0?t:sr,super(e,t,n,s,r,o,a,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},nh=class extends Ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ai}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new hi({name:"CubemapFromEquirect",uniforms:lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:Vi});r.uniforms.tEquirect.value=t;let o=new He(s,r),a=t.minFilter;return t.minFilter===hs&&(t.minFilter=ai),new th(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},el=new D,o0=new D,a0=new ot,Jn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=el.subVectors(n,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(el),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a0.getNormalMatrix(e),s=this.coplanarPoint(el).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new $r,ta=new D,qr=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,o=new Jn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],u=s[5],d=s[6],m=s[7],p=s[8],x=s[9],y=s[10],v=s[11],g=s[12],A=s[13],R=s[14],M=s[15];if(n[0].setComponents(c-r,m-h,v-p,M-g).normalize(),n[1].setComponents(c+r,m+h,v+p,M+g).normalize(),n[2].setComponents(c+o,m+u,v+x,M+A).normalize(),n[3].setComponents(c-o,m-u,v-x,M-A).normalize(),n[4].setComponents(c-a,m-d,v-y,M-R).normalize(),t===wi)n[5].setComponents(c+a,m+d,v+y,M+R).normalize();else if(t===fa)n[5].setComponents(a,d,y,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Af(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function c0(i){let e=new WeakMap;function t(a,c){let h=a.array,u=a.usage,d=h.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,h,u),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,u);else{d.sort((p,x)=>p.start-x.start);let m=0;for(let p=1;p<d.length;p++){let x=d[m],y=d[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++m,d[m]=y)}d.length=m+1;for(let p=0,x=d.length;p<x;p++){let y=d[p];i.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Nn=class i extends on{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),h=a+1,u=c+1,d=e/a,m=t/c,p=[],x=[],y=[],v=[];for(let g=0;g<u;g++){let A=g*m-o;for(let R=0;R<h;R++){let M=R*d-r;x.push(M,-A,0),y.push(0,0,1),v.push(R/a),v.push(1-g/c)}}for(let g=0;g<c;g++)for(let A=0;A<a;A++){let R=A+h*g,M=A+h*(g+1),H=A+1+h*(g+1),L=A+1+h*g;p.push(R,M,L),p.push(M,H,L)}this.setIndex(p),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h0=`#ifdef USE_ALPHAHASH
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
#endif`,u0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,d0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,p0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,m0=`#ifdef USE_AOMAP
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
#endif`,g0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_0=`#ifdef USE_BATCHING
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
#endif`,v0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,P0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,L0=`#define PI 3.141592653589793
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
} // validated`,D0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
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
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z0=`#ifdef USE_GRADIENTMAP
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
}`,J0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e_=`uniform bool receiveShadow;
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
#endif`,t_=`#ifdef USE_ENVMAP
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
#endif`,n_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o_=`PhysicalMaterial material;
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
#endif`,a_=`struct PhysicalMaterial {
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
}`,c_=`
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
#endif`,l_=`#if defined( RE_IndirectDiffuse )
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,__=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,v_=`#if defined( USE_POINTS_UV )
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
#endif`,y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,x_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,M_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,S_=`#ifdef USE_MORPHTARGETS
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
#endif`,E_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,A_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,I_=`#ifdef USE_NORMALMAP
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
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,F_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Y_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,K_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ev=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`#include <common>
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
}`,mv=`#if DEPTH_PACKING == 3200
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
}`,gv=`#define DISTANCE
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
}`,_v=`#define DISTANCE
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xv=`uniform float scale;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,wv=`uniform vec3 diffuse;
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
}`,Sv=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define MATCAP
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define NORMAL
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define PHONG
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define STANDARD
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
}`,Uv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Ov=`uniform float size;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:l0,alphahash_pars_fragment:h0,alphamap_fragment:u0,alphamap_pars_fragment:d0,alphatest_fragment:f0,alphatest_pars_fragment:p0,aomap_fragment:m0,aomap_pars_fragment:g0,batching_pars_vertex:_0,batching_vertex:v0,begin_vertex:y0,beginnormal_vertex:x0,bsdfs:b0,iridescence_fragment:M0,bumpmap_pars_fragment:w0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:A0,color_fragment:R0,color_pars_fragment:C0,color_pars_vertex:P0,color_vertex:I0,common:L0,cube_uv_reflection_fragment:D0,defaultnormal_vertex:U0,displacementmap_pars_vertex:N0,displacementmap_vertex:O0,emissivemap_fragment:k0,emissivemap_pars_fragment:F0,colorspace_fragment:B0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:G0,envmap_pars_vertex:W0,envmap_physical_pars_fragment:t_,envmap_vertex:$0,fog_vertex:X0,fog_pars_vertex:q0,fog_fragment:j0,fog_pars_fragment:Y0,gradientmap_pars_fragment:Z0,lightmap_pars_fragment:J0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:Q0,lights_pars_begin:e_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:s_,lights_phong_pars_fragment:r_,lights_physical_fragment:o_,lights_physical_pars_fragment:a_,lights_fragment_begin:c_,lights_fragment_maps:l_,lights_fragment_end:h_,logdepthbuf_fragment:u_,logdepthbuf_pars_fragment:d_,logdepthbuf_pars_vertex:f_,logdepthbuf_vertex:p_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:__,map_particle_pars_fragment:v_,metalnessmap_fragment:y_,metalnessmap_pars_fragment:x_,morphinstance_vertex:b_,morphcolor_vertex:M_,morphnormal_vertex:w_,morphtarget_pars_vertex:S_,morphtarget_vertex:E_,normal_fragment_begin:T_,normal_fragment_maps:A_,normal_pars_fragment:R_,normal_pars_vertex:C_,normal_vertex:P_,normalmap_pars_fragment:I_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:D_,clearcoat_pars_fragment:U_,iridescence_pars_fragment:N_,opaque_fragment:O_,packing:k_,premultiplied_alpha_fragment:F_,project_vertex:B_,dithering_fragment:z_,dithering_pars_fragment:H_,roughnessmap_fragment:V_,roughnessmap_pars_fragment:G_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:$_,shadowmap_vertex:X_,shadowmask_pars_fragment:q_,skinbase_vertex:j_,skinning_pars_vertex:Y_,skinning_vertex:Z_,skinnormal_vertex:J_,specularmap_fragment:K_,specularmap_pars_fragment:Q_,tonemapping_fragment:ev,tonemapping_pars_fragment:tv,transmission_fragment:nv,transmission_pars_fragment:iv,uv_pars_fragment:sv,uv_pars_vertex:rv,uv_vertex:ov,worldpos_vertex:av,background_vert:cv,background_frag:lv,backgroundCube_vert:hv,backgroundCube_frag:uv,cube_vert:dv,cube_frag:fv,depth_vert:pv,depth_frag:mv,distanceRGBA_vert:gv,distanceRGBA_frag:_v,equirect_vert:vv,equirect_frag:yv,linedashed_vert:xv,linedashed_frag:bv,meshbasic_vert:Mv,meshbasic_frag:wv,meshlambert_vert:Sv,meshlambert_frag:Ev,meshmatcap_vert:Tv,meshmatcap_frag:Av,meshnormal_vert:Rv,meshnormal_frag:Cv,meshphong_vert:Pv,meshphong_frag:Iv,meshphysical_vert:Lv,meshphysical_frag:Dv,meshtoon_vert:Uv,meshtoon_frag:Nv,points_vert:Ov,points_frag:kv,shadow_vert:Fv,shadow_frag:Bv,sprite_vert:zv,sprite_frag:Hv},Re={common:{diffuse:{value:new lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new we(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new lt(16777215)},opacity:{value:1},center:{value:new we(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},oi={basic:{uniforms:gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new lt(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:gn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},specular:{value:new lt(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:gn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:gn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new lt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:gn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:gn([Re.points,Re.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:gn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:gn([Re.common,Re.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:gn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:gn([Re.sprite,Re.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:gn([Re.common,Re.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:gn([Re.lights,Re.fog,{color:{value:new lt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};oi.physical={uniforms:gn([oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new we(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new we},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new lt(0)},specularColor:{value:new lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new we},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var na={r:0,b:0,g:0},is=new ci,Vv=new Ft;function Gv(i,e,t,n,s,r,o){let a=new lt(0),c=r===!0?0:1,h,u,d=null,m=0,p=null;function x(A){let R=A.isScene===!0?A.background:null;return R&&R.isTexture&&(R=(A.backgroundBlurriness>0?t:e).get(R)),R}function y(A){let R=!1,M=x(A);M===null?g(a,c):M&&M.isColor&&(g(M,1),R=!0);let H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,o):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||R)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(A,R){let M=x(R);M&&(M.isCubeTexture||M.mapping===za)?(u===void 0&&(u=new He(new li(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:lr(oi.backgroundCube.uniforms),vertexShader:oi.backgroundCube.vertexShader,fragmentShader:oi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(H,L,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),is.copy(R.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(is)),u.material.toneMapped=gt.getTransfer(M.colorSpace)!==Tt,(d!==M||m!==M.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=M,m=M.version,p=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new He(new Nn(2,2),new hi({name:"BackgroundMaterial",uniforms:lr(oi.background.uniforms),vertexShader:oi.background.vertexShader,fragmentShader:oi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.toneMapped=gt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||m!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,m=M.version,p=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null))}function g(A,R){A.getRGB(na,Tf(i)),n.buffers.color.setClear(na.r,na.g,na.b,R,o)}return{getClearColor:function(){return a},setClearColor:function(A,R=1){a.set(A),c=R,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,g(a,c)},render:y,addToRenderList:v}}function Wv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,o=!1;function a(E,k,K,Z,Q){let pe=!1,P=d(Z,K,k);r!==P&&(r=P,h(r.object)),pe=p(E,Z,K,Q),pe&&x(E,Z,K,Q),Q!==null&&e.update(Q,i.ELEMENT_ARRAY_BUFFER),(pe||o)&&(o=!1,M(E,k,K,Z),Q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function c(){return i.createVertexArray()}function h(E){return i.bindVertexArray(E)}function u(E){return i.deleteVertexArray(E)}function d(E,k,K){let Z=K.wireframe===!0,Q=n[E.id];Q===void 0&&(Q={},n[E.id]=Q);let pe=Q[k.id];pe===void 0&&(pe={},Q[k.id]=pe);let P=pe[Z];return P===void 0&&(P=m(c()),pe[Z]=P),P}function m(E){let k=[],K=[],Z=[];for(let Q=0;Q<t;Q++)k[Q]=0,K[Q]=0,Z[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:K,attributeDivisors:Z,object:E,attributes:{},index:null}}function p(E,k,K,Z){let Q=r.attributes,pe=k.attributes,P=0,B=K.getAttributes();for(let F in B)if(B[F].location>=0){let ee=Q[F],he=pe[F];if(he===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(he=E.instanceColor)),ee===void 0||ee.attribute!==he||he&&ee.data!==he.data)return!0;P++}return r.attributesNum!==P||r.index!==Z}function x(E,k,K,Z){let Q={},pe=k.attributes,P=0,B=K.getAttributes();for(let F in B)if(B[F].location>=0){let ee=pe[F];ee===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor));let he={};he.attribute=ee,ee&&ee.data&&(he.data=ee.data),Q[F]=he,P++}r.attributes=Q,r.attributesNum=P,r.index=Z}function y(){let E=r.newAttributes;for(let k=0,K=E.length;k<K;k++)E[k]=0}function v(E){g(E,0)}function g(E,k){let K=r.newAttributes,Z=r.enabledAttributes,Q=r.attributeDivisors;K[E]=1,Z[E]===0&&(i.enableVertexAttribArray(E),Z[E]=1),Q[E]!==k&&(i.vertexAttribDivisor(E,k),Q[E]=k)}function A(){let E=r.newAttributes,k=r.enabledAttributes;for(let K=0,Z=k.length;K<Z;K++)k[K]!==E[K]&&(i.disableVertexAttribArray(K),k[K]=0)}function R(E,k,K,Z,Q,pe,P){P===!0?i.vertexAttribIPointer(E,k,K,Q,pe):i.vertexAttribPointer(E,k,K,Z,Q,pe)}function M(E,k,K,Z){y();let Q=Z.attributes,pe=K.getAttributes(),P=k.defaultAttributeValues;for(let B in pe){let F=pe[B];if(F.location>=0){let se=Q[B];if(se===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){let ee=se.normalized,he=se.itemSize,ie=e.get(se);if(ie===void 0)continue;let ke=ie.buffer,j=ie.type,oe=ie.bytesPerElement,De=j===i.INT||j===i.UNSIGNED_INT||se.gpuType===kh;if(se.isInterleavedBufferAttribute){let ye=se.data,xe=ye.stride,Te=se.offset;if(ye.isInstancedInterleavedBuffer){for(let et=0;et<F.locationSize;et++)g(F.location+et,ye.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let et=0;et<F.locationSize;et++)v(F.location+et);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let et=0;et<F.locationSize;et++)R(F.location+et,he/F.locationSize,j,ee,xe*oe,(Te+he/F.locationSize*et)*oe,De)}else{if(se.isInstancedBufferAttribute){for(let ye=0;ye<F.locationSize;ye++)g(F.location+ye,se.meshPerAttribute);E.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ye=0;ye<F.locationSize;ye++)v(F.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let ye=0;ye<F.locationSize;ye++)R(F.location+ye,he/F.locationSize,j,ee,he*oe,he/F.locationSize*ye*oe,De)}}else if(P!==void 0){let ee=P[B];if(ee!==void 0)switch(ee.length){case 2:i.vertexAttrib2fv(F.location,ee);break;case 3:i.vertexAttrib3fv(F.location,ee);break;case 4:i.vertexAttrib4fv(F.location,ee);break;default:i.vertexAttrib1fv(F.location,ee)}}}}A()}function H(){z();for(let E in n){let k=n[E];for(let K in k){let Z=k[K];for(let Q in Z)u(Z[Q].object),delete Z[Q];delete k[K]}delete n[E]}}function L(E){if(n[E.id]===void 0)return;let k=n[E.id];for(let K in k){let Z=k[K];for(let Q in Z)u(Z[Q].object),delete Z[Q];delete k[K]}delete n[E.id]}function O(E){for(let k in n){let K=n[k];if(K[E.id]===void 0)continue;let Z=K[E.id];for(let Q in Z)u(Z[Q].object),delete Z[Q];delete K[E.id]}}function z(){b(),o=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:b,dispose:H,releaseStatesOfGeometry:L,releaseStatesOfProgram:O,initAttributes:y,enableAttribute:v,disableUnusedAttributes:A}}function $v(i,e,t){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),t.update(u,n,1)}function o(h,u,d){d!==0&&(i.drawArraysInstanced(n,h,u,d),t.update(u,n,d))}function a(h,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,d);let p=0;for(let x=0;x<d;x++)p+=u[x];t.update(p,n,1)}function c(h,u,d,m){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)o(h[x],u[x],m[x]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,u,0,m,0,d);let x=0;for(let y=0;y<d;y++)x+=u[y]*m[y];t.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Xv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let O=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(O){return!(O!==Kn&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(O){let z=O===to&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==Ei&&n.convert(O)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Mi&&!z)}function c(O){if(O==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",u=c(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=x>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:m,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:A,maxVaryings:R,maxFragmentUniforms:M,vertexTextures:H,maxSamples:L}}function qv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Jn,a=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,m){let p=d.length!==0||m||n!==0||s;return s=m,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,m){t=u(d,m,0)},this.setState=function(d,m,p){let x=d.clippingPlanes,y=d.clipIntersection,v=d.clipShadows,g=i.get(d);if(!s||x===null||x.length===0||r&&!v)r?u(null):h();else{let A=r?0:n,R=A*4,M=g.clippingState||null;c.value=M,M=u(x,m,R,p);for(let H=0;H!==R;++H)M[H]=t[H];g.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=A}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,m,p,x){let y=d!==null?d.length:0,v=null;if(y!==0){if(v=c.value,x!==!0||v===null){let g=p+y*4,A=m.matrixWorldInverse;a.getNormalMatrix(A),(v===null||v.length<g)&&(v=new Float32Array(g));for(let R=0,M=p;R!==y;++R,M+=4)o.copy(d[R]).applyMatrix4(A,a),o.normal.toArray(v,M),v[M+3]=o.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}function jv(i){let e=new WeakMap;function t(o,a){return a===bl?o.mapping=sr:a===Ml&&(o.mapping=rr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===bl||a===Ml)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let h=new nh(c.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ba=class extends ya{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ks=4,Id=[.125,.215,.35,.446,.526,.582],cs=20,tl=new ba,Ld=new lt,nl=null,il=0,sl=0,rl=!1,rs=(1+Math.sqrt(5))/2,Zs=1/rs,Dd=[new D(-rs,Zs,0),new D(rs,Zs,0),new D(-Zs,0,rs),new D(Zs,0,rs),new D(0,rs,-Zs),new D(0,rs,Zs),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Ma=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nl,il,sl),this._renderer.xr.enabled=rl,e.scissorTest=!1,ia(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sr||e.mapping===rr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nl=this._renderer.getRenderTarget(),il=this._renderer.getActiveCubeFace(),sl=this._renderer.getActiveMipmapLevel(),rl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:to,format:Kn,colorSpace:dr,depthBuffer:!1},s=Ud(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ud(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yv(r)),this._blurMaterial=Zv(r,e,t)}return s}_compileMaterial(e){let t=new He(this._lodPlanes[0],e);this._renderer.compile(t,tl)}_sceneToCubeUV(e,t,n,s){let a=new un(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,m=u.toneMapping;u.getClearColor(Ld),u.toneMapping=Gi,u.autoClear=!1;let p=new Tn({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),x=new He(new li,p),y=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,y=!0):(p.color.copy(Ld),y=!0);for(let g=0;g<6;g++){let A=g%3;A===0?(a.up.set(0,c[g],0),a.lookAt(h[g],0,0)):A===1?(a.up.set(0,0,c[g]),a.lookAt(0,h[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,h[g]));let R=this._cubeSize;ia(s,A*R,g>2?R:0,R,R),u.setRenderTarget(s),y&&u.render(x,a),u.render(e,a)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=m,u.autoClear=d,e.background=v}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===sr||e.mapping===rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new He(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;ia(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,tl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Dd[(s-r-1)%Dd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new He(this._lodPlanes[s],h),m=h.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*cs-1),y=r/x,v=isFinite(r)?1+Math.floor(u*y):cs;v>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${cs}`);let g=[],A=0;for(let O=0;O<cs;++O){let z=O/y,b=Math.exp(-z*z/2);g.push(b),O===0?A+=b:O<v&&(A+=2*b)}for(let O=0;O<g.length;O++)g[O]=g[O]/A;m.envMap.value=e.texture,m.samples.value=v,m.weights.value=g,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:R}=this;m.dTheta.value=x,m.mipInt.value=R-n;let M=this._sizeLods[s],H=3*M*(s>R-Ks?s-R+Ks:0),L=4*(this._cubeSize-M);ia(t,H,L,3*M,2*M),c.setRenderTarget(t),c.render(d,tl)}};function Yv(i){let e=[],t=[],n=[],s=i,r=i-Ks+1+Id.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Ks?c=Id[o-i+Ks-1]:o===0&&(c=0),n.push(c);let h=1/(a-2),u=-h,d=1+h,m=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,x=6,y=3,v=2,g=1,A=new Float32Array(y*x*p),R=new Float32Array(v*x*p),M=new Float32Array(g*x*p);for(let L=0;L<p;L++){let O=L%3*2/3-1,z=L>2?0:-1,b=[O,z,0,O+2/3,z,0,O+2/3,z+1,0,O,z,0,O+2/3,z+1,0,O,z+1,0];A.set(b,y*x*L),R.set(m,v*x*L);let E=[L,L,L,L,L,L];M.set(E,g*x*L)}let H=new on;H.setAttribute("position",new Vn(A,y)),H.setAttribute("uv",new Vn(R,v)),H.setAttribute("faceIndex",new Vn(M,g)),e.push(H),s>Ks&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ud(i,e,t){let n=new Ai(i,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ia(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Zv(i,e,t){let n=new Float32Array(cs),s=new D(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Nd(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wh(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Od(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Wh(){return`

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
	`}function Jv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,h=c===bl||c===Ml,u=c===sr||c===rr;if(h||u){let d=e.get(a),m=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return t===null&&(t=new Ma(i)),d=h?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let p=a.image;return h&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Ma(i)),d=h?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,h=6;for(let u=0;u<h;u++)a[u]!==void 0&&c++;return c===h}function r(a){let c=a.target;c.removeEventListener("dispose",r);let h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Kv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Or("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Qv(i,e,t,n){let s={},r=new WeakMap;function o(d){let m=d.target;m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);for(let x in m.morphAttributes){let y=m.morphAttributes[x];for(let v=0,g=y.length;v<g;v++)e.remove(y[v])}m.removeEventListener("dispose",o),delete s[m.id];let p=r.get(m);p&&(e.remove(p),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function a(d,m){return s[m.id]===!0||(m.addEventListener("dispose",o),s[m.id]=!0,t.memory.geometries++),m}function c(d){let m=d.attributes;for(let x in m)e.update(m[x],i.ARRAY_BUFFER);let p=d.morphAttributes;for(let x in p){let y=p[x];for(let v=0,g=y.length;v<g;v++)e.update(y[v],i.ARRAY_BUFFER)}}function h(d){let m=[],p=d.index,x=d.attributes.position,y=0;if(p!==null){let A=p.array;y=p.version;for(let R=0,M=A.length;R<M;R+=3){let H=A[R+0],L=A[R+1],O=A[R+2];m.push(H,L,L,O,O,H)}}else if(x!==void 0){let A=x.array;y=x.version;for(let R=0,M=A.length/3-1;R<M;R+=3){let H=R+0,L=R+1,O=R+2;m.push(H,L,L,O,O,H)}}else return;let v=new(Sf(m)?va:_a)(m,1);v.version=y;let g=r.get(d);g&&e.remove(g),r.set(d,v)}function u(d){let m=r.get(d);if(m){let p=d.index;p!==null&&m.version<p.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function ey(i,e,t){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function c(m,p){i.drawElements(n,p,r,m*o),t.update(p,n,1)}function h(m,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,m*o,x),t.update(p,n,x))}function u(m,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,x);let v=0;for(let g=0;g<x;g++)v+=p[g];t.update(v,n,1)}function d(m,p,x,y){if(x===0)return;let v=e.get("WEBGL_multi_draw");if(v===null)for(let g=0;g<m.length;g++)h(m[g]/o,p[g],y[g]);else{v.multiDrawElementsInstancedWEBGL(n,p,0,r,m,0,y,0,x);let g=0;for(let A=0;A<x;A++)g+=p[A]*y[A];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ty(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ny(i,e,t){let n=new WeakMap,s=new At;function r(o,a,c){let h=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==d){let b=function(){O.dispose(),n.delete(a),a.removeEventListener("dispose",b)};m!==void 0&&m.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],A=a.morphAttributes.color||[],R=0;p===!0&&(R=1),x===!0&&(R=2),y===!0&&(R=3);let M=a.attributes.position.count*R,H=1;M>e.maxTextureSize&&(H=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let L=new Float32Array(M*H*4*d),O=new ga(L,M,H,d);O.type=Mi,O.needsUpdate=!0;let z=R*4;for(let E=0;E<d;E++){let k=v[E],K=g[E],Z=A[E],Q=M*H*4*E;for(let pe=0;pe<k.count;pe++){let P=pe*z;p===!0&&(s.fromBufferAttribute(k,pe),L[Q+P+0]=s.x,L[Q+P+1]=s.y,L[Q+P+2]=s.z,L[Q+P+3]=0),x===!0&&(s.fromBufferAttribute(K,pe),L[Q+P+4]=s.x,L[Q+P+5]=s.y,L[Q+P+6]=s.z,L[Q+P+7]=0),y===!0&&(s.fromBufferAttribute(Z,pe),L[Q+P+8]=s.x,L[Q+P+9]=s.y,L[Q+P+10]=s.z,L[Q+P+11]=Z.itemSize===4?s.w:1)}}m={count:d,texture:O,size:new we(M,H)},n.set(a,m),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<h.length;y++)p+=h[y];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function iy(i,e,t,n){let s=new WeakMap;function r(c){let h=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;s.get(m)!==h&&(m.update(),s.set(m,h))}return d}function o(){s=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}var wa=class extends _n{constructor(e,t,n,s,r,o,a,c,h,u=er){if(u!==er&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===er&&(n=us),n===void 0&&u===ar&&(n=or),super(null,s,r,o,a,c,u,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Qn,this.minFilter=c!==void 0?c:Qn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rf=new _n,kd=new wa(1,1),Cf=new ga,Pf=new eh,If=new xa,Fd=[],Bd=[],zd=new Float32Array(16),Hd=new Float32Array(9),Vd=new Float32Array(4);function pr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fd[s];if(r===void 0&&(r=new Float32Array(s),Fd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Yt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Va(i,e){let t=Bd[e];t===void 0&&(t=new Int32Array(e),Bd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Vd.set(n),i.uniformMatrix2fv(this.addr,!1,Vd),Zt(t,n)}}function ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;Hd.set(n),i.uniformMatrix3fv(this.addr,!1,Hd),Zt(t,n)}}function hy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Yt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(Yt(t,n))return;zd.set(n),i.uniformMatrix4fv(this.addr,!1,zd),Zt(t,n)}}function uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function my(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function yy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(kd.compareFunction=wf,r=kd):r=Rf,t.setTexture2D(e||r,s)}function xy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Pf,s)}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||If,s)}function My(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Cf,s)}function wy(i){switch(i){case 5126:return sy;case 35664:return ry;case 35665:return oy;case 35666:return ay;case 35674:return cy;case 35675:return ly;case 35676:return hy;case 5124:case 35670:return uy;case 35667:case 35671:return dy;case 35668:case 35672:return fy;case 35669:case 35673:return py;case 5125:return my;case 36294:return gy;case 36295:return _y;case 36296:return vy;case 35678:case 36198:case 36298:case 36306:case 35682:return yy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return by;case 36289:case 36303:case 36311:case 36292:return My}}function Sy(i,e){i.uniform1fv(this.addr,e)}function Ey(i,e){let t=pr(e,this.size,2);i.uniform2fv(this.addr,t)}function Ty(i,e){let t=pr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ay(i,e){let t=pr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ry(i,e){let t=pr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Cy(i,e){let t=pr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Py(i,e){let t=pr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Iy(i,e){i.uniform1iv(this.addr,e)}function Ly(i,e){i.uniform2iv(this.addr,e)}function Dy(i,e){i.uniform3iv(this.addr,e)}function Uy(i,e){i.uniform4iv(this.addr,e)}function Ny(i,e){i.uniform1uiv(this.addr,e)}function Oy(i,e){i.uniform2uiv(this.addr,e)}function ky(i,e){i.uniform3uiv(this.addr,e)}function Fy(i,e){i.uniform4uiv(this.addr,e)}function By(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Rf,r[o])}function zy(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Pf,r[o])}function Hy(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||If,r[o])}function Vy(i,e,t){let n=this.cache,s=e.length,r=Va(t,s);Yt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Cf,r[o])}function Gy(i){switch(i){case 5126:return Sy;case 35664:return Ey;case 35665:return Ty;case 35666:return Ay;case 35674:return Ry;case 35675:return Cy;case 35676:return Py;case 5124:case 35670:return Iy;case 35667:case 35671:return Ly;case 35668:case 35672:return Dy;case 35669:case 35673:return Uy;case 5125:return Ny;case 36294:return Oy;case 36295:return ky;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Vy}}var ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},sh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gy(t.type)}},rh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ol=/(\w+)(\])?(\[|\.)?/g;function Gd(i,e){i.seq.push(e),i.map[e.id]=e}function Wy(i,e,t){let n=i.name,s=n.length;for(ol.lastIndex=0;;){let r=ol.exec(n),o=ol.lastIndex,a=r[1],c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Gd(t,h===void 0?new ih(a,i,e):new sh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new rh(a),Gd(t,d)),t=d}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Wy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Wd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var $y=37297,Xy=0;function qy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var $d=new ot;function jy(i){gt._getMatrix($d,gt.workingColorSpace,i);let e=`mat3( ${$d.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case Ha:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Xd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+qy(i.getShaderSource(e),o)}else return s}function Yy(i,e){let t=jy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zy(i,e){let t;switch(e){case ag:t="Linear";break;case cg:t="Reinhard";break;case lg:t="Cineon";break;case Oh:t="ACESFilmic";break;case ug:t="AgX";break;case dg:t="Neutral";break;case hg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var sa=new D;function Jy(){gt.getLuminanceCoefficients(sa);let i=sa.x.toFixed(4),e=sa.y.toFixed(4),t=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(kr).join(`
`)}function Qy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ex(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function kr(i){return i!==""}function qd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(i){return i.replace(tx,ix)}var nx=new Map;function ix(i,e){let t=ct[e];if(t===void 0){let n=nx.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oh(t)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(i){return i.replace(sx,rx)}function rx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function ox(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ba?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zm?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function ax(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sr:case rr:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function cx(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case rr:e="ENVMAP_MODE_REFRACTION";break}return e}function lx(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hf:e="ENVMAP_BLENDING_MULTIPLY";break;case rg:e="ENVMAP_BLENDING_MIX";break;case og:e="ENVMAP_BLENDING_ADD";break}return e}function hx(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function ux(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=ox(t),h=ax(t),u=cx(t),d=lx(t),m=hx(t),p=Ky(t),x=Qy(r),y=s.createProgram(),v,g,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(kr).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(kr).join(`
`),g.length>0&&(g+=`
`)):(v=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(kr).join(`
`),g=[Zd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gi?"#define TONE_MAPPING":"",t.toneMapping!==Gi?ct.tonemapping_pars_fragment:"",t.toneMapping!==Gi?Zy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Yy("linearToOutputTexel",t.outputColorSpace),Jy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(kr).join(`
`)),o=oh(o),o=qd(o,t),o=jd(o,t),a=oh(a),a=qd(a,t),a=jd(a,t),o=Yd(o),a=Yd(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let R=A+v+o,M=A+g+a,H=Wd(s,s.VERTEX_SHADER,R),L=Wd(s,s.FRAGMENT_SHADER,M);s.attachShader(y,H),s.attachShader(y,L),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function O(k){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(y).trim(),Z=s.getShaderInfoLog(H).trim(),Q=s.getShaderInfoLog(L).trim(),pe=!0,P=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(pe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,H,L);else{let B=Xd(s,H,"vertex"),F=Xd(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+K+`
`+B+`
`+F)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Z===""||Q==="")&&(P=!1);P&&(k.diagnostics={runnable:pe,programLog:K,vertexShader:{log:Z,prefix:v},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(H),s.deleteShader(L),z=new nr(s,y),b=ex(s,y)}let z;this.getUniforms=function(){return z===void 0&&O(this),z};let b;this.getAttributes=function(){return b===void 0&&O(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,$y)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xy++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=H,this.fragmentShader=L,this}var dx=0,ah=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ch(e),t.set(e,n)),n}},ch=class{constructor(e){this.id=dx++,this.code=e,this.usedTimes=0}};function fx(i,e,t,n,s,r,o){let a=new Xr,c=new ah,h=new Set,u=[],d=s.logarithmicDepthBuffer,m=s.vertexTextures,p=s.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return h.add(b),b===0?"uv":`uv${b}`}function v(b,E,k,K,Z){let Q=K.fog,pe=Z.geometry,P=b.isMeshStandardMaterial?K.environment:null,B=(b.isMeshStandardMaterial?t:e).get(b.envMap||P),F=B&&B.mapping===za?B.image.height:null,se=x[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ee=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,he=ee!==void 0?ee.length:0,ie=0;pe.morphAttributes.position!==void 0&&(ie=1),pe.morphAttributes.normal!==void 0&&(ie=2),pe.morphAttributes.color!==void 0&&(ie=3);let ke,j,oe,De;if(se){let dt=oi[se];ke=dt.vertexShader,j=dt.fragmentShader}else ke=b.vertexShader,j=b.fragmentShader,c.update(b),oe=c.getVertexShaderID(b),De=c.getFragmentShaderID(b);let ye=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Te=Z.isInstancedMesh===!0,et=Z.isBatchedMesh===!0,vt=!!b.map,We=!!b.matcap,je=!!B,G=!!b.aoMap,rn=!!b.lightMap,st=!!b.bumpMap,rt=!!b.normalMap,$e=!!b.displacementMap,ht=!!b.emissiveMap,Ye=!!b.metalnessMap,C=!!b.roughnessMap,S=b.anisotropy>0,J=b.clearcoat>0,ce=b.dispersion>0,ue=b.iridescence>0,ae=b.sheen>0,Ue=b.transmission>0,Se=S&&!!b.anisotropyMap,Ne=J&&!!b.clearcoatMap,Ze=J&&!!b.clearcoatNormalMap,me=J&&!!b.clearcoatRoughnessMap,_e=ue&&!!b.iridescenceMap,Pe=ue&&!!b.iridescenceThicknessMap,Je=ae&&!!b.sheenColorMap,Fe=ae&&!!b.sheenRoughnessMap,ut=!!b.specularMap,tt=!!b.specularColorMap,St=!!b.specularIntensityMap,W=Ue&&!!b.transmissionMap,Ce=Ue&&!!b.thicknessMap,re=!!b.gradientMap,de=!!b.alphaMap,Ie=b.alphaTest>0,Le=!!b.alphaHash,nt=!!b.extensions,yt=Gi;b.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(yt=i.toneMapping);let Y={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:ke,fragmentShader:j,defines:b.defines,customVertexShaderID:oe,customFragmentShaderID:De,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:et,batchingColor:et&&Z._colorsTexture!==null,instancing:Te,instancingColor:Te&&Z.instanceColor!==null,instancingMorph:Te&&Z.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:dr,alphaToCoverage:!!b.alphaToCoverage,map:vt,matcap:We,envMap:je,envMapMode:je&&B.mapping,envMapCubeUVHeight:F,aoMap:G,lightMap:rn,bumpMap:st,normalMap:rt,displacementMap:m&&$e,emissiveMap:ht,normalMapObjectSpace:rt&&b.normalMapType===gg,normalMapTangentSpace:rt&&b.normalMapType===Mf,metalnessMap:Ye,roughnessMap:C,anisotropy:S,anisotropyMap:Se,clearcoat:J,clearcoatMap:Ne,clearcoatNormalMap:Ze,clearcoatRoughnessMap:me,dispersion:ce,iridescence:ue,iridescenceMap:_e,iridescenceThicknessMap:Pe,sheen:ae,sheenColorMap:Je,sheenRoughnessMap:Fe,specularMap:ut,specularColorMap:tt,specularIntensityMap:St,transmission:Ue,transmissionMap:W,thicknessMap:Ce,gradientMap:re,opaque:b.transparent===!1&&b.blending===Qs&&b.alphaToCoverage===!1,alphaMap:de,alphaTest:Ie,alphaHash:Le,combine:b.combine,mapUv:vt&&y(b.map.channel),aoMapUv:G&&y(b.aoMap.channel),lightMapUv:rn&&y(b.lightMap.channel),bumpMapUv:st&&y(b.bumpMap.channel),normalMapUv:rt&&y(b.normalMap.channel),displacementMapUv:$e&&y(b.displacementMap.channel),emissiveMapUv:ht&&y(b.emissiveMap.channel),metalnessMapUv:Ye&&y(b.metalnessMap.channel),roughnessMapUv:C&&y(b.roughnessMap.channel),anisotropyMapUv:Se&&y(b.anisotropyMap.channel),clearcoatMapUv:Ne&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Ze&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&y(b.sheenRoughnessMap.channel),specularMapUv:ut&&y(b.specularMap.channel),specularColorMapUv:tt&&y(b.specularColorMap.channel),specularIntensityMapUv:St&&y(b.specularIntensityMap.channel),transmissionMapUv:W&&y(b.transmissionMap.channel),thicknessMapUv:Ce&&y(b.thicknessMap.channel),alphaMapUv:de&&y(b.alphaMap.channel),vertexTangents:!!pe.attributes.tangent&&(rt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!pe.attributes.uv&&(vt||de),fog:!!Q,useFog:b.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:xe,skinning:Z.isSkinnedMesh===!0,morphTargets:pe.morphAttributes.position!==void 0,morphNormals:pe.morphAttributes.normal!==void 0,morphColors:pe.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:ie,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:yt,decodeVideoTexture:vt&&b.map.isVideoTexture===!0&&gt.getTransfer(b.map.colorSpace)===Tt,decodeVideoTextureEmissive:ht&&b.emissiveMap.isVideoTexture===!0&&gt.getTransfer(b.emissiveMap.colorSpace)===Tt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Sn,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:nt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&b.extensions.multiDraw===!0||et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Y.vertexUv1s=h.has(1),Y.vertexUv2s=h.has(2),Y.vertexUv3s=h.has(3),h.clear(),Y}function g(b){let E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(let k in b.defines)E.push(k),E.push(b.defines[k]);return b.isRawShaderMaterial===!1&&(A(E,b),R(E,b),E.push(i.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function A(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function R(b,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),b.push(a.mask)}function M(b){let E=x[b.type],k;if(E){let K=oi[E];k=i0.clone(K.uniforms)}else k=b.uniforms;return k}function H(b,E){let k;for(let K=0,Z=u.length;K<Z;K++){let Q=u[K];if(Q.cacheKey===E){k=Q,++k.usedTimes;break}}return k===void 0&&(k=new ux(i,E,b,r),u.push(k)),k}function L(b){if(--b.usedTimes===0){let E=u.indexOf(b);u[E]=u[u.length-1],u.pop(),b.destroy()}}function O(b){c.remove(b)}function z(){c.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:M,acquireProgram:H,releaseProgram:L,releaseShaderCache:O,programs:u,dispose:z}}function px(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function mx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Jd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,m,p,x,y,v){let g=i[e];return g===void 0?(g={id:d.id,object:d,geometry:m,material:p,groupOrder:x,renderOrder:d.renderOrder,z:y,group:v},i[e]=g):(g.id=d.id,g.object=d,g.geometry=m,g.material=p,g.groupOrder=x,g.renderOrder=d.renderOrder,g.z=y,g.group=v),e++,g}function a(d,m,p,x,y,v){let g=o(d,m,p,x,y,v);p.transmission>0?n.push(g):p.transparent===!0?s.push(g):t.push(g)}function c(d,m,p,x,y,v){let g=o(d,m,p,x,y,v);p.transmission>0?n.unshift(g):p.transparent===!0?s.unshift(g):t.unshift(g)}function h(d,m){t.length>1&&t.sort(d||mx),n.length>1&&n.sort(m||Jd),s.length>1&&s.sort(m||Jd)}function u(){for(let d=e,m=i.length;d<m;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function gx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Kd,i.set(n,[o])):s>=r.length?(o=new Kd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _x(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new lt};break;case"SpotLight":t={position:new D,direction:new D,color:new lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new lt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new lt,groundColor:new lt};break;case"RectAreaLight":t={color:new lt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function vx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new we,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var yx=0;function xx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bx(i){let e=new _x,t=vx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new D);let s=new D,r=new Ft,o=new Ft;function a(h){let u=0,d=0,m=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,x=0,y=0,v=0,g=0,A=0,R=0,M=0,H=0,L=0,O=0;h.sort(xx);for(let b=0,E=h.length;b<E;b++){let k=h[b],K=k.color,Z=k.intensity,Q=k.distance,pe=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=K.r*Z,d+=K.g*Z,m+=K.b*Z;else if(k.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(k.sh.coefficients[P],Z);O++}else if(k.isDirectionalLight){let P=e.get(k);if(P.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,F=t.get(k);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=pe,n.directionalShadowMatrix[p]=k.shadow.matrix,A++}n.directional[p]=P,p++}else if(k.isSpotLight){let P=e.get(k);P.position.setFromMatrixPosition(k.matrixWorld),P.color.copy(K).multiplyScalar(Z),P.distance=Q,P.coneCos=Math.cos(k.angle),P.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),P.decay=k.decay,n.spot[y]=P;let B=k.shadow;if(k.map&&(n.spotLightMap[H]=k.map,H++,B.updateMatrices(k),k.castShadow&&L++),n.spotLightMatrix[y]=B.matrix,k.castShadow){let F=t.get(k);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,n.spotShadow[y]=F,n.spotShadowMap[y]=pe,M++}y++}else if(k.isRectAreaLight){let P=e.get(k);P.color.copy(K).multiplyScalar(Z),P.halfWidth.set(k.width*.5,0,0),P.halfHeight.set(0,k.height*.5,0),n.rectArea[v]=P,v++}else if(k.isPointLight){let P=e.get(k);if(P.color.copy(k.color).multiplyScalar(k.intensity),P.distance=k.distance,P.decay=k.decay,k.castShadow){let B=k.shadow,F=t.get(k);F.shadowIntensity=B.intensity,F.shadowBias=B.bias,F.shadowNormalBias=B.normalBias,F.shadowRadius=B.radius,F.shadowMapSize=B.mapSize,F.shadowCameraNear=B.camera.near,F.shadowCameraFar=B.camera.far,n.pointShadow[x]=F,n.pointShadowMap[x]=pe,n.pointShadowMatrix[x]=k.shadow.matrix,R++}n.point[x]=P,x++}else if(k.isHemisphereLight){let P=e.get(k);P.skyColor.copy(k.color).multiplyScalar(Z),P.groundColor.copy(k.groundColor).multiplyScalar(Z),n.hemi[g]=P,g++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=m;let z=n.hash;(z.directionalLength!==p||z.pointLength!==x||z.spotLength!==y||z.rectAreaLength!==v||z.hemiLength!==g||z.numDirectionalShadows!==A||z.numPointShadows!==R||z.numSpotShadows!==M||z.numSpotMaps!==H||z.numLightProbes!==O)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=v,n.point.length=x,n.hemi.length=g,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=R,n.pointShadowMap.length=R,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=R,n.spotLightMatrix.length=M+H-L,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=O,z.directionalLength=p,z.pointLength=x,z.spotLength=y,z.rectAreaLength=v,z.hemiLength=g,z.numDirectionalShadows=A,z.numPointShadows=R,z.numSpotShadows=M,z.numSpotMaps=H,z.numLightProbes=O,n.version=yx++)}function c(h,u){let d=0,m=0,p=0,x=0,y=0,v=u.matrixWorldInverse;for(let g=0,A=h.length;g<A;g++){let R=h[g];if(R.isDirectionalLight){let M=n.directional[d];M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),d++}else if(R.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),M.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(v),p++}else if(R.isRectAreaLight){let M=n.rectArea[x];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),o.identity(),r.copy(R.matrixWorld),r.premultiply(v),o.extractRotation(r),M.halfWidth.set(R.width*.5,0,0),M.halfHeight.set(0,R.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),x++}else if(R.isPointLight){let M=n.point[m];M.position.setFromMatrixPosition(R.matrixWorld),M.position.applyMatrix4(v),m++}else if(R.isHemisphereLight){let M=n.hemi[y];M.direction.setFromMatrixPosition(R.matrixWorld),M.direction.transformDirection(v),y++}}}return{setup:a,setupView:c,state:n}}function Qd(i){let e=new bx(i),t=[],n=[];function s(u){h.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Mx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Qd(i),e.set(s,[a])):r>=o.length?(a=new Qd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var lh=class extends fs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=pg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hh=class extends fs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function Ex(i,e,t){let n=new qr,s=new we,r=new we,o=new At,a=new lh({depthPacking:mg}),c=new hh,h={},u=t.maxTextureSize,d={[Wi]:En,[En]:Wi,[Sn]:Sn},m=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new we},radius:{value:4}},vertexShader:wx,fragmentShader:Sx}),p=m.clone();p.defines.HORIZONTAL_PASS=1;let x=new on;x.setAttribute("position",new Vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new He(x,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ba;let g=this.type;this.render=function(L,O,z){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||L.length===0)return;let b=i.getRenderTarget(),E=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Vi),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);let Z=g!==bi&&this.type===bi,Q=g===bi&&this.type!==bi;for(let pe=0,P=L.length;pe<P;pe++){let B=L[pe],F=B.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let se=F.getFrameExtents();if(s.multiply(se),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,F.mapSize.y=r.y)),F.map===null||Z===!0||Q===!0){let he=this.type!==bi?{minFilter:Qn,magFilter:Qn}:{};F.map!==null&&F.map.dispose(),F.map=new Ai(s.x,s.y,he),F.map.texture.name=B.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();let ee=F.getViewportCount();for(let he=0;he<ee;he++){let ie=F.getViewport(he);o.set(r.x*ie.x,r.y*ie.y,r.x*ie.z,r.y*ie.w),K.viewport(o),F.updateMatrices(B,he),n=F.getFrustum(),M(O,z,F.camera,B,this.type)}F.isPointLightShadow!==!0&&this.type===bi&&A(F,z),F.needsUpdate=!1}g=this.type,v.needsUpdate=!1,i.setRenderTarget(b,E,k)};function A(L,O){let z=e.update(y);m.defines.VSM_SAMPLES!==L.blurSamples&&(m.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,m.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ai(s.x,s.y)),m.uniforms.shadow_pass.value=L.map.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(O,null,z,m,y,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(O,null,z,p,y,null)}function R(L,O,z,b){let E=null,k=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(k!==void 0)E=k;else if(E=z.isPointLight===!0?c:a,i.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){let K=E.uuid,Z=O.uuid,Q=h[K];Q===void 0&&(Q={},h[K]=Q);let pe=Q[Z];pe===void 0&&(pe=E.clone(),Q[Z]=pe,O.addEventListener("dispose",H)),E=pe}if(E.visible=O.visible,E.wireframe=O.wireframe,b===bi?E.side=O.shadowSide!==null?O.shadowSide:O.side:E.side=O.shadowSide!==null?O.shadowSide:d[O.side],E.alphaMap=O.alphaMap,E.alphaTest=O.alphaTest,E.map=O.map,E.clipShadows=O.clipShadows,E.clippingPlanes=O.clippingPlanes,E.clipIntersection=O.clipIntersection,E.displacementMap=O.displacementMap,E.displacementScale=O.displacementScale,E.displacementBias=O.displacementBias,E.wireframeLinewidth=O.wireframeLinewidth,E.linewidth=O.linewidth,z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let K=i.properties.get(E);K.light=z}return E}function M(L,O,z,b,E){if(L.visible===!1)return;if(L.layers.test(O.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&E===bi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);let Z=e.update(L),Q=L.material;if(Array.isArray(Q)){let pe=Z.groups;for(let P=0,B=pe.length;P<B;P++){let F=pe[P],se=Q[F.materialIndex];if(se&&se.visible){let ee=R(L,se,b,E);L.onBeforeShadow(i,L,O,z,Z,ee,F),i.renderBufferDirect(z,null,Z,ee,L,F),L.onAfterShadow(i,L,O,z,Z,ee,F)}}}else if(Q.visible){let pe=R(L,Q,b,E);L.onBeforeShadow(i,L,O,z,Z,pe,null),i.renderBufferDirect(z,null,Z,pe,L,null),L.onAfterShadow(i,L,O,z,Z,pe,null)}}let K=L.children;for(let Z=0,Q=K.length;Z<Q;Z++)M(K[Z],O,z,b,E)}function H(L){L.target.removeEventListener("dispose",H);for(let z in h){let b=h[z],E=L.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}var Tx={[pl]:ml,[gl]:yl,[_l]:xl,[ir]:vl,[ml]:pl,[yl]:gl,[xl]:_l,[vl]:ir};function Ax(i,e){function t(){let W=!1,Ce=new At,re=null,de=new At(0,0,0,0);return{setMask:function(Ie){re!==Ie&&!W&&(i.colorMask(Ie,Ie,Ie,Ie),re=Ie)},setLocked:function(Ie){W=Ie},setClear:function(Ie,Le,nt,yt,Y){Y===!0&&(Ie*=yt,Le*=yt,nt*=yt),Ce.set(Ie,Le,nt,yt),de.equals(Ce)===!1&&(i.clearColor(Ie,Le,nt,yt),de.copy(Ce))},reset:function(){W=!1,re=null,de.set(-1,0,0,0)}}}function n(){let W=!1,Ce=!1,re=null,de=null,Ie=null;return{setReversed:function(Le){if(Ce!==Le){let nt=e.get("EXT_clip_control");Ce?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let yt=Ie;Ie=null,this.setClear(yt)}Ce=Le},getReversed:function(){return Ce},setTest:function(Le){Le?ye(i.DEPTH_TEST):xe(i.DEPTH_TEST)},setMask:function(Le){re!==Le&&!W&&(i.depthMask(Le),re=Le)},setFunc:function(Le){if(Ce&&(Le=Tx[Le]),de!==Le){switch(Le){case pl:i.depthFunc(i.NEVER);break;case ml:i.depthFunc(i.ALWAYS);break;case gl:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case vl:i.depthFunc(i.GEQUAL);break;case yl:i.depthFunc(i.GREATER);break;case xl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=Le}},setLocked:function(Le){W=Le},setClear:function(Le){Ie!==Le&&(Ce&&(Le=1-Le),i.clearDepth(Le),Ie=Le)},reset:function(){W=!1,re=null,de=null,Ie=null,Ce=!1}}}function s(){let W=!1,Ce=null,re=null,de=null,Ie=null,Le=null,nt=null,yt=null,Y=null;return{setTest:function(dt){W||(dt?ye(i.STENCIL_TEST):xe(i.STENCIL_TEST))},setMask:function(dt){Ce!==dt&&!W&&(i.stencilMask(dt),Ce=dt)},setFunc:function(dt,Mn,Pn){(re!==dt||de!==Mn||Ie!==Pn)&&(i.stencilFunc(dt,Mn,Pn),re=dt,de=Mn,Ie=Pn)},setOp:function(dt,Mn,Pn){(Le!==dt||nt!==Mn||yt!==Pn)&&(i.stencilOp(dt,Mn,Pn),Le=dt,nt=Mn,yt=Pn)},setLocked:function(dt){W=dt},setClear:function(dt){Y!==dt&&(i.clearStencil(dt),Y=dt)},reset:function(){W=!1,Ce=null,re=null,de=null,Ie=null,Le=null,nt=null,yt=null,Y=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,h=new WeakMap,u={},d={},m=new WeakMap,p=[],x=null,y=!1,v=null,g=null,A=null,R=null,M=null,H=null,L=null,O=new lt(0,0,0),z=0,b=!1,E=null,k=null,K=null,Z=null,Q=null,pe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,B=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=B>=1):F.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=B>=2);let se=null,ee={},he=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),ke=new At().fromArray(he),j=new At().fromArray(ie);function oe(W,Ce,re,de){let Ie=new Uint8Array(4),Le=i.createTexture();i.bindTexture(W,Le),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<re;nt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,Ie):i.texImage2D(Ce+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ie);return Le}let De={};De[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(i.DEPTH_TEST),o.setFunc(ir),st(!1),rt(ed),ye(i.CULL_FACE),G(Vi);function ye(W){u[W]!==!0&&(i.enable(W),u[W]=!0)}function xe(W){u[W]!==!1&&(i.disable(W),u[W]=!1)}function Te(W,Ce){return d[W]!==Ce?(i.bindFramebuffer(W,Ce),d[W]=Ce,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ce),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function et(W,Ce){let re=p,de=!1;if(W){re=m.get(Ce),re===void 0&&(re=[],m.set(Ce,re));let Ie=W.textures;if(re.length!==Ie.length||re[0]!==i.COLOR_ATTACHMENT0){for(let Le=0,nt=Ie.length;Le<nt;Le++)re[Le]=i.COLOR_ATTACHMENT0+Le;re.length=Ie.length,de=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,de=!0);de&&i.drawBuffers(re)}function vt(W){return x!==W?(i.useProgram(W),x=W,!0):!1}let We={[os]:i.FUNC_ADD,[Vm]:i.FUNC_SUBTRACT,[Gm]:i.FUNC_REVERSE_SUBTRACT};We[Wm]=i.MIN,We[$m]=i.MAX;let je={[Xm]:i.ZERO,[qm]:i.ONE,[jm]:i.SRC_COLOR,[dl]:i.SRC_ALPHA,[eg]:i.SRC_ALPHA_SATURATE,[Km]:i.DST_COLOR,[Zm]:i.DST_ALPHA,[Ym]:i.ONE_MINUS_SRC_COLOR,[fl]:i.ONE_MINUS_SRC_ALPHA,[Qm]:i.ONE_MINUS_DST_COLOR,[Jm]:i.ONE_MINUS_DST_ALPHA,[tg]:i.CONSTANT_COLOR,[ng]:i.ONE_MINUS_CONSTANT_COLOR,[ig]:i.CONSTANT_ALPHA,[sg]:i.ONE_MINUS_CONSTANT_ALPHA};function G(W,Ce,re,de,Ie,Le,nt,yt,Y,dt){if(W===Vi){y===!0&&(xe(i.BLEND),y=!1);return}if(y===!1&&(ye(i.BLEND),y=!0),W!==Hm){if(W!==v||dt!==b){if((g!==os||M!==os)&&(i.blendEquation(i.FUNC_ADD),g=os,M=os),dt)switch(W){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case td:i.blendFunc(i.ONE,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case id:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case td:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case id:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}A=null,R=null,H=null,L=null,O.set(0,0,0),z=0,v=W,b=dt}return}Ie=Ie||Ce,Le=Le||re,nt=nt||de,(Ce!==g||Ie!==M)&&(i.blendEquationSeparate(We[Ce],We[Ie]),g=Ce,M=Ie),(re!==A||de!==R||Le!==H||nt!==L)&&(i.blendFuncSeparate(je[re],je[de],je[Le],je[nt]),A=re,R=de,H=Le,L=nt),(yt.equals(O)===!1||Y!==z)&&(i.blendColor(yt.r,yt.g,yt.b,Y),O.copy(yt),z=Y),v=W,b=!1}function rn(W,Ce){W.side===Sn?xe(i.CULL_FACE):ye(i.CULL_FACE);let re=W.side===En;Ce&&(re=!re),st(re),W.blending===Qs&&W.transparent===!1?G(Vi):G(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),r.setMask(W.colorWrite);let de=W.stencilWrite;a.setTest(de),de&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),ht(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ye(i.SAMPLE_ALPHA_TO_COVERAGE):xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(W){E!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),E=W)}function rt(W){W!==Fm?(ye(i.CULL_FACE),W!==k&&(W===ed?i.cullFace(i.BACK):W===Bm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xe(i.CULL_FACE),k=W}function $e(W){W!==K&&(P&&i.lineWidth(W),K=W)}function ht(W,Ce,re){W?(ye(i.POLYGON_OFFSET_FILL),(Z!==Ce||Q!==re)&&(i.polygonOffset(Ce,re),Z=Ce,Q=re)):xe(i.POLYGON_OFFSET_FILL)}function Ye(W){W?ye(i.SCISSOR_TEST):xe(i.SCISSOR_TEST)}function C(W){W===void 0&&(W=i.TEXTURE0+pe-1),se!==W&&(i.activeTexture(W),se=W)}function S(W,Ce,re){re===void 0&&(se===null?re=i.TEXTURE0+pe-1:re=se);let de=ee[re];de===void 0&&(de={type:void 0,texture:void 0},ee[re]=de),(de.type!==W||de.texture!==Ce)&&(se!==re&&(i.activeTexture(re),se=re),i.bindTexture(W,Ce||De[W]),de.type=W,de.texture=Ce)}function J(){let W=ee[se];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ce(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ae(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ue(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ne(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ze(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Je(W){ke.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ke.copy(W))}function Fe(W){j.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),j.copy(W))}function ut(W,Ce){let re=h.get(Ce);re===void 0&&(re=new WeakMap,h.set(Ce,re));let de=re.get(W);de===void 0&&(de=i.getUniformBlockIndex(Ce,W.name),re.set(W,de))}function tt(W,Ce){let de=h.get(Ce).get(W);c.get(Ce)!==de&&(i.uniformBlockBinding(Ce,de,W.__bindingPointIndex),c.set(Ce,de))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,ee={},d={},m=new WeakMap,p=[],x=null,y=!1,v=null,g=null,A=null,R=null,M=null,H=null,L=null,O=new lt(0,0,0),z=0,b=!1,E=null,k=null,K=null,Z=null,Q=null,ke.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ye,disable:xe,bindFramebuffer:Te,drawBuffers:et,useProgram:vt,setBlending:G,setMaterial:rn,setFlipSided:st,setCullFace:rt,setLineWidth:$e,setPolygonOffset:ht,setScissorTest:Ye,activeTexture:C,bindTexture:S,unbindTexture:J,compressedTexImage2D:ce,compressedTexImage3D:ue,texImage2D:_e,texImage3D:Pe,updateUBOMapping:ut,uniformBlockBinding:tt,texStorage2D:Ze,texStorage3D:me,texSubImage2D:ae,texSubImage3D:Ue,compressedTexSubImage2D:Se,compressedTexSubImage3D:Ne,scissor:Je,viewport:Fe,reset:St}}function ef(i,e,t,n){let s=Rx(n);switch(t){case mf:return i*e;case _f:return i*e;case vf:return i*e*2;case yf:return i*e/s.components*s.byteLength;case zh:return i*e/s.components*s.byteLength;case xf:return i*e*2/s.components*s.byteLength;case Hh:return i*e*2/s.components*s.byteLength;case gf:return i*e*3/s.components*s.byteLength;case Kn:return i*e*4/s.components*s.byteLength;case Vh:return i*e*4/s.components*s.byteLength;case aa:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case la:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Rl:return Math.max(i,16)*Math.max(e,8)/4;case El:case Al:return Math.max(i,8)*Math.max(e,8)/2;case Cl:case Pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case kl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Wl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ua:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bf:case jl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rx(i){switch(i){case Ei:case df:return{byteLength:1,components:1};case Gr:case ff:case to:return{byteLength:2,components:1};case Fh:case Bh:return{byteLength:2,components:4};case us:case kh:case Mi:return{byteLength:4,components:1};case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Cx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new we,u=new WeakMap,d,m=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,S){return p?new OffscreenCanvas(C,S):pa("canvas")}function y(C,S,J){let ce=1,ue=Ye(C);if((ue.width>J||ue.height>J)&&(ce=J/Math.max(ue.width,ue.height)),ce<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let ae=Math.floor(ce*ue.width),Ue=Math.floor(ce*ue.height);d===void 0&&(d=x(ae,Ue));let Se=S?x(ae,Ue):d;return Se.width=ae,Se.height=Ue,Se.getContext("2d").drawImage(C,0,0,ae,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ae+"x"+Ue+")."),Se}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),C;return C}function v(C){return C.generateMipmaps}function g(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function R(C,S,J,ce,ue=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ae=S;if(S===i.RED&&(J===i.FLOAT&&(ae=i.R32F),J===i.HALF_FLOAT&&(ae=i.R16F),J===i.UNSIGNED_BYTE&&(ae=i.R8)),S===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.R8UI),J===i.UNSIGNED_SHORT&&(ae=i.R16UI),J===i.UNSIGNED_INT&&(ae=i.R32UI),J===i.BYTE&&(ae=i.R8I),J===i.SHORT&&(ae=i.R16I),J===i.INT&&(ae=i.R32I)),S===i.RG&&(J===i.FLOAT&&(ae=i.RG32F),J===i.HALF_FLOAT&&(ae=i.RG16F),J===i.UNSIGNED_BYTE&&(ae=i.RG8)),S===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RG8UI),J===i.UNSIGNED_SHORT&&(ae=i.RG16UI),J===i.UNSIGNED_INT&&(ae=i.RG32UI),J===i.BYTE&&(ae=i.RG8I),J===i.SHORT&&(ae=i.RG16I),J===i.INT&&(ae=i.RG32I)),S===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGB16UI),J===i.UNSIGNED_INT&&(ae=i.RGB32UI),J===i.BYTE&&(ae=i.RGB8I),J===i.SHORT&&(ae=i.RGB16I),J===i.INT&&(ae=i.RGB32I)),S===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ae=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ae=i.RGBA16UI),J===i.UNSIGNED_INT&&(ae=i.RGBA32UI),J===i.BYTE&&(ae=i.RGBA8I),J===i.SHORT&&(ae=i.RGBA16I),J===i.INT&&(ae=i.RGBA32I)),S===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(ae=i.RGB9_E5),S===i.RGBA){let Ue=ue?Ha:gt.getTransfer(ce);J===i.FLOAT&&(ae=i.RGBA32F),J===i.HALF_FLOAT&&(ae=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ae=Ue===Tt?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ae=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ae=i.RGB5_A1)}return(ae===i.R16F||ae===i.R32F||ae===i.RG16F||ae===i.RG32F||ae===i.RGBA16F||ae===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function M(C,S){let J;return C?S===null||S===us||S===or?J=i.DEPTH24_STENCIL8:S===Mi?J=i.DEPTH32F_STENCIL8:S===Gr&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===us||S===or?J=i.DEPTH_COMPONENT24:S===Mi?J=i.DEPTH_COMPONENT32F:S===Gr&&(J=i.DEPTH_COMPONENT16),J}function H(C,S){return v(C)===!0||C.isFramebufferTexture&&C.minFilter!==Qn&&C.minFilter!==ai?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function L(C){let S=C.target;S.removeEventListener("dispose",L),z(S),S.isVideoTexture&&u.delete(S)}function O(C){let S=C.target;S.removeEventListener("dispose",O),E(S)}function z(C){let S=n.get(C);if(S.__webglInit===void 0)return;let J=C.source,ce=m.get(J);if(ce){let ue=ce[S.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&b(C),Object.keys(ce).length===0&&m.delete(J)}n.remove(C)}function b(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let J=C.source,ce=m.get(J);delete ce[S.__cacheKey],o.memory.textures--}function E(C){let S=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(S.__webglFramebuffer[ce]))for(let ue=0;ue<S.__webglFramebuffer[ce].length;ue++)i.deleteFramebuffer(S.__webglFramebuffer[ce][ue]);else i.deleteFramebuffer(S.__webglFramebuffer[ce]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ce])}else{if(Array.isArray(S.__webglFramebuffer))for(let ce=0;ce<S.__webglFramebuffer.length;ce++)i.deleteFramebuffer(S.__webglFramebuffer[ce]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ce=0;ce<S.__webglColorRenderbuffer.length;ce++)S.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ce]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let J=C.textures;for(let ce=0,ue=J.length;ce<ue;ce++){let ae=n.get(J[ce]);ae.__webglTexture&&(i.deleteTexture(ae.__webglTexture),o.memory.textures--),n.remove(J[ce])}n.remove(C)}let k=0;function K(){k=0}function Z(){let C=k;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),k+=1,C}function Q(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function pe(C,S){let J=n.get(C);if(C.isVideoTexture&&$e(C),C.isRenderTargetTexture===!1&&C.version>0&&J.__version!==C.version){let ce=C.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(J,C,S);return}}t.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+S)}function P(C,S){let J=n.get(C);if(C.version>0&&J.__version!==C.version){j(J,C,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+S)}function B(C,S){let J=n.get(C);if(C.version>0&&J.__version!==C.version){j(J,C,S);return}t.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+S)}function F(C,S){let J=n.get(C);if(C.version>0&&J.__version!==C.version){oe(J,C,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+S)}let se={[wl]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[Sl]:i.MIRRORED_REPEAT},ee={[Qn]:i.NEAREST,[fg]:i.NEAREST_MIPMAP_NEAREST,[Fo]:i.NEAREST_MIPMAP_LINEAR,[ai]:i.LINEAR,[Dc]:i.LINEAR_MIPMAP_NEAREST,[hs]:i.LINEAR_MIPMAP_LINEAR},he={[_g]:i.NEVER,[wg]:i.ALWAYS,[vg]:i.LESS,[wf]:i.LEQUAL,[yg]:i.EQUAL,[Mg]:i.GEQUAL,[xg]:i.GREATER,[bg]:i.NOTEQUAL};function ie(C,S){if(S.type===Mi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===ai||S.magFilter===Dc||S.magFilter===Fo||S.magFilter===hs||S.minFilter===ai||S.minFilter===Dc||S.minFilter===Fo||S.minFilter===hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,se[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,se[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,se[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ee[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ee[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,he[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Qn||S.minFilter!==Fo&&S.minFilter!==hs||S.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ke(C,S){let J=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L));let ce=S.source,ue=m.get(ce);ue===void 0&&(ue={},m.set(ce,ue));let ae=Q(S);if(ae!==C.__cacheKey){ue[ae]===void 0&&(ue[ae]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,J=!0),ue[ae].usedTimes++;let Ue=ue[C.__cacheKey];Ue!==void 0&&(ue[C.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(S)),C.__cacheKey=ae,C.__webglTexture=ue[ae].texture}return J}function j(C,S,J){let ce=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ce=i.TEXTURE_3D);let ue=ke(C,S),ae=S.source;t.bindTexture(ce,C.__webglTexture,i.TEXTURE0+J);let Ue=n.get(ae);if(ae.version!==Ue.__version||ue===!0){t.activeTexture(i.TEXTURE0+J);let Se=gt.getPrimaries(gt.workingColorSpace),Ne=S.colorSpace===Hi?null:gt.getPrimaries(S.colorSpace),Ze=S.colorSpace===Hi||Se===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let me=y(S.image,!1,s.maxTextureSize);me=ht(S,me);let _e=r.convert(S.format,S.colorSpace),Pe=r.convert(S.type),Je=R(S.internalFormat,_e,Pe,S.colorSpace,S.isVideoTexture);ie(ce,S);let Fe,ut=S.mipmaps,tt=S.isVideoTexture!==!0,St=Ue.__version===void 0||ue===!0,W=ae.dataReady,Ce=H(S,me);if(S.isDepthTexture)Je=M(S.format===ar,S.type),St&&(tt?t.texStorage2D(i.TEXTURE_2D,1,Je,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,Je,me.width,me.height,0,_e,Pe,null));else if(S.isDataTexture)if(ut.length>0){tt&&St&&t.texStorage2D(i.TEXTURE_2D,Ce,Je,ut[0].width,ut[0].height);for(let re=0,de=ut.length;re<de;re++)Fe=ut[re],tt?W&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Fe.width,Fe.height,_e,Pe,Fe.data):t.texImage2D(i.TEXTURE_2D,re,Je,Fe.width,Fe.height,0,_e,Pe,Fe.data);S.generateMipmaps=!1}else tt?(St&&t.texStorage2D(i.TEXTURE_2D,Ce,Je,me.width,me.height),W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,_e,Pe,me.data)):t.texImage2D(i.TEXTURE_2D,0,Je,me.width,me.height,0,_e,Pe,me.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){tt&&St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Je,ut[0].width,ut[0].height,me.depth);for(let re=0,de=ut.length;re<de;re++)if(Fe=ut[re],S.format!==Kn)if(_e!==null)if(tt){if(W)if(S.layerUpdates.size>0){let Ie=ef(Fe.width,Fe.height,S.format,S.type);for(let Le of S.layerUpdates){let nt=Fe.data.subarray(Le*Ie/Fe.data.BYTES_PER_ELEMENT,(Le+1)*Ie/Fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,Le,Fe.width,Fe.height,1,_e,nt)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Fe.width,Fe.height,me.depth,_e,Fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,re,Je,Fe.width,Fe.height,me.depth,0,Fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?W&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,re,0,0,0,Fe.width,Fe.height,me.depth,_e,Pe,Fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,re,Je,Fe.width,Fe.height,me.depth,0,_e,Pe,Fe.data)}else{tt&&St&&t.texStorage2D(i.TEXTURE_2D,Ce,Je,ut[0].width,ut[0].height);for(let re=0,de=ut.length;re<de;re++)Fe=ut[re],S.format!==Kn?_e!==null?tt?W&&t.compressedTexSubImage2D(i.TEXTURE_2D,re,0,0,Fe.width,Fe.height,_e,Fe.data):t.compressedTexImage2D(i.TEXTURE_2D,re,Je,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?W&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,Fe.width,Fe.height,_e,Pe,Fe.data):t.texImage2D(i.TEXTURE_2D,re,Je,Fe.width,Fe.height,0,_e,Pe,Fe.data)}else if(S.isDataArrayTexture)if(tt){if(St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,Je,me.width,me.height,me.depth),W)if(S.layerUpdates.size>0){let re=ef(me.width,me.height,S.format,S.type);for(let de of S.layerUpdates){let Ie=me.data.subarray(de*re/me.data.BYTES_PER_ELEMENT,(de+1)*re/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,me.width,me.height,1,_e,Pe,Ie)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,_e,Pe,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Je,me.width,me.height,me.depth,0,_e,Pe,me.data);else if(S.isData3DTexture)tt?(St&&t.texStorage3D(i.TEXTURE_3D,Ce,Je,me.width,me.height,me.depth),W&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,_e,Pe,me.data)):t.texImage3D(i.TEXTURE_3D,0,Je,me.width,me.height,me.depth,0,_e,Pe,me.data);else if(S.isFramebufferTexture){if(St)if(tt)t.texStorage2D(i.TEXTURE_2D,Ce,Je,me.width,me.height);else{let re=me.width,de=me.height;for(let Ie=0;Ie<Ce;Ie++)t.texImage2D(i.TEXTURE_2D,Ie,Je,re,de,0,_e,Pe,null),re>>=1,de>>=1}}else if(ut.length>0){if(tt&&St){let re=Ye(ut[0]);t.texStorage2D(i.TEXTURE_2D,Ce,Je,re.width,re.height)}for(let re=0,de=ut.length;re<de;re++)Fe=ut[re],tt?W&&t.texSubImage2D(i.TEXTURE_2D,re,0,0,_e,Pe,Fe):t.texImage2D(i.TEXTURE_2D,re,Je,_e,Pe,Fe);S.generateMipmaps=!1}else if(tt){if(St){let re=Ye(me);t.texStorage2D(i.TEXTURE_2D,Ce,Je,re.width,re.height)}W&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Pe,me)}else t.texImage2D(i.TEXTURE_2D,0,Je,_e,Pe,me);v(S)&&g(ce),Ue.__version=ae.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function oe(C,S,J){if(S.image.length!==6)return;let ce=ke(C,S),ue=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+J);let ae=n.get(ue);if(ue.version!==ae.__version||ce===!0){t.activeTexture(i.TEXTURE0+J);let Ue=gt.getPrimaries(gt.workingColorSpace),Se=S.colorSpace===Hi?null:gt.getPrimaries(S.colorSpace),Ne=S.colorSpace===Hi||Ue===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne);let Ze=S.isCompressedTexture||S.image[0].isCompressedTexture,me=S.image[0]&&S.image[0].isDataTexture,_e=[];for(let de=0;de<6;de++)!Ze&&!me?_e[de]=y(S.image[de],!0,s.maxCubemapSize):_e[de]=me?S.image[de].image:S.image[de],_e[de]=ht(S,_e[de]);let Pe=_e[0],Je=r.convert(S.format,S.colorSpace),Fe=r.convert(S.type),ut=R(S.internalFormat,Je,Fe,S.colorSpace),tt=S.isVideoTexture!==!0,St=ae.__version===void 0||ce===!0,W=ue.dataReady,Ce=H(S,Pe);ie(i.TEXTURE_CUBE_MAP,S);let re;if(Ze){tt&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ut,Pe.width,Pe.height);for(let de=0;de<6;de++){re=_e[de].mipmaps;for(let Ie=0;Ie<re.length;Ie++){let Le=re[Ie];S.format!==Kn?Je!==null?tt?W&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,Le.width,Le.height,Je,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,ut,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,0,0,Le.width,Le.height,Je,Fe,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie,ut,Le.width,Le.height,0,Je,Fe,Le.data)}}}else{if(re=S.mipmaps,tt&&St){re.length>0&&Ce++;let de=Ye(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,ut,de.width,de.height)}for(let de=0;de<6;de++)if(me){tt?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,_e[de].width,_e[de].height,Je,Fe,_e[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ut,_e[de].width,_e[de].height,0,Je,Fe,_e[de].data);for(let Ie=0;Ie<re.length;Ie++){let nt=re[Ie].image[de].image;tt?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,nt.width,nt.height,Je,Fe,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,ut,nt.width,nt.height,0,Je,Fe,nt.data)}}else{tt?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,Je,Fe,_e[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,ut,Je,Fe,_e[de]);for(let Ie=0;Ie<re.length;Ie++){let Le=re[Ie];tt?W&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,0,0,Je,Fe,Le.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ie+1,ut,Je,Fe,Le.image[de])}}}v(S)&&g(i.TEXTURE_CUBE_MAP),ae.__version=ue.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function De(C,S,J,ce,ue,ae){let Ue=r.convert(J.format,J.colorSpace),Se=r.convert(J.type),Ne=R(J.internalFormat,Ue,Se,J.colorSpace),Ze=n.get(S),me=n.get(J);if(me.__renderTarget=S,!Ze.__hasExternalTextures){let _e=Math.max(1,S.width>>ae),Pe=Math.max(1,S.height>>ae);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,ae,Ne,_e,Pe,S.depth,0,Ue,Se,null):t.texImage2D(ue,ae,Ne,_e,Pe,0,Ue,Se,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,ue,me.__webglTexture,0,st(S)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,ue,me.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(C,S,J){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){let ce=S.depthTexture,ue=ce&&ce.isDepthTexture?ce.type:null,ae=M(S.stencilBuffer,ue),Ue=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=st(S);rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Se,ae,S.width,S.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,Se,ae,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ae,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ue,i.RENDERBUFFER,C)}else{let ce=S.textures;for(let ue=0;ue<ce.length;ue++){let ae=ce[ue],Ue=r.convert(ae.format,ae.colorSpace),Se=r.convert(ae.type),Ne=R(ae.internalFormat,Ue,Se,ae.colorSpace),Ze=st(S);J&&rt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze,Ne,S.width,S.height):rt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze,Ne,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ne,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ce=n.get(S.depthTexture);ce.__renderTarget=S,(!ce.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),pe(S.depthTexture,0);let ue=ce.__webglTexture,ae=st(S);if(S.depthTexture.format===er)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ue,0);else if(S.depthTexture.format===ar)rt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0,ae):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Te(C){let S=n.get(C),J=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){let ce=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ce){let ue=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ce.removeEventListener("dispose",ue)};ce.addEventListener("dispose",ue),S.__depthDisposeCallback=ue}S.__boundDepthTexture=ce}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");xe(S.__webglFramebuffer,C)}else if(J){S.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ce]),S.__webglDepthbuffer[ce]===void 0)S.__webglDepthbuffer[ce]=i.createRenderbuffer(),ye(S.__webglDepthbuffer[ce],C,!1);else{let ue=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=S.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ye(S.__webglDepthbuffer,C,!1);else{let ce=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function et(C,S,J){let ce=n.get(C);S!==void 0&&De(ce.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Te(C)}function vt(C){let S=C.texture,J=n.get(C),ce=n.get(S);C.addEventListener("dispose",O);let ue=C.textures,ae=C.isWebGLCubeRenderTarget===!0,Ue=ue.length>1;if(Ue||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=S.version,o.memory.textures++),ae){J.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer[Se]=[];for(let Ne=0;Ne<S.mipmaps.length;Ne++)J.__webglFramebuffer[Se][Ne]=i.createFramebuffer()}else J.__webglFramebuffer[Se]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){J.__webglFramebuffer=[];for(let Se=0;Se<S.mipmaps.length;Se++)J.__webglFramebuffer[Se]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ue)for(let Se=0,Ne=ue.length;Se<Ne;Se++){let Ze=n.get(ue[Se]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&rt(C)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let Se=0;Se<ue.length;Se++){let Ne=ue[Se];J.__webglColorRenderbuffer[Se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[Se]);let Ze=r.convert(Ne.format,Ne.colorSpace),me=r.convert(Ne.type),_e=R(Ne.internalFormat,Ze,me,Ne.colorSpace,C.isXRRenderTarget===!0),Pe=st(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,_e,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,J.__webglColorRenderbuffer[Se])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(J.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),ie(i.TEXTURE_CUBE_MAP,S);for(let Se=0;Se<6;Se++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)De(J.__webglFramebuffer[Se][Ne],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Ne);else De(J.__webglFramebuffer[Se],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);v(S)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Se=0,Ne=ue.length;Se<Ne;Se++){let Ze=ue[Se],me=n.get(Ze);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),ie(i.TEXTURE_2D,Ze),De(J.__webglFramebuffer,C,Ze,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,0),v(Ze)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let Se=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Se=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Se,ce.__webglTexture),ie(Se,S),S.mipmaps&&S.mipmaps.length>0)for(let Ne=0;Ne<S.mipmaps.length;Ne++)De(J.__webglFramebuffer[Ne],C,S,i.COLOR_ATTACHMENT0,Se,Ne);else De(J.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Se,0);v(S)&&g(Se),t.unbindTexture()}C.depthBuffer&&Te(C)}function We(C){let S=C.textures;for(let J=0,ce=S.length;J<ce;J++){let ue=S[J];if(v(ue)){let ae=A(C),Ue=n.get(ue).__webglTexture;t.bindTexture(ae,Ue),g(ae),t.unbindTexture()}}}let je=[],G=[];function rn(C){if(C.samples>0){if(rt(C)===!1){let S=C.textures,J=C.width,ce=C.height,ue=i.COLOR_BUFFER_BIT,ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ue=n.get(C),Se=S.length>1;if(Se)for(let Ne=0;Ne<S.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ne=0;Ne<S.length;Ne++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),Se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ne]);let Ze=n.get(S[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ze,0)}i.blitFramebuffer(0,0,J,ce,0,0,J,ce,ue,i.NEAREST),c===!0&&(je.length=0,G.length=0,je.push(i.COLOR_ATTACHMENT0+Ne),C.depthBuffer&&C.resolveDepthBuffer===!1&&(je.push(ae),G.push(ae),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Se)for(let Ne=0;Ne<S.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ne]);let Ze=n.get(S[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function st(C){return Math.min(s.maxSamples,C.samples)}function rt(C){let S=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $e(C){let S=o.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function ht(C,S){let J=C.colorSpace,ce=C.format,ue=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||J!==dr&&J!==Hi&&(gt.getTransfer(J)===Tt?(ce!==Kn||ue!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),S}function Ye(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.setTexture2D=pe,this.setTexture2DArray=P,this.setTexture3D=B,this.setTextureCube=F,this.rebindTextures=et,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=rn,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=De,this.useMultisampledRTT=rt}function Px(i,e){function t(n,s=Hi){let r,o=gt.getTransfer(s);if(n===Ei)return i.UNSIGNED_BYTE;if(n===Fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===df)return i.BYTE;if(n===ff)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===kh)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===to)return i.HALF_FLOAT;if(n===mf)return i.ALPHA;if(n===gf)return i.RGB;if(n===Kn)return i.RGBA;if(n===_f)return i.LUMINANCE;if(n===vf)return i.LUMINANCE_ALPHA;if(n===er)return i.DEPTH_COMPONENT;if(n===ar)return i.DEPTH_STENCIL;if(n===yf)return i.RED;if(n===zh)return i.RED_INTEGER;if(n===xf)return i.RG;if(n===Hh)return i.RG_INTEGER;if(n===Vh)return i.RGBA_INTEGER;if(n===aa||n===ca||n===la||n===ha)if(o===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Tl||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Cl||n===Pl||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Cl||n===Pl)return o===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ll||n===Dl||n===Ul||n===Nl||n===Ol||n===kl||n===Fl||n===Bl||n===zl||n===Hl||n===Vl||n===Gl||n===Wl||n===$l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ul)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===kl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wl)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$l)return o===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ua||n===Xl||n===ql)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ua)return o===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bf||n===jl||n===Yl||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ua)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var uh=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mt=class extends vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ix={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let y of e.hand.values()){let v=t.getJointPose(y,n),g=this._getHandJoint(h,y);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],m=u.position.distanceTo(d.position),p=.02,x=.005;h.inputState.pinching&&m>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ix)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new _n,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new hi({vertexShader:Lx,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new He(new Nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends Ti{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,h=null,u=null,d=null,m=null,p=null,x=null,y=new dh,v=t.getContextAttributes(),g=null,A=null,R=[],M=[],H=new we,L=null,O=new un;O.viewport=new At;let z=new un;z.viewport=new At;let b=[O,z],E=new uh,k=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let oe=R[j];return oe===void 0&&(oe=new zr,R[j]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(j){let oe=R[j];return oe===void 0&&(oe=new zr,R[j]=oe),oe.getGripSpace()},this.getHand=function(j){let oe=R[j];return oe===void 0&&(oe=new zr,R[j]=oe),oe.getHandSpace()};function Z(j){let oe=M.indexOf(j.inputSource);if(oe===-1)return;let De=R[oe];De!==void 0&&(De.update(j.inputSource,j.frame,h||o),De.dispatchEvent({type:j.type,data:j.inputSource}))}function Q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",pe);for(let j=0;j<R.length;j++){let oe=M[j];oe!==null&&(M[j]=null,R[j].disconnect(oe))}k=null,K=null,y.reset(),e.setRenderTarget(g),p=null,m=null,d=null,s=null,A=null,ke.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return m!==null?m:p},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",pe),v.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(H),s.renderState.layers===void 0){let oe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new Ai(p.framebufferWidth,p.framebufferHeight,{format:Kn,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,De=null,ye=null;v.depth&&(ye=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?ar:er,De=v.stencil?or:us);let xe={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:r};d=new XRWebGLBinding(s,t),m=d.createProjectionLayer(xe),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),A=new Ai(m.textureWidth,m.textureHeight,{format:Kn,type:Ei,depthTexture:new wa(m.textureWidth,m.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),ke.setContext(s),ke.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function pe(j){for(let oe=0;oe<j.removed.length;oe++){let De=j.removed[oe],ye=M.indexOf(De);ye>=0&&(M[ye]=null,R[ye].disconnect(De))}for(let oe=0;oe<j.added.length;oe++){let De=j.added[oe],ye=M.indexOf(De);if(ye===-1){for(let Te=0;Te<R.length;Te++)if(Te>=M.length){M.push(De),ye=Te;break}else if(M[Te]===null){M[Te]=De,ye=Te;break}if(ye===-1)break}let xe=R[ye];xe&&xe.connect(De)}}let P=new D,B=new D;function F(j,oe,De){P.setFromMatrixPosition(oe.matrixWorld),B.setFromMatrixPosition(De.matrixWorld);let ye=P.distanceTo(B),xe=oe.projectionMatrix.elements,Te=De.projectionMatrix.elements,et=xe[14]/(xe[10]-1),vt=xe[14]/(xe[10]+1),We=(xe[9]+1)/xe[5],je=(xe[9]-1)/xe[5],G=(xe[8]-1)/xe[0],rn=(Te[8]+1)/Te[0],st=et*G,rt=et*rn,$e=ye/(-G+rn),ht=$e*-G;if(oe.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ht),j.translateZ($e),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),xe[10]===-1)j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let Ye=et+$e,C=vt+$e,S=st-ht,J=rt+(ye-ht),ce=We*vt/C*Ye,ue=je*vt/C*Ye;j.projectionMatrix.makePerspective(S,J,ce,ue,Ye,C),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function se(j,oe){oe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(oe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let oe=j.near,De=j.far;y.texture!==null&&(y.depthNear>0&&(oe=y.depthNear),y.depthFar>0&&(De=y.depthFar)),E.near=z.near=O.near=oe,E.far=z.far=O.far=De,(k!==E.near||K!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),k=E.near,K=E.far),O.layers.mask=j.layers.mask|2,z.layers.mask=j.layers.mask|4,E.layers.mask=O.layers.mask|z.layers.mask;let ye=j.parent,xe=E.cameras;se(E,ye);for(let Te=0;Te<xe.length;Te++)se(xe[Te],ye);xe.length===2?F(E,O,z):E.projectionMatrix.copy(O.projectionMatrix),ee(j,E,ye)};function ee(j,oe,De){De===null?j.matrix.copy(oe.matrixWorld):(j.matrix.copy(De.matrixWorld),j.matrix.invert(),j.matrix.multiply(oe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(oe.projectionMatrix),j.projectionMatrixInverse.copy(oe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Wr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(m===null&&p===null))return c},this.setFoveation=function(j){c=j,m!==null&&(m.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let he=null;function ie(j,oe){if(u=oe.getViewerPose(h||o),x=oe,u!==null){let De=u.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let ye=!1;De.length!==E.cameras.length&&(E.cameras.length=0,ye=!0);for(let Te=0;Te<De.length;Te++){let et=De[Te],vt=null;if(p!==null)vt=p.getViewport(et);else{let je=d.getViewSubImage(m,et);vt=je.viewport,Te===0&&(e.setRenderTargetTextures(A,je.colorTexture,m.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(A))}let We=b[Te];We===void 0&&(We=new un,We.layers.enable(Te),We.viewport=new At,b[Te]=We),We.matrix.fromArray(et.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(et.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(vt.x,vt.y,vt.width,vt.height),Te===0&&(E.matrix.copy(We.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ye===!0&&E.cameras.push(We)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")){let Te=d.getDepthInformation(De[0]);Te&&Te.isValid&&Te.texture&&y.init(e,Te,s.renderState)}}for(let De=0;De<R.length;De++){let ye=M[De],xe=R[De];ye!==null&&xe!==void 0&&xe.update(ye,oe,h||o)}he&&he(j,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),x=null}let ke=new Af;ke.setAnimationLoop(ie),this.setAnimationLoop=function(j){he=j},this.dispose=function(){}}},ss=new ci,Ux=new Ft;function Nx(i,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function n(v,g){g.color.getRGB(v.fogColor.value,Tf(i)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,A,R,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(v,g):g.isMeshToonMaterial?(r(v,g),d(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g)):g.isMeshStandardMaterial?(r(v,g),m(v,g),g.isMeshPhysicalMaterial&&p(v,g,M)):g.isMeshMatcapMaterial?(r(v,g),x(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),y(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(o(v,g),g.isLineDashedMaterial&&a(v,g)):g.isPointsMaterial?c(v,g,A,R):g.isSpriteMaterial?h(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===En&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===En&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let A=e.get(g),R=A.envMap,M=A.envMapRotation;R&&(v.envMap.value=R,ss.copy(M),ss.x*=-1,ss.y*=-1,ss.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),v.envMapRotation.value.setFromMatrix4(Ux.makeRotationFromEuler(ss)),v.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function o(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function a(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function c(v,g,A,R){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*A,v.scale.value=R*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function h(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function d(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function m(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function p(v,g,A){v.ior.value=g.ior,g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===En&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=A.texture,v.transmissionSamplerSize.value.set(A.width,A.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,g){g.matcap&&(v.matcap.value=g.matcap)}function y(v,g){let A=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(A.matrixWorld),v.nearDistance.value=A.shadow.camera.near,v.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ox(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,R){let M=R.program;n.uniformBlockBinding(A,M)}function h(A,R){let M=s[A.id];M===void 0&&(x(A),M=u(A),s[A.id]=M,A.addEventListener("dispose",v));let H=R.program;n.updateUBOMapping(A,H);let L=e.render.frame;r[A.id]!==L&&(m(A),r[A.id]=L)}function u(A){let R=d();A.__bindingPointIndex=R;let M=i.createBuffer(),H=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,H,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,R,M),M}function d(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(A){let R=s[A.id],M=A.uniforms,H=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let L=0,O=M.length;L<O;L++){let z=Array.isArray(M[L])?M[L]:[M[L]];for(let b=0,E=z.length;b<E;b++){let k=z[b];if(p(k,L,b,H)===!0){let K=k.__offset,Z=Array.isArray(k.value)?k.value:[k.value],Q=0;for(let pe=0;pe<Z.length;pe++){let P=Z[pe],B=y(P);typeof P=="number"||typeof P=="boolean"?(k.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,K+Q,k.__data)):P.isMatrix3?(k.__data[0]=P.elements[0],k.__data[1]=P.elements[1],k.__data[2]=P.elements[2],k.__data[3]=0,k.__data[4]=P.elements[3],k.__data[5]=P.elements[4],k.__data[6]=P.elements[5],k.__data[7]=0,k.__data[8]=P.elements[6],k.__data[9]=P.elements[7],k.__data[10]=P.elements[8],k.__data[11]=0):(P.toArray(k.__data,Q),Q+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,k.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(A,R,M,H){let L=A.value,O=R+"_"+M;if(H[O]===void 0)return typeof L=="number"||typeof L=="boolean"?H[O]=L:H[O]=L.clone(),!0;{let z=H[O];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return H[O]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function x(A){let R=A.uniforms,M=0,H=16;for(let O=0,z=R.length;O<z;O++){let b=Array.isArray(R[O])?R[O]:[R[O]];for(let E=0,k=b.length;E<k;E++){let K=b[E],Z=Array.isArray(K.value)?K.value:[K.value];for(let Q=0,pe=Z.length;Q<pe;Q++){let P=Z[Q],B=y(P),F=M%H,se=F%B.boundary,ee=F+se;M+=se,ee!==0&&H-ee<B.storage&&(M+=H-ee),K.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=M,M+=B.storage}}}let L=M%H;return L>0&&(M+=H-L),A.__size=M,A.__cache={},this}function y(A){let R={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(R.boundary=4,R.storage=4):A.isVector2?(R.boundary=8,R.storage=8):A.isVector3||A.isColor?(R.boundary=16,R.storage=12):A.isVector4?(R.boundary=16,R.storage=16):A.isMatrix3?(R.boundary=48,R.storage=48):A.isMatrix4?(R.boundary=64,R.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),R}function v(A){let R=A.target;R.removeEventListener("dispose",v);let M=o.indexOf(R.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:h,dispose:g}}var Sa=class{constructor(e={}){let{canvas:t=zg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),y=new Int32Array(4),v=null,g=null,A=[],R=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hn,this.toneMapping=Gi,this.toneMappingExposure=1;let M=this,H=!1,L=0,O=0,z=null,b=-1,E=null,k=new At,K=new At,Z=null,Q=new lt(0),pe=0,P=t.width,B=t.height,F=1,se=null,ee=null,he=new At(0,0,P,B),ie=new At(0,0,P,B),ke=!1,j=new qr,oe=!1,De=!1,ye=new Ft,xe=new Ft,Te=new D,et=new At,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function je(){return z===null?F:1}let G=n;function rn(T,$){return t.getContext(T,$)}try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Nh}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Le,!1),G===null){let $="webgl2";if(G=rn($,T),G===null)throw rn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let st,rt,$e,ht,Ye,C,S,J,ce,ue,ae,Ue,Se,Ne,Ze,me,_e,Pe,Je,Fe,ut,tt,St,W;function Ce(){st=new Kv(G),st.init(),tt=new Px(G,st),rt=new Xv(G,st,e,tt),$e=new Ax(G,st),rt.reverseDepthBuffer&&m&&$e.buffers.depth.setReversed(!0),ht=new ty(G),Ye=new px,C=new Cx(G,st,$e,Ye,rt,tt,ht),S=new jv(M),J=new Jv(M),ce=new c0(G),St=new Wv(G,ce),ue=new Qv(G,ce,ht,St),ae=new iy(G,ue,ce,ht),Je=new ny(G,rt,C),me=new qv(Ye),Ue=new fx(M,S,J,st,rt,St,me),Se=new Nx(M,Ye),Ne=new gx,Ze=new Mx(st),Pe=new Gv(M,S,J,$e,ae,p,c),_e=new Ex(M,ae,rt),W=new Ox(G,ht,rt,$e),Fe=new $v(G,st,ht),ut=new ey(G,st,ht),ht.programs=Ue.programs,M.capabilities=rt,M.extensions=st,M.properties=Ye,M.renderLists=Ne,M.shadowMap=_e,M.state=$e,M.info=ht}Ce();let re=new fh(M,G);this.xr=re,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=st.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=st.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(P,B,!1))},this.getSize=function(T){return T.set(P,B)},this.setSize=function(T,$,te=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=T,B=$,t.width=Math.floor(T*F),t.height=Math.floor($*F),te===!0&&(t.style.width=T+"px",t.style.height=$+"px"),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(P*F,B*F).floor()},this.setDrawingBufferSize=function(T,$,te){P=T,B=$,F=te,t.width=Math.floor(T*te),t.height=Math.floor($*te),this.setViewport(0,0,T,$)},this.getCurrentViewport=function(T){return T.copy(k)},this.getViewport=function(T){return T.copy(he)},this.setViewport=function(T,$,te,ne){T.isVector4?he.set(T.x,T.y,T.z,T.w):he.set(T,$,te,ne),$e.viewport(k.copy(he).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(ie)},this.setScissor=function(T,$,te,ne){T.isVector4?ie.set(T.x,T.y,T.z,T.w):ie.set(T,$,te,ne),$e.scissor(K.copy(ie).multiplyScalar(F).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(T){$e.setScissorTest(ke=T)},this.setOpaqueSort=function(T){se=T},this.setTransparentSort=function(T){ee=T},this.getClearColor=function(T){return T.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(T=!0,$=!0,te=!0){let ne=0;if(T){let X=!1;if(z!==null){let ge=z.texture.format;X=ge===Vh||ge===Hh||ge===zh}if(X){let ge=z.texture.type,Ae=ge===Ei||ge===us||ge===Gr||ge===or||ge===Fh||ge===Bh,Ve=Pe.getClearColor(),Ge=Pe.getClearAlpha(),Ke=Ve.r,it=Ve.g,Be=Ve.b;Ae?(x[0]=Ke,x[1]=it,x[2]=Be,x[3]=Ge,G.clearBufferuiv(G.COLOR,0,x)):(y[0]=Ke,y[1]=it,y[2]=Be,y[3]=Ge,G.clearBufferiv(G.COLOR,0,y))}else ne|=G.COLOR_BUFFER_BIT}$&&(ne|=G.DEPTH_BUFFER_BIT),te&&(ne|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ne.dispose(),Ze.dispose(),Ye.dispose(),S.dispose(),J.dispose(),ae.dispose(),St.dispose(),W.dispose(),Ue.dispose(),re.dispose(),re.removeEventListener("sessionstart",Li),re.removeEventListener("sessionend",Er),In.stop()};function de(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;let T=ht.autoReset,$=_e.enabled,te=_e.autoUpdate,ne=_e.needsUpdate,X=_e.type;Ce(),ht.autoReset=T,_e.enabled=$,_e.autoUpdate=te,_e.needsUpdate=ne,_e.type=X}function Le(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nt(T){let $=T.target;$.removeEventListener("dispose",nt),yt($)}function yt(T){Y(T),Ye.remove(T)}function Y(T){let $=Ye.get(T).programs;$!==void 0&&($.forEach(function(te){Ue.releaseProgram(te)}),T.isShaderMaterial&&Ue.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,te,ne,X,ge){$===null&&($=vt);let Ae=X.isMesh&&X.matrixWorld.determinant()<0,Ve=Zi(T,$,te,ne,X);$e.setMaterial(ne,Ae);let Ge=te.index,Ke=1;if(ne.wireframe===!0){if(Ge=ue.getWireframeAttribute(te),Ge===void 0)return;Ke=2}let it=te.drawRange,Be=te.attributes.position,Me=it.start*Ke,wt=(it.start+it.count)*Ke;ge!==null&&(Me=Math.max(Me,ge.start*Ke),wt=Math.min(wt,(ge.start+ge.count)*Ke)),Ge!==null?(Me=Math.max(Me,0),wt=Math.min(wt,Ge.count)):Be!=null&&(Me=Math.max(Me,0),wt=Math.min(wt,Be.count));let Et=wt-Me;if(Et<0||Et===1/0)return;St.setup(X,ne,Ve,te,Ge);let Gt,mt=Fe;if(Ge!==null&&(Gt=ce.get(Ge),mt=ut,mt.setIndex(Gt)),X.isMesh)ne.wireframe===!0?($e.setLineWidth(ne.wireframeLinewidth*je()),mt.setMode(G.LINES)):mt.setMode(G.TRIANGLES);else if(X.isLine){let ze=ne.linewidth;ze===void 0&&(ze=1),$e.setLineWidth(ze*je()),X.isLineSegments?mt.setMode(G.LINES):X.isLineLoop?mt.setMode(G.LINE_LOOP):mt.setMode(G.LINE_STRIP)}else X.isPoints?mt.setMode(G.POINTS):X.isSprite&&mt.setMode(G.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)mt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))mt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let ze=X._multiDrawStarts,Dt=X._multiDrawCounts,ft=X._multiDrawCount,wn=Ge?ce.get(Ge).bytesPerElement:1,xt=Ye.get(ne).currentProgram.getUniforms();for(let dn=0;dn<ft;dn++)xt.setValue(G,"_gl_DrawID",dn),mt.render(ze[dn]/wn,Dt[dn])}else if(X.isInstancedMesh)mt.renderInstances(Me,Et,X.count);else if(te.isInstancedBufferGeometry){let ze=te._maxInstanceCount!==void 0?te._maxInstanceCount:1/0,Dt=Math.min(te.instanceCount,ze);mt.renderInstances(Me,Et,Dt)}else mt.render(Me,Et)};function dt(T,$,te){T.transparent===!0&&T.side===Sn&&T.forceSinglePass===!1?(T.side=En,T.needsUpdate=!0,zt(T,$,te),T.side=Wi,T.needsUpdate=!0,zt(T,$,te),T.side=Sn):zt(T,$,te)}this.compile=function(T,$,te=null){te===null&&(te=T),g=Ze.get(te),g.init($),R.push(g),te.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),T!==te&&T.traverseVisible(function(X){X.isLight&&X.layers.test($.layers)&&(g.pushLight(X),X.castShadow&&g.pushShadow(X))}),g.setupLights();let ne=new Set;return T.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ge=X.material;if(ge)if(Array.isArray(ge))for(let Ae=0;Ae<ge.length;Ae++){let Ve=ge[Ae];dt(Ve,te,X),ne.add(Ve)}else dt(ge,te,X),ne.add(ge)}),R.pop(),g=null,ne},this.compileAsync=function(T,$,te=null){let ne=this.compile(T,$,te);return new Promise(X=>{function ge(){if(ne.forEach(function(Ae){Ye.get(Ae).currentProgram.isReady()&&ne.delete(Ae)}),ne.size===0){X(T);return}setTimeout(ge,10)}st.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Mn=null;function Pn(T){Mn&&Mn(T)}function Li(){In.stop()}function Er(){In.start()}let In=new Af;In.setAnimationLoop(Pn),typeof self<"u"&&In.setContext(self),this.setAnimationLoop=function(T){Mn=T,re.setAnimationLoop(T),T===null?In.stop():In.start()},re.addEventListener("sessionstart",Li),re.addEventListener("sessionend",Er),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera($),$=re.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,$,z),g=Ze.get(T,R.length),g.init($),R.push(g),xe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),j.setFromProjectionMatrix(xe),De=this.localClippingEnabled,oe=me.init(this.clippingPlanes,De),v=Ne.get(T,A.length),v.init(),A.push(v),re.enabled===!0&&re.isPresenting===!0){let ge=M.xr.getDepthSensingMesh();ge!==null&&Yi(ge,$,-1/0,M.sortObjects)}Yi(T,$,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(se,ee),We=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,We&&Pe.addToRenderList(v,T),this.info.render.frame++,oe===!0&&me.beginShadows();let te=g.state.shadowsArray;_e.render(te,T,$),oe===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let ne=v.opaque,X=v.transmissive;if(g.setupLights(),$.isArrayCamera){let ge=$.cameras;if(X.length>0)for(let Ae=0,Ve=ge.length;Ae<Ve;Ae++){let Ge=ge[Ae];Ln(ne,X,T,Ge)}We&&Pe.render(T);for(let Ae=0,Ve=ge.length;Ae<Ve;Ae++){let Ge=ge[Ae];Co(v,T,Ge,Ge.viewport)}}else X.length>0&&Ln(ne,X,T,$),We&&Pe.render(T),Co(v,T,$);z!==null&&(C.updateMultisampleRenderTarget(z),C.updateRenderTargetMipmap(z)),T.isScene===!0&&T.onAfterRender(M,T,$),St.resetDefaultState(),b=-1,E=null,R.pop(),R.length>0?(g=R[R.length-1],oe===!0&&me.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,A.pop(),A.length>0?v=A[A.length-1]:v=null};function Yi(T,$,te,ne){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)te=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||j.intersectsSprite(T)){ne&&et.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xe);let Ae=ae.update(T),Ve=T.material;Ve.visible&&v.push(T,Ae,Ve,te,et.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||j.intersectsObject(T))){let Ae=ae.update(T),Ve=T.material;if(ne&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),et.copy(T.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),et.copy(Ae.boundingSphere.center)),et.applyMatrix4(T.matrixWorld).applyMatrix4(xe)),Array.isArray(Ve)){let Ge=Ae.groups;for(let Ke=0,it=Ge.length;Ke<it;Ke++){let Be=Ge[Ke],Me=Ve[Be.materialIndex];Me&&Me.visible&&v.push(T,Ae,Me,te,et.z,Be)}}else Ve.visible&&v.push(T,Ae,Ve,te,et.z,null)}}let ge=T.children;for(let Ae=0,Ve=ge.length;Ae<Ve;Ae++)Yi(ge[Ae],$,te,ne)}function Co(T,$,te,ne){let X=T.opaque,ge=T.transmissive,Ae=T.transparent;g.setupLightsView(te),oe===!0&&me.setGlobalState(M.clippingPlanes,te),ne&&$e.viewport(k.copy(ne)),X.length>0&&kn(X,$,te),ge.length>0&&kn(ge,$,te),Ae.length>0&&kn(Ae,$,te),$e.buffers.depth.setTest(!0),$e.buffers.depth.setMask(!0),$e.buffers.color.setMask(!0),$e.setPolygonOffset(!1)}function Ln(T,$,te,ne){if((te.isScene===!0?te.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ne.id]===void 0&&(g.state.transmissionRenderTarget[ne.id]=new Ai(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?to:Ei,minFilter:hs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let ge=g.state.transmissionRenderTarget[ne.id],Ae=ne.viewport||k;ge.setSize(Ae.z,Ae.w);let Ve=M.getRenderTarget();M.setRenderTarget(ge),M.getClearColor(Q),pe=M.getClearAlpha(),pe<1&&M.setClearColor(16777215,.5),M.clear(),We&&Pe.render(te);let Ge=M.toneMapping;M.toneMapping=Gi;let Ke=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),g.setupLightsView(ne),oe===!0&&me.setGlobalState(M.clippingPlanes,ne),kn(T,te,ne),C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge),st.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Be=0,Me=$.length;Be<Me;Be++){let wt=$[Be],Et=wt.object,Gt=wt.geometry,mt=wt.material,ze=wt.group;if(mt.side===Sn&&Et.layers.test(ne.layers)){let Dt=mt.side;mt.side=En,mt.needsUpdate=!0,Xn(Et,te,ne,Gt,mt,ze),mt.side=Dt,mt.needsUpdate=!0,it=!0}}it===!0&&(C.updateMultisampleRenderTarget(ge),C.updateRenderTargetMipmap(ge))}M.setRenderTarget(Ve),M.setClearColor(Q,pe),Ke!==void 0&&(ne.viewport=Ke),M.toneMapping=Ge}function kn(T,$,te){let ne=$.isScene===!0?$.overrideMaterial:null;for(let X=0,ge=T.length;X<ge;X++){let Ae=T[X],Ve=Ae.object,Ge=Ae.geometry,Ke=ne===null?Ae.material:ne,it=Ae.group;Ve.layers.test(te.layers)&&Xn(Ve,$,te,Ge,Ke,it)}}function Xn(T,$,te,ne,X,ge){T.onBeforeRender(M,$,te,ne,X,ge),T.modelViewMatrix.multiplyMatrices(te.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),X.onBeforeRender(M,$,te,ne,T,ge),X.transparent===!0&&X.side===Sn&&X.forceSinglePass===!1?(X.side=En,X.needsUpdate=!0,M.renderBufferDirect(te,$,ne,X,T,ge),X.side=Wi,X.needsUpdate=!0,M.renderBufferDirect(te,$,ne,X,T,ge),X.side=Sn):M.renderBufferDirect(te,$,ne,X,T,ge),T.onAfterRender(M,$,te,ne,X,ge)}function zt(T,$,te){$.isScene!==!0&&($=vt);let ne=Ye.get(T),X=g.state.lights,ge=g.state.shadowsArray,Ae=X.state.version,Ve=Ue.getParameters(T,X.state,ge,$,te),Ge=Ue.getProgramCacheKey(Ve),Ke=ne.programs;ne.environment=T.isMeshStandardMaterial?$.environment:null,ne.fog=$.fog,ne.envMap=(T.isMeshStandardMaterial?J:S).get(T.envMap||ne.environment),ne.envMapRotation=ne.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,Ke===void 0&&(T.addEventListener("dispose",nt),Ke=new Map,ne.programs=Ke);let it=Ke.get(Ge);if(it!==void 0){if(ne.currentProgram===it&&ne.lightsStateVersion===Ae)return Di(T,Ve),it}else Ve.uniforms=Ue.getUniforms(T),T.onBeforeCompile(Ve,M),it=Ue.acquireProgram(Ve,Ge),Ke.set(Ge,it),ne.uniforms=Ve.uniforms;let Be=ne.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Be.clippingPlanes=me.uniform),Di(T,Ve),ne.needsLights=pc(T),ne.lightsStateVersion=Ae,ne.needsLights&&(Be.ambientLightColor.value=X.state.ambient,Be.lightProbe.value=X.state.probe,Be.directionalLights.value=X.state.directional,Be.directionalLightShadows.value=X.state.directionalShadow,Be.spotLights.value=X.state.spot,Be.spotLightShadows.value=X.state.spotShadow,Be.rectAreaLights.value=X.state.rectArea,Be.ltc_1.value=X.state.rectAreaLTC1,Be.ltc_2.value=X.state.rectAreaLTC2,Be.pointLights.value=X.state.point,Be.pointLightShadows.value=X.state.pointShadow,Be.hemisphereLights.value=X.state.hemi,Be.directionalShadowMap.value=X.state.directionalShadowMap,Be.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Be.spotShadowMap.value=X.state.spotShadowMap,Be.spotLightMatrix.value=X.state.spotLightMatrix,Be.spotLightMap.value=X.state.spotLightMap,Be.pointShadowMap.value=X.state.pointShadowMap,Be.pointShadowMatrix.value=X.state.pointShadowMatrix),ne.currentProgram=it,ne.uniformsList=null,it}function Po(T){if(T.uniformsList===null){let $=T.currentProgram.getUniforms();T.uniformsList=nr.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function Di(T,$){let te=Ye.get(T);te.outputColorSpace=$.outputColorSpace,te.batching=$.batching,te.batchingColor=$.batchingColor,te.instancing=$.instancing,te.instancingColor=$.instancingColor,te.instancingMorph=$.instancingMorph,te.skinning=$.skinning,te.morphTargets=$.morphTargets,te.morphNormals=$.morphNormals,te.morphColors=$.morphColors,te.morphTargetsCount=$.morphTargetsCount,te.numClippingPlanes=$.numClippingPlanes,te.numIntersection=$.numClipIntersection,te.vertexAlphas=$.vertexAlphas,te.vertexTangents=$.vertexTangents,te.toneMapping=$.toneMapping}function Zi(T,$,te,ne,X){$.isScene!==!0&&($=vt),C.resetTextureUnits();let ge=$.fog,Ae=ne.isMeshStandardMaterial?$.environment:null,Ve=z===null?M.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:dr,Ge=(ne.isMeshStandardMaterial?J:S).get(ne.envMap||Ae),Ke=ne.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,it=!!te.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),Be=!!te.morphAttributes.position,Me=!!te.morphAttributes.normal,wt=!!te.morphAttributes.color,Et=Gi;ne.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Et=M.toneMapping);let Gt=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,mt=Gt!==void 0?Gt.length:0,ze=Ye.get(ne),Dt=g.state.lights;if(oe===!0&&(De===!0||T!==E)){let an=T===E&&ne.id===b;me.setState(ne,T,an)}let ft=!1;ne.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==Dt.state.version||ze.outputColorSpace!==Ve||X.isBatchedMesh&&ze.batching===!1||!X.isBatchedMesh&&ze.batching===!0||X.isBatchedMesh&&ze.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ze.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ze.instancing===!1||!X.isInstancedMesh&&ze.instancing===!0||X.isSkinnedMesh&&ze.skinning===!1||!X.isSkinnedMesh&&ze.skinning===!0||X.isInstancedMesh&&ze.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ze.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ze.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ze.instancingMorph===!1&&X.morphTexture!==null||ze.envMap!==Ge||ne.fog===!0&&ze.fog!==ge||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==me.numPlanes||ze.numIntersection!==me.numIntersection)||ze.vertexAlphas!==Ke||ze.vertexTangents!==it||ze.morphTargets!==Be||ze.morphNormals!==Me||ze.morphColors!==wt||ze.toneMapping!==Et||ze.morphTargetsCount!==mt)&&(ft=!0):(ft=!0,ze.__version=ne.version);let wn=ze.currentProgram;ft===!0&&(wn=zt(ne,$,X));let xt=!1,dn=!1,Fn=!1,bt=wn.getUniforms(),Ht=ze.uniforms;if($e.useProgram(wn.program)&&(xt=!0,dn=!0,Fn=!0),ne.id!==b&&(b=ne.id,dn=!0),xt||E!==T){$e.buffers.depth.getReversed()?(ye.copy(T.projectionMatrix),Vg(ye),Gg(ye),bt.setValue(G,"projectionMatrix",ye)):bt.setValue(G,"projectionMatrix",T.projectionMatrix),bt.setValue(G,"viewMatrix",T.matrixWorldInverse);let Xt=bt.map.cameraPosition;Xt!==void 0&&Xt.setValue(G,Te.setFromMatrixPosition(T.matrixWorld)),rt.logarithmicDepthBuffer&&bt.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&bt.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),E!==T&&(E=T,dn=!0,Fn=!0)}if(X.isSkinnedMesh){bt.setOptional(G,X,"bindMatrix"),bt.setOptional(G,X,"bindMatrixInverse");let an=X.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),bt.setValue(G,"boneTexture",an.boneTexture,C))}X.isBatchedMesh&&(bt.setOptional(G,X,"batchingTexture"),bt.setValue(G,"batchingTexture",X._matricesTexture,C),bt.setOptional(G,X,"batchingIdTexture"),bt.setValue(G,"batchingIdTexture",X._indirectTexture,C),bt.setOptional(G,X,"batchingColorTexture"),X._colorsTexture!==null&&bt.setValue(G,"batchingColorTexture",X._colorsTexture,C));let pi=te.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&Je.update(X,te,wn),(dn||ze.receiveShadow!==X.receiveShadow)&&(ze.receiveShadow=X.receiveShadow,bt.setValue(G,"receiveShadow",X.receiveShadow)),ne.isMeshGouraudMaterial&&ne.envMap!==null&&(Ht.envMap.value=Ge,Ht.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ne.isMeshStandardMaterial&&ne.envMap===null&&$.environment!==null&&(Ht.envMapIntensity.value=$.environmentIntensity),dn&&(bt.setValue(G,"toneMappingExposure",M.toneMappingExposure),ze.needsLights&&fc(Ht,Fn),ge&&ne.fog===!0&&Se.refreshFogUniforms(Ht,ge),Se.refreshMaterialUniforms(Ht,ne,F,B,g.state.transmissionRenderTarget[T.id]),nr.upload(G,Po(ze),Ht,C)),ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(nr.upload(G,Po(ze),Ht,C),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&bt.setValue(G,"center",X.center),bt.setValue(G,"modelViewMatrix",X.modelViewMatrix),bt.setValue(G,"normalMatrix",X.normalMatrix),bt.setValue(G,"modelMatrix",X.matrixWorld),ne.isShaderMaterial||ne.isRawShaderMaterial){let an=ne.uniformsGroups;for(let Xt=0,en=an.length;Xt<en;Xt++){let Ot=an[Xt];W.update(Ot,wn),W.bind(Ot,wn)}}return wn}function fc(T,$){T.ambientLightColor.needsUpdate=$,T.lightProbe.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function pc(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(T,$,te){Ye.get(T.texture).__webglTexture=$,Ye.get(T.depthTexture).__webglTexture=te;let ne=Ye.get(T);ne.__hasExternalTextures=!0,ne.__autoAllocateDepthBuffer=te===void 0,ne.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ne.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,$){let te=Ye.get(T);te.__webglFramebuffer=$,te.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(T,$=0,te=0){z=T,L=$,O=te;let ne=!0,X=null,ge=!1,Ae=!1;if(T){let Ge=Ye.get(T);if(Ge.__useDefaultFramebuffer!==void 0)$e.bindFramebuffer(G.FRAMEBUFFER,null),ne=!1;else if(Ge.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Ge.__hasExternalTextures)C.rebindTextures(T,Ye.get(T.texture).__webglTexture,Ye.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Be=T.depthTexture;if(Ge.__boundDepthTexture!==Be){if(Be!==null&&Ye.has(Be)&&(T.width!==Be.image.width||T.height!==Be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}let Ke=T.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Ae=!0);let it=Ye.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(it[$])?X=it[$][te]:X=it[$],ge=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?X=Ye.get(T).__webglMultisampledFramebuffer:Array.isArray(it)?X=it[te]:X=it,k.copy(T.viewport),K.copy(T.scissor),Z=T.scissorTest}else k.copy(he).multiplyScalar(F).floor(),K.copy(ie).multiplyScalar(F).floor(),Z=ke;if($e.bindFramebuffer(G.FRAMEBUFFER,X)&&ne&&$e.drawBuffers(T,X),$e.viewport(k),$e.scissor(K),$e.setScissorTest(Z),ge){let Ge=Ye.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ge.__webglTexture,te)}else if(Ae){let Ge=Ye.get(T.texture),Ke=$||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ge.__webglTexture,te||0,Ke)}b=-1},this.readRenderTargetPixels=function(T,$,te,ne,X,ge,Ae){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ve=Ve[Ae]),Ve){$e.bindFramebuffer(G.FRAMEBUFFER,Ve);try{let Ge=T.texture,Ke=Ge.format,it=Ge.type;if(!rt.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-ne&&te>=0&&te<=T.height-X&&G.readPixels($,te,ne,X,tt.convert(Ke),tt.convert(it),ge)}finally{let Ge=z!==null?Ye.get(z).__webglFramebuffer:null;$e.bindFramebuffer(G.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,$,te,ne,X,ge,Ae){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ve=Ve[Ae]),Ve){let Ge=T.texture,Ke=Ge.format,it=Ge.type;if(!rt.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=T.width-ne&&te>=0&&te<=T.height-X){$e.bindFramebuffer(G.FRAMEBUFFER,Ve);let Be=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Be),G.bufferData(G.PIXEL_PACK_BUFFER,ge.byteLength,G.STREAM_READ),G.readPixels($,te,ne,X,tt.convert(Ke),tt.convert(it),0);let Me=z!==null?Ye.get(z).__webglFramebuffer:null;$e.bindFramebuffer(G.FRAMEBUFFER,Me);let wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Hg(G,wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Be),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ge),G.deleteBuffer(Be),G.deleteSync(wt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,$=null,te=0){T.isTexture!==!0&&(Or("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1]);let ne=Math.pow(2,-te),X=Math.floor(T.image.width*ne),ge=Math.floor(T.image.height*ne),Ae=$!==null?$.x:0,Ve=$!==null?$.y:0;C.setTexture2D(T,0),G.copyTexSubImage2D(G.TEXTURE_2D,te,0,0,Ae,Ve,X,ge),$e.unbindTexture()},this.copyTextureToTexture=function(T,$,te=null,ne=null,X=0){T.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture function signature has changed."),ne=arguments[0]||null,T=arguments[1],$=arguments[2],X=arguments[3]||0,te=null);let ge,Ae,Ve,Ge,Ke,it,Be,Me,wt,Et=T.isCompressedTexture?T.mipmaps[X]:T.image;te!==null?(ge=te.max.x-te.min.x,Ae=te.max.y-te.min.y,Ve=te.isBox3?te.max.z-te.min.z:1,Ge=te.min.x,Ke=te.min.y,it=te.isBox3?te.min.z:0):(ge=Et.width,Ae=Et.height,Ve=Et.depth||1,Ge=0,Ke=0,it=0),ne!==null?(Be=ne.x,Me=ne.y,wt=ne.z):(Be=0,Me=0,wt=0);let Gt=tt.convert($.format),mt=tt.convert($.type),ze;$.isData3DTexture?(C.setTexture3D($,0),ze=G.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(C.setTexture2DArray($,0),ze=G.TEXTURE_2D_ARRAY):(C.setTexture2D($,0),ze=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let Dt=G.getParameter(G.UNPACK_ROW_LENGTH),ft=G.getParameter(G.UNPACK_IMAGE_HEIGHT),wn=G.getParameter(G.UNPACK_SKIP_PIXELS),xt=G.getParameter(G.UNPACK_SKIP_ROWS),dn=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Et.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Et.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ge),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ke),G.pixelStorei(G.UNPACK_SKIP_IMAGES,it);let Fn=T.isDataArrayTexture||T.isData3DTexture,bt=$.isDataArrayTexture||$.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Ht=Ye.get(T),pi=Ye.get($),an=Ye.get(Ht.__renderTarget),Xt=Ye.get(pi.__renderTarget);$e.bindFramebuffer(G.READ_FRAMEBUFFER,an.__webglFramebuffer),$e.bindFramebuffer(G.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let en=0;en<Ve;en++)Fn&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.get(T).__webglTexture,X,it+en),T.isDepthTexture?(bt&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ye.get($).__webglTexture,X,wt+en),G.blitFramebuffer(Ge,Ke,ge,Ae,Be,Me,ge,Ae,G.DEPTH_BUFFER_BIT,G.NEAREST)):bt?G.copyTexSubImage3D(ze,X,Be,Me,wt+en,Ge,Ke,ge,Ae):G.copyTexSubImage2D(ze,X,Be,Me,wt+en,Ge,Ke,ge,Ae);$e.bindFramebuffer(G.READ_FRAMEBUFFER,null),$e.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else bt?T.isDataTexture||T.isData3DTexture?G.texSubImage3D(ze,X,Be,Me,wt,ge,Ae,Ve,Gt,mt,Et.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(ze,X,Be,Me,wt,ge,Ae,Ve,Gt,Et.data):G.texSubImage3D(ze,X,Be,Me,wt,ge,Ae,Ve,Gt,mt,Et):T.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,X,Be,Me,ge,Ae,Gt,mt,Et.data):T.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,X,Be,Me,Et.width,Et.height,Gt,Et.data):G.texSubImage2D(G.TEXTURE_2D,X,Be,Me,ge,Ae,Gt,mt,Et);G.pixelStorei(G.UNPACK_ROW_LENGTH,Dt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ft),G.pixelStorei(G.UNPACK_SKIP_PIXELS,wn),G.pixelStorei(G.UNPACK_SKIP_ROWS,xt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,dn),X===0&&$.generateMipmaps&&G.generateMipmap(ze),$e.unbindTexture()},this.copyTextureToTexture3D=function(T,$,te=null,ne=null,X=0){return T.isTexture!==!0&&(Or("WebGLRenderer: copyTextureToTexture3D function signature has changed."),te=arguments[0]||null,ne=arguments[1]||null,T=arguments[2],$=arguments[3],X=arguments[4]||0),Or('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,$,te,ne,X)},this.initRenderTarget=function(T){Ye.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),$e.unbindTexture()},this.resetState=function(){L=0,O=0,z=null,$e.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Ea=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new lt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ta=class extends vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var jr=class extends _n{constructor(e,t,n,s,r,o,a,c,h){super(e,t,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],m=n[s+1]-u,p=(o-u)/m;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new we:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new D,s=[],r=[],o=[],a=new D,c=new Ft;for(let p=0;p<=e;p++){let x=p/e;s[p]=this.getTangentAt(x,new D)}r[0]=new D,o[0]=new D;let h=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=h&&(h=u,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),m<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(jt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(jt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let x=1;x<=e;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Yr=class extends Gn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new we){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),m=c-this.aX,p=h-this.aY;c=m*u-p*d+this.aX,h=m*d+p*u+this.aY}return n.set(c,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ph=class extends Yr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,u,d){let m=(o-r)/h-(a-r)/(h+u)+(a-o)/u,p=(a-o)/u-(c-o)/(u+d)+(c-a)/d;m*=u,p*=u,s(o,a,m,p)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ra=new D,al=new $h,cl=new $h,ll=new $h,Zr=class extends Gn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,u;this.closed||a>0?h=s[(a-1)%r]:(ra.subVectors(s[0],s[1]).add(s[0]),h=ra);let d=s[a%r],m=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ra),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(h.distanceToSquared(d),p),y=Math.pow(d.distanceToSquared(m),p),v=Math.pow(m.distanceToSquared(u),p);y<1e-4&&(y=1),x<1e-4&&(x=y),v<1e-4&&(v=y),al.initNonuniformCatmullRom(h.x,d.x,m.x,u.x,x,y,v),cl.initNonuniformCatmullRom(h.y,d.y,m.y,u.y,x,y,v),ll.initNonuniformCatmullRom(h.z,d.z,m.z,u.z,x,y,v)}else this.curveType==="catmullrom"&&(al.initCatmullRom(h.x,d.x,m.x,u.x,this.tension),cl.initCatmullRom(h.y,d.y,m.y,u.y,this.tension),ll.initCatmullRom(h.z,d.z,m.z,u.z,this.tension));return n.set(al.calc(c),cl.calc(c),ll.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function tf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function kx(i,e){let t=1-i;return t*t*e}function Fx(i,e){return 2*(1-i)*i*e}function Bx(i,e){return i*i*e}function Hr(i,e,t,n){return kx(i,e)+Fx(i,t)+Bx(i,n)}function zx(i,e){let t=1-i;return t*t*t*e}function Hx(i,e){let t=1-i;return 3*t*t*i*e}function Vx(i,e){return 3*(1-i)*i*i*e}function Gx(i,e){return i*i*i*e}function Vr(i,e,t,n,s){return zx(i,e)+Hx(i,t)+Vx(i,n)+Gx(i,s)}var Aa=class extends Gn{constructor(e=new we,t=new we,n=new we,s=new we){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(e,s.x,r.x,o.x,a.x),Vr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},mh=class extends Gn{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vr(e,s.x,r.x,o.x,a.x),Vr(e,s.y,r.y,o.y,a.y),Vr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ra=class extends Gn{constructor(e=new we,t=new we){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new we){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new we){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gh=class extends Gn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Gn{constructor(e=new we,t=new we,n=new we){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new we){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(e,s.x,r.x,o.x),Hr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_h=class extends Gn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Hr(e,s.x,r.x,o.x),Hr(e,s.y,r.y,o.y),Hr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pa=class extends Gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new we){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(tf(a,c.x,h.x,u.x,d.x),tf(a,c.y,h.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new we().fromArray(s))}return this}},nf=Object.freeze({__proto__:null,ArcCurve:ph,CatmullRomCurve3:Zr,CubicBezierCurve:Aa,CubicBezierCurve3:mh,EllipseCurve:Yr,LineCurve:Ra,LineCurve3:gh,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:_h,SplineCurve:Pa}),vh=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nf[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let h=0;h<c.length;h++){let u=c[h];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nf[s.type]().fromJSON(s))}return this}},yh=class extends vh{constructor(e){super(),this.type="Path",this.currentPoint=new we,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ra(this.currentPoint.clone(),new we(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ca(this.currentPoint.clone(),new we(e,t),new we(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Aa(this.currentPoint.clone(),new we(e,t),new we(n,s),new we(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Pa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let h=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+h,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let h=new Yr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);let u=h.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xh=class i extends on{constructor(e=[new we(0,-.5),new we(.5,0),new we(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=jt(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],h=[],u=1/t,d=new D,m=new we,p=new D,x=new D,y=new D,v=0,g=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:v=e[A+1].x-e[A].x,g=e[A+1].y-e[A].y,p.x=g*1,p.y=-v,p.z=g*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:v=e[A+1].x-e[A].x,g=e[A+1].y-e[A].y,p.x=g*1,p.y=-v,p.z=g*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(x)}for(let A=0;A<=t;A++){let R=n+A*u*s,M=Math.sin(R),H=Math.cos(R);for(let L=0;L<=e.length-1;L++){d.x=e[L].x*M,d.y=e[L].y,d.z=e[L].x*H,o.push(d.x,d.y,d.z),m.x=A/t,m.y=L/(e.length-1),a.push(m.x,m.y);let O=c[3*L+0]*M,z=c[3*L+1],b=c[3*L+0]*H;h.push(O,z,b)}}for(let A=0;A<t;A++)for(let R=0;R<e.length-1;R++){let M=R+A*e.length,H=M,L=M+e.length,O=M+e.length+1,z=M+1;r.push(H,L,z),r.push(O,z,L)}this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("uv",new _t(a,2)),this.setAttribute("normal",new _t(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ps=class i extends xh{constructor(e=1,t=1,n=4,s=8){let r=new yh;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new i(e.radius,e.length,e.capSegments,e.radialSegments)}},$i=class i extends on{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],h=new D,u=new we;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,m=3;d<=t;d++,m+=3){let p=n+d/t*s;h.x=e*Math.cos(p),h.y=e*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),u.x=(o[m]/e+1)/2,u.y=(o[m+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jt=class i extends on{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],m=[],p=[],x=0,y=[],v=n/2,g=0;A(),o===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(u),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(m,3)),this.setAttribute("uv",new _t(p,2));function A(){let M=new D,H=new D,L=0,O=(t-e)/n;for(let z=0;z<=r;z++){let b=[],E=z/r,k=E*(t-e)+e;for(let K=0;K<=s;K++){let Z=K/s,Q=Z*c+a,pe=Math.sin(Q),P=Math.cos(Q);H.x=k*pe,H.y=-E*n+v,H.z=k*P,d.push(H.x,H.y,H.z),M.set(pe,O,P).normalize(),m.push(M.x,M.y,M.z),p.push(Z,1-E),b.push(x++)}y.push(b)}for(let z=0;z<s;z++)for(let b=0;b<r;b++){let E=y[b][z],k=y[b+1][z],K=y[b+1][z+1],Z=y[b][z+1];(e>0||b!==0)&&(u.push(E,k,Z),L+=3),(t>0||b!==r-1)&&(u.push(k,K,Z),L+=3)}h.addGroup(g,L,0),g+=L}function R(M){let H=x,L=new we,O=new D,z=0,b=M===!0?e:t,E=M===!0?1:-1;for(let K=1;K<=s;K++)d.push(0,v*E,0),m.push(0,E,0),p.push(.5,.5),x++;let k=x;for(let K=0;K<=s;K++){let Q=K/s*c+a,pe=Math.cos(Q),P=Math.sin(Q);O.x=b*P,O.y=v*E,O.z=b*pe,d.push(O.x,O.y,O.z),m.push(0,E,0),L.x=pe*.5+.5,L.y=P*.5*E+.5,p.push(L.x,L.y),x++}for(let K=0;K<s;K++){let Z=H+K,Q=k+K;M===!0?u.push(Q,Q+1,Z):u.push(Q+1,Q,Z),z+=3}h.addGroup(g,z,M===!0?1:2),g+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class i extends Jt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},bh=class i extends on{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),h(n),u(),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(r.slice(),3)),this.setAttribute("uv",new _t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){let R=new D,M=new D,H=new D;for(let L=0;L<t.length;L+=3)p(t[L+0],R),p(t[L+1],M),p(t[L+2],H),c(R,M,H,A)}function c(A,R,M,H){let L=H+1,O=[];for(let z=0;z<=L;z++){O[z]=[];let b=A.clone().lerp(M,z/L),E=R.clone().lerp(M,z/L),k=L-z;for(let K=0;K<=k;K++)K===0&&z===L?O[z][K]=b:O[z][K]=b.clone().lerp(E,K/k)}for(let z=0;z<L;z++)for(let b=0;b<2*(L-z)-1;b++){let E=Math.floor(b/2);b%2===0?(m(O[z][E+1]),m(O[z+1][E]),m(O[z][E])):(m(O[z][E+1]),m(O[z+1][E+1]),m(O[z+1][E]))}}function h(A){let R=new D;for(let M=0;M<r.length;M+=3)R.x=r[M+0],R.y=r[M+1],R.z=r[M+2],R.normalize().multiplyScalar(A),r[M+0]=R.x,r[M+1]=R.y,r[M+2]=R.z}function u(){let A=new D;for(let R=0;R<r.length;R+=3){A.x=r[R+0],A.y=r[R+1],A.z=r[R+2];let M=v(A)/2/Math.PI+.5,H=g(A)/Math.PI+.5;o.push(M,1-H)}x(),d()}function d(){for(let A=0;A<o.length;A+=6){let R=o[A+0],M=o[A+2],H=o[A+4],L=Math.max(R,M,H),O=Math.min(R,M,H);L>.9&&O<.1&&(R<.2&&(o[A+0]+=1),M<.2&&(o[A+2]+=1),H<.2&&(o[A+4]+=1))}}function m(A){r.push(A.x,A.y,A.z)}function p(A,R){let M=A*3;R.x=e[M+0],R.y=e[M+1],R.z=e[M+2]}function x(){let A=new D,R=new D,M=new D,H=new D,L=new we,O=new we,z=new we;for(let b=0,E=0;b<r.length;b+=9,E+=6){A.set(r[b+0],r[b+1],r[b+2]),R.set(r[b+3],r[b+4],r[b+5]),M.set(r[b+6],r[b+7],r[b+8]),L.set(o[E+0],o[E+1]),O.set(o[E+2],o[E+3]),z.set(o[E+4],o[E+5]),H.copy(A).add(R).add(M).divideScalar(3);let k=v(H);y(L,E+0,A,k),y(O,E+2,R,k),y(z,E+4,M,k)}}function y(A,R,M,H){H<0&&A.x===1&&(o[R]=A.x-1),M.x===0&&M.z===0&&(o[R]=H/2/Math.PI+.5)}function v(A){return Math.atan2(A.z,-A.x)}function g(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Ri=class i extends bh{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Kr=class i extends on{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],h=[],u=[],d=e,m=(t-e)/s,p=new D,x=new we;for(let y=0;y<=s;y++){for(let v=0;v<=n;v++){let g=r+v/n*o;p.x=d*Math.cos(g),p.y=d*Math.sin(g),c.push(p.x,p.y,p.z),h.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}d+=m}for(let y=0;y<s;y++){let v=y*(n+1);for(let g=0;g<n;g++){let A=g+v,R=A,M=A+n+1,H=A+n+2,L=A+1;a.push(R,M,L),a.push(M,H,L)}}this.setIndex(a),this.setAttribute("position",new _t(c,3)),this.setAttribute("normal",new _t(h,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var yn=class i extends on{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),h=0,u=[],d=new D,m=new D,p=[],x=[],y=[],v=[];for(let g=0;g<=n;g++){let A=[],R=g/n,M=0;g===0&&o===0?M=.5/t:g===n&&c===Math.PI&&(M=-.5/t);for(let H=0;H<=t;H++){let L=H/t;d.x=-e*Math.cos(s+L*r)*Math.sin(o+R*a),d.y=e*Math.cos(o+R*a),d.z=e*Math.sin(s+L*r)*Math.sin(o+R*a),x.push(d.x,d.y,d.z),m.copy(d).normalize(),y.push(m.x,m.y,m.z),v.push(L+M,1-R),A.push(h++)}u.push(A)}for(let g=0;g<n;g++)for(let A=0;A<t;A++){let R=u[g][A+1],M=u[g][A],H=u[g+1][A],L=u[g+1][A+1];(g!==0||o>0)&&p.push(R,M,L),(g!==n-1||c<Math.PI)&&p.push(M,H,L)}this.setIndex(p),this.setAttribute("position",new _t(x,3)),this.setAttribute("normal",new _t(y,3)),this.setAttribute("uv",new _t(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hr=class i extends on{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],h=[],u=new D,d=new D,m=new D;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let y=x/s*r,v=p/n*Math.PI*2;d.x=(e+t*Math.cos(v))*Math.cos(y),d.y=(e+t*Math.cos(v))*Math.sin(y),d.z=t*Math.sin(v),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),m.subVectors(d,u).normalize(),c.push(m.x,m.y,m.z),h.push(x/s),h.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let y=(s+1)*p+x-1,v=(s+1)*(p-1)+x-1,g=(s+1)*(p-1)+x,A=(s+1)*p+x;o.push(y,v,A),o.push(v,g,A)}this.setIndex(o),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Kt=class extends fs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mf,this.normalScale=new we(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function oa(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Wx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ur=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mh=class extends ur{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sd,endingEnd:sd}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rd:r=e,a=2*t-n;break;case od:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case rd:o=e,c=2*n-t;break;case od:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let h=(n-t)*.5,u=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=this._offsetPrev,d=this._offsetNext,m=this._weightPrev,p=this._weightNext,x=(n-t)/(s-t),y=x*x,v=y*x,g=-m*v+2*m*y-m*x,A=(1+m)*v+(-1.5-2*m)*y+(-.5+m)*x+1,R=(-1-p)*v+(1.5+p)*y+.5*x,M=p*v-p*y;for(let H=0;H!==a;++H)r[H]=g*o[u+H]+A*o[h+H]+R*o[c+H]+M*o[d+H];return r}},wh=class extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,h=c-a,u=(n-t)/(s-t),d=1-u;for(let m=0;m!==a;++m)r[m]=o[h+m]*d+o[c+m]*u;return r}},Sh=class extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oa(t,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oa(e.times,Array),values:oa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case da:t=this.InterpolantFactoryMethodDiscrete;break;case Jl:t=this.InterpolantFactoryMethodLinear;break;case Uc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Wx(s))for(let a=0,c=s.length;a!==c;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uc,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,h=e[a],u=e[a+1];if(h!==u&&(a!==1||h!==e[0]))if(s)c=!0;else{let d=a*n,m=d-n,p=d+n;for(let x=0;x!==n;++x){let y=t[d+x];if(y!==t[m+x]||y!==t[p+x]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,m=o*n;for(let p=0;p!==n;++p)t[m+p]=t[d+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,h=0;h!==n;++h)t[c+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Jl;var ms=class extends ti{constructor(e,t,n){super(e,t,n)}};ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=da;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends ti{};Eh.prototype.ValueTypeName="color";var Th=class extends ti{};Th.prototype.ValueTypeName="number";var Ah=class extends ur{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),h=e*a;for(let u=h+a;h!==u;h+=4)ei.slerpFlat(r,0,o,h-a,o,h,c);return r}},Ia=class extends ti{InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}};Ia.prototype.ValueTypeName="quaternion";Ia.prototype.InterpolantFactoryMethodSmooth=void 0;var gs=class extends ti{constructor(e,t,n){super(e,t,n)}};gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=da;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends ti{};Rh.prototype.ValueTypeName="vector";var Ch=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,m=h.length;d<m;d+=2){let p=h[d],x=h[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},$x=new Ch,Ph=class{constructor(e){this.manager=e!==void 0?e:$x,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Ph.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends vn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new lt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},La=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new lt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hl=new Ft,sf=new D,rf=new D,Da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new we(512,512),this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new we(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(sf),rf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rf),t.updateMatrixWorld(),hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var of=new Ft,Nr=new D,ul=new D,Ih=class extends Da{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new we(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Nr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Nr),ul.copy(n.position),ul.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ul),n.updateMatrixWorld(),s.makeTranslation(-Nr.x,-Nr.y,-Nr.z),of.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(of)}},Ua=class extends Qr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ih}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Lh=class extends Da{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(vn.DEFAULT_UP),this.updateMatrix(),this.target=new vn,this.shadow=new Lh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Oa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=af(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=af();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function af(){return performance.now()}var Xh="\\[\\]\\.:\\/",Xx=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",qx="[^"+Xh.replace("\\.","")+"]",jx=/((?:WC+[\/:])*)/.source.replace("WC",qh),Yx=/(WCOD+)?/.source.replace("WCOD",qx),Zx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),Jx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),Kx=new RegExp("^"+jx+Yx+Zx+Jx+"$"),Qx=["material","materials","bones","map"],Dh=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xx,"")}static parseTrackName(e){let t=Kx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===h){h=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Dh;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fM=new Float32Array(1);var cf=new Ft,ka=class{constructor(e,t,n=0,s=1/0){this.ray=new cr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return cf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(cf),this}intersectObject(e,t=!0,n=[]){return Uh(e,this,n,t),n.sort(lf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Uh(e[s],this,n,t);return n.sort(lf),n}};function lf(i,e){return i.distance-e.distance}function Uh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Uh(r[o],e,t,!0)}}var eo=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(jt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fa=class extends Ti{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Nh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Nh);var Lf=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>Promise.resolve().then(()=>(Xi(),xs)).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)};var no=class extends Error{constructor(e,t="FunctionsError",n){super(e),this.name=t,this.context=n}},Ga=class extends no{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}},Wa=class extends no{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}},$a=class extends no{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}},Xa;(function(i){i.Any="any",i.ApNortheast1="ap-northeast-1",i.ApNortheast2="ap-northeast-2",i.ApSouth1="ap-south-1",i.ApSoutheast1="ap-southeast-1",i.ApSoutheast2="ap-southeast-2",i.CaCentral1="ca-central-1",i.EuCentral1="eu-central-1",i.EuWest1="eu-west-1",i.EuWest2="eu-west-2",i.EuWest3="eu-west-3",i.SaEast1="sa-east-1",i.UsEast1="us-east-1",i.UsWest1="us-west-1",i.UsWest2="us-west-2"})(Xa||(Xa={}));var rb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},io=class{constructor(e,{headers:t={},customFetch:n,region:s=Xa.Any}={}){this.url=e,this.headers=t,this.region=s,this.fetch=Lf(n)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var n;return rb(this,void 0,void 0,function*(){try{let{headers:s,method:r,body:o}=t,a={},{region:c}=t;c||(c=this.region),c&&c!=="any"&&(a["x-region"]=c);let h;o&&(s&&!Object.prototype.hasOwnProperty.call(s,"Content-Type")||!s)&&(typeof Blob<"u"&&o instanceof Blob||o instanceof ArrayBuffer?(a["Content-Type"]="application/octet-stream",h=o):typeof o=="string"?(a["Content-Type"]="text/plain",h=o):typeof FormData<"u"&&o instanceof FormData?h=o:(a["Content-Type"]="application/json",h=JSON.stringify(o)));let u=yield this.fetch(`${this.url}/${e}`,{method:r||"POST",headers:Object.assign(Object.assign(Object.assign({},a),this.headers),s),body:h}).catch(x=>{throw new Ga(x)}),d=u.headers.get("x-relay-error");if(d&&d==="true")throw new Wa(u);if(!u.ok)throw new $a(u);let m=((n=u.headers.get("Content-Type"))!==null&&n!==void 0?n:"text/plain").split(";")[0].trim(),p;return m==="application/json"?p=yield u.json():m==="application/octet-stream"?p=yield u.blob():m==="text/event-stream"?p=u:m==="multipart/form-data"?p=yield u.formData():p=yield u.text(),{data:p,error:null}}catch(s){return{data:null,error:s}}})}};var $f=Qu(Wf(),1),{PostgrestClient:Xf,PostgrestQueryBuilder:PM,PostgrestFilterBuilder:IM,PostgrestTransformBuilder:LM,PostgrestBuilder:DM}=$f.default;var qf="2.10.2";var jf={"X-Client-Info":`realtime-js/${qf}`},Yf="1.0.0",Ja=1e4,Zf=1e3,bs;(function(i){i[i.connecting=0]="connecting",i[i.open=1]="open",i[i.closing=2]="closing",i[i.closed=3]="closed"})(bs||(bs={}));var An;(function(i){i.closed="closed",i.errored="errored",i.joined="joined",i.joining="joining",i.leaving="leaving"})(An||(An={}));var On;(function(i){i.close="phx_close",i.error="phx_error",i.join="phx_join",i.reply="phx_reply",i.leave="phx_leave",i.access_token="access_token"})(On||(On={}));var Za;(function(i){i.websocket="websocket"})(Za||(Za={}));var qi;(function(i){i.Connecting="connecting",i.Open="open",i.Closing="closing",i.Closed="closed"})(qi||(qi={}));var uo=class{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t(typeof e=="string"?JSON.parse(e):{})}_binaryDecode(e){let t=new DataView(e),n=new TextDecoder;return this._decodeBroadcast(e,t,n)}_decodeBroadcast(e,t,n){let s=t.getUint8(1),r=t.getUint8(2),o=this.HEADER_LENGTH+2,a=n.decode(e.slice(o,o+s));o=o+s;let c=n.decode(e.slice(o,o+r));o=o+r;let h=JSON.parse(n.decode(e.slice(o,e.byteLength)));return{ref:null,topic:a,event:c,payload:h}}};var Ms=class{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout(()=>{this.tries=this.tries+1,this.callback()},this.timerCalc(this.tries+1))}};var Ut;(function(i){i.abstime="abstime",i.bool="bool",i.date="date",i.daterange="daterange",i.float4="float4",i.float8="float8",i.int2="int2",i.int4="int4",i.int4range="int4range",i.int8="int8",i.int8range="int8range",i.json="json",i.jsonb="jsonb",i.money="money",i.numeric="numeric",i.oid="oid",i.reltime="reltime",i.text="text",i.time="time",i.timestamp="timestamp",i.timestamptz="timestamptz",i.timetz="timetz",i.tsrange="tsrange",i.tstzrange="tstzrange"})(Ut||(Ut={}));var au=(i,e,t={})=>{var n;let s=(n=t.skipTypes)!==null&&n!==void 0?n:[];return Object.keys(e).reduce((r,o)=>(r[o]=_b(o,i,e,s),r),{})},_b=(i,e,t,n)=>{let s=e.find(a=>a.name===i),r=s?.type,o=t[i];return r&&!n.includes(r)?Jf(r,o):ou(o)},Jf=(i,e)=>{if(i.charAt(0)==="_"){let t=i.slice(1,i.length);return bb(e,t)}switch(i){case Ut.bool:return vb(e);case Ut.float4:case Ut.float8:case Ut.int2:case Ut.int4:case Ut.int8:case Ut.numeric:case Ut.oid:return yb(e);case Ut.json:case Ut.jsonb:return xb(e);case Ut.timestamp:return Mb(e);case Ut.abstime:case Ut.date:case Ut.daterange:case Ut.int4range:case Ut.int8range:case Ut.money:case Ut.reltime:case Ut.text:case Ut.time:case Ut.timestamptz:case Ut.timetz:case Ut.tsrange:case Ut.tstzrange:return ou(e);default:return ou(e)}},ou=i=>i,vb=i=>{switch(i){case"t":return!0;case"f":return!1;default:return i}},yb=i=>{if(typeof i=="string"){let e=parseFloat(i);if(!Number.isNaN(e))return e}return i},xb=i=>{if(typeof i=="string")try{return JSON.parse(i)}catch(e){return console.log(`JSON parse error: ${e}`),i}return i},bb=(i,e)=>{if(typeof i!="string")return i;let t=i.length-1,n=i[t];if(i[0]==="{"&&n==="}"){let r,o=i.slice(1,t);try{r=JSON.parse("["+o+"]")}catch{r=o?o.split(","):[]}return r.map(a=>Jf(e,a))}return i},Mb=i=>typeof i=="string"?i.replace(" ","T"):i,Ka=i=>{let e=i;return e=e.replace(/^ws/i,"http"),e=e.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),e.replace(/\/+$/,"")};var ws=class{constructor(e,t,n={},s=Ja){this.channel=e,this.event=t,this.payload=n,this.timeout=s,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var n;return this._hasReceived(e)&&t((n=this.receivedResp)===null||n===void 0?void 0:n.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){if(this.timeoutTimer)return;this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref);let e=t=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=t,this._matchReceive(t)};this.channel._on(this.refEvent,{},e),this.timeoutTimer=setTimeout(()=>{this.trigger("timeout",{})},this.timeout)}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter(n=>n.status===e).forEach(n=>n.callback(t))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}};var cu;(function(i){i.SYNC="sync",i.JOIN="join",i.LEAVE="leave"})(cu||(cu={}));var gr=class i{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};let n=t?.events||{state:"presence_state",diff:"presence_diff"};this.channel._on(n.state,{},s=>{let{onJoin:r,onLeave:o,onSync:a}=this.caller;this.joinRef=this.channel._joinRef(),this.state=i.syncState(this.state,s,r,o),this.pendingDiffs.forEach(c=>{this.state=i.syncDiff(this.state,c,r,o)}),this.pendingDiffs=[],a()}),this.channel._on(n.diff,{},s=>{let{onJoin:r,onLeave:o,onSync:a}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(s):(this.state=i.syncDiff(this.state,s,r,o),a())}),this.onJoin((s,r,o)=>{this.channel._trigger("presence",{event:"join",key:s,currentPresences:r,newPresences:o})}),this.onLeave((s,r,o)=>{this.channel._trigger("presence",{event:"leave",key:s,currentPresences:r,leftPresences:o})}),this.onSync(()=>{this.channel._trigger("presence",{event:"sync"})})}static syncState(e,t,n,s){let r=this.cloneDeep(e),o=this.transformState(t),a={},c={};return this.map(r,(h,u)=>{o[h]||(c[h]=u)}),this.map(o,(h,u)=>{let d=r[h];if(d){let m=u.map(v=>v.presence_ref),p=d.map(v=>v.presence_ref),x=u.filter(v=>p.indexOf(v.presence_ref)<0),y=d.filter(v=>m.indexOf(v.presence_ref)<0);x.length>0&&(a[h]=x),y.length>0&&(c[h]=y)}else a[h]=u}),this.syncDiff(r,{joins:a,leaves:c},n,s)}static syncDiff(e,t,n,s){let{joins:r,leaves:o}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return n||(n=()=>{}),s||(s=()=>{}),this.map(r,(a,c)=>{var h;let u=(h=e[a])!==null&&h!==void 0?h:[];if(e[a]=this.cloneDeep(c),u.length>0){let d=e[a].map(p=>p.presence_ref),m=u.filter(p=>d.indexOf(p.presence_ref)<0);e[a].unshift(...m)}n(a,u,c)}),this.map(o,(a,c)=>{let h=e[a];if(!h)return;let u=c.map(d=>d.presence_ref);h=h.filter(d=>u.indexOf(d.presence_ref)<0),e[a]=h,s(a,h,c),h.length===0&&delete e[a]}),e}static map(e,t){return Object.getOwnPropertyNames(e).map(n=>t(n,e[n]))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce((t,n)=>{let s=e[n];return"metas"in s?t[n]=s.metas.map(r=>(r.presence_ref=r.phx_ref,delete r.phx_ref,delete r.phx_ref_prev,r)):t[n]=s,t},{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}};var lu;(function(i){i.ALL="*",i.INSERT="INSERT",i.UPDATE="UPDATE",i.DELETE="DELETE"})(lu||(lu={}));var hu;(function(i){i.BROADCAST="broadcast",i.PRESENCE="presence",i.POSTGRES_CHANGES="postgres_changes"})(hu||(hu={}));var uu;(function(i){i.SUBSCRIBED="SUBSCRIBED",i.TIMED_OUT="TIMED_OUT",i.CLOSED="CLOSED",i.CHANNEL_ERROR="CHANNEL_ERROR"})(uu||(uu={}));var _r=class i{constructor(e,t={config:{}},n){this.topic=e,this.params=t,this.socket=n,this.bindings={},this.state=An.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new ws(this,On.join,this.params,this.timeout),this.rejoinTimer=new Ms(()=>this._rejoinUntilConnected(),this.socket.reconnectAfterMs),this.joinPush.receive("ok",()=>{this.state=An.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach(s=>s.send()),this.pushBuffer=[]}),this._onClose(()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=An.closed,this.socket._remove(this)}),this._onError(s=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,s),this.state=An.errored,this.rejoinTimer.scheduleTimeout())}),this.joinPush.receive("timeout",()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=An.errored,this.rejoinTimer.scheduleTimeout())}),this._on(On.reply,{},(s,r)=>{this._trigger(this._replyEventName(r),s)}),this.presence=new gr(this),this.broadcastEndpointURL=Ka(this.socket.endPoint)+"/api/broadcast"}subscribe(e,t=this.timeout){var n,s;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{let{config:{broadcast:r,presence:o,private:a}}=this.params;this._onError(u=>e&&e("CHANNEL_ERROR",u)),this._onClose(()=>e&&e("CLOSED"));let c={},h={broadcast:r,presence:o,postgres_changes:(s=(n=this.bindings.postgres_changes)===null||n===void 0?void 0:n.map(u=>u.filter))!==null&&s!==void 0?s:[],private:a};this.socket.accessToken&&(c.access_token=this.socket.accessToken),this.updateJoinPayload(Object.assign({config:h},c)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",({postgres_changes:u})=>{var d;if(this.socket.accessToken&&this.socket.setAuth(this.socket.accessToken),u===void 0){e&&e("SUBSCRIBED");return}else{let m=this.bindings.postgres_changes,p=(d=m?.length)!==null&&d!==void 0?d:0,x=[];for(let y=0;y<p;y++){let v=m[y],{filter:{event:g,schema:A,table:R,filter:M}}=v,H=u&&u[y];if(H&&H.event===g&&H.schema===A&&H.table===R&&H.filter===M)x.push(Object.assign(Object.assign({},v),{id:H.id}));else{this.unsubscribe(),e&&e("CHANNEL_ERROR",new Error("mismatch between server and client bindings for postgres changes"));return}}this.bindings.postgres_changes=x,e&&e("SUBSCRIBED");return}}).receive("error",u=>{e&&e("CHANNEL_ERROR",new Error(JSON.stringify(Object.values(u).join(", ")||"error")))}).receive("timeout",()=>{e&&e("TIMED_OUT")})}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,n){return this._on(e,t,n)}async send(e,t={}){var n,s;if(!this._canPush()&&e.type==="broadcast"){let{event:r,payload:o}=e,a={method:"POST",headers:{Authorization:this.socket.accessToken?`Bearer ${this.socket.accessToken}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:r,payload:o}]})};try{let c=await this._fetchWithTimeout(this.broadcastEndpointURL,a,(n=t.timeout)!==null&&n!==void 0?n:this.timeout);return await((s=c.body)===null||s===void 0?void 0:s.cancel()),c.ok?"ok":"error"}catch(c){return c.name==="AbortError"?"timed out":"error"}}else return new Promise(r=>{var o,a,c;let h=this._push(e.type,e,t.timeout||this.timeout);e.type==="broadcast"&&!(!((c=(a=(o=this.params)===null||o===void 0?void 0:o.config)===null||a===void 0?void 0:a.broadcast)===null||c===void 0)&&c.ack)&&r("ok"),h.receive("ok",()=>r("ok")),h.receive("error",()=>r("error")),h.receive("timeout",()=>r("timed out"))})}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=An.leaving;let t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(On.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise(n=>{let s=new ws(this,On.leave,{},e);s.receive("ok",()=>{t(),n("ok")}).receive("timeout",()=>{t(),n("timed out")}).receive("error",()=>{n("error")}),s.send(),this._canPush()||s.trigger("ok",{})})}async _fetchWithTimeout(e,t,n){let s=new AbortController,r=setTimeout(()=>s.abort(),n),o=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:s.signal}));return clearTimeout(r),o}_push(e,t,n=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let s=new ws(this,e,t,n);return this._canPush()?s.send():(s.startTimeout(),this.pushBuffer.push(s)),s}_onMessage(e,t,n){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,n){var s,r;let o=e.toLocaleLowerCase(),{close:a,error:c,leave:h,join:u}=On;if(n&&[a,c,h,u].indexOf(o)>=0&&n!==this._joinRef())return;let m=this._onMessage(o,t,n);if(t&&!m)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(o)?(s=this.bindings.postgres_changes)===null||s===void 0||s.filter(p=>{var x,y,v;return((x=p.filter)===null||x===void 0?void 0:x.event)==="*"||((v=(y=p.filter)===null||y===void 0?void 0:y.event)===null||v===void 0?void 0:v.toLocaleLowerCase())===o}).map(p=>p.callback(m,n)):(r=this.bindings[o])===null||r===void 0||r.filter(p=>{var x,y,v,g,A,R;if(["broadcast","presence","postgres_changes"].includes(o))if("id"in p){let M=p.id,H=(x=p.filter)===null||x===void 0?void 0:x.event;return M&&((y=t.ids)===null||y===void 0?void 0:y.includes(M))&&(H==="*"||H?.toLocaleLowerCase()===((v=t.data)===null||v===void 0?void 0:v.type.toLocaleLowerCase()))}else{let M=(A=(g=p?.filter)===null||g===void 0?void 0:g.event)===null||A===void 0?void 0:A.toLocaleLowerCase();return M==="*"||M===((R=t?.event)===null||R===void 0?void 0:R.toLocaleLowerCase())}else return p.type.toLocaleLowerCase()===o}).map(p=>{if(typeof m=="object"&&"ids"in m){let x=m.data,{schema:y,table:v,commit_timestamp:g,type:A,errors:R}=x;m=Object.assign(Object.assign({},{schema:y,table:v,commit_timestamp:g,eventType:A,new:{},old:{},errors:R}),this._getPayloadRecords(x))}p.callback(m,n)})}_isClosed(){return this.state===An.closed}_isJoined(){return this.state===An.joined}_isJoining(){return this.state===An.joining}_isLeaving(){return this.state===An.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,n){let s=e.toLocaleLowerCase(),r={type:s,filter:t,callback:n};return this.bindings[s]?this.bindings[s].push(r):this.bindings[s]=[r],this}_off(e,t){let n=e.toLocaleLowerCase();return this.bindings[n]=this.bindings[n].filter(s=>{var r;return!(((r=s.type)===null||r===void 0?void 0:r.toLocaleLowerCase())===n&&i.isEqual(s.filter,t))}),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let n in e)if(e[n]!==t[n])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(On.close,{},e)}_onError(e){this._on(On.error,{},t=>e(t))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=An.joining,this.joinPush.resend(e))}_getPayloadRecords(e){let t={new:{},old:{}};return(e.type==="INSERT"||e.type==="UPDATE")&&(t.new=au(e.columns,e.record)),(e.type==="UPDATE"||e.type==="DELETE")&&(t.old=au(e.columns,e.old_record)),t}};var Sb=()=>{},Eb=typeof WebSocket<"u",vr=class{constructor(e,t){var n;this.accessToken=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=jf,this.params={},this.timeout=Ja,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=Sb,this.conn=null,this.sendBuffer=[],this.serializer=new uo,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this._resolveFetch=r=>{let o;return r?o=r:typeof fetch>"u"?o=(...a)=>Promise.resolve().then(()=>(Xi(),xs)).then(({default:c})=>c(...a)):o=fetch,(...a)=>o(...a)},this.endPoint=`${e}/${Za.websocket}`,this.httpEndpoint=Ka(e),t?.transport?this.transport=t.transport:this.transport=null,t?.params&&(this.params=t.params),t?.headers&&(this.headers=Object.assign(Object.assign({},this.headers),t.headers)),t?.timeout&&(this.timeout=t.timeout),t?.logger&&(this.logger=t.logger),t?.heartbeatIntervalMs&&(this.heartbeatIntervalMs=t.heartbeatIntervalMs);let s=(n=t?.params)===null||n===void 0?void 0:n.apikey;s&&(this.accessToken=s,this.apiKey=s),this.reconnectAfterMs=t?.reconnectAfterMs?t.reconnectAfterMs:r=>[1e3,2e3,5e3,1e4][r-1]||1e4,this.encode=t?.encode?t.encode:(r,o)=>o(JSON.stringify(r)),this.decode=t?.decode?t.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new Ms(async()=>{this.disconnect(),this.connect()},this.reconnectAfterMs),this.fetch=this._resolveFetch(t?.fetch)}connect(){if(!this.conn){if(this.transport){this.conn=new this.transport(this._endPointURL(),void 0,{headers:this.headers});return}if(Eb){this.conn=new WebSocket(this._endPointURL()),this.setupConnection();return}this.conn=new du(this._endPointURL(),void 0,{close:()=>{this.conn=null}}),Promise.resolve().then(()=>Qu(Qf())).then(({default:e})=>{this.conn=new e(this._endPointURL(),void 0,{headers:this.headers}),this.setupConnection()})}}disconnect(e,t){this.conn&&(this.conn.onclose=function(){},e?this.conn.close(e,t??""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(e){let t=await e.unsubscribe();return this.channels.length===0&&this.disconnect(),t}async removeAllChannels(){let e=await Promise.all(this.channels.map(t=>t.unsubscribe()));return this.disconnect(),e}log(e,t,n){this.logger(e,t,n)}connectionState(){switch(this.conn&&this.conn.readyState){case bs.connecting:return qi.Connecting;case bs.open:return qi.Open;case bs.closing:return qi.Closing;default:return qi.Closed}}isConnected(){return this.connectionState()===qi.Open}channel(e,t={config:{}}){let n=new _r(`realtime:${e}`,t,this);return this.channels.push(n),n}push(e){let{topic:t,event:n,payload:s,ref:r}=e,o=()=>{this.encode(e,a=>{var c;(c=this.conn)===null||c===void 0||c.send(a)})};this.log("push",`${t} ${n} (${r})`,s),this.isConnected()?o():this.sendBuffer.push(o)}setAuth(e){this.accessToken=e,this.channels.forEach(t=>{e&&t.updateJoinPayload({access_token:e}),t.joinedOnce&&t._isJoined()&&t._push(On.access_token,{access_token:e})})}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find(n=>n.topic===e&&(n._isJoined()||n._isJoining()));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter(t=>t._joinRef()!==e._joinRef())}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_endPointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:Yf}))}_onConnMessage(e){this.decode(e.data,t=>{let{topic:n,event:s,payload:r,ref:o}=t;(o&&o===this.pendingHeartbeatRef||s===r?.type)&&(this.pendingHeartbeatRef=null),this.log("receive",`${r.status||""} ${n} ${s} ${o&&"("+o+")"||""}`,r),this.channels.filter(a=>a._isMember(n)).forEach(a=>a._trigger(s,r,o)),this.stateChangeCallbacks.message.forEach(a=>a(t))})}_onConnOpen(){this.log("transport",`connected to ${this._endPointURL()}`),this._flushSendBuffer(),this.reconnectTimer.reset(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval(()=>this._sendHeartbeat(),this.heartbeatIntervalMs),this.stateChangeCallbacks.open.forEach(e=>e())}_onConnClose(e){this.log("transport","close",e),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach(t=>t(e))}_onConnError(e){this.log("transport",e.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach(t=>t(e))}_triggerChanError(){this.channels.forEach(e=>e._trigger(On.error))}_appendParams(e,t){if(Object.keys(t).length===0)return e;let n=e.match(/\?/)?"&":"?",s=new URLSearchParams(t);return`${e}${n}${s}`}_flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach(e=>e()),this.sendBuffer=[])}_sendHeartbeat(){var e;if(this.isConnected()){if(this.pendingHeartbeatRef){this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),(e=this.conn)===null||e===void 0||e.close(Zf,"hearbeat timeout");return}this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth(this.accessToken)}}},du=class{constructor(e,t,n){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=bs.connecting,this.send=()=>{},this.url=null,this.url=e,this.close=n.close}};var yr=class extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}};function $t(i){return typeof i=="object"&&i!==null&&"__isStorageError"in i}var Qa=class extends yr{constructor(e,t){super(e),this.name="StorageApiError",this.status=t}toJSON(){return{name:this.name,message:this.message,status:this.status}}},Ss=class extends yr{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}};var Tb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},tc=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>Promise.resolve().then(()=>(Xi(),xs)).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)},ep=()=>Tb(void 0,void 0,void 0,function*(){return typeof Response>"u"?(yield Promise.resolve().then(()=>(Xi(),xs))).Response:Response}),ec=i=>{if(Array.isArray(i))return i.map(t=>ec(t));if(typeof i=="function"||i!==Object(i))return i;let e={};return Object.entries(i).forEach(([t,n])=>{let s=t.replace(/([-_][a-z])/gi,r=>r.toUpperCase().replace(/[-_]/g,""));e[s]=ec(n)}),e};var Es=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},fu=i=>i.msg||i.message||i.error_description||i.error||JSON.stringify(i),Ab=(i,e,t)=>Es(void 0,void 0,void 0,function*(){let n=yield ep();i instanceof n&&!t?.noResolveJson?i.json().then(s=>{e(new Qa(fu(s),i.status||500))}).catch(s=>{e(new Ss(fu(s),s))}):e(new Ss(fu(i),i))}),Rb=(i,e,t,n)=>{let s={method:i,headers:e?.headers||{}};return i==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json"},e?.headers),n&&(s.body=JSON.stringify(n)),Object.assign(Object.assign({},s),t))};function fo(i,e,t,n,s,r){return Es(this,void 0,void 0,function*(){return new Promise((o,a)=>{i(t,Rb(e,n,s,r)).then(c=>{if(!c.ok)throw c;return n?.noResolveJson?c:c.json()}).then(c=>o(c)).catch(c=>Ab(c,a,n))})})}function xr(i,e,t,n){return Es(this,void 0,void 0,function*(){return fo(i,"GET",e,t,n)})}function ui(i,e,t,n,s){return Es(this,void 0,void 0,function*(){return fo(i,"POST",e,n,s,t)})}function tp(i,e,t,n,s){return Es(this,void 0,void 0,function*(){return fo(i,"PUT",e,n,s,t)})}function np(i,e,t,n){return Es(this,void 0,void 0,function*(){return fo(i,"HEAD",e,Object.assign(Object.assign({},t),{noResolveJson:!0}),n)})}function nc(i,e,t,n,s){return Es(this,void 0,void 0,function*(){return fo(i,"DELETE",e,n,s,t)})}var Rn=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},Cb={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},ip={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1},po=class{constructor(e,t={},n,s){this.url=e,this.headers=t,this.bucketId=n,this.fetch=tc(s)}uploadOrUpdate(e,t,n,s){return Rn(this,void 0,void 0,function*(){try{let r,o=Object.assign(Object.assign({},ip),s),a=Object.assign(Object.assign({},this.headers),e==="POST"&&{"x-upsert":String(o.upsert)}),c=o.metadata;typeof Blob<"u"&&n instanceof Blob?(r=new FormData,r.append("cacheControl",o.cacheControl),r.append("",n),c&&r.append("metadata",this.encodeMetadata(c))):typeof FormData<"u"&&n instanceof FormData?(r=n,r.append("cacheControl",o.cacheControl),c&&r.append("metadata",this.encodeMetadata(c))):(r=n,a["cache-control"]=`max-age=${o.cacheControl}`,a["content-type"]=o.contentType,c&&(a["x-metadata"]=this.toBase64(this.encodeMetadata(c)))),s?.headers&&(a=Object.assign(Object.assign({},a),s.headers));let h=this._removeEmptyFolders(t),u=this._getFinalPath(h),d=yield this.fetch(`${this.url}/object/${u}`,Object.assign({method:e,body:r,headers:a},o?.duplex?{duplex:o.duplex}:{})),m=yield d.json();return d.ok?{data:{path:h,id:m.Id,fullPath:m.Key},error:null}:{data:null,error:m}}catch(r){if($t(r))return{data:null,error:r};throw r}})}upload(e,t,n){return Rn(this,void 0,void 0,function*(){return this.uploadOrUpdate("POST",e,t,n)})}uploadToSignedUrl(e,t,n,s){return Rn(this,void 0,void 0,function*(){let r=this._removeEmptyFolders(e),o=this._getFinalPath(r),a=new URL(this.url+`/object/upload/sign/${o}`);a.searchParams.set("token",t);try{let c,h=Object.assign({upsert:ip.upsert},s),u=Object.assign(Object.assign({},this.headers),{"x-upsert":String(h.upsert)});typeof Blob<"u"&&n instanceof Blob?(c=new FormData,c.append("cacheControl",h.cacheControl),c.append("",n)):typeof FormData<"u"&&n instanceof FormData?(c=n,c.append("cacheControl",h.cacheControl)):(c=n,u["cache-control"]=`max-age=${h.cacheControl}`,u["content-type"]=h.contentType);let d=yield this.fetch(a.toString(),{method:"PUT",body:c,headers:u}),m=yield d.json();return d.ok?{data:{path:r,fullPath:m.Key},error:null}:{data:null,error:m}}catch(c){if($t(c))return{data:null,error:c};throw c}})}createSignedUploadUrl(e,t){return Rn(this,void 0,void 0,function*(){try{let n=this._getFinalPath(e),s=Object.assign({},this.headers);t?.upsert&&(s["x-upsert"]="true");let r=yield ui(this.fetch,`${this.url}/object/upload/sign/${n}`,{},{headers:s}),o=new URL(this.url+r.url),a=o.searchParams.get("token");if(!a)throw new yr("No token returned by API");return{data:{signedUrl:o.toString(),path:e,token:a},error:null}}catch(n){if($t(n))return{data:null,error:n};throw n}})}update(e,t,n){return Rn(this,void 0,void 0,function*(){return this.uploadOrUpdate("PUT",e,t,n)})}move(e,t,n){return Rn(this,void 0,void 0,function*(){try{return{data:yield ui(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket},{headers:this.headers}),error:null}}catch(s){if($t(s))return{data:null,error:s};throw s}})}copy(e,t,n){return Rn(this,void 0,void 0,function*(){try{return{data:{path:(yield ui(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:n?.destinationBucket},{headers:this.headers})).Key},error:null}}catch(s){if($t(s))return{data:null,error:s};throw s}})}createSignedUrl(e,t,n){return Rn(this,void 0,void 0,function*(){try{let s=this._getFinalPath(e),r=yield ui(this.fetch,`${this.url}/object/sign/${s}`,Object.assign({expiresIn:t},n?.transform?{transform:n.transform}:{}),{headers:this.headers}),o=n?.download?`&download=${n.download===!0?"":n.download}`:"";return r={signedUrl:encodeURI(`${this.url}${r.signedURL}${o}`)},{data:r,error:null}}catch(s){if($t(s))return{data:null,error:s};throw s}})}createSignedUrls(e,t,n){return Rn(this,void 0,void 0,function*(){try{let s=yield ui(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),r=n?.download?`&download=${n.download===!0?"":n.download}`:"";return{data:s.map(o=>Object.assign(Object.assign({},o),{signedUrl:o.signedURL?encodeURI(`${this.url}${o.signedURL}${r}`):null})),error:null}}catch(s){if($t(s))return{data:null,error:s};throw s}})}download(e,t){return Rn(this,void 0,void 0,function*(){let s=typeof t?.transform<"u"?"render/image/authenticated":"object",r=this.transformOptsToQueryString(t?.transform||{}),o=r?`?${r}`:"";try{let a=this._getFinalPath(e);return{data:yield(yield xr(this.fetch,`${this.url}/${s}/${a}${o}`,{headers:this.headers,noResolveJson:!0})).blob(),error:null}}catch(a){if($t(a))return{data:null,error:a};throw a}})}info(e){return Rn(this,void 0,void 0,function*(){let t=this._getFinalPath(e);try{let n=yield xr(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:ec(n),error:null}}catch(n){if($t(n))return{data:null,error:n};throw n}})}exists(e){return Rn(this,void 0,void 0,function*(){let t=this._getFinalPath(e);try{return yield np(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(n){if($t(n)&&n instanceof Ss){let s=n.originalError;if([400,404].includes(s?.status))return{data:!1,error:n}}throw n}})}getPublicUrl(e,t){let n=this._getFinalPath(e),s=[],r=t?.download?`download=${t.download===!0?"":t.download}`:"";r!==""&&s.push(r);let a=typeof t?.transform<"u"?"render/image":"object",c=this.transformOptsToQueryString(t?.transform||{});c!==""&&s.push(c);let h=s.join("&");return h!==""&&(h=`?${h}`),{data:{publicUrl:encodeURI(`${this.url}/${a}/public/${n}${h}`)}}}remove(e){return Rn(this,void 0,void 0,function*(){try{return{data:yield nc(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(t){if($t(t))return{data:null,error:t};throw t}})}list(e,t,n){return Rn(this,void 0,void 0,function*(){try{let s=Object.assign(Object.assign(Object.assign({},Cb),t),{prefix:e||""});return{data:yield ui(this.fetch,`${this.url}/object/list/${this.bucketId}`,s,{headers:this.headers},n),error:null}}catch(s){if($t(s))return{data:null,error:s};throw s}})}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return typeof Buffer<"u"?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){let t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}};var sp="2.7.0";var rp={"X-Client-Info":`storage-js/${sp}`};var br=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},mo=class{constructor(e,t={},n){this.url=e,this.headers=Object.assign(Object.assign({},rp),t),this.fetch=tc(n)}listBuckets(){return br(this,void 0,void 0,function*(){try{return{data:yield xr(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if($t(e))return{data:null,error:e};throw e}})}getBucket(e){return br(this,void 0,void 0,function*(){try{return{data:yield xr(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(t){if($t(t))return{data:null,error:t};throw t}})}createBucket(e,t={public:!1}){return br(this,void 0,void 0,function*(){try{return{data:yield ui(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if($t(n))return{data:null,error:n};throw n}})}updateBucket(e,t){return br(this,void 0,void 0,function*(){try{return{data:yield tp(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(n){if($t(n))return{data:null,error:n};throw n}})}emptyBucket(e){return br(this,void 0,void 0,function*(){try{return{data:yield ui(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(t){if($t(t))return{data:null,error:t};throw t}})}deleteBucket(e){return br(this,void 0,void 0,function*(){try{return{data:yield nc(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(t){if($t(t))return{data:null,error:t};throw t}})}};var go=class extends mo{constructor(e,t={},n){super(e,t,n)}from(e){return new po(this.url,this.headers,e,this.fetch)}};var op="2.45.4";var _o="";typeof Deno<"u"?_o="deno":typeof document<"u"?_o="web":typeof navigator<"u"&&navigator.product==="ReactNative"?_o="react-native":_o="node";var Pb={"X-Client-Info":`supabase-js-${_o}/${op}`},ap={headers:Pb},cp={schema:"public"},lp={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},hp={};Xi();var Ib=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},Lb=i=>{let e;return i?e=i:typeof fetch>"u"?e=jh:e=fetch,(...t)=>e(...t)},Db=()=>typeof Headers>"u"?Yh:Headers,up=(i,e,t)=>{let n=Lb(t),s=Db();return(r,o)=>Ib(void 0,void 0,void 0,function*(){var a;let c=(a=yield e())!==null&&a!==void 0?a:i,h=new s(o?.headers);return h.has("apikey")||h.set("apikey",i),h.has("Authorization")||h.set("Authorization",`Bearer ${c}`),n(r,Object.assign(Object.assign({},o),{headers:h}))})};var Ub=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})};function dp(i){return i.replace(/\/$/,"")}function fp(i,e){let{db:t,auth:n,realtime:s,global:r}=i,{db:o,auth:a,realtime:c,global:h}=e,u={db:Object.assign(Object.assign({},o),t),auth:Object.assign(Object.assign({},a),n),realtime:Object.assign(Object.assign({},c),s),global:Object.assign(Object.assign({},h),r),accessToken:()=>Ub(this,void 0,void 0,function*(){return""})};return i.accessToken?u.accessToken=i.accessToken:delete u.accessToken,u}var ic="2.65.0";var pp="http://localhost:9999",mp="supabase.auth.token";var gp={"X-Client-Info":`gotrue-js/${ic}`},pu=10;var vo="X-Supabase-Api-Version",mu={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}};function _p(i){return Math.round(Date.now()/1e3)+i}function vp(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,function(i){let e=Math.random()*16|0;return(i=="x"?e:e&3|8).toString(16)})}var Wn=()=>typeof document<"u",Ts={tested:!1,writable:!1},ji=()=>{if(!Wn())return!1;try{if(typeof globalThis.localStorage!="object")return!1}catch{return!1}if(Ts.tested)return Ts.writable;let i=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(i,i),globalThis.localStorage.removeItem(i),Ts.tested=!0,Ts.writable=!0}catch{Ts.tested=!0,Ts.writable=!1}return Ts.writable};function sc(i){let e={},t=new URL(i);if(t.hash&&t.hash[0]==="#")try{new URLSearchParams(t.hash.substring(1)).forEach((s,r)=>{e[r]=s})}catch{}return t.searchParams.forEach((n,s)=>{e[s]=n}),e}var rc=i=>{let e;return i?e=i:typeof fetch>"u"?e=(...t)=>Promise.resolve().then(()=>(Xi(),xs)).then(({default:n})=>n(...t)):e=fetch,(...t)=>e(...t)},yp=i=>typeof i=="object"&&i!==null&&"status"in i&&"ok"in i&&"json"in i&&typeof i.json=="function",gu=async(i,e,t)=>{await i.setItem(e,JSON.stringify(t))},xo=async(i,e)=>{let t=await i.getItem(e);if(!t)return null;try{return JSON.parse(t)}catch{return t}},bo=async(i,e)=>{await i.removeItem(e)};function Nb(i){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",t="",n,s,r,o,a,c,h,u=0;for(i=i.replace("-","+").replace("_","/");u<i.length;)o=e.indexOf(i.charAt(u++)),a=e.indexOf(i.charAt(u++)),c=e.indexOf(i.charAt(u++)),h=e.indexOf(i.charAt(u++)),n=o<<2|a>>4,s=(a&15)<<4|c>>2,r=(c&3)<<6|h,t=t+String.fromCharCode(n),c!=64&&s!=0&&(t=t+String.fromCharCode(s)),h!=64&&r!=0&&(t=t+String.fromCharCode(r));return t}var yo=class i{constructor(){this.promise=new i.promiseConstructor((e,t)=>{this.resolve=e,this.reject=t})}};yo.promiseConstructor=Promise;function _u(i){let e=/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}=?$|[a-z0-9_-]{2}(==)?$)$/i,t=i.split(".");if(t.length!==3)throw new Error("JWT is not valid: not a JWT structure");if(!e.test(t[1]))throw new Error("JWT is not valid: payload is not in base64url format");let n=t[1];return JSON.parse(Nb(n))}async function xp(i){return await new Promise(e=>{setTimeout(()=>e(null),i)})}function bp(i,e){return new Promise((n,s)=>{(async()=>{for(let r=0;r<1/0;r++)try{let o=await i(r);if(!e(r,null,o)){n(o);return}}catch(o){if(!e(r,o)){s(o);return}}})()})}function Ob(i){return("0"+i.toString(16)).substr(-2)}function kb(){let e=new Uint32Array(56);if(typeof crypto>"u"){let t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",n=t.length,s="";for(let r=0;r<56;r++)s+=t.charAt(Math.floor(Math.random()*n));return s}return crypto.getRandomValues(e),Array.from(e,Ob).join("")}async function Fb(i){let t=new TextEncoder().encode(i),n=await crypto.subtle.digest("SHA-256",t),s=new Uint8Array(n);return Array.from(s).map(r=>String.fromCharCode(r)).join("")}function Bb(i){return btoa(i).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}async function zb(i){if(!(typeof crypto<"u"&&typeof crypto.subtle<"u"&&typeof TextEncoder<"u"))return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),i;let t=await Fb(i);return Bb(t)}async function As(i,e,t=!1){let n=kb(),s=n;t&&(s+="/PASSWORD_RECOVERY"),await gu(i,`${e}-code-verifier`,s);let r=await zb(n);return[r,n===r?"plain":"s256"]}var Hb=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;function Mp(i){let e=i.headers.get(vo);if(!e||!e.match(Hb))return null;try{return new Date(`${e}T00:00:00.0Z`)}catch{return null}}var Mo=class extends Error{constructor(e,t,n){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=n}};function at(i){return typeof i=="object"&&i!==null&&"__isAuthError"in i}var oc=class extends Mo{constructor(e,t,n){super(e,t,n),this.name="AuthApiError",this.status=t,this.code=n}};function wp(i){return at(i)&&i.name==="AuthApiError"}var Mr=class extends Mo{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}},Ci=class extends Mo{constructor(e,t,n,s){super(e,n,s),this.name=t,this.status=n}},$n=class extends Ci{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}};function Sp(i){return at(i)&&i.name==="AuthSessionMissingError"}var wr=class extends Ci{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}},Rs=class extends Ci{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}},Cs=class extends Ci{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}},wo=class extends Ci{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}},Sr=class extends Ci{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}};function ac(i){return at(i)&&i.name==="AuthRetryableFetchError"}var So=class extends Ci{constructor(e,t,n){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=n}};var Vb=function(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t},Ps=i=>i.msg||i.message||i.error_description||i.error||JSON.stringify(i),Gb=[502,503,504];async function Ep(i){var e;if(!yp(i))throw new Sr(Ps(i),0);if(Gb.includes(i.status))throw new Sr(Ps(i),i.status);let t;try{t=await i.json()}catch(r){throw new Mr(Ps(r),r)}let n,s=Mp(i);if(s&&s.getTime()>=mu["2024-01-01"].timestamp&&typeof t=="object"&&t&&typeof t.code=="string"?n=t.code:typeof t=="object"&&t&&typeof t.error_code=="string"&&(n=t.error_code),n){if(n==="weak_password")throw new So(Ps(t),i.status,((e=t.weak_password)===null||e===void 0?void 0:e.reasons)||[]);if(n==="session_not_found")throw new $n}else if(typeof t=="object"&&t&&typeof t.weak_password=="object"&&t.weak_password&&Array.isArray(t.weak_password.reasons)&&t.weak_password.reasons.length&&t.weak_password.reasons.reduce((r,o)=>r&&typeof o=="string",!0))throw new So(Ps(t),i.status,t.weak_password.reasons);throw new oc(Ps(t),i.status||500,n)}var Wb=(i,e,t,n)=>{let s={method:i,headers:e?.headers||{}};return i==="GET"?s:(s.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},e?.headers),s.body=JSON.stringify(n),Object.assign(Object.assign({},s),t))};async function pt(i,e,t,n){var s;let r=Object.assign({},n?.headers);r[vo]||(r[vo]=mu["2024-01-01"].name),n?.jwt&&(r.Authorization=`Bearer ${n.jwt}`);let o=(s=n?.query)!==null&&s!==void 0?s:{};n?.redirectTo&&(o.redirect_to=n.redirectTo);let a=Object.keys(o).length?"?"+new URLSearchParams(o).toString():"",c=await $b(i,e,t+a,{headers:r,noResolveJson:n?.noResolveJson},{},n?.body);return n?.xform?n?.xform(c):{data:Object.assign({},c),error:null}}async function $b(i,e,t,n,s,r){let o=Wb(e,n,s,r),a;try{a=await i(t,Object.assign({},o))}catch(c){throw console.error(c),new Sr(Ps(c),0)}if(a.ok||await Ep(a),n?.noResolveJson)return a;try{return await a.json()}catch(c){await Ep(c)}}function Pi(i){var e;let t=null;Xb(i)&&(t=Object.assign({},i),i.expires_at||(t.expires_at=_p(i.expires_in)));let n=(e=i.user)!==null&&e!==void 0?e:i;return{data:{session:t,user:n},error:null}}function vu(i){let e=Pi(i);return!e.error&&i.weak_password&&typeof i.weak_password=="object"&&Array.isArray(i.weak_password.reasons)&&i.weak_password.reasons.length&&i.weak_password.message&&typeof i.weak_password.message=="string"&&i.weak_password.reasons.reduce((t,n)=>t&&typeof n=="string",!0)&&(e.data.weak_password=i.weak_password),e}function di(i){var e;return{data:{user:(e=i.user)!==null&&e!==void 0?e:i},error:null}}function Tp(i){return{data:i,error:null}}function Ap(i){let{action_link:e,email_otp:t,hashed_token:n,redirect_to:s,verification_type:r}=i,o=Vb(i,["action_link","email_otp","hashed_token","redirect_to","verification_type"]),a={action_link:e,email_otp:t,hashed_token:n,redirect_to:s,verification_type:r},c=Object.assign({},o);return{data:{properties:a,user:c},error:null}}function Rp(i){return i}function Xb(i){return i.access_token&&i.refresh_token&&i.expires_in}var qb=function(i,e){var t={};for(var n in i)Object.prototype.hasOwnProperty.call(i,n)&&e.indexOf(n)<0&&(t[n]=i[n]);if(i!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,n=Object.getOwnPropertySymbols(i);s<n.length;s++)e.indexOf(n[s])<0&&Object.prototype.propertyIsEnumerable.call(i,n[s])&&(t[n[s]]=i[n[s]]);return t},Is=class{constructor({url:e="",headers:t={},fetch:n}){this.url=e,this.headers=t,this.fetch=rc(n),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t="global"){try{return await pt(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(n){if(at(n))return{data:null,error:n};throw n}}async inviteUserByEmail(e,t={}){try{return await pt(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:di})}catch(n){if(at(n))return{data:{user:null},error:n};throw n}}async generateLink(e){try{let{options:t}=e,n=qb(e,["options"]),s=Object.assign(Object.assign({},n),t);return"newEmail"in n&&(s.new_email=n?.newEmail,delete s.newEmail),await pt(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:s,headers:this.headers,xform:Ap,redirectTo:t?.redirectTo})}catch(t){if(at(t))return{data:{properties:null,user:null},error:t};throw t}}async createUser(e){try{return await pt(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:di})}catch(t){if(at(t))return{data:{user:null},error:t};throw t}}async listUsers(e){var t,n,s,r,o,a,c;try{let h={nextPage:null,lastPage:0,total:0},u=await pt(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:(n=(t=e?.page)===null||t===void 0?void 0:t.toString())!==null&&n!==void 0?n:"",per_page:(r=(s=e?.perPage)===null||s===void 0?void 0:s.toString())!==null&&r!==void 0?r:""},xform:Rp});if(u.error)throw u.error;let d=await u.json(),m=(o=u.headers.get("x-total-count"))!==null&&o!==void 0?o:0,p=(c=(a=u.headers.get("link"))===null||a===void 0?void 0:a.split(","))!==null&&c!==void 0?c:[];return p.length>0&&(p.forEach(x=>{let y=parseInt(x.split(";")[0].split("=")[1].substring(0,1)),v=JSON.parse(x.split(";")[1].split("=")[1]);h[`${v}Page`]=y}),h.total=parseInt(m)),{data:Object.assign(Object.assign({},d),h),error:null}}catch(h){if(at(h))return{data:{users:[]},error:h};throw h}}async getUserById(e){try{return await pt(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:di})}catch(t){if(at(t))return{data:{user:null},error:t};throw t}}async updateUserById(e,t){try{return await pt(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:di})}catch(n){if(at(n))return{data:{user:null},error:n};throw n}}async deleteUser(e,t=!1){try{return await pt(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:di})}catch(n){if(at(n))return{data:{user:null},error:n};throw n}}async _listFactors(e){try{let{data:t,error:n}=await pt(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:s=>({data:{factors:s},error:null})});return{data:t,error:n}}catch(t){if(at(t))return{data:null,error:t};throw t}}async _deleteFactor(e){try{return{data:await pt(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(t){if(at(t))return{data:null,error:t};throw t}}};var Cp={getItem:i=>ji()?globalThis.localStorage.getItem(i):null,setItem:(i,e)=>{ji()&&globalThis.localStorage.setItem(i,e)},removeItem:i=>{ji()&&globalThis.localStorage.removeItem(i)}};function yu(i={}){return{getItem:e=>i[e]||null,setItem:(e,t)=>{i[e]=t},removeItem:e=>{delete i[e]}}}function Pp(){if(typeof globalThis!="object")try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch{typeof self<"u"&&(self.globalThis=self)}}var Ls={debug:!!(globalThis&&ji()&&globalThis.localStorage&&globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug")==="true")},Eo=class extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}},cc=class extends Eo{};async function xu(i,e,t){Ls.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",i,e);let n=new globalThis.AbortController;return e>0&&setTimeout(()=>{n.abort(),Ls.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",i)},e),await globalThis.navigator.locks.request(i,e===0?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:n.signal},async s=>{if(s){Ls.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",i,s.name);try{return await t()}finally{Ls.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",i,s.name)}}else{if(e===0)throw Ls.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",i),new cc(`Acquiring an exclusive Navigator LockManager lock "${i}" immediately failed`);if(Ls.debug)try{let r=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(r,null,"  "))}catch(r){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",r)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await t()}})}Pp();var jb={url:pp,storageKey:mp,autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:gp,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1},To=30*1e3,Ip=3;async function Lp(i,e,t){return await t()}var Ds=class i{constructor(e){var t,n;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=i.nextInstanceID,i.nextInstanceID+=1,this.instanceID>0&&Wn()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");let s=Object.assign(Object.assign({},jb),e);if(this.logDebugMessages=!!s.debug,typeof s.debug=="function"&&(this.logger=s.debug),this.persistSession=s.persistSession,this.storageKey=s.storageKey,this.autoRefreshToken=s.autoRefreshToken,this.admin=new Is({url:s.url,headers:s.headers,fetch:s.fetch}),this.url=s.url,this.headers=s.headers,this.fetch=rc(s.fetch),this.lock=s.lock||Lp,this.detectSessionInUrl=s.detectSessionInUrl,this.flowType=s.flowType,this.hasCustomAuthorizationHeader=s.hasCustomAuthorizationHeader,s.lock?this.lock=s.lock:Wn()&&(!((t=globalThis?.navigator)===null||t===void 0)&&t.locks)?this.lock=xu:this.lock=Lp,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?s.storage?this.storage=s.storage:ji()?this.storage=Cp:(this.memoryStorage={},this.storage=yu(this.memoryStorage)):(this.memoryStorage={},this.storage=yu(this.memoryStorage)),Wn()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(r){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",r)}(n=this.broadcastChannel)===null||n===void 0||n.addEventListener("message",async r=>{this._debug("received broadcast notification from other tab or client",r),await this._notifyAllSubscribers(r.data.event,r.data.session,!1)})}this.initialize()}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${ic}) ${new Date().toISOString()}`,...e),this}async initialize(){return this.initializePromise?await this.initializePromise:(this.initializePromise=(async()=>await this._acquireLock(-1,async()=>await this._initialize()))(),await this.initializePromise)}async _initialize(){try{let e=Wn()?await this._isPKCEFlow():!1;if(this._debug("#_initialize()","begin","is PKCE flow",e),e||this.detectSessionInUrl&&this._isImplicitGrantFlow()){let{data:t,error:n}=await this._getSessionFromURL(e);if(n)return this._debug("#_initialize()","error detecting session from URL",n),n?.message==="Identity is already linked"||n?.message==="Identity is already linked to another user"?{error:n}:(await this._removeSession(),{error:n});let{session:s,redirectType:r}=t;return this._debug("#_initialize()","detected session in URL",s,"redirect type",r),await this._saveSession(s),setTimeout(async()=>{r==="recovery"?await this._notifyAllSubscribers("PASSWORD_RECOVERY",s):await this._notifyAllSubscribers("SIGNED_IN",s)},0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(e){return at(e)?{error:e}:{error:new Mr("Unexpected error during initialization",e)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,n,s;try{let r=await pt(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:(n=(t=e?.options)===null||t===void 0?void 0:t.data)!==null&&n!==void 0?n:{},gotrue_meta_security:{captcha_token:(s=e?.options)===null||s===void 0?void 0:s.captchaToken}},xform:Pi}),{data:o,error:a}=r;if(a||!o)return{data:{user:null,session:null},error:a};let c=o.session,h=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",c)),{data:{user:h,session:c},error:null}}catch(r){if(at(r))return{data:{user:null,session:null},error:r};throw r}}async signUp(e){var t,n,s;try{let r;if("email"in e){let{email:u,password:d,options:m}=e,p=null,x=null;this.flowType==="pkce"&&([p,x]=await As(this.storage,this.storageKey)),r=await pt(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:m?.emailRedirectTo,body:{email:u,password:d,data:(t=m?.data)!==null&&t!==void 0?t:{},gotrue_meta_security:{captcha_token:m?.captchaToken},code_challenge:p,code_challenge_method:x},xform:Pi})}else if("phone"in e){let{phone:u,password:d,options:m}=e;r=await pt(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:u,password:d,data:(n=m?.data)!==null&&n!==void 0?n:{},channel:(s=m?.channel)!==null&&s!==void 0?s:"sms",gotrue_meta_security:{captcha_token:m?.captchaToken}},xform:Pi})}else throw new Rs("You must provide either an email or phone number and a password");let{data:o,error:a}=r;if(a||!o)return{data:{user:null,session:null},error:a};let c=o.session,h=o.user;return o.session&&(await this._saveSession(o.session),await this._notifyAllSubscribers("SIGNED_IN",c)),{data:{user:h,session:c},error:null}}catch(r){if(at(r))return{data:{user:null,session:null},error:r};throw r}}async signInWithPassword(e){try{let t;if("email"in e){let{email:r,password:o,options:a}=e;t=await pt(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:r,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:vu})}else if("phone"in e){let{phone:r,password:o,options:a}=e;t=await pt(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:r,password:o,gotrue_meta_security:{captcha_token:a?.captchaToken}},xform:vu})}else throw new Rs("You must provide either an email or phone number and a password");let{data:n,error:s}=t;return s?{data:{user:null,session:null},error:s}:!n||!n.session||!n.user?{data:{user:null,session:null},error:new wr}:(n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",n.session)),{data:Object.assign({user:n.user,session:n.session},n.weak_password?{weakPassword:n.weak_password}:null),error:s})}catch(t){if(at(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOAuth(e){var t,n,s,r;return await this._handleProviderSignIn(e.provider,{redirectTo:(t=e.options)===null||t===void 0?void 0:t.redirectTo,scopes:(n=e.options)===null||n===void 0?void 0:n.scopes,queryParams:(s=e.options)===null||s===void 0?void 0:s.queryParams,skipBrowserRedirect:(r=e.options)===null||r===void 0?void 0:r.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,async()=>this._exchangeCodeForSession(e))}async _exchangeCodeForSession(e){let t=await xo(this.storage,`${this.storageKey}-code-verifier`),[n,s]=(t??"").split("/");try{let{data:r,error:o}=await pt(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:n},xform:Pi});if(await bo(this.storage,`${this.storageKey}-code-verifier`),o)throw o;return!r||!r.session||!r.user?{data:{user:null,session:null,redirectType:null},error:new wr}:(r.session&&(await this._saveSession(r.session),await this._notifyAllSubscribers("SIGNED_IN",r.session)),{data:Object.assign(Object.assign({},r),{redirectType:s??null}),error:o})}catch(r){if(at(r))return{data:{user:null,session:null,redirectType:null},error:r};throw r}}async signInWithIdToken(e){try{let{options:t,provider:n,token:s,access_token:r,nonce:o}=e,a=await pt(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:n,id_token:s,access_token:r,nonce:o,gotrue_meta_security:{captcha_token:t?.captchaToken}},xform:Pi}),{data:c,error:h}=a;return h?{data:{user:null,session:null},error:h}:!c||!c.session||!c.user?{data:{user:null,session:null},error:new wr}:(c.session&&(await this._saveSession(c.session),await this._notifyAllSubscribers("SIGNED_IN",c.session)),{data:c,error:h})}catch(t){if(at(t))return{data:{user:null,session:null},error:t};throw t}}async signInWithOtp(e){var t,n,s,r,o;try{if("email"in e){let{email:a,options:c}=e,h=null,u=null;this.flowType==="pkce"&&([h,u]=await As(this.storage,this.storageKey));let{error:d}=await pt(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:a,data:(t=c?.data)!==null&&t!==void 0?t:{},create_user:(n=c?.shouldCreateUser)!==null&&n!==void 0?n:!0,gotrue_meta_security:{captcha_token:c?.captchaToken},code_challenge:h,code_challenge_method:u},redirectTo:c?.emailRedirectTo});return{data:{user:null,session:null},error:d}}if("phone"in e){let{phone:a,options:c}=e,{data:h,error:u}=await pt(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:a,data:(s=c?.data)!==null&&s!==void 0?s:{},create_user:(r=c?.shouldCreateUser)!==null&&r!==void 0?r:!0,gotrue_meta_security:{captcha_token:c?.captchaToken},channel:(o=c?.channel)!==null&&o!==void 0?o:"sms"}});return{data:{user:null,session:null,messageId:h?.message_id},error:u}}throw new Rs("You must provide either an email or phone number.")}catch(a){if(at(a))return{data:{user:null,session:null},error:a};throw a}}async verifyOtp(e){var t,n;try{let s,r;"options"in e&&(s=(t=e.options)===null||t===void 0?void 0:t.redirectTo,r=(n=e.options)===null||n===void 0?void 0:n.captchaToken);let{data:o,error:a}=await pt(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:r}}),redirectTo:s,xform:Pi});if(a)throw a;if(!o)throw new Error("An error occurred on token verification.");let c=o.session,h=o.user;return c?.access_token&&(await this._saveSession(c),await this._notifyAllSubscribers(e.type=="recovery"?"PASSWORD_RECOVERY":"SIGNED_IN",c)),{data:{user:h,session:c},error:null}}catch(s){if(at(s))return{data:{user:null,session:null},error:s};throw s}}async signInWithSSO(e){var t,n,s;try{let r=null,o=null;return this.flowType==="pkce"&&([r,o]=await As(this.storage,this.storageKey)),await pt(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:(n=(t=e.options)===null||t===void 0?void 0:t.redirectTo)!==null&&n!==void 0?n:void 0}),!((s=e?.options)===null||s===void 0)&&s.captchaToken?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:r,code_challenge_method:o}),headers:this.headers,xform:Tp})}catch(r){if(at(r))return{data:null,error:r};throw r}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._reauthenticate())}async _reauthenticate(){try{return await this._useSession(async e=>{let{data:{session:t},error:n}=e;if(n)throw n;if(!t)throw new $n;let{error:s}=await pt(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:s}})}catch(e){if(at(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{let t=`${this.url}/resend`;if("email"in e){let{email:n,type:s,options:r}=e,{error:o}=await pt(this.fetch,"POST",t,{headers:this.headers,body:{email:n,type:s,gotrue_meta_security:{captcha_token:r?.captchaToken}},redirectTo:r?.emailRedirectTo});return{data:{user:null,session:null},error:o}}else if("phone"in e){let{phone:n,type:s,options:r}=e,{data:o,error:a}=await pt(this.fetch,"POST",t,{headers:this.headers,body:{phone:n,type:s,gotrue_meta_security:{captcha_token:r?.captchaToken}}});return{data:{user:null,session:null,messageId:o?.message_id},error:a}}throw new Rs("You must provide either an email or phone number and a type")}catch(t){if(at(t))return{data:{user:null,session:null},error:t};throw t}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,async()=>this._useSession(async t=>t))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){let n=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),s=(async()=>(await n,await t()))();return this.pendingInLock.push((async()=>{try{await s}catch{}})()),s}return await this.lock(`lock:${this.storageKey}`,e,async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;let n=t();for(this.pendingInLock.push((async()=>{try{await n}catch{}})()),await n;this.pendingInLock.length;){let s=[...this.pendingInLock];await Promise.all(s),this.pendingInLock.splice(0,s.length)}return await n}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}})}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{let t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",new Error().stack);try{let e=null,t=await xo(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),t!==null&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};let n=e.expires_at?e.expires_at<=Date.now()/1e3:!1;if(this._debug("#__loadSession()",`session has${n?"":" not"} expired`,"expires_at",e.expires_at),!n){if(this.storage.isServer){let o=this.suppressGetSessionWarning;e=new Proxy(e,{get:(c,h,u)=>(!o&&h==="user"&&(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and many not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),o=!0,this.suppressGetSessionWarning=!0),Reflect.get(c,h,u))})}return{data:{session:e},error:null}}let{session:s,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{session:null},error:r}:{data:{session:s},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,async()=>await this._getUser()))}async _getUser(e){try{return e?await pt(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:di}):await this._useSession(async t=>{var n,s,r;let{data:o,error:a}=t;if(a)throw a;return!(!((n=o.session)===null||n===void 0)&&n.access_token)&&!this.hasCustomAuthorizationHeader?{data:{user:null},error:new $n}:await pt(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:(r=(s=o.session)===null||s===void 0?void 0:s.access_token)!==null&&r!==void 0?r:void 0,xform:di})})}catch(t){if(at(t))return Sp(t)&&(await this._removeSession(),await bo(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{data:{user:null},error:t};throw t}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._updateUser(e,t))}async _updateUser(e,t={}){try{return await this._useSession(async n=>{let{data:s,error:r}=n;if(r)throw r;if(!s.session)throw new $n;let o=s.session,a=null,c=null;this.flowType==="pkce"&&e.email!=null&&([a,c]=await As(this.storage,this.storageKey));let{data:h,error:u}=await pt(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:t?.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:a,code_challenge_method:c}),jwt:o.access_token,xform:di});if(u)throw u;return o.user=h.user,await this._saveSession(o),await this._notifyAllSubscribers("USER_UPDATED",o),{data:{user:o.user},error:null}})}catch(n){if(at(n))return{data:{user:null},error:n};throw n}}_decodeJWT(e){return _u(e)}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._setSession(e))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new $n;let t=Date.now()/1e3,n=t,s=!0,r=null,o=_u(e.access_token);if(o.exp&&(n=o.exp,s=n<=t),s){let{session:a,error:c}=await this._callRefreshToken(e.refresh_token);if(c)return{data:{user:null,session:null},error:c};if(!a)return{data:{user:null,session:null},error:null};r=a}else{let{data:a,error:c}=await this._getUser(e.access_token);if(c)throw c;r={access_token:e.access_token,refresh_token:e.refresh_token,user:a.user,token_type:"bearer",expires_in:n-t,expires_at:n},await this._saveSession(r),await this._notifyAllSubscribers("SIGNED_IN",r)}return{data:{user:r.user,session:r},error:null}}catch(t){if(at(t))return{data:{session:null,user:null},error:t};throw t}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._refreshSession(e))}async _refreshSession(e){try{return await this._useSession(async t=>{var n;if(!e){let{data:o,error:a}=t;if(a)throw a;e=(n=o.session)!==null&&n!==void 0?n:void 0}if(!e?.refresh_token)throw new $n;let{session:s,error:r}=await this._callRefreshToken(e.refresh_token);return r?{data:{user:null,session:null},error:r}:s?{data:{user:s.user,session:s},error:null}:{data:{user:null,session:null},error:null}})}catch(t){if(at(t))return{data:{user:null,session:null},error:t};throw t}}async _getSessionFromURL(e){try{if(!Wn())throw new Cs("No browser detected.");if(this.flowType==="implicit"&&!this._isImplicitGrantFlow())throw new Cs("Not a valid implicit grant flow url.");if(this.flowType=="pkce"&&!e)throw new wo("Not a valid PKCE flow url.");let t=sc(window.location.href);if(e){if(!t.code)throw new wo("No code detected.");let{data:A,error:R}=await this._exchangeCodeForSession(t.code);if(R)throw R;let M=new URL(window.location.href);return M.searchParams.delete("code"),window.history.replaceState(window.history.state,"",M.toString()),{data:{session:A.session,redirectType:null},error:null}}if(t.error||t.error_description||t.error_code)throw new Cs(t.error_description||"Error in URL with unspecified error_description",{error:t.error||"unspecified_error",code:t.error_code||"unspecified_code"});let{provider_token:n,provider_refresh_token:s,access_token:r,refresh_token:o,expires_in:a,expires_at:c,token_type:h}=t;if(!r||!a||!o||!h)throw new Cs("No session defined in URL");let u=Math.round(Date.now()/1e3),d=parseInt(a),m=u+d;c&&(m=parseInt(c));let p=m-u;p*1e3<=To&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${p}s, should have been closer to ${d}s`);let x=m-d;u-x>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",x,m,u):u-x<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",x,m,u);let{data:y,error:v}=await this._getUser(r);if(v)throw v;let g={provider_token:n,provider_refresh_token:s,access_token:r,expires_in:d,expires_at:m,refresh_token:o,token_type:h,user:y.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:g,redirectType:t.type},error:null}}catch(t){if(at(t))return{data:{session:null,redirectType:null},error:t};throw t}}_isImplicitGrantFlow(){let e=sc(window.location.href);return!!(Wn()&&(e.access_token||e.error_description))}async _isPKCEFlow(){let e=sc(window.location.href),t=await xo(this.storage,`${this.storageKey}-code-verifier`);return!!(e.code&&t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,async()=>await this._signOut(e))}async _signOut({scope:e}={scope:"global"}){return await this._useSession(async t=>{var n;let{data:s,error:r}=t;if(r)return{error:r};let o=(n=s.session)===null||n===void 0?void 0:n.access_token;if(o){let{error:a}=await this.admin.signOut(o,e);if(a&&!(wp(a)&&(a.status===404||a.status===401||a.status===403)))return{error:a}}return e!=="others"&&(await this._removeSession(),await bo(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{error:null}})}onAuthStateChange(e){let t=vp(),n={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,n),(async()=>(await this.initializePromise,await this._acquireLock(-1,async()=>{this._emitInitialSession(t)})))(),{data:{subscription:n}}}async _emitInitialSession(e){return await this._useSession(async t=>{var n,s;try{let{data:{session:r},error:o}=t;if(o)throw o;await((n=this.stateChangeEmitters.get(e))===null||n===void 0?void 0:n.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}catch(r){await((s=this.stateChangeEmitters.get(e))===null||s===void 0?void 0:s.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",r),console.error(r)}})}async resetPasswordForEmail(e,t={}){let n=null,s=null;this.flowType==="pkce"&&([n,s]=await As(this.storage,this.storageKey,!0));try{return await pt(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:n,code_challenge_method:s,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(r){if(at(r))return{data:null,error:r};throw r}}async getUserIdentities(){var e;try{let{data:t,error:n}=await this.getUser();if(n)throw n;return{data:{identities:(e=t.user.identities)!==null&&e!==void 0?e:[]},error:null}}catch(t){if(at(t))return{data:null,error:t};throw t}}async linkIdentity(e){var t;try{let{data:n,error:s}=await this._useSession(async r=>{var o,a,c,h,u;let{data:d,error:m}=r;if(m)throw m;let p=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:(o=e.options)===null||o===void 0?void 0:o.redirectTo,scopes:(a=e.options)===null||a===void 0?void 0:a.scopes,queryParams:(c=e.options)===null||c===void 0?void 0:c.queryParams,skipBrowserRedirect:!0});return await pt(this.fetch,"GET",p,{headers:this.headers,jwt:(u=(h=d.session)===null||h===void 0?void 0:h.access_token)!==null&&u!==void 0?u:void 0})});if(s)throw s;return Wn()&&!(!((t=e.options)===null||t===void 0)&&t.skipBrowserRedirect)&&window.location.assign(n?.url),{data:{provider:e.provider,url:n?.url},error:null}}catch(n){if(at(n))return{data:{provider:e.provider,url:null},error:n};throw n}}async unlinkIdentity(e){try{return await this._useSession(async t=>{var n,s;let{data:r,error:o}=t;if(o)throw o;return await pt(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:(s=(n=r.session)===null||n===void 0?void 0:n.access_token)!==null&&s!==void 0?s:void 0})})}catch(t){if(at(t))return{data:null,error:t};throw t}}async _refreshAccessToken(e){let t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{let n=Date.now();return await bp(async s=>(s>0&&await xp(200*Math.pow(2,s-1)),this._debug(t,"refreshing attempt",s),await pt(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:Pi})),(s,r)=>{let o=200*Math.pow(2,s);return r&&ac(r)&&Date.now()+o-n<To})}catch(n){if(this._debug(t,"error",n),at(n))return{data:{session:null,user:null},error:n};throw n}finally{this._debug(t,"end")}}_isValidSession(e){return typeof e=="object"&&e!==null&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){let n=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",n),Wn()&&!t.skipBrowserRedirect&&window.location.assign(n),{data:{provider:e,url:n},error:null}}async _recoverAndRefresh(){var e;let t="#_recoverAndRefresh()";this._debug(t,"begin");try{let n=await xo(this.storage,this.storageKey);if(this._debug(t,"session from storage",n),!this._isValidSession(n)){this._debug(t,"session is not valid"),n!==null&&await this._removeSession();return}let s=Math.round(Date.now()/1e3),r=((e=n.expires_at)!==null&&e!==void 0?e:1/0)<s+pu;if(this._debug(t,`session has${r?"":" not"} expired with margin of ${pu}s`),r){if(this.autoRefreshToken&&n.refresh_token){let{error:o}=await this._callRefreshToken(n.refresh_token);o&&(console.error(o),ac(o)||(this._debug(t,"refresh failed with a non-retryable error, removing the session",o),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",n)}catch(n){this._debug(t,"error",n),console.error(n);return}finally{this._debug(t,"end")}}async _callRefreshToken(e){var t,n;if(!e)throw new $n;if(this.refreshingDeferred)return this.refreshingDeferred.promise;let s=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(s,"begin");try{this.refreshingDeferred=new yo;let{data:r,error:o}=await this._refreshAccessToken(e);if(o)throw o;if(!r.session)throw new $n;await this._saveSession(r.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",r.session);let a={session:r.session,error:null};return this.refreshingDeferred.resolve(a),a}catch(r){if(this._debug(s,"error",r),at(r)){let o={session:null,error:r};return ac(r)||(await this._removeSession(),await this._notifyAllSubscribers("SIGNED_OUT",null)),(t=this.refreshingDeferred)===null||t===void 0||t.resolve(o),o}throw(n=this.refreshingDeferred)===null||n===void 0||n.reject(r),r}finally{this.refreshingDeferred=null,this._debug(s,"end")}}async _notifyAllSubscribers(e,t,n=!0){let s=`#_notifyAllSubscribers(${e})`;this._debug(s,"begin",t,`broadcast = ${n}`);try{this.broadcastChannel&&n&&this.broadcastChannel.postMessage({event:e,session:t});let r=[],o=Array.from(this.stateChangeEmitters.values()).map(async a=>{try{await a.callback(e,t)}catch(c){r.push(c)}});if(await Promise.all(o),r.length>0){for(let a=0;a<r.length;a+=1)console.error(r[a]);throw r[0]}}finally{this._debug(s,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0,await gu(this.storage,this.storageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await bo(this.storage,this.storageKey)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");let e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&Wn()&&window?.removeEventListener&&window.removeEventListener("visibilitychange",e)}catch(t){console.error("removing visibilitychange callback failed",t)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");let e=setInterval(()=>this._autoRefreshTokenTick(),To);this.autoRefreshTicker=e,e&&typeof e=="object"&&typeof e.unref=="function"?e.unref():typeof Deno<"u"&&typeof Deno.unrefTimer=="function"&&Deno.unrefTimer(e),setTimeout(async()=>{await this.initializePromise,await this._autoRefreshTokenTick()},0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");let e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,async()=>{try{let e=Date.now();try{return await this._useSession(async t=>{let{data:{session:n}}=t;if(!n||!n.refresh_token||!n.expires_at){this._debug("#_autoRefreshTokenTick()","no session");return}let s=Math.floor((n.expires_at*1e3-e)/To);this._debug("#_autoRefreshTokenTick()",`access token expires in ${s} ticks, a tick lasts ${To}ms, refresh threshold is ${Ip} ticks`),s<=Ip&&await this._callRefreshToken(n.refresh_token)})}catch(t){console.error("Auto refresh tick failed with error. This is likely a transient error.",t)}}finally{this._debug("#_autoRefreshTokenTick()","end")}})}catch(e){if(e.isAcquireTimeout||e instanceof Eo)this._debug("auto refresh token tick lock not available");else throw e}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!Wn()||!window?.addEventListener)return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),window?.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){let t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),document.visibilityState==="visible"?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,async()=>{if(document.visibilityState!=="visible"){this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting");return}await this._recoverAndRefresh()}))):document.visibilityState==="hidden"&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,n){let s=[`provider=${encodeURIComponent(t)}`];if(n?.redirectTo&&s.push(`redirect_to=${encodeURIComponent(n.redirectTo)}`),n?.scopes&&s.push(`scopes=${encodeURIComponent(n.scopes)}`),this.flowType==="pkce"){let[r,o]=await As(this.storage,this.storageKey),a=new URLSearchParams({code_challenge:`${encodeURIComponent(r)}`,code_challenge_method:`${encodeURIComponent(o)}`});s.push(a.toString())}if(n?.queryParams){let r=new URLSearchParams(n.queryParams);s.push(r.toString())}return n?.skipBrowserRedirect&&s.push(`skip_http_redirect=${n.skipBrowserRedirect}`),`${e}?${s.join("&")}`}async _unenroll(e){try{return await this._useSession(async t=>{var n;let{data:s,error:r}=t;return r?{data:null,error:r}:await pt(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token})})}catch(t){if(at(t))return{data:null,error:t};throw t}}async _enroll(e){try{return await this._useSession(async t=>{var n,s;let{data:r,error:o}=t;if(o)return{data:null,error:o};let a=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},e.factorType==="phone"?{phone:e.phone}:{issuer:e.issuer}),{data:c,error:h}=await pt(this.fetch,"POST",`${this.url}/factors`,{body:a,headers:this.headers,jwt:(n=r?.session)===null||n===void 0?void 0:n.access_token});return h?{data:null,error:h}:(e.factorType==="phone"&&delete c.totp,e.factorType==="totp"&&(!((s=c?.totp)===null||s===void 0)&&s.qr_code)&&(c.totp.qr_code=`data:image/svg+xml;utf-8,${c.totp.qr_code}`),{data:c,error:null})})}catch(t){if(at(t))return{data:null,error:t};throw t}}async _verify(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var n;let{data:s,error:r}=t;if(r)return{data:null,error:r};let{data:o,error:a}=await pt(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token});return a?{data:null,error:a}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+o.expires_in},o)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",o),{data:o,error:a})})}catch(t){if(at(t))return{data:null,error:t};throw t}})}async _challenge(e){return this._acquireLock(-1,async()=>{try{return await this._useSession(async t=>{var n;let{data:s,error:r}=t;return r?{data:null,error:r}:await pt(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:(n=s?.session)===null||n===void 0?void 0:n.access_token})})}catch(t){if(at(t))return{data:null,error:t};throw t}})}async _challengeAndVerify(e){let{data:t,error:n}=await this._challenge({factorId:e.factorId});return n?{data:null,error:n}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){let{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};let n=e?.factors||[],s=n.filter(o=>o.factor_type==="totp"&&o.status==="verified"),r=n.filter(o=>o.factor_type==="phone"&&o.status==="verified");return{data:{all:n,totp:s,phone:r},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,async()=>await this._useSession(async e=>{var t,n;let{data:{session:s},error:r}=e;if(r)return{data:null,error:r};if(!s)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};let o=this._decodeJWT(s.access_token),a=null;o.aal&&(a=o.aal);let c=a;((n=(t=s.user.factors)===null||t===void 0?void 0:t.filter(d=>d.status==="verified"))!==null&&n!==void 0?n:[]).length>0&&(c="aal2");let u=o.amr||[];return{data:{currentLevel:a,nextLevel:c,currentAuthenticationMethods:u},error:null}}))}};Ds.nextInstanceID=0;var Yb=Ds,bu=Yb;var lc=class extends bu{constructor(e){super(e)}};var Zb=function(i,e,t,n){function s(r){return r instanceof t?r:new t(function(o){o(r)})}return new(t||(t=Promise))(function(r,o){function a(u){try{h(n.next(u))}catch(d){o(d)}}function c(u){try{h(n.throw(u))}catch(d){o(d)}}function h(u){u.done?r(u.value):s(u.value).then(a,c)}h((n=n.apply(i,e||[])).next())})},Ao=class{constructor(e,t,n){var s,r,o;if(this.supabaseUrl=e,this.supabaseKey=t,!e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supabaseKey is required.");let a=dp(e);this.realtimeUrl=`${a}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${a}/auth/v1`,this.storageUrl=`${a}/storage/v1`,this.functionsUrl=`${a}/functions/v1`;let c=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,h={db:cp,realtime:hp,auth:Object.assign(Object.assign({},lp),{storageKey:c}),global:ap},u=fp(n??{},h);this.storageKey=(s=u.auth.storageKey)!==null&&s!==void 0?s:"",this.headers=(r=u.global.headers)!==null&&r!==void 0?r:{},u.accessToken?(this.accessToken=u.accessToken,this.auth=new Proxy({},{get:(d,m)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(m)} is not possible`)}})):this.auth=this._initSupabaseAuthClient((o=u.auth)!==null&&o!==void 0?o:{},this.headers,u.global.fetch),this.fetch=up(t,this._getAccessToken.bind(this),u.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers},u.realtime)),this.rest=new Xf(`${a}/rest/v1`,{headers:this.headers,schema:u.db.schema,fetch:this.fetch}),u.accessToken||this._listenForAuthEvents()}get functions(){return new io(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new go(this.storageUrl,this.headers,this.fetch)}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},n={}){return this.rest.rpc(e,t,n)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return Zb(this,void 0,void 0,function*(){if(this.accessToken)return yield this.accessToken();let{data:n}=yield this.auth.getSession();return(t=(e=n.session)===null||e===void 0?void 0:e.access_token)!==null&&t!==void 0?t:null})}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:s,storageKey:r,flowType:o,lock:a,debug:c},h,u){var d;let m={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new lc({url:this.authUrl,headers:Object.assign(Object.assign({},m),h),storageKey:r,autoRefreshToken:e,persistSession:t,detectSessionInUrl:n,storage:s,flowType:o,lock:a,debug:c,fetch:u,hasCustomAuthorizationHeader:(d="Authorization"in this.headers)!==null&&d!==void 0?d:!1})}_initRealtimeClient(e){return new vr(this.realtimeUrl,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},e?.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange((t,n)=>{this._handleTokenChanged(t,"CLIENT",n?.access_token)})}_handleTokenChanged(e,t,n){(e==="TOKEN_REFRESHED"||e==="SIGNED_IN")&&this.changedAccessToken!==n?(this.realtime.setAuth(n??null),this.changedAccessToken=n):e==="SIGNED_OUT"&&(this.realtime.setAuth(this.supabaseKey),t=="STORAGE"&&this.auth.signOut(),this.changedAccessToken=void 0)}};var Dp=(i,e,t)=>new Ao(i,e,t);var Up={type:"change"},wu={type:"start"},Op={type:"end"},hc=new cr,Np=new Jn,Jb=Math.cos(70*ys.DEG2RAD),Qt=new D,Cn=2*Math.PI,Rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Mu=1e-6,uc=class extends Fa{constructor(e,t=null){super(e,t),this.state=Rt.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:_s.ROTATE,MIDDLE:_s.DOLLY,RIGHT:_s.PAN},this.touches={ONE:vs.ROTATE,TWO:vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new ei,this._lastTargetPosition=new D,this._quat=new ei().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new eo,this._sphericalDelta=new eo,this._scale=1,this._panOffset=new D,this._rotateStart=new we,this._rotateEnd=new we,this._rotateDelta=new we,this._panStart=new we,this._panEnd=new we,this._panDelta=new we,this._dollyStart=new we,this._dollyEnd=new we,this._dollyDelta=new we,this._dollyDirection=new D,this._mouse=new we,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Qb.bind(this),this._onPointerDown=Kb.bind(this),this._onPointerUp=eM.bind(this),this._onContextMenu=aM.bind(this),this._onMouseWheel=iM.bind(this),this._onKeyDown=sM.bind(this),this._onTouchStart=rM.bind(this),this._onTouchMove=oM.bind(this),this._onMouseDown=tM.bind(this),this._onMouseMove=nM.bind(this),this._interceptControlDown=cM.bind(this),this._interceptControlUp=lM.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Up),this.update(),this.state=Rt.NONE}update(e=null){let t=this.object.position;Qt.copy(t).sub(this.target),Qt.applyQuaternion(this._quat),this._spherical.setFromVector3(Qt),this.autoRotate&&this.state===Rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Qt.setFromSpherical(this._spherical),Qt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Qt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Qt.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new D(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let h=new D(this._mouse.x,this._mouse.y,0);h.unproject(this.object),this.object.position.sub(h).add(a),this.object.updateMatrixWorld(),o=Qt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(hc.origin.copy(this.object.position),hc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hc.direction))<Jb?this.object.lookAt(this.target):(Np.setFromNormalAndCoplanarPoint(this.object.up,this.target),hc.intersectPlane(Np,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Mu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Mu||this._lastTargetPosition.distanceToSquared(this.target)>Mu?(this.dispatchEvent(Up),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Cn/60*this.autoRotateSpeed*e:Cn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Qt.setFromMatrixColumn(t,0),Qt.multiplyScalar(-e),this._panOffset.add(Qt)}_panUp(e,t){this.screenSpacePanning===!0?Qt.setFromMatrixColumn(t,1):(Qt.setFromMatrixColumn(t,0),Qt.crossVectors(this.object.up,Qt)),Qt.multiplyScalar(e),this._panOffset.add(Qt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Qt.copy(s).sub(this.target);let r=Qt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-Cn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new we,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Kb(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Qb(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function eM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Op),this.state=Rt.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function tM(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case _s.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Rt.DOLLY;break;case _s.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}break;case _s.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Rt.PAN}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(wu)}function nM(i){switch(this.state){case Rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function iM(i){this.enabled===!1||this.enableZoom===!1||this.state!==Rt.NONE||(i.preventDefault(),this.dispatchEvent(wu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Op))}function sM(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function rM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case vs.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Rt.TOUCH_ROTATE;break;case vs.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Rt.TOUCH_PAN;break;default:this.state=Rt.NONE}break;case 2:switch(this.touches.TWO){case vs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Rt.TOUCH_DOLLY_PAN;break;case vs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Rt.TOUCH_DOLLY_ROTATE;break;default:this.state=Rt.NONE}break;default:this.state=Rt.NONE}this.state!==Rt.NONE&&this.dispatchEvent(wu)}function oM(i){switch(this._trackPointer(i),this.state){case Rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Rt.NONE}}function aM(i){this.enabled!==!1&&i.preventDefault()}function cM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function lM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var hM=`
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
`,Ro='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',Oe=i=>String(i??"").replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),zp=i=>{let e=new Date(i);return e.setMinutes(e.getMinutes()-e.getTimezoneOffset()),e.toISOString().slice(0,10)},Ii=()=>zp(new Date),kp=(i,e)=>{let t=new Date(i+"T12:00:00");return t.setDate(t.getDate()+e),zp(t)},dc=i=>new Date(i).toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"}),fi=i=>String(i||"").replace(/^[⏱✅💸]\s*/u,"");function Fp(i){let e=Math.round((Date.now()-new Date(i))/6e4);if(e<1)return"agora";if(e<60)return`h\xE1 ${e} min`;let t=Math.round(e/60);if(t<24)return`h\xE1 ${t} h`;let n=Math.round(t/24);return n===1?"ontem":`h\xE1 ${n} dias`}function Bp(i){if(!i)return"sem prazo";let e=Math.round((new Date(i+"T12:00:00")-new Date(Ii()+"T12:00:00"))/864e5);return e<-1?`atrasada h\xE1 ${-e} dias`:e===-1?"venceu ontem":e===0?"vence hoje":e===1?"vence amanh\xE3":`vence ${i.slice(8)}/${i.slice(5,7)}`}var uM={atrasado:"la",chegando:"wa",no_prazo:"ok"};function Hp(i,e={}){if(!document.getElementById("md-css")){let P=document.createElement("style");P.id="md-css",P.textContent=hM,document.head.appendChild(P)}let t=document.createElement("div");t.className="md-ov",t.hidden=!0,t.innerHTML='<div class="md-sh" role="dialog" aria-modal="true" aria-labelledby="md-tt"><div class="md-hd" id="md-hd"></div><div class="md-bd" id="md-bd"></div></div>',document.body.appendChild(t);let n=t.querySelector("#md-hd"),s=t.querySelector("#md-bd");t.addEventListener("click",P=>{P.target===t&&K()}),document.addEventListener("keydown",P=>{!t.hidden&&P.key==="Escape"&&k()}),["keydown","keyup","keypress","pointerdown","touchstart","wheel"].forEach(P=>t.addEventListener(P,B=>B.stopPropagation(),{passive:!0}));let r={dia:Ii(),ev:[],reg:{},itens:[],tarefas:[],feitas:[],bots:[],esc:[],stack:[],aba:"aconteceu",para:void 0,userId:null},o=P=>r.bots.find(B=>B.id===P),a=P=>P?o(P)?.nome||"Setor":"Voc\xEA",c=P=>P?o(P)?.emoji||"\u{1F916}":"\u{1F64B}",h=(P,B)=>r.tarefas.find(F=>F.origem===P&&F.origem_id===B);function u(P){let B=document.createElement("div");B.className="md-toast",B.textContent=P,document.body.appendChild(B),setTimeout(()=>B.remove(),1700)}function d(){let P={},B=[];for(let F of r.bots){let se=F.escritorio_id+"|"+F.nome;P[se]||(P[se]=1,B.push(F))}return B}let m=P=>{let B=o(P);return B?r.bots.filter(F=>F.escritorio_id===B.escritorio_id&&F.nome===B.nome).map(F=>F.id):[P]};async function p(){let P=new Date(r.dia+"T00:00:00"),B=new Date(r.dia+"T00:00:00");B.setDate(B.getDate()+1);let F=new Date;F.setDate(F.getDate()-7);let[se,ee,he,ie,ke,j,oe]=await Promise.all([i.auth.getUser(),i.from("agenda_eventos").select("id,calendario,titulo,descricao,inicio,fim,dia_inteiro,recorrente,local").gte("inicio",P.toISOString()).lt("inicio",B.toISOString()).order("inicio"),i.from("itens_situacao").select("id,bot_id,titulo,prazo,xp,situacao,status,escritorio_id").eq("ativo",!0).neq("status","fechado").in("situacao",["atrasado","chegando","no_prazo"]),i.from("tarefas").select("id,titulo,origem,origem_id,setor_id,status,prazo,xp,criado_em,atualizado_em,feito_em").eq("status","aberta").order("atualizado_em",{ascending:!1}),i.from("tarefas").select("id,titulo,origem,origem_id,setor_id,status,feito_em,atualizado_em").eq("status","feita").gte("feito_em",F.toISOString()).order("feito_em",{ascending:!1}).limit(30),i.from("bots").select("id,nome,emoji,tipo,sala,escritorio_id,missao").eq("ativo",!0).order("nome"),i.from("escritorios").select("id,nome,ordem").order("ordem")]);for(let xe of[ee,he,ie,ke,j])if(xe.error)throw xe.error;let De=await i.from("pendencia_marcas").select("item_id"),ye=new Set((De.data||[]).map(xe=>xe.item_id));r.userId=se.data?.user?.id||null,r.ev=ee.data,r.itens=he.data.filter(xe=>!ye.has(xe.id)),r.tarefas=ie.data,r.feitas=ke.data,r.bots=j.data,r.esc=oe.data||[],r.reg={},r.ev.length&&((await i.from("agenda_registros").select("evento_id,feito,relato").in("evento_id",r.ev.map(Te=>Te.id))).data||[]).forEach(Te=>{r.reg[Te.evento_id]=Te}),r.atr=[];try{let xe=new Date(Ii()+"T00:00:00"),Te=new Date(xe);Te.setDate(Te.getDate()-7);let vt=(await i.from("agenda_eventos").select("id,calendario,titulo,descricao,inicio,fim,dia_inteiro,recorrente,local").gte("inicio",Te.toISOString()).lt("inicio",xe.toISOString()).eq("recorrente",!1).order("inicio",{ascending:!1})).data||[];if(vt.length){let We=await i.from("agenda_registros").select("evento_id,feito,relato").in("evento_id",vt.map(G=>G.id)),je={};(We.data||[]).forEach(G=>{je[G.evento_id]=G,r.reg[G.evento_id]=G}),r.atr=vt.filter(G=>!je[G.id]?.feito)}}catch{r.atr=[]}e.onChange?.(x())}function x(){let P=Ii();return{agenda:r.dia===P?r.ev.filter(F=>!r.reg[F.id]?.feito).length+(r.atr||[]).length:0,tarefas:r.tarefas.length,notion:r.itens.filter(F=>F.prazo&&F.prazo<=P).length}}function y(P,{back:B=!1,sub:F=""}={}){n.innerHTML=`${B?'<button class="md-ib" data-md="voltar" aria-label="Voltar">\u2039</button>':""}<h2 id="md-tt">${Oe(P)}${F?`<div class="md-m" style="font-size:12.5px">${Oe(F)}</div>`:""}</h2><button class="md-ib" data-md="fechar" aria-label="Fechar">\xD7</button>`}function v(){let P=r.plano;if(!P)return"";if(P.carregando)return'<div class="md-desc">\u2728 Olhando seus hor\xE1rios livres de hoje e amanh\xE3\u2026</div>';if(P.falhou)return'<div class="md-desc">N\xE3o consegui organizar agora. Tente de novo.</div>';let B=he=>he===Ii()?"hoje":"amanh\xE3",F=(P.plano||[]).map((he,ie)=>`<label class="md-row" style="gap:10px;align-items:flex-start"><input type="checkbox" data-pi="${ie}" checked style="margin-top:4px;width:20px;height:20px"><div style="flex:1"><div class="md-t">${Oe(fi(he.titulo))}</div><div class="md-m">era ${Oe(he.de)} \u2192 <b>${B(he.dia)} ${Oe(he.hora)}</b> \xB7 ${he.dur} min${he.motivo?" \xB7 "+Oe(he.motivo):""}</div></div></label>`).join(""),se=(P.ignorados||[]).length?`<div class="md-m" style="margin:8px 0 2px">A IA sugere deixar de lado (fica como est\xE1): ${P.ignorados.map(he=>Oe(fi(he.titulo))).join(" \xB7 ")}</div>`:"",ee=(P.sem_espaco||[]).length?`<div class="md-m" style="margin:6px 0">Sem espa\xE7o em hoje/amanh\xE3: ${P.sem_espaco.map(he=>Oe(fi(he.titulo))).join(" \xB7 ")}</div>`:"";return`<div class="md-desc" style="border:1px solid var(--ac,#3b82f6)"><b>Plano para encaixar no seu dia</b><div class="md-m" style="margin:4px 0 8px">${Oe(P.resumo||"")} Desmarque o que n\xE3o quiser. Nada muda no Google at\xE9 voc\xEA aplicar.</div>${F||'<div class="md-m">Nada para encaixar.</div>'}${se}${ee}<div style="display:flex;gap:8px;margin-top:10px">${(P.plano||[]).length?'<button class="md-btn ok" style="flex:1" data-md="aplicarplano">Aplicar selecionados</button>':""}<button class="md-btn gh" data-md="cancelarplano">Fechar</button></div></div>`}function g(P){let B=new Date(P.inicio),F=B.toLocaleDateString("pt-BR",{weekday:"short",day:"2-digit",month:"2-digit"}).replace(".",""),se=P.dia_inteiro?"dia todo":dc(P.inicio);return`<div class="md-row" style="flex-wrap:wrap"><button class="md-ck" data-md="ckev" data-id="${Oe(P.id)}" aria-pressed="false" aria-label="Aconteceu: ${Oe(fi(P.titulo))}">${Ro}</button>
      <button class="md-op" data-md="abrir" data-k="ev" data-id="${Oe(P.id)}"><div class="md-t">${Oe(fi(P.titulo))}</div><div class="md-m">${Oe(F)} \xB7 ${Oe(se)} \xB7 ${/prosperi/i.test(P.calendario)?"Agenda da escola":"Sua agenda"}</div></button>
      <div style="display:flex;gap:6px;width:100%;padding:0 0 8px 44px"><button class="md-chip" data-md="mover" data-id="${Oe(P.id)}" data-n="0">Passar p/ hoje</button><button class="md-chip" data-md="mover" data-id="${Oe(P.id)}" data-n="1">Amanh\xE3</button></div></div>`}function A(P){let B=r.reg[P.id]||{},F=h("agenda",P.id),se=(F?`<span class="md-tag">\u2192 ${Oe(a(F.setor_id))}</span>`:"")+(B.relato?'<span class="md-tag wa">anotado</span>':"");return`<div class="md-row"><button class="md-ck ${B.feito?"on":""}" data-md="ckev" data-id="${Oe(P.id)}" aria-pressed="${!!B.feito}" aria-label="Aconteceu: ${Oe(fi(P.titulo))}">${Ro}</button>
      <div class="md-h">${P.dia_inteiro?"dia":Oe(dc(P.inicio))}</div>
      <button class="md-op" data-md="abrir" data-k="ev" data-id="${Oe(P.id)}"><div class="md-t ${B.feito?"done":""}">${Oe(fi(P.titulo))}${se}</div><div class="md-m">${/prosperi/i.test(P.calendario)?"Agenda da escola":"Sua agenda"}${P.local?" \xB7 "+Oe(P.local):""}</div></button></div>`}function R(P){let B=o(P.bot_id),F=h("notion",P.id);return`<div class="md-row"><button class="md-ck" data-md="ckit" data-id="${Oe(P.id)}" aria-label="Feito: ${Oe(P.titulo)}">${Ro}</button>
      <button class="md-op" data-md="abrir" data-k="it" data-id="${Oe(P.id)}"><div class="md-t">${Oe(P.titulo||"Sem t\xEDtulo")}${F?`<span class="md-tag">\u2192 ${Oe(a(F.setor_id))}</span>`:""}</div><div class="md-m"><span class="md-tag ${uM[P.situacao]||"ok"}" style="margin:0 4px 0 0">${Oe(Bp(P.prazo))}</span>${Oe(B?B.emoji+" "+B.nome:"Notion")}${P.status==="respondido"?" \xB7 em andamento":""}</div></button></div>`}function M(P,B=!1){return`<div class="md-row"><button class="md-ck ${B?"on":""}" data-md="cktf" data-id="${P.id}" ${B?"disabled":""} aria-label="Resolvida: ${Oe(P.titulo)}">${Ro}</button>
      <button class="md-op" data-md="abrir" data-k="tf" data-id="${P.id}"><div class="md-t ${B?"done":""}">${Oe(P.titulo)}</div><div class="md-m">${Oe(c(P.setor_id)+" "+a(P.setor_id))} \xB7 ${B?"resolvida "+Fp(P.feito_em):"mexida "+Fp(P.atualizado_em)}${P.origem==="agenda"?" \xB7 da agenda":P.origem==="notion"?" \xB7 do Notion":""}</div></button></div>`}function H(){let P=Ii(),B=r.dia===P,F=new Date(r.dia+"T12:00:00").toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long"});y("Meu dia",{sub:F.charAt(0).toUpperCase()+F.slice(1)});let se=r.itens.filter(ie=>B?ie.prazo&&ie.prazo<=P:ie.prazo===r.dia).sort((ie,ke)=>String(ie.prazo).localeCompare(String(ke.prazo))),ee={};r.tarefas.forEach(ie=>{let ke=ie.setor_id?o(ie.setor_id)?.escritorio_id+"|"+a(ie.setor_id):"voce";(ee[ke]=ee[ke]||{id:ie.setor_id,n:0}).n++});let he=r.ev.filter(ie=>r.reg[ie.id]?.feito).length;s.innerHTML=`
      <div class="md-chips" style="justify-content:space-between;align-items:center"><button class="md-chip" data-md="dia" data-n="-1" aria-label="Dia anterior">\u2039 Ontem</button>${B?"":'<button class="md-chip" data-md="dia" data-n="0">Hoje</button>'}<button class="md-chip" data-md="dia" data-n="1" aria-label="Pr\xF3ximo dia">Amanh\xE3 \u203A</button></div>
      <form class="md-add" data-md="novo"><label style="flex:1"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Nova tarefa</span><input class="md-in" name="t" maxlength="300" placeholder="Anotar algo r\xE1pido (ex.: ma\xE7aneta do 6\xBA ano)" autocomplete="off"></label><button class="md-btn ac" type="submit">Anotar</button></form>
      <div class="md-sec"><h3>Agenda</h3><span>${r.ev.length?`${he} de ${r.ev.length} feitos`:""}</span></div>
      ${r.ev.map(A).join("")||'<div class="md-empty">Nada na agenda neste dia.</div>'}
      ${B&&(r.atr||[]).length?`<div class="md-sec"><h3>\u26A0 Atrasados da agenda</h3><span>${r.atr.length} sem check</span></div><div style="display:flex;gap:8px;margin:2px 0 8px"><button class="md-btn ok" style="flex:1" data-md="organizar">\u2728 Organizar meu dia</button></div>${v()}${r.atr.slice(0,25).map(g).join("")}${r.atr.length>25?`<div class="md-empty">+ ${r.atr.length-25} mais antigos</div>`:""}`:""}
      <div class="md-sec"><h3>${B?"Notion \xB7 vence hoje ou atrasado":"Notion \xB7 vence neste dia"}</h3><span>${se.length||""}</span></div>
      ${se.map(R).join("")||'<div class="md-empty">Nada do Notion para este dia.</div>'}
      <div class="md-sec"><h3>Com os setores</h3><span>${r.tarefas.length} abertas</span></div>
      ${Object.keys(ee).length?`<div class="md-chips">${Object.values(ee).map(ie=>`<button class="md-chip" data-md="setor" data-id="${Oe(ie.id||"")}">${Oe(c(ie.id)+" "+a(ie.id))}<b>${ie.n}</b></button>`).join("")}</div>`:""}
      ${r.tarefas.slice(0,12).map(ie=>M(ie)).join("")||'<div class="md-empty">Nada direcionado ainda. Toque num compromisso e use \u201CDirecionar\u201D.</div>'}
      ${r.tarefas.length>12?`<div class="md-empty">E mais ${r.tarefas.length-12}: toque num setor acima.</div>`:""}
      ${r.feitas.length?`<div class="md-sec"><h3>Resolvidas \xB7 voltaram pra voc\xEA</h3><span>\xFAltimos 7 dias</span></div>${r.feitas.slice(0,10).map(ie=>M(ie,!0)).join("")}`:""}
      <p class="md-m" style="margin-top:22px;white-space:normal">Agenda do Google (sua e da escola) e Notion. Anote na agenda na correria; aqui voc\xEA marca, escreve o que aconteceu e direciona pro setor.</p>`}function L(P){let B=P?m(P):[null],F=r.tarefas.filter(he=>B.includes(he.setor_id)),se=P?r.itens.filter(he=>B.includes(he.bot_id)):[],ee=o(P);y(`${c(P)} ${a(P)}`,{back:!0,sub:ee?.missao||(P?"":"Voltou para voc\xEA / sem setor")}),s.innerHTML=`<div class="md-sec"><h3>Direcionadas</h3><span>${F.length}</span></div>${F.map(he=>M(he)).join("")||'<div class="md-empty">Nenhuma tarefa direcionada aqui.</div>'}
      ${se.length?`<div class="md-sec"><h3>Do Notion</h3><span>${se.length}</span></div>${se.map(R).join("")}`:""}
      ${P?`<form class="md-add" data-md="novo" data-para="${Oe(P)}" style="margin-top:18px"><input class="md-in" name="t" maxlength="300" placeholder="Nova tarefa para ${Oe(a(P))}" aria-label="Nova tarefa para ${Oe(a(P))}" autocomplete="off"><button class="md-btn ac" type="submit">Criar</button></form>`:""}`}function O(P){let B=r.esc.length?r.esc:[{id:null,nome:""}],F=d(),se=`<div class="md-chips"><button class="md-chip ${r.para===null?"on":""}" data-md="para" data-id="">\u{1F64B} Voc\xEA (administrativo)</button></div>`;for(let ee of B){let he=F.filter(ie=>!ee.id||ie.escritorio_id===ee.id);he.length&&(se+=`<div class="md-grp">${Oe(ee.nome)}</div><div class="md-chips">${he.map(ie=>`<button class="md-chip ${r.para===ie.id?"on":""}" data-md="para" data-id="${Oe(ie.id)}" ${m(P||"").includes(ie.id)&&P?'aria-describedby="md-aqui"':""}>${Oe((ie.emoji||"\u{1F916}")+" "+ie.nome)}${m(P||"").includes(ie.id)&&P?" \xB7 aqui":""}</button>`).join("")}</div>`)}return se}async function z(P,B){let F="",se="",ee="",he=!1,ie=null,ke=null,j=null;if(P==="ev"){if(j=r.ev.find(je=>je.id===B),!j)return k();F=fi(j.titulo),se=(j.dia_inteiro?"Dia todo":dc(j.inicio)+(j.fim?"\u2013"+dc(j.fim):""))+" \xB7 "+(/prosperi/i.test(j.calendario)?"Agenda da escola":"Sua agenda")+(j.local?" \xB7 "+j.local:""),ee=j.descricao||"",he=!!r.reg[B]?.feito,ie=h("agenda",B)}else if(P==="it"){if(ke=r.itens.find(G=>G.id===B),!ke)return k();F=ke.titulo;let je=o(ke.bot_id);se=`Notion \xB7 ${Bp(ke.prazo)}${je?" \xB7 "+je.nome:""}${ke.status==="respondido"?" \xB7 em andamento":""}`,ie=h("notion",B)}else{if(ie=r.tarefas.find(je=>je.id===B)||r.feitas.find(je=>je.id===B),ie||(ie=(await i.from("tarefas").select("*").eq("id",B).maybeSingle()).data),!ie)return k();F=ie.titulo,he=ie.status==="feita",se=`${c(ie.setor_id)} Com ${a(ie.setor_id)}${ie.origem==="agenda"?" \xB7 veio da agenda":ie.origem==="notion"?" \xB7 veio do Notion":""}`}let oe=[];ie&&(oe=(await i.from("tarefa_passos").select("tipo,de_setor,para_setor,texto,criado_em").eq("tarefa_id",ie.id).order("criado_em")).data||[]),y(P==="ev"?"Compromisso":P==="it"?"Tarefa do Notion":"Tarefa",{back:!0});let De=P==="ev"&&r.reg[B]?.relato||"",ye=ie?`<div class="md-sec"><h3>Caminho</h3><span>${ie.status==="feita"?"resolvida":"com "+Oe(a(ie.setor_id))}</span></div><ul class="md-tl">${oe.map(je=>{let G=je.tipo==="feita"?"f":je.tipo==="nota"?"n":"",rn=je.tipo==="nota"?`Nota em ${Oe(a(je.de_setor))}`:je.tipo==="feita"?`Resolvida${je.de_setor?" por "+Oe(a(je.de_setor)):""}`:je.tipo==="criada"?"Anotada":`${je.tipo==="reaberta"?"Reaberta \u2192 ":"\u2192 "}${Oe(a(je.para_setor))}`;return`<li class="${G}"><b>${rn}</b>${je.texto?` \xB7 ${Oe(je.texto)}`:""}<small>${new Date(je.criado_em).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</small></li>`}).join("")}</ul>`:"",xe=P==="tf"?"Anotar":"O que aconteceu",Te=P==="tf"&&r.sug&&r.sug[B],et={evento:"\u{1F4C5} Parece um compromisso",check:"\u2705 Parece uma pend\xEAncia de check",briefing:"\u{1F9ED} Pede um briefing e algu\xE9m para tocar"},vt=Te?Te.carregando?'<div class="md-desc">\u2728 A IA est\xE1 lendo sua anota\xE7\xE3o\u2026</div>':Te.falhou?"":`<div class="md-desc" style="border:1px solid var(--ac,#3b82f6)"><b>${et[Te.tipo]||""}</b>${Te.motivo?" \xB7 "+Oe(Te.motivo):""}<div style="margin-top:6px">${Oe(Te.resumo||"")}</div>${Te.quando?`<div class="md-m" style="margin-top:6px">Quando: ${Oe(Te.quando)}${Te.hora?" "+Oe(Te.hora):""}</div>`:""}${Te.tipo==="evento"&&Te.quando?`<div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap"><button class="md-btn ok" style="flex:1" data-md="criarev" data-cal="prosperi" data-id="${Oe(B)}">Criar na agenda Prosperi</button><button class="md-btn gh" style="flex:1" data-md="criarev" data-cal="pessoal" data-id="${Oe(B)}">Criar na Pessoal</button></div>`:""}${Te.para?`<div style="display:flex;gap:8px;margin-top:10px"><button class="md-btn ok" style="flex:1" data-md="aprovarsug" data-id="${Oe(B)}">Aprovar: mandar para ${Oe(Te.para_nome||a(Te.para))}</button><button class="md-btn gh" data-md="ignorarsug" data-id="${Oe(B)}">Ignorar</button></div>`:'<div class="md-m" style="margin-top:6px">Sem respons\xE1vel sugerido. Escolha abaixo em Direcionar.</div>'}</div>`:"",We=P==="ev"?`<form data-md="renomear" data-id="${Oe(B)}" style="display:flex;gap:6px;margin-top:8px"><input class="md-in" name="nt" maxlength="200" value="${Oe(fi(F))}" aria-label="Novo t\xEDtulo" style="flex:1"><button class="md-btn gh" type="submit">Renomear</button></form>`:"";s.innerHTML=`<div class="md-big">${Oe(F)}</div><div class="md-meta">${Oe(se)}</div>${We}${vt}${ee?`<div class="md-desc">${Oe(ee.slice(0,1500))}</div>`:""}
      <div style="display:flex;gap:8px;margin-top:14px">${he?`<button class="md-btn gh" style="flex:1" data-md="desfazer" data-k="${P}" data-id="${Oe(B)}">${P==="tf"?"Reabrir":"Desmarcar"}</button>`:`<button class="md-btn ok" style="flex:1" data-md="feito" data-k="${P}" data-id="${Oe(B)}">${Ro.replace("<svg",'<svg width="18" height="18" style="vertical-align:-3px;margin-right:6px"')}${P==="ev"?"Aconteceu / feito":"Resolvido"}</button>`}</div>
      <div class="md-tabs" role="tablist"><button role="tab" aria-selected="${r.aba==="aconteceu"}" class="${r.aba==="aconteceu"?"on":""}" data-md="aba" data-a="aconteceu">${xe}</button><button role="tab" aria-selected="${r.aba==="direcionar"}" class="${r.aba==="direcionar"?"on":""}" data-md="aba" data-a="direcionar">Direcionar</button></div>
      ${r.aba==="aconteceu"?`<form data-md="salvarnota" data-k="${P}" data-id="${Oe(B)}"><label class="md-m" style="display:block;margin-bottom:6px" for="md-nota">${P==="ev"?"Como foi, o que ficou decidido":P==="it"?"Sua resposta (vai para o Notion)":"Nota para o caminho desta tarefa"}</label><textarea class="md-ta" id="md-nota" name="n" maxlength="4000">${Oe(De)}</textarea><button class="md-btn" style="width:100%;margin-top:8px" type="submit">Salvar</button></form>`:`<div class="md-m" style="margin-bottom:4px">Para quem vai${ie?` \xB7 hoje est\xE1 com ${Oe(a(ie.setor_id))}`:""}</div>${O(ie?.setor_id)}
           <form data-md="enviar" data-k="${P}" data-id="${Oe(B)}"><label class="md-m" style="display:block;margin:10px 0 6px" for="md-instr">Instru\xE7\xE3o (opcional)</label><textarea class="md-ta" id="md-instr" name="i" maxlength="4000" placeholder="Ex.: comprar ma\xE7aneta tubular cromada, mandar foto do modelo"></textarea><button class="md-btn ac" style="width:100%;margin-top:8px" type="submit">Direcionar${r.para!==void 0?" para "+Oe(a(r.para)):""}</button><div class="md-err" id="md-err"></div></form>`}
      ${ye}`}async function b(){let P=r.stack[r.stack.length-1]||{v:"lista"};try{P.v==="lista"?H():P.v==="setor"?L(P.id):await z(P.k,P.id)}catch(B){s.innerHTML=`<div class="md-err">N\xE3o consegui mostrar: ${Oe(B.message||B)}</div>`}}function E(P){r.stack.push(P),r.aba="aconteceu",r.para=void 0,b(),s.scrollTop=0}function k(){r.stack.length?(r.stack.pop(),r.para=void 0,b()):K()}function K(){t.hidden=!0,r.stack=[],e.onClose?.()}async function Z(){try{await p()}catch{u("Sem conex\xE3o agora")}b()}async function Q(P,B){let F=await i.rpc(P,B);if(F.error)throw F.error;return F.data?.xp_total!=null&&e.onXP?.(F.data.xp_total),F.data}t.addEventListener("click",async P=>{let B=P.target.closest("[data-md]");if(!B||B.tagName==="FORM")return;let F=B.dataset.md,se=B.dataset.id;try{if(F==="fechar")K();else if(F==="voltar")k();else if(F==="dia"){let ee=+B.dataset.n;r.dia=ee===0?Ii():kp(r.dia,ee),s.innerHTML='<div class="md-empty">Carregando\u2026</div>',await Z()}else if(F==="abrir")E({v:"det",k:B.dataset.k,id:se});else if(F==="setor")E({v:"setor",id:se||null});else if(F==="aba")r.aba=B.dataset.a,b();else if(F==="criarev"){let ee=r.sug?.[se];ee?.quando&&(B.disabled=!0,await Q("evento_criar",{p_titulo:ee.titulo,p_dia:ee.quando,p_hora:ee.hora||null,p_duracao_min:60,p_calendario:B.dataset.cal,p_descricao:ee.resumo||null}),delete r.sug[se],u("Evento enviado ao Google \xB7 aparece em instantes"),setTimeout(()=>Z().catch(()=>{}),9e3),b())}else if(F==="mover"){let ee=+B.dataset.n,he=ee===0?Ii():kp(Ii(),ee);B.disabled=!0,await Q("evento_mover",{p_evento:se,p_dia:he,p_hora:null}),u(ee===0?"Passou para hoje":"Passou para amanh\xE3"),await p(),b()}else if(F==="organizar"){r.plano={carregando:!0},b();let ee=await i.functions.invoke("organizar-dia",{body:{}});r.plano=ee.error||!ee.data||ee.data.erro?{falhou:!0}:ee.data,b()}else if(F==="cancelarplano")r.plano=null,b();else if(F==="aplicarplano"){let ee=[...t.querySelectorAll("input[data-pi]:checked")].map(ie=>r.plano.plano[+ie.dataset.pi]).filter(Boolean);if(!ee.length){u("Nada marcado");return}B.disabled=!0;let he=0;for(let ie of ee)try{await Q("evento_mover",{p_evento:ie.id,p_dia:ie.dia,p_hora:ie.hora}),he++}catch{}r.plano=null,u(he+" de "+ee.length+" encaixados \xB7 indo para o Google"),await p(),b()}else if(F==="ignorarsug")delete r.sug[se],b();else if(F==="aprovarsug"){let ee=r.sug?.[se];ee?.para&&(await Q("tarefa_direcionar",{p_tarefa:se,p_para:ee.para,p_texto:ee.resumo||null}),delete r.sug[se],u("Foi para "+a(ee.para)),await p(),b())}else if(F==="para")r.para=se||null,b();else if(F==="ckev"){let ee=!r.reg[se]?.feito;B.classList.toggle("on",ee),await Q("agenda_registrar",{p_evento:se,p_feito:ee}),r.reg[se]={...r.reg[se]||{},feito:ee},ee&&(r.atr=(r.atr||[]).filter(he=>he.id!==se),u("Feito \xB7 verde no Google")),b(),e.onChange?.(x())}else if(F==="ckit"){B.classList.add("on");let ee=h("notion",se);ee?await Q("tarefa_concluir",{p_tarefa:ee.id,p_texto:null}):await Q("campus_confirmar_item",{p_item:se,p_obs:"confirmado no Meu dia"}),u("Feito \xB7 foi pro Notion"),await Z()}else if(F==="cktf")B.classList.add("on"),await Q("tarefa_concluir",{p_tarefa:se,p_texto:null}),u("Resolvida"),await Z();else if(F==="feito"){B.disabled=!0;let ee=B.dataset.k;if(ee==="ev")await Q("agenda_registrar",{p_evento:se,p_feito:!0});else if(ee==="it"){let he=h("notion",se);he?await Q("tarefa_concluir",{p_tarefa:he.id,p_texto:null}):await Q("campus_confirmar_item",{p_item:se,p_obs:"confirmado no Meu dia"})}else await Q("tarefa_concluir",{p_tarefa:se,p_texto:null});u(ee==="ev"?"Feito":"Resolvida"),await p(),ee==="it"&&r.stack.pop(),b()}else if(F==="desfazer"){if(B.dataset.k==="ev")await Q("agenda_registrar",{p_evento:se,p_feito:!1});else{let he=r.feitas.find(ie=>ie.id===se);await Q("tarefa_direcionar",{p_tarefa:se,p_para:he?.setor_id??null,p_texto:"reaberta"})}await Z()}}catch(ee){u("N\xE3o salvou: "+(ee.message||ee)),await Z()}}),t.addEventListener("submit",async P=>{P.preventDefault();let B=P.target,F=B.dataset.md,se=B.dataset.id,ee=B.dataset.k,he=B.querySelector("[type=submit]");he&&(he.disabled=!0);try{if(F==="novo"){let ie=B.t.value.trim();if(!ie){he.disabled=!1;return}let ke=await Q("tarefa_criar",{p_titulo:ie,p_para:B.dataset.para||null,p_texto:null,p_origem:"app",p_origem_id:null,p_prazo:r.dia});B.dataset.para||(r.sug=r.sug||{},r.sug[ke.id]={carregando:!0},i.functions.invoke("captura-triagem",{body:{texto:ie}}).then(j=>{r.sug[ke.id]=j.error||!j.data||j.data.erro?{falhou:!0}:j.data,b()}).catch(()=>{r.sug[ke.id]={falhou:!0},b()})),await p(),u(B.dataset.para?"Criada para "+a(B.dataset.para):"Anotada \xB7 a IA est\xE1 sugerindo o que fazer"),B.dataset.para||(r.stack.push({v:"det",k:"tf",id:ke.id}),r.aba="direcionar",r.para=void 0),b()}else if(F==="renomear"){let ie=B.nt.value.trim();if(!ie){he.disabled=!1;return}await Q("agenda_editar_titulo",{p_evento:se,p_titulo:ie}),u("T\xEDtulo trocado \xB7 vai para o Google"),await p(),b()}else if(F==="salvarnota"){let ie=B.n.value.trim();if(ee==="ev")await Q("agenda_registrar",{p_evento:se,p_feito:null,p_relato:ie});else if(ie)if(ee==="it"){let ke=await i.from("respostas").insert({user_id:r.userId,item_id:se,resposta:"texto",extra:ie});if(ke.error)throw ke.error}else await Q("tarefa_nota",{p_tarefa:se,p_texto:ie});else{he.disabled=!1;return}u(ee==="it"?"Salvo \xB7 vai para o Notion":"Salvo"),await p(),b()}else if(F==="enviar"){if(r.para===void 0){B.querySelector("#md-err").textContent="Escolha para quem vai.",he.disabled=!1;return}let ie=B.i.value.trim()||null;if(ee==="tf")await Q("tarefa_direcionar",{p_tarefa:se,p_para:r.para,p_texto:ie});else{let ke=ee==="ev"?r.ev.find(oe=>oe.id===se):r.itens.find(oe=>oe.id===se),j=await Q("tarefa_criar",{p_titulo:fi(ke?.titulo)||"Sem t\xEDtulo",p_para:r.para,p_texto:ie,p_origem:ee==="ev"?"agenda":"notion",p_origem_id:se,p_prazo:ee==="it"?ke?.prazo||null:r.dia})}u(r.para?"Foi para "+a(r.para):"Voltou para voc\xEA"),await p(),r.aba="aconteceu",r.para=void 0,b()}}catch(ie){u("N\xE3o salvou: "+(ie.message||ie)),he&&(he.disabled=!1)}});async function pe(P){t.hidden=!1,r.stack=P?[P]:[],r.aba="aconteceu",r.para=void 0,n.innerHTML="",s.innerHTML='<div class="md-empty">Carregando seu dia\u2026</div>',await Z(),setTimeout(()=>t.querySelector(".md-ib")?.focus(),50)}return{abrir:()=>pe(null),abrirSetor:P=>pe({v:"setor",id:P}),abrirTarefa:P=>pe({v:"det",k:"tf",id:P}),atualizar:async()=>{try{await p()}catch{}return x()},tarefasDo:P=>r.tarefas.filter(B=>P.includes(B.setor_id)),get aberto(){return!t.hidden}}}{let y=function(l,f,_,w,I,N,q,V,fe={}){let U=new He(x,typeof I=="string"?p(I):I);return U.scale.set(f,_,w),U.position.set(N,q+_/2,V),U.castShadow=fe.cast!==!1,U.receiveShadow=!0,fe.ry&&(U.rotation.y=fe.ry),l.add(U),U},v=function(l,f,_,w,I,N,q,V,fe=12){let U=new He(new Jt(f,_,w,fe),typeof I=="string"?p(I):I);return U.position.set(N,q+w/2,V),U.castShadow=!0,U.receiveShadow=!0,l.add(U),U},g=function(l,f,_,w,I,N,q,V=0){let fe=new He(new Nn(f,_),typeof w=="string"?p(w):w);return fe.rotation.x=-Math.PI/2,fe.rotation.z=V,fe.position.set(I,N,q),fe.receiveShadow=!0,l.add(fe),fe},A=function(l,{w:f=1024,h:_=256,bg:w=null,fg:I="#fff",font:N="800 150px Plus Jakarta Sans, sans-serif"}={}){let q=document.createElement("canvas");q.width=f,q.height=_;let V=q.getContext("2d");w&&(V.fillStyle=w,V.fillRect(0,0,f,_)),V.fillStyle=I,V.font=N;let fe=V.measureText(l).width;fe>f*.9&&(V.font=N.replace(/\d+px/,le=>Math.floor(parseInt(le)*f*.9/fe)+"px")),V.textAlign="center",V.textBaseline="middle",V.fillText(l,f/2,_/2+6);let U=new jr(q);return U.colorSpace=hn,U.anisotropy=4,U},z=function(l,f,{w:_=1024,h:w=160,bg:I=null}={}){let N=document.createElement("canvas");N.width=_,N.height=w;let q=N.getContext("2d"),V=new jr(N);V.colorSpace=hn,V.anisotropy=4;let fe=()=>{q.clearRect(0,0,_,w),I&&(q.fillStyle=I,q.fillRect(0,0,_,w));let U=f!==null&&H.complete&&H.naturalWidth,le=U?w*.8*H.naturalWidth/H.naturalHeight:0,be=w*.62;q.font=`800 ${be}px Plus Jakarta Sans, sans-serif`;let Ee=q.measureText(l).width,ve=_*.92-le-(U?w*.15:0);Ee>ve&&(be*=ve/Ee,q.font=`800 ${be}px Plus Jakarta Sans, sans-serif`,Ee=q.measureText(l).width);let Xe=(_-(Ee+le+(U?w*.15:0)))/2;U&&(q.drawImage(H,Xe,w*.1,le,w*.8),Xe+=le+w*.15),q.textBaseline="middle";let qe=0;for(let Nt of l)q.fillStyle=Nt===" "||Nt==="\xB7"?"#334155":M[qe++%5],q.fillText(Nt,Xe,w/2+4),Xe+=q.measureText(Nt).width;V.needsUpdate=!0};return fe(),O.push(fe),V},Q=function(l,f,_,w,I){let N=new Mt;return y(N,4.2,.8,1.9,I,0,.35,0),y(N,2.4,.7,1.7,"#1e293b",-.2,1.12,0),[-1.3,1.3].forEach(q=>[-.95,.95].forEach(V=>{let fe=v(N,.36,.36,.25,"#111",q,.02,V,10);fe.rotation.x=Math.PI/2,fe.position.y=.36})),N.position.set(f,0,_),N.rotation.y=w,l.add(N),N},B=function(l,f,_=1){let w=new Mt;v(w,.18*_,.26*_,2.2*_,"#8b5a2b",0,0,0,7);let I=new He(new Ri(1.6*_,0),p(P[Math.floor(Math.abs(l*7+f*3))%4],{flatShading:!0}));I.position.y=3.2*_,I.castShadow=!0,w.add(I),w.position.set(l,0,f),b.add(w)},st=function(l,f,_,w,I,N){let q=new Mt;q.position.set(_,0,w),q.rotation.y=I,l.add(q);let V=y(q,1.6,.06,.8,"#f5f5f4",0,.74,0);y(q,.06,.74,.7,"#9ca3af",-.74,0,0),y(q,.06,.74,.7,"#9ca3af",.74,0,0),y(q,.9,.5,.05,"#111827",0,.82,-.25);let fe=y(q,.84,.44,.01,p("#38bdf8",{emissive:"#0ea5e9",emissiveIntensity:.5}),0,.85,-.22,{cast:!1});y(q,.4,.04,.15,"#d1d5db",0,.8,.05);let U=new Mt;U.position.set(0,0,.85),q.add(U),y(U,.5,.08,.5,"#334155",0,.42,0),y(U,.5,.55,.08,"#334155",0,.5,.24),v(U,.04,.04,.42,"#64748b",0,0,0,6);let le=_+Math.sin(I)*.85,be=w+Math.cos(I)*.85,Ee={id:We.length,f,x:le,z:be,ry:I+Math.PI,room:N,who:null,scr:fe};return We.push(Ee),V.userData.seat=Ee,R.push(V),Ee},rt=function(l,f,_,w,I,N,q="#475569"){let V=new Mt;V.position.set(_,0,w),V.rotation.y=I,l.add(V),y(V,.5,.08,.5,q,0,.42,0),y(V,.5,.5,.08,q,0,.5,-.24),[-.2,.2].forEach(U=>[-.2,.2].forEach(le=>y(V,.05,.42,.05,"#334155",U,0,le)));let fe={id:We.length,f,x:_,z:w,ry:I,room:N,who:null};return We.push(fe),fe},$e=function(l,f,_,w,I){let N=new Mt;N.position.set(f,0,_),N.rotation.y=w,l.add(N),y(N,2.2,.45,.9,I,0,0,0),y(N,2.2,.55,.25,I,0,.45,-.33),y(N,.25,.3,.9,I,-1,.45,0),y(N,.25,.3,.9,I,1,.45,0)},ht=function(l,f,_,w=1){v(l,.28*w,.22*w,.5*w,"#f5f5f4",f,0,_,8);let I=new He(new Ri(.55*w,0),p("#22c55e",{flatShading:!0}));I.position.set(f,.95*w,_),I.castShadow=!0,l.add(I)},Ye=function(l,f,_){let I=_.s<0?j+1.6:2.6,N=_.s<0?-2.6:oe-1.6,q=(_.x0+_.x1)/2,V=(I+N)/2,fe=_.x1-_.x0;if(_.t==="desks"){for(let U=_.x0+2.2;U<=_.x1-1.8;U+=2.6)if(!(Math.abs(U-q)<1.4))for(let le=I+.6;le<=N-1.2;le+=2.8)st(l,f,U,le,0,_.k);ht(l,_.x0+.7,_.s<0?j+.7:oe-.7),ht(l,_.x1-.7,_.s<0?j+.7:oe-.7)}if(_.t==="dir"){let U=st(l,f,q-4,V-1,0,_.k);U.kaio=!0,st(l,f,q+3,V-1,0,_.k),$e(l,q,V+3.2,Math.PI,"#78350f"),y(l,1.6,.4,.8,"#d6d3d1",q,0,V+1.8),y(l,6,2.2,.4,"#7c5a3a",q,0,j+.4),ht(l,_.x0+.8,j+.8,1.3),ht(l,_.x1-.8,j+.8,1.3)}if(_.t==="meet"){let U=Math.min(fe-4,9);y(l,U,.08,2,"#f5f5f4",q,.74,V),y(l,U-.6,.74,.3,"#9ca3af",q,0,V);for(let le=q-U/2+.7;le<=q+U/2-.6;le+=1.2)rt(l,f,le,V-1.4,0,_.k),rt(l,f,le,V+1.4,Math.PI,_.k);y(l,4,2,.1,p("#0f172a",{emissive:"#1e3a8a",emissiveIntensity:.3}),q,1,_.s<0?j+.3:oe-.3)}if(_.t==="cafe"){y(l,8,1.05,.9,"#78350f",q,0,j+1),y(l,8,.06,1,"#f5f5f4",q,1.05,j+1);for(let U=_.x0+3;U<_.x1-1.5;U+=3.2)for(let le=I+3;le<N;le+=3)v(l,.6,.6,.06,"#f5f5f4",U,.74,le,16),v(l,.06,.06,.74,"#57534e",U,0,le,6),rt(l,f,U-.9,le,Math.PI/2,_.k,"#f59e0b"),rt(l,f,U+.9,le,-Math.PI/2,_.k,"#f59e0b")}if(_.t==="kitchen"){y(l,fe-3,.95,.8,"#e5e7eb",q-.8,0,j+1),y(l,fe-3,.06,.9,"#94a3b8",q-.8,.95,j+1);for(let U=0;U<4;U++)y(l,.5,.03,.5,"#111827",_.x0+1.8+U%2*.8,1.01,j+.8+Math.floor(U/2)*0);y(l,1.2,2.1,.9,"#f8fafc",_.x1-1.2,0,j+1),y(l,.05,.9,.05,"#94a3b8",_.x1-1.75,.9,j+1.5),y(l,3,.9,1.1,"#fde68a",q,0,V-1.7),y(l,3.2,.06,1.25,"#f5f5f4",q,.9,V-1.7),[-.9,.9].forEach(U=>v(l,.25,.25,.06,"#f59e0b",q+U*1.2,.55,V-.5,12)),[-3,3].forEach(U=>st(l,f,q+U,-4.9,0,_.k)),ht(l,_.x0+.8,-3.2,1.1),ht(l,_.x1-.8,-3.2,1.1)}if(_.t==="lib"){for(let U=_.x0+1;U<_.x1-.8;U+=2.1){y(l,1.9,2.4,.5,"#7c5a3a",U+.95,0,j+.4);for(let le=0;le<4;le++)y(l,1.7,.35,.35,["#ef4444","#3b82f6","#eab308","#22c55e"][le],U+.95,.25+le*.55,j+.5,{cast:!1})}y(l,4,.08,1.6,"#d6b48a",q,.74,V+1);for(let U=-1;U<=1;U++)rt(l,f,q+U*1.3,V,0,_.k),rt(l,f,q+U*1.3,V+2,Math.PI,_.k)}if(_.t==="lounge"&&($e(l,q-2.5,V,Math.PI/2,"#0ea5e9"),$e(l,q+2.5,V,-Math.PI/2,"#0ea5e9"),y(l,2,.4,1,"#f5f5f4",q,0,V),ht(l,_.x0+.8,V,1.2),ht(l,_.x1-.8,V,1.2),y(l,3,1.7,.1,p("#111827",{emissive:"#334155",emissiveIntensity:.3}),q,.8,_.s<0?j+.3:oe-.3)),_.t==="bench")for(let U=_.x0+2;U<_.x1-1.5;U+=2.6)st(l,f,U,V-1,0,_.k),st(l,f,U,V+1.6,Math.PI,_.k);if(_.t==="lobby"){let U=new He(new Nn(2.6,2.9),new Tn({map:L,transparent:!0}));U.position.set(-2.6,1.9,1.62),l.add(U),y(l,2.8,3.4,.1,"#ffffff",-2.6,0,1.55),y(l,2.8,3.4,.1,"#ffffff",2.6,0,1.55),y(l,2.4,3.4,.1,M[3],2.6,0,1.6,{cast:!1}).scale.set(2.4,.3,.02),y(l,2.4,1.1,1,M[1],-2.4,0,4.5),y(l,2.8,.08,1.2,"#f5f5f4",-2.4,1.1,4.5),$e(l,-2.2,9,Math.PI/2,"#0f766e"),$e(l,2.2,9,-Math.PI/2,"#0f766e"),ht(l,-3.2,12,1.4),ht(l,3.2,12,1.4)}if(_.t==="ai"){y(l,fe-2,2.6,.2,p("#0b1220",{emissive:"#0891b2",emissiveIntensity:.55}),q,.2,oe-.4);for(let le=_.x0+2.5;le<_.x1-2;le+=3.2)st(l,f,le,V,Math.PI,_.k);let U=new He(new Ri(.8,1),p("#22d3ee",{emissive:"#22d3ee",emissiveIntensity:1.2,flatShading:!0}));U.position.set(q,2.2,V-1.5),U.userData.spin=!0,l.add(U)}if(_.t==="deck"){for(let le=_.x0+2;le<_.x1-1;le+=5)ht(l,le,oe-.9,1.5);$e(l,q-4,V,0,"#f5f5f4"),$e(l,q+3,V,0,"#f5f5f4"),v(l,.06,.06,2.6,"#57534e",q-.5,0,V+1.8,6);let U=new He(new Jr(1.8,.7,8),p("#f97316",{flatShading:!0}));U.position.set(q-.5,2.8,V+1.8),U.castShadow=!0,l.add(U);for(let le=_.x0+3;le<_.x1;le+=6)rt(l,f,le,V-2,0,_.k,"#f5f5f4")}},J=function(l){let f=S;f.t+=l;let _=C.userData.rot,w=f.phase==="pousado"?f.t>f.wait-3?Math.min(1,(f.t-(f.wait-3))/3):Math.max(0,1-f.t/3):1;if(_.rotation.y+=l*28*w,C.userData.tr.rotation.z+=l*40*w,f.phase==="pousado"&&f.t>f.wait&&(f.phase="subindo",f.t=0),f.phase==="subindo"&&(C.position.y=f.y0+Math.min(1,f.t/4)**2*22,f.t>4&&(f.phase="voando",f.t=0)),f.phase==="voando"){let N=f.t/16*Math.PI*2,q=60;C.position.set(f.x+Math.sin(N)*q,f.y0+22,f.z+(1-Math.cos(N))*q*.7);let V=Math.cos(N),fe=.7*Math.sin(N);C.rotation.set(0,Math.atan2(-fe,V),-.14),f.t>16&&(f.phase="descendo",f.t=0,C.position.set(f.x,f.y0+22,f.z))}f.phase==="descendo"&&(C.position.y=f.y0+(1-Math.min(1,f.t/5))**2*22,C.rotation.z=-.05*(1-Math.min(1,f.t/5)),f.t>5&&(f.phase="pousado",f.t=0,f.wait=45+Math.random()*45,C.position.y=f.y0,C.rotation.set(0,C.rotation.y,0)))},nt=function({shirt:l="#2563eb",pants:f="#1f2937",skin:_="#e0ac7e",hair:w="#3f2a1d",bot:I=null,corte:N="curto",acessorio:q="",sapato:V="#111827"}={}){let fe=new Mt,U=new Mt;fe.add(U);let le=[-.11,.11].map(ve=>{let Xe=new Mt;Xe.position.set(ve,.86,0);let qe=new He(Ce,p(f));return qe.position.y=-.43,qe.castShadow=!0,Xe.add(qe),U.add(Xe),Xe}),be=new He(St,p(I||l));be.scale.set(1,1,.72),be.position.y=1.18,be.castShadow=!0,U.add(be);let Ee=[-.3,.3].map(ve=>{let Xe=new Mt;Xe.position.set(ve,1.42,0);let qe=new He(W,p(I?"#e5e7eb":l));return qe.position.y=-.3,qe.castShadow=!0,Xe.add(qe),U.add(Xe),Xe});if(I){let ve=new He(re,p(I,{flatShading:!0}));ve.rotation.x=Math.PI/2,ve.rotation.y=Math.PI/6,ve.position.y=1.78,ve.castShadow=!0,U.add(ve),[-.09,.09].forEach(qe=>{let Nt=new He(Ie,p("#fff"));Nt.position.set(qe,1.8,.17),U.add(Nt);let nn=new He(Le,p("#111"));nn.position.set(qe,1.8,.22),U.add(nn)});let Xe=new He(Ie,p(I,{emissive:I,emissiveIntensity:.6}));Xe.position.y=2.07,U.add(Xe),y(U,.02,.12,.02,"#94a3b8",0,1.95,0)}else{let ve=new He(de,p(_));ve.position.y=1.74,ve.castShadow=!0,U.add(ve);let Xe=p(w);if(N!=="careca"){let qe=new He(new yn(N==="cacheado"?.235:.21,12,8,0,Math.PI*2,0,Math.PI/2),Xe);qe.position.y=1.77,N==="cacheado"&&qe.scale.set(1.08,1.15,1.08),U.add(qe)}if(N==="longo"){let qe=new He(new li(.4,.42,.12),Xe);qe.position.set(0,1.6,-.13),U.add(qe)}if(N==="rabo"){let qe=new He(new ps(.06,.26,3,6),Xe);qe.position.set(0,1.62,-.24),qe.rotation.x=.35,U.add(qe)}if(N==="coque"){let qe=new He(new yn(.1,10,8),Xe);qe.position.set(0,1.98,-.08),U.add(qe)}if(q==="oculos"&&([-.08,.08].forEach(qe=>{let Nt=new He(new hr(.05,.012,6,12),p("#111"));Nt.position.set(qe,1.76,.19),U.add(Nt)}),y(U,.06,.012,.012,"#111",0,1.76,.2)),q==="bone"){let qe=new He(new yn(.22,12,8,0,Math.PI*2,0,Math.PI/2),p(l));qe.position.y=1.8,U.add(qe),y(U,.3,.025,.18,l,0,1.81,.18)}q==="cracha"&&(y(U,.1,.13,.02,"#f8fafc",.08,1.15,.17),y(U,.1,.03,.021,"#2F5BFF",.08,1.2,.171))}return[-.11,.11].forEach((ve,Xe)=>{let qe=new He(new li(.13,.08,.22),p(I?"#475569":V));qe.position.set(0,-.84,.04),le[Xe].add(qe)}),{g:fe,body:U,legs:le,arms:Ee}},Pn=function(l){return l.o?.02:De(l.f)},Li=function(l,f,_){return je[l].find(w=>f>w.x0&&f<w.x1&&_>w.zA&&_<w.zB)||null},Er=function(l,f){return!bn&&l>ie-1&&l<ke+1&&f>j-1&&f<oe+1},In=function(l,f){for(let _=0;_<=20;_++){let w=_/20;if(Er(l.x+(f.x-l.x)*w,l.z+(f.z-l.z)*w))return!0}return!1},Yi=function(l,f){if(!In(l,f))return[f];let _=[{x:-26,z:-17},{x:26,z:-17},{x:26,z:17},{x:-26,z:17}].map(w=>({...w,f:0,o:!0}));for(let w of _)if(!In(l,w)&&!In(w,f))return[w,f];for(let w=0;w<4;w++){let I=_[w];if(!In(l,I)){for(let N of[_[(w+1)%4],_[(w+3)%4]])if(!In(N,f))return[I,N,f]}}return[f]},Co=function(l,f){if(!l.o&&!f.o&&l.f===f.f&&Li(l.f,l.x,l.z)===Li(f.f,f.x,f.z))return[{f:f.f,x:f.x,z:f.z,o:!1}];let _=[],w=(V,fe,U,le=!1)=>_.push({f:V,x:fe,z:U,o:le}),I=l;if(l.o){if(f.o)return Yi(l,f);Yi(l,{f:0,x:0,z:16,o:!0}).forEach(V=>_.push(V)),w(0,0,12),w(0,0,5),w(0,0,0),I={f:0,x:0,z:0}}else{let V=Li(l.f,l.x,l.z);V?(w(l.f,V.cx,V.s*2.4),w(l.f,V.cx,0)):w(l.f,l.x,0)}if(f.o)return(I.f!==0||l.f!==0)&&(w(l.f,0,0),w(0,0,0)),w(0,0,5),w(0,0,12),w(0,0,16,!0),Yi({x:0,z:16},f).forEach(V=>_.push(V)),_;let N=l.o?0:l.f;N!==f.f&&(w(N,0,0),w(f.f,0,0));let q=Li(f.f,f.x,f.z);return q?(w(f.f,q.cx,0),w(f.f,q.cx,q.s*2.4)):w(f.f,f.x,0),_.push({f:f.f,x:f.x,z:f.z,o:!1}),_},Ln=function(l){let f=nt(l.look||{});b.add(f.g);let _={...l,m:f,f:l.f??0,x:l.x??0,z:l.z??15,o:l.o??!0,path:[],state:"idle",timer:2+Math.random()*4,seat:null,sit:!1,speed:l.speed||1.6,phase:Math.random()*9};return f.g.position.set(_.x,Pn(_),_.z),yt.push(_),_},kn=function(l,f,_){l.seat&&(l.seat.who=null,l.seat=null),l.sit=!1,l.path=Co({f:l.f,x:l.x,z:l.z,o:l.o},f),l.then=_,l.state="walk"},Xn=function(l,f){kn(l,{f:f.f,x:f.x,z:f.z,o:!!f.o},()=>{l.seat=f,f.who=l,l.sit=!0,l.m.g.rotation.y=f.ry,l.state="sit",l.timer=l.isPlayer?1e9:25+Math.random()*40}),f.who=l},Di=function(l){return We.find(f=>f.room===l&&!f.who&&!f.kaio&&f.scr)||We.find(f=>f.room===l&&!f.who&&!f.kaio)||We.find(f=>f.room===l&&!f.kaio&&f.who&&f.who.staff&&(f.who.seat=null,f.who.state="idle",f.who.timer=0,f.who.home=We.find(_=>_.scr&&!_.who&&_.room==="foco")||f.who.home,f.who.sit=!1,f.who=null,!0))},Zi=function(l){let f=Oo(l.id),_=l.visual||{};return l.tipo!=="pessoa"?{bot:_.camisa||l.cor}:{shirt:_.camisa||l.cor,skin:_.pele||dt[f%5],pants:_.calca||["#1f2937","#334155","#1e3a8a"][f%3],hair:_.cabelo||["#1c1917","#78350f","#facc15","#a8a29e"][f%4],corte:_.corte||["curto","longo","rabo","coque"][f%4],acessorio:_.acessorio||"",sapato:_.sapato||"#111827"}},fc=function(l,f){let _=l.m.g.position.clone(),w=l.m.g.rotation.y;b.remove(l.m.g),l.visual=f;let I=nt(Zi(l));I.g.position.copy(_),I.g.rotation.y=w,b.add(I.g),l.m=I,l.tennis&&Gt(l,"#a6cf4a")},pc=function(l){let f={...l.visual||{}},_=Zi(l),w=l.tipo==="pessoa",I={pele:["#ffdbac","#f1c27d","#e0ac69","#c68642","#8d5524","#5c3a21"],cabelo:["#1c1917","#3f2a1d","#78350f","#b45309","#facc15","#a8a29e","#f8fafc","#7c3aed"],camisa:["#e3423b","#2F5BFF","#10b981","#f59e0b","#8b5cf6","#ec4899","#0f172a","#f8fafc","#0ea5e9","#14532d"],calca:["#1f2937","#334155","#1e3a8a","#78350f","#f8fafc","#57534e"],sapato:["#111827","#f8fafc","#78350f","#e3423b"]},N={pele:"Pele",cabelo:"Cabelo",camisa:w?"Camisa":"Cor do corpo",calca:"Cal\xE7a",sapato:"Sapato"},q=w?["pele","cabelo","camisa","calca","sapato"]:["camisa"],V={pele:_.skin,cabelo:_.hair,camisa:_.shirt||_.bot,calca:_.pants,sapato:_.sapato},fe=Ee=>`<div class="sub" style="margin:10px 0 4px;font-weight:800">${N[Ee]}</div><div style="display:flex;gap:8px;flex-wrap:wrap">${I[Ee].map(ve=>`<button class="sw" data-k="${Ee}" data-c="${ve}" aria-label="${N[Ee]} ${ve}" aria-pressed="${(f[Ee]||V[Ee])===ve}" style="width:36px;height:36px;border-radius:50%;background:${ve};border:3px solid ${(f[Ee]||V[Ee])===ve?"#2F5BFF":"rgba(255,255,255,.5)"};cursor:pointer"></button>`).join("")}</div>`,U=(Ee,ve)=>`<div class="sub" style="margin:10px 0 4px;font-weight:800">${Ee==="corte"?"Cabelo (corte)":"Acess\xF3rio"}</div><div style="display:flex;gap:6px;flex-wrap:wrap">${ve.map(([Xe,qe])=>`<button class="btn ${((f[Ee]??_[Ee])||"")===Xe?"":"ghost"}" data-op="${Ee}" data-v="${Xe}" style="min-height:38px;padding:0 12px">${qe}</button>`).join("")}</div>`;fn(`<h2>Visual \xB7 ${Qe(l.nome)}</h2><div class="sub">Muda s\xF3 a apar\xEAncia no campus</div>${q.map(fe).join("")}${w?U("corte",[["curto","Curto"],["longo","Longo"],["rabo","Rabo"],["coque","Coque"],["cacheado","Cacheado"],["careca","Careca"]])+U("acessorio",[["","Nada"],["oculos","\xD3culos"],["cracha","Crach\xE1"],["bone","Bon\xE9"]]):""}<div class="row"><button class="btn" id="vSave">Salvar visual</button><button class="btn ghost" id="vBack">Voltar</button></div>`);let le=zt.find(Ee=>Ee.id===l.id)||l,be=()=>{fc(le,{...f})};tn.querySelectorAll(".sw").forEach(Ee=>Ee.onclick=()=>{f[Ee.dataset.k]=Ee.dataset.c,tn.querySelectorAll(`.sw[data-k="${Ee.dataset.k}"]`).forEach(ve=>{let Xe=ve===Ee;ve.style.borderColor=Xe?"#2F5BFF":"rgba(255,255,255,.5)",ve.setAttribute("aria-pressed",Xe)}),be()}),tn.querySelectorAll("[data-op]").forEach(Ee=>Ee.onclick=()=>{f[Ee.dataset.op]=Ee.dataset.v,tn.querySelectorAll(`[data-op="${Ee.dataset.op}"]`).forEach(ve=>ve.classList.toggle("ghost",ve!==Ee)),be()}),document.getElementById("vBack").onclick=()=>Ui(le),document.getElementById("vSave").onclick=async()=>{if(!Vt){Ct("S\xF3 no app ao vivo");return}let Ee=await Pt.rpc("bot_visual",{p_bot:l.id,p_visual:f});if(Ee.error){Ct("N\xE3o salvou");return}l.visual=Ee.data.visual,le.visual=Ee.data.visual;let ve=(i[t]?.bots||[]).find(Xe=>Xe.id===l.id);ve&&(ve.visual=Ee.data.visual),Ct("Visual salvo"),Ui(le)}},ne=function(){bn=i[t].kind==="pessoal";let l=new Set(yt.map(w=>w.m.g));b.children.forEach(w=>{l.has(w)||(w===T||w===$?w.visible=bn:w===ye[0]||w===ye[1]||w===ye[2]||w===xe||(w.visible=!bn||w===X))}),ye.forEach((w,I)=>{bn&&(w.visible=!1)}),bn?xe.visible=!1:ni(Xt,!0),E.visible=!bn;let f=document.getElementById("floors");f&&(f.style.display=bn?"none":"");let _=te[bn?"pessoal":"escola"];if((typeof yc>"u"||!yc)&&(c.background.set(_.bg),c.fog.color.set(_.bg)),c.fog.near=_.fog[0],c.fog.far=_.fog[1],bn)Y.savedEsc||(Y.savedEsc={x:Y.x,z:Y.z,f:Y.f,o:Y.o}),Y.seat&&(Y.seat.who=null,Y.seat=null),Y.sit=!1,Y.state="idle",Y.path=[],Y.o=!0,Y.f=0,Y.x=24,Y.z=26,Y.m.g.position.set(24,.02,26),Ji(new D(62,34,74),new D(0,7,0),1.4);else{let w=Y.savedEsc;w&&(Y.path=[],Y.state="idle",Object.assign(Y,w),Y.m.g.position.set(w.x,Pn(Y),w.z),Y.savedEsc=null,ni(-1))}a=0,o.shadowMap.needsUpdate=!0},Ve=function(){for(;X.children.length;)X.remove(X.children[0]);Ae.forEach(f=>f.el.remove()),Ae.length=0,ge.filter(f=>f.escritorio_id===t&&f.tipo==="ala").forEach((f,_)=>{let w=new Mt;bn?w.position.set(-40,0,-30+_*22):w.position.set(40+_*26,0,-34),X.add(w);let I=20,N=14,q=3.6,V=f.andares||2,fe=f.cor||"#3b82f6";for(let le=0;le<V;le++){let be=le*q;y(w,I+.6,.3,N+.6,le%2?"#e2e8f0":"#cbd5e1",0,be-.3,0),g(w,I-.2,N-.2,"#f1f5f9",0,be+.02,0);for(let[Ee,ve,Xe,qe]of[[I,0,-N/2,0],[I,0,N/2,0],[N,-I/2,0,Math.PI/2],[N,I/2,0,Math.PI/2]]){let Nt=new He(x,Te);Nt.scale.set(Ee,q-.3,.06),Nt.position.set(ve,be+(q-.3)/2,Xe),Nt.rotation.y=qe,w.add(Nt)}for(let[Ee,ve]of[[-I/2,-N/2],[I/2,-N/2],[-I/2,N/2],[I/2,N/2],[0,-N/2],[0,N/2]])y(w,.35,q-.3,.35,fe,Ee,be,ve)}y(w,I+.8,.35,N+.8,fe,0,V*q-.3,0),y(w,6,2.4,.12,"#64748b",0,0,N/2+.1);let U=document.createElement("div");U.className="room",U.textContent=f.nome,U.style.pointerEvents="auto",U.onclick=le=>{le.stopPropagation(),Ct("Ala "+f.nome+" constru\xEDda \xB7 salas e agentes entram na pr\xF3xima etapa")},Fn.appendChild(U),Ae.push({el:U,pos:new D(w.position.x,V*q+2,w.position.z)})})},Ge=function(){fn('<h2>Construir</h2><div class="sub">Cria uma nova ala neste mundo. Nada \xE9 apagado.</div><form id="cf2" class="form"><label>Nome da ala<input id="cn" maxlength="40" required placeholder="Ex.: Salas de aula"></label><label>Andares<select id="ca"><option>1</option><option selected>2</option><option>3</option><option>4</option></select></label><label>Cor<input id="cc2" type="color" value="#3b82f6"></label><div class="row"><button class="btn" type="submit">Construir</button></div><div class="sub" id="cm" style="margin-top:8px"></div></form>'),document.getElementById("cf2").onsubmit=async l=>{l.preventDefault();let f=document.getElementById("cm");if(!Vt){f.textContent="S\xF3 no app ao vivo";return}let _={escritorio_id:t,tipo:"ala",nome:document.getElementById("cn").value.trim(),andares:+document.getElementById("ca").value,cor:document.getElementById("cc2").value};f.textContent="Construindo\u2026";let w=await Pt.from("campus_estruturas").insert(_).select().single();if(w.error){f.textContent="N\xE3o deu: "+w.error.message;return}ge.push(w.data),Ve(),Bt(),Ct("Ala constru\xEDda")}},Ke=function(){zt.forEach(l=>{b.remove(l.m.g),l.seat&&(l.seat.who=null),yt.splice(yt.indexOf(l),1),l.tag?.remove()}),zt=[];for(let l of i[t].bots){if(l.sala==="tenis"){let I=Ln({...l,look:Zi(l),o:!0,f:0,x:Ze-9,z:me,speed:4});I.tennis=!0,Gt(I,"#a6cf4a"),zt.push(I);continue}if(i[t].kind==="pessoal"){let I=zt.length,N=I*2.2+.6,q=13+I%3*2.6,V=Ln({...l,look:Zi(l),o:!0,f:0,x:Math.cos(N)*q,z:Math.sin(N)*q,speed:1.5});V.free=!0,V.pess=!0,V.home={},zt.push(V);continue}let f=Di(l.sala)||Di("foco")||We.find(I=>!I.who&&I.scr&&!I.kaio);if(!f)continue;let _=Oo(l.id),w=Ln({...l,look:Zi(l),o:!1,f:f.f,x:f.x,z:f.z});w.seat=f,f.who=w,w.sit=!0,w.state="sit",w.timer=8+Math.random()*30,w.m.g.rotation.y=f.ry,w.home=f,zt.push(w)}zt.forEach(l=>{let f=document.createElement("div");f.className="tag "+{ok:"",wa:"warn",la:"late"}[l.st],f.innerHTML="<i></i>",f.append(l.emo+" "+l.nome),f.onclick=_=>{_.stopPropagation(),Ui(l)},Fn.appendChild(f),l.tag=f}),Ve(),ne(),F.material.map=z(i[t].placa,"",{bg:"#ffffff"}),F.material.needsUpdate=!0,G.forEach(l=>l.el.textContent=e[t][l.k]),_c(),typeof Rr=="function"&&Rr()},it=function(l){if(!(l.isPlayer||l.tennis||l.npc)){if(l.free){if(l.state==="idle"&&l.timer<=0){let f=Math.random()*6.283,_=13+Math.random()*9;kn(l,{f:0,x:Math.cos(f)*_,z:Math.sin(f)*_,o:!0},()=>{l.state="idle",l.timer=6+Math.random()*12})}return}if(l.state==="sit"&&l.timer<=0){let f=[()=>{let _=We.find(w=>w.room==="cafe"&&!w.who);_&&Xn(l,_)},()=>{let _=tt[Math.floor(Math.random()*tt.length)];kn(l,{f:0,x:_.x+(Math.random()-.5)*2,z:_.z+1.5,o:!0},()=>{l.state="idle",l.timer=10+Math.random()*10})},()=>{let _=Ne.filter(w=>!w.who)[Math.floor(Math.random()*6)];_&&Xn(l,_)},()=>{let _=We.find(w=>(w.room==="reuniao"||w.room==="conselho")&&!w.who);_&&Xn(l,_)},()=>{let _=We.find(w=>w.room==="deck"&&!w.who);_&&Xn(l,_)}];f[Math.floor(Math.random()*f.length)](),l.state==="sit"&&(l.timer=10)}else l.state==="idle"&&l.timer<=0?(l.returning=!0,Xn(l,l.home.who&&l.home.who!==l&&Di(l.home.room)||l.home)):l.state==="sit"&&l.seat&&l.seat!==l.home&&l.timer<=0;l.state==="sit"&&l.seat!==l.home&&l.timer<=0&&Xn(l,l.home)}},Gt=function(l,f){let _=new Mt,w=new He(new Jt(.025,.03,.3,6),p("#1f2937"));w.position.y=-.15,_.add(w);let I=new He(new hr(.16,.025,6,18),p(f));I.position.y=-.47,_.add(I);let N=new He(new $i(.15,14),new Tn({color:"#f8fafc",transparent:!0,opacity:.45,side:Sn}));return N.position.y=-.47,_.add(N),_.position.set(0,-.62,.05),_.rotation.x=.4,l.m.arms[1].add(_),l.racket=_,_},pi=function(l,f,_){if(!_){l.style.display="none";return}if(Ht.copy(f).project(h),Ht.z>1||Math.abs(Ht.x)>1.1||Math.abs(Ht.y)>1.1){l.style.display="none";return}l.style.display="",l.style.transform=`translate(${(Ht.x*.5+.5)*innerWidth}px,${(-Ht.y*.5+.5)*innerHeight}px) translate(-50%,-100%)`},an=function(l,f,_){if(!_){l.style.display="none";return}if(Ht.copy(f).project(h),Ht.z>1){l.style.display="none";return}l.style.display="",l.style.transform=`translate(${(Ht.x*.5+.5)*innerWidth}px,${(-Ht.y*.5+.5)*innerHeight}px) translate(-50%,-50%)`},Ji=function(l,f,_=1.1){Ot.on=!0,Ot.t=0,Ot.d=_,Ot.p0.copy(h.position),Ot.p1.copy(l),Ot.t0.copy(u.target),Ot.t1.copy(f)},ni=function(l,f){Xt=l,f||(en=!1),ye.forEach((_,w)=>_.visible=l<0||w<=l),xe.visible=l<0,document.querySelectorAll("#floors button").forEach(_=>_.classList.toggle("on",+_.dataset.f===l)),!f&&(l<0?Ji(new D(95,80,142),new D(4,0,16)):innerWidth<innerHeight?Ji(new D(44,De(l)+50,10),new D(1,De(l),0)):Ji(new D(8,De(l)+36,30),new D(0,De(l),-1)))},Wp=function(l){Eu.set(l.clientX/innerWidth*2-1,-(l.clientY/innerHeight)*2+1),Su.setFromCamera(Eu,h);let f=[];yt.forEach(I=>{I.m.g.visible&&I.m.g.traverse(N=>{N.isMesh&&(N.userData.agent=I,f.push(N))})});let _=Su.intersectObjects([...f,...R],!1).find(I=>Gp(I.object));if(!_)return;let w=_.object.userData;if(w.agent&&!w.agent.npc&&!w.agent.staff&&!w.agent.isPlayer){Ui(w.agent);return}if(w.seat){if(Xt<0){ni(w.seat.f);return}if(w.seat.who&&w.seat.who!==Y){Ct("Mesa ocupada");return}Xn(Y,w.seat),Y.then2=()=>Ru(),Tr();return}if(w.floor!==void 0){if(Xt<0){ni(2);return}let I=_.point;Tu(I),kn(Y,{f:w.floor,x:ys.clamp(I.x,ie+.6,ke-.6),z:ys.clamp(I.z,j+.6,oe-.6),o:!1}),Tr();return}if(w.ground){let I=_.point;if(Er(I.x,I.z)||bn&&Math.hypot(I.x,I.z)>56)return;Tu(I),kn(Y,{f:0,x:I.x,z:I.z,o:!0}),Tr()}},Tu=function(l){let f=new Mt,_=new Tn({color:"#3b82f6",transparent:!0,opacity:.95,depthTest:!1,side:Sn}),w=_.clone(),I=new He($p,_),N=new He(Xp,w);I.rotation.x=N.rotation.x=-Math.PI/2,I.renderOrder=N.renderOrder=999,f.add(I,N),f.position.set(l.x,l.y+.08,l.z),c.add(f),Io.push({g:f,r:I,d:N,m1:_,m2:w,t:0})},qp=function(l){for(let f=Io.length-1;f>=0;f--){let _=Io[f];_.t+=l;let w=Math.min(1,_.t/.7);_.r.scale.setScalar(2.2-1.5*(1-Math.pow(1-w,3))),_.m1.opacity=.95*(1-w*w),_.m2.opacity=.95*(1-w),w>=1&&(c.remove(_.g),_.m1.dispose(),_.m2.dispose(),Io.splice(f,1))}},Tr=function(){jp.style.opacity=0},fn=function(l){tn.innerHTML=l,Au.classList.add("open")},Bt=function(){Au.classList.remove("open"),document.querySelectorAll("#tabs button").forEach(l=>l.classList.toggle("on",l.dataset.t==="campus"))},gc=function(l){return l.tarefas.map((f,_)=>`<div class="task"><span class="d" style="background:${f[3]?"var(--cy)":mc[f[1]]}"></span><div class="n">${Qe(f[0])}<small>${f[3]?"confirmada":Yp[f[1]]} \xB7 +${f[2]} XP${f[6]&&!f[3]?" \xB7 voc\xEA respondeu: "+Qe(f[6]):""}</small></div><button class="btn" data-b="${l.id}" data-i="${_}" ${f[3]?"disabled":""}>${f[3]?"Feito":"Confirmar"}</button></div>`).join("")},Ui=function(l){dm(l);let f=l.o?"ao ar livre":["t\xE9rreo","1\xBA andar","2\xBA andar"][l.f];fn(`<h2>${Qe(l.emo)} ${Qe(l.nome)}</h2><div class="sub">${Qe(l.papel)} \xB7 ${Qe(l.sala==="tenis"?"Quadra de t\xEAnis":e[t][l.sala])} \xB7 ${f}</div>${gc(l)}${Vt&&zn?(()=>{let _=zn.tarefasDo(l.ids||[l.id]);return`<div class="sub" style="margin-top:10px;font-weight:800">Direcionadas para ${Qe(l.nome)} \xB7 ${_.length}</div>`+_.map(w=>`<div class="task"><span class="d" style="background:var(--cy)"></span><div class="n">${Qe(w.titulo)}<small>mexida ${new Date(w.atualizado_em).toLocaleDateString("pt-BR")}</small></div><button class="btn" data-tf="${w.id}">Abrir</button></div>`).join("")+'<div class="row"><button class="btn" id="mdB">Setor no Meu dia</button></div>'})():""}
  <div class="row"><button class="btn ghost" id="seeB">Ver no campus</button><button class="btn ghost" id="callB">Chamar at\xE9 voc\xEA</button></div><div class="row"><button class="btn ghost" id="visB">Mudar visual</button></div>${Vt?(l.tarefas.length?"":'<div class="note">Sem tarefas abertas.</div>')+'<div class="row"><button class="btn ghost" id="rmB">Tirar da equipe</button></div>':'<div class="note">Dados de exemplo. No app, o XP s\xF3 entra quando a tarefa \xE9 confirmada com evid\xEAncia.</div>'}`),Vt&&zn&&(document.getElementById("mdB").onclick=()=>{Bt(),zn.abrirSetor(l.id)},tn.querySelectorAll("[data-tf]").forEach(_=>_.onclick=()=>{Bt(),zn.abrirTarefa(_.dataset.tf)})),Vt&&(document.getElementById("rmB").onclick=()=>{let _=document.getElementById("rmB");_.dataset.ok?Am(l):(_.dataset.ok=1,_.textContent="Toque de novo para confirmar")}),document.getElementById("visB").onclick=()=>pc(l),document.getElementById("seeB").onclick=()=>{Bt(),l.o||ni(l.f),setTimeout(()=>Ji(l.m.g.position.clone().add(new D(7,9,11)),l.m.g.position.clone()),l.o?0:1150)},document.getElementById("callB").onclick=()=>{if(l.tennis){Ct(l.nome+" est\xE1 jogando"),Bt();return}let _=Y,w=_.m.g.rotation.y;kn(l,{f:_.o?0:_.f,x:_.x+Math.sin(w)*1.4,z:_.z+Math.cos(w)*1.4,o:_.o},()=>{l.state="idle",l.timer=45,l.m.g.rotation.y=Math.atan2(Y.x-l.x,Y.z-l.z),Ct(l.nome+" chegou")}),Ct(l.nome+" est\xE1 indo at\xE9 voc\xEA"),Bt()}},Ru=function(){if(Vt&&Cc()){zn.abrir();return}let l=i[t].bots.filter(f=>f.tarefas.some(_=>!_[3]&&_[1]!=="ok"));fn(`<h2>Sua mesa</h2><div class="sub">${Qe(e[t][Y.seat?.room]||"")} \xB7 o que pede a sua aten\xE7\xE3o</div>${l.map(f=>gc(f).replace(/<div class="n">/g,`<div class="n"><small>${Qe(f.emo+" "+f.nome)}</small>`)).join("")||'<div class="note">Nada pendente. Bom trabalho.</div>'}<div class="row"><button class="btn ghost" id="up">Levantar</button></div>`),document.getElementById("up").onclick=()=>{Bt();let f=Li(Y.f,Y.x,Y.z);kn(Y,{f:Y.f,x:f?f.cx:Y.x,z:f?f.s*3.5:0,o:!1})}},_c=function(){let l=i[t].bots.flatMap(f=>f.tarefas.filter(_=>!_[3]));document.getElementById("nOk").textContent=l.filter(f=>f[1]==="ok").length,document.getElementById("nWa").textContent=l.filter(f=>f[1]==="wa").length,document.getElementById("nLa").textContent=l.filter(f=>f[1]==="la").length,document.getElementById("relSub").textContent=i[t].bots.length+" na equipe"},Cu=function(l){let f=Math.floor(n/100)+1;n+=l;let _=Math.floor(n/100)+1;Ns(),Ct(_>f?"N\xEDvel "+_+"!":"+"+l+" XP")},Ns=function(){let l=Math.floor(n/100)+1;document.getElementById("lv").textContent=l,document.getElementById("xpn").textContent=n,document.getElementById("xpNext").textContent="faltam "+(l*100-n)+" para o n\xEDvel "+(l+1),document.querySelector("#bar i").style.width=n%100+"%"},Ct=function(l){vc.textContent=l,vc.classList.add("show"),clearTimeout(Pu),Pu=setTimeout(()=>vc.classList.remove("show"),1300)},Kp=function(l,f){let _=l.m;if(l.state==="walk"&&l.path.length){let N=l.path[0];if(N.f!==l.f&&!N.o&&!l.o)l.f=N.f,l.x=N.x,l.z=N.z,l.path.shift();else{let q=N.x-l.x,V=N.z-l.z,fe=Math.hypot(q,V),U=l.speed*f;fe<=U?(l.x=N.x,l.z=N.z,l.o=N.o,l.f=N.o?0:N.f,l.path.shift()):(l.x+=q/fe*U,l.z+=V/fe*U,_.g.rotation.y=Math.atan2(q,V))}if(!l.path.length){l.state="idle",l.timer=6+Math.random()*8;let q=l.then;if(l.then=null,q&&q(),l===Y&&Y.then2&&Y.sit){let V=Y.then2;Y.then2=null,V()}}}let w=l.state==="walk"&&l.path.length||l.manual>0;l.phase+=f*(w?l.speed*5:0);let I=w?Math.sin(l.phase)*.65:0;l.sit?(_.legs.forEach(N=>N.rotation.x=-Math.PI/2),_.body.position.y=-.4+(l.seat&&l.seat.h||0),_.arms.forEach((N,q)=>N.rotation.x=-.9+Math.sin(Lo*6+q*2)*.08)):(_.legs[0].rotation.x=I,_.legs[1].rotation.x=-I,_.arms[0].rotation.x=-I*.8,_.arms[1].rotation.x=I*.8,_.body.position.y=w?Math.abs(Math.sin(l.phase))*.06:0),l.jump&&(l.jump=Math.max(0,l.jump-f*1.6),_.body.position.y+=Math.sin(l.jump*Math.PI)*.8),_.g.position.set(l.x,Pn(l),l.z),_.g.visible=Vp(l),l.timer-=f},Qp=function(l){if(Me.x+=Me.vx*l,Me.z+=Me.vz*l,Me.vx*=Math.pow(.45,l),Me.vz*=Math.pow(.45,l),(Me.z<ae+.3||Me.z>Ue-.3)&&(Me.vz*=-1,Me.z=ys.clamp(Me.z,ae+.3,Ue-.3)),Me.x<ce+.3||Me.x>ue-.3)if(Math.abs(Me.z)<2.5){let f=Me.x>47?0:1;wt[f]++,Me.last==="kaio"&&Ct("Gola\xE7o!"),Me.x=47,Me.z=0,Me.vx=Me.vz=0,bt[0].el.textContent="Quadra society \xB7 "+wt[0]+" x "+wt[1]}else Me.vx*=-1,Me.x=ys.clamp(Me.x,ce+.3,ue-.3);Be.position.set(Me.x,.22,Me.z),Be.rotation.x+=Me.vz*l*3,Be.rotation.z-=Me.vx*l*3,[0,1].forEach(f=>{let _=Et.filter(N=>N.team===f),w=_[0],I=1e9;_.forEach(N=>{let q=Math.hypot(N.x-Me.x,N.z-Me.z);q<I&&(I=q,w=N)}),_.forEach(N=>{let q=N===w?Me.x-(f?-.4:.4):N.home.x+(Me.x-47)*.4,V=N===w?Me.z:N.home.z+Me.z*.3,fe=q-N.x,U=V-N.z;if(Math.hypot(fe,U)>.25?(N.state="walk",N.path=[{f:0,x:q,z:V,o:!0}],N.speed=N===w?4.2:2.4):(N.state="idle",N.path=[],Iu(N,Me.x-N.x,Me.z-N.z)),N===w&&I<.7&&Math.hypot(Me.vx,Me.vz)<4){let be=f?ce:ue,Ee=Math.random()<.15?be:_[Math.floor(Math.random()*5)].x,ve=Math.random()<.35?(Math.random()-.5)*4:_[Math.floor(Math.random()*5)].z,Xe=Ee-Me.x,qe=ve-Me.z,Nt=Math.hypot(Xe,qe)||1,nn=8+Math.random()*6;Me.vx=Xe/Nt*nn,Me.vz=qe/Nt*nn,Me.last=f}})})},Iu=function(l,f,_){l.m.g.rotation.y=Math.atan2(f,_)},tm=function(l){let f=em(),_=Dt?null:f||ze,w=Ze-10.5;if(f||Dt){let U={x:Ze-13.5,z:me+(f&&!Dt?-7:7)};(Dt?f?[ze,f]:[ze]:[ze]).forEach((be,Ee)=>{let ve=U.x,Xe=U.z+Ee*1.2;Math.hypot(be.x-ve,be.z-Xe)>.3?(be.state="walk",be.path=[{f:0,x:ve,z:Xe,o:!0}]):(be.state="idle",be.path=[],be.m.g.rotation.y=Math.PI/2)})}if(Y.racket||Gt(Y,"#f2d84b"),Y.racket.visible=Dt,ze.racket.visible=!!(!f||Dt),xt.t+=l/(Dt?1.7:1.4),xt.t>=1){if(Dt&&xt.dir<0){let U=Math.hypot(Y.x-w,Y.z-xt.z1)<2.2||Math.abs(Y.z-xt.z1)<1.6&&Y.x<Ze-2;U?Y.m.arms[1].rotation.x=-2:(ft[1]++,Ct("Ponto do advers\xE1rio")),U||(xt.z1=me)}Dt&&xt.dir>0&&Math.random()<.18&&(ft[0]++,Ct("Ponto seu!")),bt[1].el.textContent=Dt?"T\xEAnis \xB7 Voc\xEA "+ft[0]+" x "+ft[1]:"Quadra de t\xEAnis",xt.t=0,xt.dir*=-1,xt.z0=xt.z1,xt.z1=me+(Math.random()-.5)*(Dt?7:8)}let I=Ze-10.5,N=Ze+10.5,q=xt.dir>0?I+(N-I)*xt.t:N-(N-I)*xt.t,V=xt.z0+(xt.z1-xt.z0)*xt.t;wn.position.set(q,.3+Math.sin(xt.t*Math.PI)*2.4,V);let fe=(U,le,be)=>{if(!U)return;let Ee=xt.dir===be?xt.z1:U.z,ve=Ee-U.z;Math.abs(ve)>.2?(U.state="walk",U.path=[{f:0,x:le,z:Ee,o:!0}]):(U.state="idle",U.path=[]),Iu(U,-be*-1*be,0),U.m.g.rotation.y=be>0?Math.PI/2:-Math.PI/2,U.m.arms[1].rotation.x=xt.t>.85&&xt.dir===be?-2:-.4};fe(_,I,-1),fe(mt,N,1)},nm=function(l){l.state!=="walk"&&l.timer<=0&&(l.state="walk",l.path=[{f:0,x:_e+(Math.random()-.5)*36,z:Pe+(Math.random()-.5)*44,o:!0}],l.timer=4+Math.random()*6)},Lu=function(){let l=innerWidth,f=innerHeight;o.setSize(l,f,!1),h.aspect=l/f,h.fov=l<f?55:42,h.updateProjectionMatrix()},im=function(l,f,_,w,I,N,q,V){let fe=(_-l)*(V-N)-(w-f)*(q-I);if(Math.abs(fe)<1e-9)return!1;let U=((I-l)*(V-N)-(N-f)*(q-I))/fe,le=((I-l)*(w-f)-(N-f)*(_-l))/fe;return U>=0&&U<=1&&le>=0&&le<=1},Uu=function(l,f,_,w,I){let N=w-f,q=I-_,V=Math.hypot(N,q)||1,fe=w+N/V*.35,U=I+q/V*.35;return Du[l].some(le=>im(f,_,fe,U,le[0],le[1],le[2],le[3]))},Ou=function(l){let f=Ki.getBoundingClientRect(),_=f.left+f.width/2,w=f.top+f.height/2,I=l.clientX-_,N=l.clientY-w,q=Math.hypot(I,N),V=f.width/2-8;q>V&&(I*=V/q,N*=V/q),Bn.x=I/V,Bn.y=N/V,Nu.style.transform=`translate(${I}px,${N}px)`},ku=function(l){let f=document.getElementById("joy");f.style.display=l?"":"none",xc.textContent=l?"Ocultar controle":"Mostrar controle",xc.style.bottom=l?"calc(240px + env(safe-area-inset-bottom))":"calc(132px + env(safe-area-inset-bottom))";try{localStorage.setItem("campus.joy",l?"1":"0")}catch{}},Ar=function(){en=!0;let l=Y.m.g.position;!Y.o&&Xt!==Y.f&&ni(Y.f,!0),Y.o&&Xt<0;let f=innerWidth<innerHeight;Ji(l.clone().add(new D(f?9:12,f?15:11,f?13:16)),l.clone().add(new D(0,1,0)),.8),bc.copy(l),document.getElementById("fol").classList.add("on")},rm=function(l){let f=Bn.x,_=Bn.y;(ii.w||ii.arrowup)&&(_=-1),(ii.s||ii.arrowdown)&&(_=1),(ii.a||ii.arrowleft)&&(f=-1),(ii.d||ii.arrowright)&&(f=1);let w=Math.min(1,Math.hypot(f,_));if(Y.manual=0,w>.12){en||Ar(),(Y.sit||Y.state==="walk")&&(Y.seat&&(Y.seat.who=null,Y.seat=null),Y.sit=!1,Y.path=[],Y.state="idle",Y.then=null,Y.then2=null);let I=u.target.x-h.position.x,N=u.target.z-h.position.z,q=Math.hypot(I,N)||1,V={x:I/q,z:N/q},fe={x:-V.z,z:V.x},U=V.x*-_+fe.x*f,le=V.z*-_+fe.z*f,be=Math.hypot(U,le)||1,Ee=4.6*w*l,ve=Y.x+U/be*Ee,Xe=Y.z+le/be*Ee,qe=Y.o?0:Y.f,Nt=Y.o?qe===0:!0,nn=(It,Lt)=>(Y.o||Y.f===0?!Uu(0,Y.x,Y.z,It,Lt):!Uu(qe,Y.x,Y.z,It,Lt))?(Y.x=It,Y.z=Lt,!0):!1;if(nn(ve,Xe)||nn(ve,Y.z)||nn(Y.x,Xe),Y.o||Y.f===0){let It=!sm(Y.x,Y.z);It!==Y.o&&(Y.o=It,Y.f=0)}Dt&&(!Y.o||Y.x>Ze+1||Y.x<Ze-17||Math.abs(Y.z-me)>10)&&(Dt=!1,bt[1].el.textContent="Quadra de t\xEAnis"),Y.m.g.rotation.y=Math.atan2(U,le),Y.manual=w,Y.state="idle",Y.timer=99}if(en){let I=Y.m.g.position,N=I.clone().sub(bc);Ot.on?(Ot.p1.add(N),Ot.t1.add(N)):(h.position.add(N),u.target.add(N)),bc.copy(I),!Y.o&&Xt!==Y.f&&ni(Y.f,!0)}},am=function(l,f){return l.o&&f.o||!l.o&&!f.o&&l.f===f.f},Hu=function(){let l=null,f=Y;if(f.m.g.visible)if(f.sit)l=f.seat&&f.seat.room==="ia"?{t:"Usar o Jarvis",fn:Vu}:f.seat&&f.seat.room==="arquibancada"?{t:"Levantar",fn:Ec}:{t:"Levantar",fn:Ec};else{let _=[...zt,...si].find(w=>am(w,f)&&Sc(w,f.x,f.z,2.4));if(_)l={t:(_.pessoa?"Falar com ":"Conversar com ")+_.nome,fn:()=>{cm(_),_.pessoa?Ac(_):Ui(_,!0)}};else if(f.o&&Math.hypot(Me.x-f.x,Me.z-f.z)<1.8)l={t:"Chutar a bola",fn:lm};else if(Dt)l={t:"Parar de jogar",fn:()=>{Dt=!1,bt[1].el.textContent="Quadra de t\xEAnis"}};else if(f.o&&f.x>Ze-15&&f.x<Ze&&Math.abs(f.z-me)<8)l={t:"Jogar t\xEAnis",fn:()=>{Dt=!0,ft[0]=ft[1]=0,Y.x=Ze-10.5,Y.z=me,Ar(),Ct("Ande at\xE9 a bolinha para rebater")}};else if(!f.o&&Sc(f,0,-.6,2))l={t:"Elevador",fn:um};else{let w=We.filter(I=>!I.who&&(I.o?f.o:!f.o&&I.f===f.f)&&Sc(I,f.x,f.z,1.6)).sort((I,N)=>Math.hypot(I.x-f.x,I.z-f.z)-Math.hypot(N.x-f.x,N.z-f.z))[0];w&&(l={t:w.room==="ia"?"Sentar no Jarvis":w.room==="arquibancada"?"Sentar e assistir":"Sentar",fn:()=>{Xn(Y,w),Y.then2=w.room==="ia"?Vu:w.room==="arquibancada"?hm:Ru}})}}wc=l,Mc.style.display=l?"":"none",l&&(Mc.textContent=l.t)},Ec=function(){Bt();let l=Y.seat;l&&(l.who=null,Y.seat=null),Y.sit=!1,Y.state="idle",l&&(Y.x+=Math.sin(l.ry)*.9,Y.z+=Math.cos(l.ry)*.9)},cm=function(l){l.sit||(l.m.g.rotation.y=Math.atan2(Y.x-l.x,Y.z-l.z)),Y.m.g.rotation.y=Math.atan2(l.x-Y.x,l.z-Y.z),l.state==="idle"&&(l.timer=Math.max(l.timer,8))},lm=function(){let l=Y.m.g.rotation.y;Me.vx=Math.sin(l)*15,Me.vz=Math.cos(l)*15,Me.last="kaio",Y.m.arms[0].rotation.x=-1.2},hm=function(){en=!1,document.getElementById("fol").classList.remove("on"),Ji(new D(47,9,Ue+13),new D(47,0,0),1.2),Ct("Bom jogo!")},um=function(){fn(`<h2>Elevador</h2><div class="sub">Para qual andar?</div><div class="row">${["T\xE9rreo","1\xBA andar","2\xBA andar"].map((l,f)=>`<button class="btn ${f===Y.f?"ghost":""}" data-el="${f}">${l}</button>`).join("")}</div>`),tn.querySelectorAll("[data-el]").forEach(l=>l.onclick=()=>{let f=+l.dataset.el;Bt(),Y.f=f,Y.o=!1,Y.x=0,Y.z=.4,ni(f,!0),Ar()})},dm=function(l){!l||l.pessoa||Do.has(l.sala)||(Do.add(l.sala),!zu&&Do.size>=5&&(zu=!0,setTimeout(()=>Cu(50),600)))},Vu=function(){let l=i[t].bots,f=l.flatMap(_=>_.tarefas.map((w,I)=>({b:_,t:w,i:I})).filter(w=>!w.t[3]&&w.t[1]==="la"));fn(`<h2>Central Jarvis</h2><div class="sub">Vis\xE3o geral de ${Qe(i[t].nome)} agora</div>`+l.map(_=>{let w=_.tarefas.filter(N=>!N[3]),I=N=>w.filter(q=>q[1]===N).length;return`<div class="task"><span class="d" style="background:${mc[_.st]}"></span><div class="n">${Qe(_.emo+" "+_.nome)}<small>${I("la")} atrasadas \xB7 ${I("wa")} chegando \xB7 ${I("ok")} no prazo</small></div></div>`}).join("")+`<div class="row"><button class="btn" id="cobrar" ${f.length?"":"disabled"}>Cobrar atrasados (${f.length})</button><button class="btn ghost" id="up">Levantar</button></div><div class="note">Exemplo. No app real o Jarvis manda a cobran\xE7a pelo canal de cada bot.</div>`),document.getElementById("up").onclick=Ec,document.getElementById("cobrar").onclick=()=>{let _=[...new Set(f.map(w=>w.b.nome))].join(", ");Ct("Cobran\xE7a enviada"),tn.querySelector(".note").textContent="Jarvis cobrou: "+_+"."}},Rr=function(){si.forEach(l=>{b.remove(l.m.g),l.seat&&(l.seat.who=null),yt.splice(yt.indexOf(l),1),l.tag.remove()}),si=[],Uo().forEach((l,f)=>{let _=Di(l.sala)||Di("foco");if(!_)return;let w=Ln({pessoa:!0,staff:!0,nome:l.nome,papel:l.papel,sala:l.sala,o:!1,f:_.f,x:_.x,z:_.z,speed:1.5,look:{shirt:M[f%6],skin:dt[f%5],pants:"#1f2937",hair:["#1c1917","#78350f","#facc15"][f%3]}});w.seat=_,_.who=w,w.sit=!0,w.state="sit",w.timer=30+Math.random()*60,w.m.g.rotation.y=_.ry,w.home=_,w.pid=l.id;let I=document.createElement("div");I.className="tag pes",I.innerHTML="<i></i>",I.append(l.nome),I.onclick=N=>{N.stopPropagation(),Ac(w)},Fn.appendChild(I),w.tag=I,si.push(w)})},gm=function(){tn.insertAdjacentHTML("beforeend",'<div class="row"><button class="btn" id="addP">Adicionar pessoa</button></div>'),document.getElementById("addP").onclick=_m,si.forEach(l=>{}),si.length&&tn.insertAdjacentHTML("beforeend",'<div class="sub" style="margin-top:14px">Pessoas</div>'+si.map(l=>`<div class="bot" data-pid="${Qe(l.pid)}"><div class="av" style="background:#ffffff14">\u{1F464}</div><div class="n" style="flex:1"><b>${Qe(l.nome)}</b><small style="display:block;color:var(--mut)">${Qe(l.papel||"")} \xB7 ${Qe(e[t][l.sala]||"")}</small></div></div>`).join("")),tn.querySelectorAll("[data-pid]").forEach(l=>l.onclick=()=>Ac(si.find(f=>f.pid===l.dataset.pid)))},_m=function(){fn(`<h2>Adicionar pessoa</h2><div class="sub">Ela ganha uma mesa no campus</div>
  <form id="fp" class="form"><label>Nome<input id="pn" required maxlength="30" autocomplete="off"></label><label>Fun\xE7\xE3o<input id="pr" maxlength="40" placeholder="ex.: Secret\xE1ria" autocomplete="off"></label>
  <label>Sala<select id="ps">${mm().map(l=>`<option value="${l}">${Qe(e[t][l])}</option>`).join("")}</select></label><div class="row"><button class="btn" type="submit">Adicionar</button></div></form>
  <div class="note">Por enquanto fica s\xF3 neste aparelho. Para a pessoa entrar de verdade, o pr\xF3ximo passo \xE9 o convite por e-mail ligado ao banco.</div>`),document.getElementById("fp").onsubmit=l=>{l.preventDefault();let f=document.getElementById("pn").value.trim();if(!f)return;let _=Uo();_.push({id:Date.now().toString(36),nome:f,papel:document.getElementById("pr").value.trim(),sala:document.getElementById("ps").value}),Tc(_),Rr(),Bt(),Ct(f+" entrou na equipe")}},Ac=function(l){l&&(fn(`<h2>\u{1F464} ${Qe(l.nome)}</h2><div class="sub">${Qe(l.papel||"Equipe")} \xB7 ${Qe(e[t][l.sala]||"")}</div><div class="say">\u201COi! Ainda n\xE3o tenho tarefas aqui no Jarvis.\u201D</div><div class="row"><button class="btn ghost" id="rmP">Remover da equipe</button></div>`),document.getElementById("rmP").onclick=()=>{Tc(Uo().filter(f=>f.id!==l.pid)),Rr(),Bt()})},Cc=function(){return!zn&&Pt&&(zn=Hp(Pt,{onXP:l=>{n=l,Ns()},onChange:l=>{let f=document.getElementById("mdN");f&&(f.textContent=l.tarefas+l.agenda);let _=document.getElementById("mdTopN");_&&(_.textContent=l.agenda+l.notion||"")},onClose:()=>{Vt&&qu().then(()=>{let l=i[t]?.bots||[];zt.forEach(f=>{let _=l.find(w=>w.id===f.id);_&&(f.tarefas=_.tarefas,f.st=_.st,f.tag&&(f.tag.className="tag "+{ok:"",wa:"warn",la:"late"}[_.st]))}),_c(),Ns()}).catch(()=>{})}})),zn},No=function(l,f){if(Cr.innerHTML="",Cr.append(l),f){let _=document.createElement("button");_.textContent=f.t,_.onclick=f.fn,Cr.append(_)}Cr.style.display=""},Pc=function(l,f){return Promise.race([l,new Promise((_,w)=>setTimeout(()=>w(new Error("tempo esgotado")),f))])},ju=function(){let l=document.getElementById("offices");l.innerHTML="";for(let[f,_]of Object.entries(i)){let w=document.createElement("button");if(w.className=f===t?"on":"",_.kind==="escola"||f==="escola"){let I=document.createElement("img");I.src="logo.png",I.alt="",I.style.cssText="height:18px;vertical-align:-4px;margin-right:6px",w.append(I)}w.append(_.nome),w.onclick=()=>{f!==t&&(Bt(),xm(f))},l.append(w)}if(Vt){let f=document.createElement("button");f.textContent="\uFF0B Construir",f.onclick=()=>Ge(),l.append(f)}},xm=function(l){let f=i[l],_=document.getElementById("worldFx");_||(_=document.createElement("div"),_.id="worldFx",_.style.cssText="position:fixed;inset:0;z-index:99;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:8px;color:#fff;font:800 34px system-ui;letter-spacing:.12em;pointer-events:none;opacity:0;transition:opacity .35s;clip-path:circle(0% at 50% 50%)",document.body.appendChild(_)),_.style.background=f.kind==="pessoal"?"radial-gradient(circle,#1e3a8a,#0b1020)":"radial-gradient(circle,#166534,#0b1020)",_.innerHTML="<div>"+f.placa+'</div><div style="font-size:13px;font-weight:600;letter-spacing:.2em;opacity:.8">'+(f.kind==="pessoal"?"MUNDO PESSOAL":"MUNDO PROSPERI")+"</div>",_.style.transition="clip-path .5s ease-in, opacity .35s",_.style.opacity="1",_.style.clipPath="circle(150% at 50% 50%)",setTimeout(()=>{t=l,ju(),Ke()},520),setTimeout(()=>{_.style.transition="opacity .5s",_.style.opacity="0"},1100),setTimeout(()=>{_.style.clipPath="circle(0% at 50% 50%)"},1700)},Mm=function(){fn('<h2>Entrar no Jarvis</h2><div class="sub">Mandamos um c\xF3digo para o seu e-mail</div><form id="lf" class="form"><label>E-mail<input id="le" type="email" required autocomplete="email" inputmode="email"></label><div class="row"><button class="btn" type="submit">Enviar c\xF3digo</button></div></form><div class="note" id="lmsg"></div>'),document.getElementById("lf").onsubmit=async l=>{l.preventDefault();let f=document.getElementById("le").value.trim(),_=document.getElementById("lmsg");_.textContent="Enviando\u2026";let w=await Pt.auth.signInWithOtp({email:f,options:{shouldCreateUser:!1}});if(w.error){_.textContent="N\xE3o deu: "+w.error.message;return}tn.innerHTML=`<h2>Digite o c\xF3digo</h2><div class="sub">Enviado para ${Qe(f)}</div><form id="cf" class="form"><label>C\xF3digo<input id="cc" inputmode="numeric" autocomplete="one-time-code" required maxlength="10"></label><div class="row"><button class="btn" type="submit">Entrar</button></div></form><div class="note" id="cmsg"></div>`,document.getElementById("cf").onsubmit=async I=>{I.preventDefault();let N=document.getElementById("cmsg");N.textContent="Conferindo\u2026";let q=await Pt.auth.verifyOtp({email:f,token:document.getElementById("cc").value.replace(/\s/g,""),type:"email"});if(q.error){N.textContent="C\xF3digo n\xE3o confere: "+q.error.message;return}Xu=q.data.session,Bt(),Ct("Bem-vindo, Kaio"),Pr()}}},Sm=function(){let l=[...new Set([...We.filter(_=>_.scr&&!_.kaio).map(_=>_.room),"diretoria"])];fn(`<h2>Adicionar \xE0 equipe</h2><div class="sub">${Qe(i[t].nome)}</div>
  <form id="fa" class="form"><label>Tipo<select id="at"><option value="bot">Agente de IA</option><option value="pessoa">Pessoa</option></select></label>
  <label>Nome<input id="an" required maxlength="40" autocomplete="off" placeholder="ex.: Criadora de conte\xFAdo"></label>
  <label>Fun\xE7\xE3o<input id="ap" maxlength="80" autocomplete="off" placeholder="ex.: posts e v\xEDdeos da rematr\xEDcula"></label>
  <label>Sala<select id="as">${l.map(_=>`<option value="${_}" ${_==="marketing"?"selected":""}>${Qe(e[t][_]||_)}</option>`).join("")}</select></label>
  <label id="amw">Especialidade (biblioteca de agentes)<select id="am"><option value="">Nenhuma</option>${Rc.map(_=>`<option value="${Qe(_.slug)}">${Qe((_.emoji||"")+" "+_.nome)}</option>`).join("")}</select></label>
  <div class="row"><button class="btn" type="submit">Adicionar</button></div></form><div class="note" id="amsg">${Vt?"Fica salvo no banco e aparece em todos os seus aparelhos.":"Modo demonstra\xE7\xE3o: fica s\xF3 neste aparelho."}</div>`);let f=document.getElementById("at");f.onchange=()=>document.getElementById("amw").style.display=f.value==="bot"?"":"none",document.getElementById("fa").onsubmit=async _=>{_.preventDefault();let w=document.getElementById("an").value.trim();if(!w)return;let I=f.value,N=document.getElementById("ap").value.trim(),q=document.getElementById("as").value,V=document.getElementById("am").value||null;if(!Vt){let U=Uo();U.push({id:Date.now().toString(36),nome:w,papel:N,sala:q}),Tc(U),Rr(),Bt(),Ct(w+" entrou na equipe");return}document.getElementById("amsg").textContent="Salvando\u2026";let fe=await Pt.rpc("campus_criar_agente",{p_escritorio:t,p_nome:w,p_sala:q,p_papel:N||null,p_tipo:I,p_emoji:null,p_modelo:I==="bot"?V:null,p_cor:M[Oo(w)%6]});if(fe.error){document.getElementById("amsg").textContent="N\xE3o salvou: "+fe.error.message;return}Bt(),Ct(w+" entrou na equipe"),await Pr()}},Em=function(l){if(!Vt){Ct("Entre para falar com o setor");return}let f=zt.filter(U=>U.sala===l&&!U.tennis),_=si.filter(U=>U.sala===l),w=f.find(U=>U.tipo!=="pessoa"),I=e[t]?.[l]||l;if(!w){fn(`<h2>${Qe(I)}</h2><div class="sub">Setor sem agente</div><div class="note">Adicione um agente de IA nesta sala (bot\xE3o + / Adicionar \xE0 equipe) para poder passar pend\xEAncias ao setor.</div>`);return}let N=w.ids&&w.ids[0]||w.id,q=[...f,..._];fn(`<h2>\u{1F3E2} ${Qe(I)}</h2><div class="sub">Setor \xB7 ${q.length} na equipe</div>
   <div class="note" style="margin:6px 0 10px">${q.map(U=>Qe((U.emo||"\u{1F464}")+" "+U.nome)).join(" \xB7 ")}</div>
   <div class="sub" style="margin:6px 0">Falar com o setor inteiro \xB7 ${Qe(w.nome)} divide as tarefas</div><div id="sc2" class="lc"></div>
   <form id="scf" class="lcf" style="margin-bottom:14px"><label style="flex:1;display:flex"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Mensagem</span><input id="sci" maxlength="4000" autocomplete="off" placeholder="Passe as pend\xEAncias do setor"></label><button class="btn" type="submit">Enviar</button></form>`),clearInterval(Ic);let V=document.getElementById("sc2"),fe=async()=>{if(!document.getElementById("sc2")){clearInterval(Ic);return}let U=await Pt.from("conversa_mensagens").select("autor,texto,status,criado_em").eq("sala",l).eq("escritorio_id",t).order("criado_em",{ascending:!1}).limit(8);if(U.error)return;let le=U.data.reverse(),be=le[le.length-1],Ee=be&&be.autor==="kaio"&&["pendente","lendo"].includes(be.status);V.innerHTML=le.map(ve=>`<div class="lb ${ve.autor==="kaio"?"me":""}">${Qe(ve.texto)}</div>`).join("")+(Ee?`<div class="lb w">${Qe(w.nome)} est\xE1 organizando o setor\u2026</div>`:"")||'<div class="note">Mande a primeira mensagem para o setor.</div>',V.scrollTop=V.scrollHeight};fe(),Ic=setInterval(fe,3e3),document.getElementById("scf").onsubmit=async U=>{U.preventDefault();let le=document.getElementById("sci"),be=le.value.trim();if(!be)return;le.value="";let Ee=(await Pt.auth.getUser()).data.user;if((await Pt.from("conversa_mensagens").insert({user_id:Ee.id,escritorio_id:t,bot_id:N,autor:"kaio",texto:be,sala:l})).error){Ct("N\xE3o enviou"),le.value=be;return}fe()}},Yu=function(){let l=Math.min(Jp.getDelta(),.05);if(Lo+=l,Ot.on){Ot.t+=l/Ot.d;let _=Ot.t>=1?1:1-Math.pow(1-Ot.t,3);h.position.lerpVectors(Ot.p0,Ot.p1,_),u.target.lerpVectors(Ot.t0,Ot.t1,_),Ot.t>=1&&(Ot.on=!1)}rm(l),u.update(),Qp(l),tm(l);for(let _ of yt)_.wander&&nm(_),it(_),Kp(_,l);J(l),C.visible=xe.visible||S.phase!=="pousado",pe.forEach(_=>{_.g.position.x+=_.d*_.v*l,_.g.position.x>120&&(_.g.position.x=-120),_.g.position.x<-120&&(_.g.position.x=120)}),ut.forEach((_,w)=>_.rotation.x=Math.sin(Lo*2+w)*.5),b.traverse,ye[2].children.forEach(_=>{_.userData.spin&&(_.rotation.y+=l,_.position.y=2.2+Math.sin(Lo*2)*.15)}),We.forEach(_=>{_.scr&&(_.scr.material=_.who?Rm:Cm)});let f=h.position.distanceTo(u.target);zt.forEach(_=>pi(_.tag,_.m.g.position.clone().setY(_.m.g.position.y+(_.sit?2.1:2.5)),_.m.g.visible)),pi(Y.tag,Y.m.g.position.clone().setY(Y.m.g.position.y+(Y.sit?2.1:2.5)),Y.m.g.visible),G.forEach(_=>an(_.el,_.pos,Xt===_.f&&f<70)),Ae.forEach(_=>an(_.el,_.pos,f<110)),bt.forEach(_=>an(_.el,_.pos,!bn&&(Xt<0||f>60||en))),++om%6===0&&Hu(),si.forEach(_=>pi(_.tag,_.m.g.position.clone().setY(_.m.g.position.y+(_.sit?2.1:2.5)),_.m.g.visible)),++a%3===0&&(o.shadowMap.needsUpdate=!0),qp(l),o.render(c,h),requestAnimationFrame(Yu)},i={escola:{nome:"Escola Prosperi",placa:"ESCOLA PROSPERI",kind:"escola",bots:[{id:"zeus",nome:"Zeus",emo:"\u26A1",cor:"#facc15",sala:"diretoria",st:"ok",papel:"Dire\xE7\xE3o geral",tarefas:[["Aprovar or\xE7amento de material 2027","ok",30],["Revisar contratos de fornecedores","wa",20]]},{id:"jarvis",nome:"Jarvis",emo:"\u{1F916}",cor:"#22d3ee",sala:"ia",st:"ok",papel:"Central de IA \xB7 resumo das 5h40",tarefas:[["Resumo falado das 5h40","ok",10],["Cobrar quem est\xE1 atrasado","ok",10]]},{id:"plutus",nome:"Plutus",emo:"\u{1F4B0}",cor:"#22c55e",sala:"financeiro",st:"la",papel:"Financeiro",tarefas:[["Conferir boletos vencidos","la",30],["Fechar caixa da semana","wa",20],["Lan\xE7ar notas no TecSof","ok",10]]},{id:"hermes",nome:"Hermes",emo:"\u{1F4E3}",cor:"#f97316",sala:"marketing",st:"wa",papel:"Marketing e comercial",tarefas:[["Post de rematr\xEDcula no Instagram","wa",20],["Fechar sistema da Rabbit (sexta)","ok",20]]},{id:"remat",nome:"Rematr\xEDculas",emo:"\u{1F392}",cor:"#ef4444",sala:"secretaria",st:"la",papel:"Secretaria",tarefas:[["Ligar para 5 fam\xEDlias pendentes","la",30],["Separar contratos assinados","ok",10]]},{id:"demeter",nome:"Dem\xE9ter & Atena",emo:"\u{1F3DB}\uFE0F",cor:"#a78bfa",sala:"coord",st:"ok",papel:"Coordena\xE7\xE3o pedag\xF3gica",tarefas:[["Revisar planejamento do 6\xBA ano","ok",20],["Curadoria liter\xE1ria 2027","wa",20]]},{id:"manut",nome:"Manuten\xE7\xE3o",emo:"\u{1F527}",cor:"#94a3b8",sala:"operacoes",st:"wa",papel:"Manuten\xE7\xE3o e servi\xE7os gerais",tarefas:[["Trocar l\xE2mpadas do corredor","wa",10],["Or\xE7amento da fachada","ok",20]]}]},pessoal:{nome:"Pessoal",placa:"KRBC",kind:"pessoal",bots:[{id:"jarvis",nome:"Jarvis",emo:"\u{1F916}",cor:"#22d3ee",sala:"ia",st:"ok",papel:"Central de IA",tarefas:[["Resumo falado das 5h40","ok",10]]},{id:"apolo",nome:"Apolo & Cronos",emo:"\u{1F9ED}",cor:"#60a5fa",sala:"coord",st:"wa",papel:"Agenda e rotina",tarefas:[["Planejar a semana","wa",20],["Revisar h\xE1bitos do m\xEAs","ok",10]]},{id:"jordan",nome:"Jordan Belfort",emo:"\u{1F4C8}",cor:"#22c55e",sala:"financeiro",st:"ok",papel:"Investimentos",tarefas:[["Revisar carteira","ok",20]]},{id:"jubileu",nome:"Jubileu",emo:"\u231A",cor:"#eab308",sala:"marketing",st:"wa",papel:"Rel\xF3gios",tarefas:[["Avaliar rel\xF3gio anunciado","wa",20]]},{id:"dumont",nome:"Santos Dumont",emo:"\u2708\uFE0F",cor:"#38bdf8",sala:"operacoes",st:"la",papel:"Avia\xE7\xE3o \xB7 aulas de PP",tarefas:[["Revisar mat\xE9ria da \xFAltima aula","la",20]]},{id:"federer",nome:"Federer",emo:"\u{1F3BE}",cor:"#a3e635",sala:"tenis",st:"ok",papel:"T\xEAnis e esporte",tarefas:[["Treino de t\xEAnis 18h","ok",20]]}]}},e={escola:{bib:"Biblioteca",coord:"Coordena\xE7\xE3o pedag\xF3gica",cafe:"Refeit\xF3rio & caf\xE9",cozinha:"Cozinha",secretaria:"Secretaria",lobby:"Recep\xE7\xE3o",prof:"Sala dos professores",financeiro:"Financeiro",reuniao:"Sala de reuni\xE3o",lounge:"Lounge",marketing:"Marketing & comercial",foco:"Ilha de foco",operacoes:"Manuten\xE7\xE3o & opera\xE7\xF5es",diretoria:"Diretoria",conselho:"Sala do conselho",ia:"Jarvis \xB7 Central de IA",deck:"Terra\xE7o"},pessoal:{bib:"Biblioteca",coord:"Agenda & rotina",cafe:"Cozinha & caf\xE9",cozinha:"Cozinha",secretaria:"Casa & documentos",lobby:"Entrada",prof:"Est\xFAdio",financeiro:"Investimentos",reuniao:"Sala de reuni\xE3o",lounge:"Lounge",marketing:"Rel\xF3gios",foco:"Ilha de foco",operacoes:"Avia\xE7\xE3o",diretoria:"Seu escrit\xF3rio",conselho:"Sala de projetos",ia:"Jarvis \xB7 Central de IA",deck:"Terra\xE7o"}},t="escola",n=220,s=document.getElementById("c"),r=/iPhone|iPad|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&innerWidth<900,o=new Sa({canvas:s,antialias:!0,powerPreference:"default"});o.setPixelRatio(Math.min(devicePixelRatio,1.5)),s.addEventListener("webglcontextlost",l=>{l.preventDefault();let f=document.createElement("div");f.id="load",f.innerHTML='<div style="padding:24px;text-align:center">O 3D foi pausado pelo aparelho (mem\xF3ria).<br><button onclick="location.reload()" style="margin-top:12px;padding:10px 18px;border-radius:12px;border:0;font-weight:700">Recarregar</button></div>',document.body.appendChild(f)}),o.shadowMap.enabled=!0,o.shadowMap.type=Ba,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0;let a=0;o.toneMapping=Oh,o.toneMappingExposure=1.05;let c=new Ta;c.background=new lt("#a9dcf7"),c.fog=new Ea("#a9dcf7",180,420);let h=new un(42,1,.5,900);h.position.set(95,80,142);let u=new uc(h,s);u.target.set(4,0,16),u.enableDamping=!0,u.dampingFactor=.08,u.maxPolarAngle=1.35,u.minDistance=7,u.maxDistance=260,u.screenSpacePanning=!1,c.add(new La("#dff3ff","#6b8f4e",1.1));let d=new Na("#fff4e0",2.4);d.position.set(60,110,45),d.castShadow=!0,d.shadow.mapSize.set(r?1024:2048,r?1024:2048),Object.assign(d.shadow.camera,{left:-110,right:110,top:110,bottom:-110,near:10,far:320}),d.shadow.bias=-4e-4,d.shadow.normalBias=.04,c.add(d);let m={},p=(l,f={})=>{let _=l+JSON.stringify(f);return m[_]||(m[_]=new Kt({color:l,roughness:.85,...f}))},x=new li(1,1,1),R=[],M=["#7b5aa6","#3a8fd6","#a6cf4a","#ef8b3b","#e3423b","#f2d84b"],H=new Image,L=new _n(H);L.colorSpace=hn;let O=[];H.onload=()=>{L.needsUpdate=!0,O.forEach(l=>l())},H.src="logo.png";let b=new Mt;c.add(b);let E=g(b,520,520,"#7fc35d",0,0,0);E.userData.ground=!0,R.push(E),g(b,240,14,"#3b3f46",0,.02,70);for(let l=-115;l<120;l+=9)g(b,4,.35,"#f5f5f4",l,.04,70);g(b,240,3,"#d6d3d1",0,.03,61.5),g(b,240,3,"#d6d3d1",0,.03,78.5);let k=-2,K=44;g(b,52,24,"#4b5058",k,.025,K);for(let l=0;l<10;l++)g(b,.2,7,"#f5f5f4",k-22.5+l*5,.04,K-6.5),g(b,.2,7,"#f5f5f4",k-22.5+l*5,.04,K+6.5);g(b,8,8,"#4b5058",k,.026,K+16);let Z=["#e3423b","#f8fafc","#1e293b","#3a8fd6","#a3a3a3","#f2d84b","#7b5aa6","#a6cf4a"];for(let l=0;l<9;l++)l%3!==1&&Q(b,k-20+l*5,K-6.5,Math.PI/2,Z[l%8]),l%4!==2&&Q(b,k-20+l*5,K+6.5,-Math.PI/2,Z[(l+3)%8]);let pe=[0,1,2,3].map(l=>({g:Q(b,-100+l*60,l%2?73:67,l%2?0:Math.PI,Z[(l+1)%8]),d:l%2?1:-1,v:9+l*2}));[["#7b5aa6",-30],["#3a8fd6",-15],["#a6cf4a",0],["#ef8b3b",15],["#e3423b",30]].forEach(([l,f])=>{g(b,10,6,"#6aa84f",f,.03,-30);for(let _=0;_<6;_++){let w=new He(new Ri(.45,0),p(l,{flatShading:!0}));w.position.set(f-3.5+_*1.4,.4,-30+(_%2?1.2:-1.2)),b.add(w)}});let P=["#4ade80","#22c55e","#65a30d","#86efac"];for(let l=-110;l<115;l+=11)B(l,-48,1),Math.abs(l+2)>8&&B(l,59,1),B(l+5,82,1.1);for(let l=-46;l<60;l+=10)B(-96,l,1.2),B(96,l,1.2);g(b,30,12,"#e7e5e4",0,.03,20),[-11.5,11.5].forEach(l=>{g(b,3.2,8,"#e7e5e4",l,.03,29);for(let f=0;f<4;f++)g(b,2.6,.45,"#f8fafc",l,.045,33.2+f*1.1)}),g(b,70,3.4,"#e7e5e4",-48,.03,20),g(b,64,3.4,"#e7e5e4",42,.03,20),g(b,3.4,60,"#e7e5e4",-30,.03,-8);let F=new He(new Nn(16,2.5),new Tn({map:z("ESCOLA PROSPERI","",{bg:"#ffffff"}),toneMapped:!1}));y(b,17,3.1,.6,"#ffffff",0,0,27.5);for(let l=0;l<5;l++)y(b,17/5,.35,.62,M[l],-6.8+l*3.4,0,27.5);F.position.set(0,1.75,27.85),b.add(F);for(let l=-12;l<=12;l+=6)if(l){v(b,.6,.7,.7,"#a8a29e",l,0,15.8);let f=new He(new Ri(.75,0),p(M[(l/6+2+5)%5|0],{flatShading:!0}));f.position.set(l,1.2,15.8),b.add(f)}let se=4.2,ee=44,he=26,ie=-22,ke=22,j=-13,oe=13,De=l=>l*se+.3,ye=[0,1,2].map(()=>{let l=new Mt;return b.add(l),l}),xe=new Mt;b.add(xe);let Te=new Kt({color:"#bfe6ff",transparent:!0,opacity:.22,roughness:.05,metalness:.2,depthWrite:!1}),et=new Kt({color:"#e0f2fe",transparent:!0,opacity:.28,roughness:.05,depthWrite:!1}),vt="#e5e7eb",We=[],je=[[],[],[]],G=[],rn=[[{k:"bib",x0:-22,x1:-12,s:-1,t:"lib",c:"#d6b48a"},{k:"coord",x0:-12,x1:-3,s:-1,t:"desks",c:"#c7d2fe"},{k:"cafe",x0:3,x1:12,s:-1,t:"cafe",c:"#e8c9a0"},{k:"cozinha",x0:12,x1:22,s:-1,t:"kitchen",c:"#fef3c7"},{k:"secretaria",x0:-22,x1:-4,s:1,t:"desks",c:"#fde2c4"},{k:"lobby",x0:-4,x1:4,s:1,t:"lobby",c:"#ececec",open:!0},{k:"prof",x0:4,x1:22,s:1,t:"lounge",c:"#d9f99d"}],[{k:"financeiro",x0:-22,x1:-3,s:-1,t:"desks",c:"#bbf7d0"},{k:"reuniao",x0:3,x1:13,s:-1,t:"meet",c:"#ddd6fe"},{k:"lounge",x0:13,x1:22,s:-1,t:"lounge",c:"#fecdd3"},{k:"marketing",x0:-22,x1:-6,s:1,t:"desks",c:"#fed7aa"},{k:"foco",x0:-6,x1:6,s:1,t:"bench",c:"#e0f2fe"},{k:"operacoes",x0:6,x1:22,s:1,t:"desks",c:"#e5e7eb"}],[{k:"diretoria",x0:-22,x1:-3,s:-1,t:"dir",c:"#d6b48a"},{k:"conselho",x0:3,x1:22,s:-1,t:"meet",c:"#c7d2fe"},{k:"ia",x0:-22,x1:-6,s:1,t:"ai",c:"#0f2a33"},{k:"deck",x0:-6,x1:22,s:1,t:"deck",c:"#b07b4f",open:!0}]];for(let l=0;l<3;l++){let f=ye[l],_=De(l);f.position.y=_;let w=y(f,ee+.6,.3,he+.6,["#f2d84b","#3a8fd6","#a6cf4a"][l],0,-.3,0);w.userData.floor=l,R.push(w),g(f,ee,3,"#e5e7eb",0,.012,0),y(f,6,2.8,.3,"#cbd5e1",0,0,-1.65),y(f,.3,2.8,11.4,"#cbd5e1",-3,0,-7.3),y(f,.3,2.8,11.4,"#cbd5e1",3,0,-7.3),y(f,6,2.8,.3,"#cbd5e1",0,0,j+.15),g(f,5.6,11,"#94a3b8",0,.02,-7.3),y(f,1.6,2.4,.05,"#64748b",0,0,-1.47,{cast:!1});for(let V=0;V<8;V++)y(f,2.4,.25*(V+1),.9,"#e2e8f0",-1.4,0,-11.5+V*.9);for(let V of rn[l]){let fe=V.s<0?j:1.5,U=V.s<0?-1.5:oe,le=(V.x0+V.x1)/2;g(f,V.x1-V.x0-.1,U-fe-.1,V.c,le,.015,(fe+U)/2),je[l].push({...V,zA:fe,zB:U,cx:le});let be=V.s<0?-1.5:1.5,Ee=(V.x1-V.x0-1.8)/2;if(!V.open){let ve=M[(Math.round(le)+l*3+20)%5];y(f,.16,2.75,.22,ve,le-.95,0,be),y(f,.16,2.75,.22,ve,le+.95,0,be),y(f,2.06,.22,.22,ve,le,2.6,be),g(f,1.7,1.4,ve,le,.02,be+(V.s<0?-.75:.75)).material=p(ve,{transparent:!0,opacity:.45})}V.open||(y(f,Ee,2.6,.08,et,V.x0+Ee/2,0,be,{cast:!1}),y(f,Ee,2.6,.08,et,V.x1-Ee/2,0,be,{cast:!1}),y(f,V.x1-V.x0,.08,.12,vt,le,2.6,be)),V.x0>ie+.1&&!(l===0&&V.k==="lobby")&&y(f,.08,2.6,U-fe,et,V.x0,0,(fe+U)/2,{cast:!1}),Ye(f,l,V),G.push({k:V.k,f:l,pos:new D(le,_+3,(fe+U)/2)})}let I=se-.3,N=(V,fe,U,le)=>{let be=new He(x,Te);be.scale.set(V,I,.06),be.position.set(fe,I/2,U),be.rotation.y=le,f.add(be)};l===0?(N(18,-13,oe,0),N(18,13,oe,0)):l===2?N(16,-14,oe,0):N(ee,0,oe,0),N(ee,0,j,0),N(he,ie,0,Math.PI/2),N(he,ke,0,Math.PI/2);let q=l;for(let V=ie;V<=ke;V+=2.2){let fe=M[q++%5];!(l===0&&Math.abs(V)<4)&&!(l===2&&V>-6)&&y(f,.22,I,.3,fe,V,0,oe+.1),y(f,.22,I,.3,fe,V,0,j-.1)}for(let V=j;V<=oe;V+=2.2){let fe=M[q++%5];y(f,.3,I,.22,fe,ie-.1,0,V),y(f,.3,I,.22,fe,ke+.1,0,V)}l===2&&(y(f,28,1.1,.08,Te,8,0,oe,{cast:!1}),y(f,28,.08,.12,vt,8,1.1,oe))}{let l=De(3);xe.position.y=l,y(xe,ee+.6,.3,he+.6,"#e2e8f0",0,-.3,0);for(let w=0;w<5;w++){let I=(ee+.6)/5,N=ie-.3+I*(w+.5);y(xe,I,.9,.3,M[w],N,0,j-.15),y(xe,I,.9,.3,M[4-w],N,0,oe+.15)}y(xe,.3,.9,he,M[1],ie-.15,0,0),y(xe,.3,.9,he,M[3],ke+.15,0,0);for(let w=-19;w<-3;w+=2.4)for(let I=-10;I<=-3;I+=2.6){let N=y(xe,2,.08,1.4,p("#1e3a8a",{metalness:.4,roughness:.3}),w,.6,I);N.rotation.x=-.3}g(xe,22,10,"#b07b4f",9,.02,5);for(let w=0;w<20;w+=4)B(0,0,0);for(let w=1;w<19;w+=4.5){let I=new Mt;v(I,.12,.16,1.2,"#8b5a2b",0,0,0,6);let N=new He(new Ri(1,0),p("#22c55e",{flatShading:!0}));N.position.y=1.8,N.castShadow=!0,I.add(N),I.position.set(w,0,8),xe.add(I)}v(xe,3.6,3.6,.06,"#334155",15,0,-6,24),g(xe,.8,3.4,"#facc15",15,.08,-6),g(xe,2.4,.8,"#facc15",15,.08,-6),y(xe,6,3,4,"#64748b",0,0,-7);let f=new He(new Nn(22,3.4),new Tn({map:z("PROSPERI",null),transparent:!0})),_=new He(new Nn(8,9),new Tn({map:L,transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.set(-12,.06,6),xe.add(_),f.position.set(-8,2.4,oe+.35),xe.add(f),xe.userData.logo=f,y(xe,22.5,2.6,.2,"#ffffff",-8,.7,oe+.15)}{let l=ye[0];[-4.1,4.1].forEach((_,w)=>y(l,.5,3.8,.5,M[w?4:1],_,0,oe+.3)),y(l,8.7,.6,.5,M[0],0,3.6,oe+.3);let f=new He(new Nn(6,.5),new Tn({map:z("ENTRADA",null),transparent:!0}));f.position.set(0,3.9,oe+.57),l.add(f),g(b,8,4,M[5],0,.035,oe+3)}let C=new Mt;{let l=new He(new yn(1.1,14,10),p("#e3423b"));l.scale.set(1.6,1,1),l.castShadow=!0,C.add(l);let f=new He(new yn(.75,12,8),p("#bfe6ff",{roughness:.1,metalness:.3}));f.position.set(1.05,.15,0),f.scale.set(1,.8,.95),C.add(f),y(C,3.4,.28,.28,"#e3423b",-2.6,.1,0),y(C,.18,1,.7,"#f2d84b",-4.2,.1,0),[-.7,.7].forEach(I=>y(C,2.6,.1,.1,"#334155",0,-1.15,I)),[-.6,.6].forEach(I=>[-.7,.7].forEach(N=>y(C,.08,.5,.08,"#334155",I,-1.1,N)));let _=new Mt;_.position.y=1.25,C.add(_),y(_,7,.06,.3,"#1f2937",0,0,0),y(_,.3,.06,7,"#1f2937",0,0,0),v(C,.08,.08,.35,"#1f2937",0,.95,0,6),C.userData.rot=_;let w=new Mt;w.position.set(-4.2,.3,.38),C.add(w),y(w,.06,1.4,.12,"#1f2937",0,-.7,0),C.userData.tr=w,[1,-1].forEach(I=>{let N=new He(new Nn(1.15,1.3),new Tn({map:L,transparent:!0,depthWrite:!1}));N.position.set(-.15,.05,I*1.13),N.rotation.y=I>0?0:Math.PI,C.add(N)})}C.rotation.order="YXZ";let S={x:15,z:-6,y0:De(3)+1.25,t:0,phase:"pousado",wait:30};C.position.set(S.x,S.y0,S.z),b.add(C),y(b,ee+2,.3,he+2,"#cbd5e1",0,0,0);let ce=32,ue=62,ae=-11,Ue=11;g(b,ue-ce+4,Ue-ae+4,"#15803d",(ce+ue)/2,.03,0);for(let l=0;l<6;l++)g(b,(ue-ce)/6,Ue-ae,l%2?"#16a34a":"#22a34d",ce+(l+.5)*(ue-ce)/6,.035,0);let Se=(l,f,_,w)=>g(b,l,f,"#f8fafc",_,.04,w);Se(ue-ce,.15,47,ae),Se(ue-ce,.15,47,Ue),Se(.15,Ue-ae,ce,0),Se(.15,Ue-ae,ue,0),Se(.15,Ue-ae,47,0);{let l=new He(new Kr(2.9,3.05,40),p("#f8fafc"));l.rotation.x=-Math.PI/2,l.position.set(47,.045,0),b.add(l)}[ce,ue].forEach((l,f)=>{let _=f?1:-1;y(b,.12,2,.12,"#f8fafc",l+_*.8,0,-2.5),y(b,.12,2,.12,"#f8fafc",l+_*.8,0,2.5),y(b,.12,.12,5.1,"#f8fafc",l+_*.8,2,0),Se(.15,9,l-_*4,0)});for(let l=ce-2;l<=ue+2;l+=3)y(b,.08,4,.08,"#334155",l,0,ae-2),y(b,.08,4,.08,"#334155",l,0,Ue+2);y(b,ue-ce+4,4,.03,new Kt({color:"#334155",transparent:!0,opacity:.18}),47,0,ae-2,{cast:!1}),y(b,ue-ce+4,4,.03,new Kt({color:"#334155",transparent:!0,opacity:.18}),47,0,Ue+2,{cast:!1});let Ne=[];for(let l=0;l<2;l++){let f=Ue+3.6+l*1.4,_=l*.5;y(b,18,_+.05,1.2,"#cbd5e1",47,0,f+.2);let w=y(b,18,.12,.5,M[l+1],47,_+.33,f);for(let I=39;I<=55;I+=1.6){let N={id:We.length,f:0,o:!0,x:I,z:f+.05,ry:Math.PI,room:"arquibancada",who:null,h:_};We.push(N),Ne.push(N)}w.userData.seat=Ne[Ne.length-3],R.push(w)}let Ze=46,me=34;g(b,30,16,"#2563eb",Ze,.03,me),g(b,23.8,11,"#1d4ed8",Ze,.035,me),[[23.8,.1,0,-5.5],[23.8,.1,0,5.5],[23.8,.1,0,-4.1],[23.8,.1,0,4.1],[.1,11,-11.9,0],[.1,11,11.9,0],[.1,8.2,-6.4,0],[.1,8.2,6.4,0],[12.8,.1,0,0]].forEach(([l,f,_,w])=>g(b,l,f,"#f8fafc",Ze+_,.04,me+w)),y(b,.08,1,11.8,p("#f8fafc",{transparent:!0,opacity:.6}),Ze,0,me,{cast:!1});let _e=-58,Pe=-6;g(b,52,62,"#86d16a",_e,.02,Pe);let Je=new He(new $i(7,28),p("#38bdf8",{roughness:.15,metalness:.1}));Je.rotation.x=-Math.PI/2,Je.position.set(_e-8,.05,Pe-14),b.add(Je),g(b,18,14,"#fde68a",_e+10,.04,Pe+16),y(b,.1,2.4,.1,"#f8fafc",_e+6,0,Pe+16),y(b,.1,2.4,.1,"#f8fafc",_e+14,0,Pe+16),y(b,8,.05,.02,"#f8fafc",_e+10,2.2,Pe+16),y(b,3,2.4,3,"#f43f5e",_e+8,0,Pe-2);let Fe=y(b,1,.1,4,"#facc15",_e+8,1.2,Pe+1.6);Fe.rotation.x=.55,y(b,.15,2.6,.15,"#0ea5e9",_e-4,0,Pe-1),y(b,.15,2.6,.15,"#0ea5e9",_e+1,0,Pe-1),y(b,5.2,.15,.15,"#0ea5e9",_e-1.5,2.6,Pe-1);let ut=[];[-3,0].forEach(l=>{let f=new Mt;f.position.set(_e+l+.5,2.6,Pe-1),y(f,.02,1.9,.02,"#94a3b8",-.25,-1.9,0),y(f,.02,1.9,.02,"#94a3b8",.25,-1.9,0),y(f,.6,.06,.3,"#f43f5e",0,-1.95,0),b.add(f),ut.push(f)});for(let l=0;l<26;l++){let f=l*2.4,_=14+l*37%10;B(_e+Math.cos(f)*_*1.3,Pe+Math.sin(f)*_*1.5,.9+l%3*.2)}let tt=[];[[_e-14,Pe+4],[_e+2,Pe-14],[_e-2,Pe+12],[_e+14,Pe-6]].forEach(([l,f],_)=>{y(b,2,.45,.6,"#92400e",l,0,f),tt.push({x:l,z:f+.6,ry:Math.PI})}),g(b,3,40,"#e7e5e4",_e+4,.035,Pe),g(b,30,3,"#e7e5e4",_e,.035,Pe+6);let St=new ps(.22,.38,4,8),W=new ps(.07,.45,3,6),Ce=new ps(.09,.62,3,6),re=new Jt(.26,.26,.36,6),de=new yn(.2,12,10),Ie=new yn(.055,8,6),Le=new yn(.028,6,5),yt=[],Y=null,dt=["#f1c27d","#e0ac69","#c68642","#8d5524","#ffdbac"],Mn=["#ef4444","#f59e0b","#10b981","#3b82f6","#8b5cf6","#ec4899","#f8fafc"];bn=!1;let zt=[],Po={};rn.forEach((l,f)=>l.forEach(_=>Po[_.k]=f));let T=new Mt;T.position.set(0,0,0),T.visible=!1,b.add(T);{let l=new Kt({color:"#dfe5ea",metalness:.55,roughness:.35,flatShading:!0}),f=new Kt({color:"#243447",metalness:.85,roughness:.18,flatShading:!0}),_=new Kt({color:"#f8fafc",metalness:.1,roughness:.5}),w=new Kt({color:"#e3423b",roughness:.6}),I=new Kt({color:"#38bdf8",metalness:.3,roughness:.15,transparent:!0,opacity:.85}),N=(It,Lt,pn,mi,qn)=>{let qt=new He(It,Lt);return qt.position.set(pn,mi,qn),qt.castShadow=!0,qt.receiveShadow=!0,T.add(qt),qt};N(new Jt(21,21,.06,48),p("#e7e5e4"),0,.03,0),N(new Jt(3.2,9,8,10),l,0,4.5,0),N(new Jt(19,3.2,9,14),f,0,12.5,0),N(new Jt(19.6,19.6,.9,48),_,0,17.4,0),N(new Jt(18,18,.35,48),_,0,17.9,0);let q=N(new hr(19.6,.28,8,64),_,0,17.85,0);q.rotation.x=Math.PI/2;let V=[[24,.5,22],[22,1.2,10],[14,2.6,2],[6,4.4,-3],[1,6.6,-1],[-2,8.4,3]].map(It=>new D(...It)),fe=new Zr(V,!1,"catmullrom",.5),U=60,le=1.6,be=[],Ee=[],ve=[],Xe=[];for(let It=0;It<=U;It++){let Lt=It/U,pn=fe.getPoint(Lt),mi=fe.getTangent(Lt),qn=new D(-mi.z,0,mi.x).normalize().multiplyScalar(le);if(be.push(pn.x-qn.x,pn.y,pn.z-qn.z,pn.x+qn.x,pn.y,pn.z+qn.z),ve.push(pn.clone().sub(qn)),Xe.push(pn.clone().add(qn)),It<U){let qt=It*2;Ee.push(qt,qt+1,qt+2,qt+1,qt+3,qt+2)}}let qe=new on;qe.setAttribute("position",new _t(be,3)),qe.setIndex(Ee),qe.computeVertexNormals();let Nt=new He(qe,new Kt({color:"#e3423b",roughness:.6,side:Sn}));Nt.receiveShadow=!0,T.add(Nt);for(let It of[ve,Xe]){let Lt=[],pn=[];It.forEach((qt,Ju)=>{if(Lt.push(qt.x,qt.y,qt.z,qt.x,qt.y+.9,qt.z),Ju<It.length-1){let Os=Ju*2;pn.push(Os,Os+1,Os+2,Os+1,Os+3,Os+2)}});let mi=new on;mi.setAttribute("position",new _t(Lt,3)),mi.setIndex(pn),mi.computeVertexNormals();let qn=new He(mi,new Kt({color:"#f8fafc",roughness:.5,side:Sn}));qn.castShadow=!0,T.add(qn)}for(let It of[[22,0,10],[14,0,2],[6,0,-3]]){let Lt=fe.getPoint(It[0]===22?.25:It[0]===14?.45:.62).y,pn=N(new Jt(.5,.7,Lt,10),_,It[0],Lt/2,It[2])}N(new li(5,3.2,.3),new Kt({color:"#93c5fd",transparent:!0,opacity:.5,metalness:.6,roughness:.1}),-2,10,5.5);let nn=new He(new Nn(14,3.5),new Tn({map:z("KRBC","",{bg:"#ffffff"})}));nn.position.set(0,20.2,0),nn.rotation.x=0,nn.scale.set(.9,.9,.9),T.userData.sg=nn,T.add(nn)}let $=new Mt;$.visible=!1,b.add($);{let l=(q,V={})=>new Kt({color:q,roughness:.9,flatShading:!0,...V}),f=(q,V,fe,U,le)=>{let be=new He(q,V);return be.position.set(fe,U,le),be.castShadow=!0,be.receiveShadow=!0,$.add(be),be},_=new He(new $i(2600,48),new Kt({color:"#1f9fd4",metalness:.25,roughness:.28}));_.rotation.x=-Math.PI/2,_.position.y=-14,$.add(_),f(new Jt(58,84,17,18),l("#8b7d6b"),0,-8.5,0),f(new Jt(60,60,1.2,40),l("#6aa84f",{flatShading:!1}),0,-.6,0);let w=new He(new $i(59,40),new Kt({color:"#7fc35d",roughness:1}));w.rotation.x=-Math.PI/2,w.position.y=.012,w.receiveShadow=!0,w.userData.ground=!0,$.add(w),R.push(w),f(new Jt(46,52,1.4,32),l("#f1deb0",{flatShading:!1}),-96,-13.6,78),f(new Jt(26,30,1.2,24),l("#8b7d6b"),-170,-13.6,-20),f(new Jt(14,22,11,10),l("#6b7a5a"),-170,-8,-20);let I=[[-420,-300,150,95,"#4b7a58"],[-250,-470,200,150,"#3f6b4d"],[60,-520,170,110,"#58846a"],[330,-430,230,160,"#3f6b4d"],[520,-200,170,90,"#6b9179"],[-540,-60,190,120,"#4b7a58"],[480,120,140,70,"#58846a"]];for(let[q,V,fe,U,le]of I)f(new Jr(fe,U,9),l(le),q,U/2-14,V);f(new yn(70,16,10,0,Math.PI*2,0,Math.PI/2),l("#7a8f7d"),420,-14,-330).scale.set(1,1.6,1);for(let q=0;q<14;q++){let V=q*.47+.2,fe=50+q*7%5;if(Math.abs(V%6.283-.9)<.35)continue;let U=Math.cos(V)*fe,le=Math.sin(V)*fe,be=1+q*3%4*.12;f(new Jt(.16*be,.24*be,3.2*be,6),l("#8b5a2b"),U,1.6*be,le);for(let Ee=0;Ee<3;Ee++)f(new yn(1.5*be,6,5),l("#2f7d3f"),U+Math.cos(Ee*2.1)*.9*be,3.4*be,le+Math.sin(Ee*2.1)*.9*be).scale.set(1,.45,1)}}let te={escola:{bg:"#a9dcf7",fog:[180,420]},pessoal:{bg:"#b9e3f7",fog:[320,1300]}},X=new Mt;b.add(X);let ge=[],Ae=[],Be=new He(new yn(.22,10,8),p("#f8fafc"));Be.castShadow=!0,b.add(Be);let Me={x:47,z:0,vx:0,vz:0,last:null},wt=[0,0],Et=[];for(let l=0;l<10;l++){let f=l<5?0:1,_=f?50+l%5%3*4:44-l%5%3*4,w=-7+l%5*3.5,I=Ln({npc:!0,o:!0,f:0,x:_,z:w,speed:3.4,look:{shirt:f?"#f8fafc":"#eab308",pants:f?"#1d4ed8":"#111827",skin:dt[l%5],hair:"#1c1917"}});I.home={x:_,z:w},I.team=f,Et.push(I)}let mt=Ln({npc:!0,o:!0,f:0,x:Ze+9,z:me,speed:4,look:{shirt:"#f8fafc",pants:"#f8fafc",skin:dt[1]}}),ze=Ln({npc:!0,o:!0,f:0,x:Ze-9,z:me,speed:4,look:{shirt:"#ef8b3b",pants:"#1f2937",skin:dt[3],hair:"#1c1917"}}),Dt=!1,ft=[0,0];Gt(mt,"#e3423b"),Gt(ze,"#3a8fd6");let wn=new He(new yn(.09,8,6),p("#d9f99d",{emissive:"#a3e635",emissiveIntensity:.4}));b.add(wn);let xt={t:0,dir:1,z0:me,z1:me},dn=[];for(let l=0;l<7;l++){let f=Ln({npc:!0,o:!0,f:0,x:_e+(Math.random()-.5)*30,z:Pe+(Math.random()-.5)*36,speed:1.1+Math.random()*.6,look:{shirt:Mn[l%7],skin:dt[l%5],pants:l%2?"#1e3a8a":"#374151",hair:["#1c1917","#78350f","#facc15"][l%3]}});l>3&&f.m.g.scale.setScalar(.7),dn.push(f),f.wander=!0}{let l=We.filter(_=>_.scr&&!_.kaio&&!["ia","diretoria"].includes(_.room)),f=0;l.forEach((_,w)=>{if(w%3!==0||f>=22)return;f++;let I=Ln({staff:!0,o:!1,f:_.f,x:_.x,z:_.z,speed:1.4,look:{shirt:Mn[w%7],skin:dt[w%5],pants:["#1f2937","#334155","#1e3a8a"][w%3],hair:["#1c1917","#78350f","#facc15","#a8a29e"][w%4]}});I.seat=_,_.who=I,I.sit=!0,I.state="sit",I.timer=20+Math.random()*90,I.m.g.rotation.y=_.ry,I.home=_})}Y=Ln({isPlayer:!0,nome:"Voc\xEA",o:!1,f:2,x:-14,z:-6,speed:2.6,look:{shirt:"#0f172a",pants:"#334155",skin:"#e0ac7e",hair:"#1c1917"}});{let l=We.find(f=>f.kaio);Y.x=l.x,Y.z=l.z,Y.seat=l,l.who=Y,Y.sit=!0,Y.state="sit",Y.timer=1e9,Y.m.g.rotation.y=l.ry}let Fn=document.getElementById("labels");G.forEach(l=>{let f=document.createElement("div");f.className="room",f.style.pointerEvents="auto",f.style.cursor="pointer",f.onclick=_=>{_.stopPropagation(),Em(l.k)},Fn.appendChild(f),l.el=f});let bt=[["Quadra society",47,3,ae-4],["Quadra de t\xEAnis",Ze,3,me-9],["Parque",_e,4,Pe-24],["Beach play",_e+10,2,Pe+16],["Estacionamento",k,2,K],["Entrada",0,3,18]].map(([l,f,_,w])=>{let I=document.createElement("div");return I.className="room out",I.textContent=l,Fn.appendChild(I),{el:I,pos:new D(f,_,w)}});Y.tag=document.createElement("div"),Y.tag.className="tag me",Y.tag.innerHTML="<i></i>Voc\xEA",Fn.appendChild(Y.tag);let Ht=new D,Xt=-1,en=!1,Ot={on:!1,t:0,p0:new D,p1:new D,t0:new D,t1:new D},Vp=l=>bn?!!(l.isPlayer||l.pess):l.pess?!1:l.o?!0:Xt===l.f,Su=new ka,Eu=new we,Us=null;s.addEventListener("pointerdown",l=>{Us={x:l.clientX,y:l.clientY,t:performance.now()}}),s.addEventListener("pointerup",l=>{if(!Us)return;Math.hypot(l.clientX-Us.x,l.clientY-Us.y)<8&&performance.now()-Us.t<450&&Wp(l),Us=null});let Gp=l=>{for(;l;){if(!l.visible)return!1;l=l.parent}return!0},Io=[],$p=new Kr(.55,.75,32),Xp=new $i(.14,16),jp=document.getElementById("hint"),Au=document.getElementById("sheet"),tn=document.getElementById("sc"),Qe=l=>String(l).replace(/[&<>"']/g,f=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[f]),mc={ok:"var(--ok)",wa:"var(--wa)",la:"var(--la)"},Yp={ok:"no prazo",wa:"chegando",la:"atrasada"};document.getElementById("sx").onclick=Bt,tn.addEventListener("click",l=>{let f=l.target.closest("[data-b]");if(!f)return;let _=i[t].bots.find(I=>I.id===f.dataset.b),w=_.tarefas[+f.dataset.i];w[3]||wm(_,w,f).then(I=>{if(!I)return;f.disabled=!0,f.textContent="Feito",f.closest(".task").querySelector(".d").style.background="var(--cy)";let N=zt.find(q=>q.id===_.id);if(N){N.jump=1;let q=_.tarefas.filter(V=>!V[3]);_.st=q.some(V=>V[1]==="la")?"la":q.some(V=>V[1]==="wa")?"wa":"ok",N.st=_.st,N.tag.className="tag "+{ok:"",wa:"warn",la:"late"}[_.st]}_c()})});let vc=document.getElementById("toast"),Pu,Zp=()=>{let l=i[t].bots.flatMap(I=>I.tarefas),f=l.filter(I=>I[3]).length,_=l.filter(I=>I[1]==="la"),w=_.filter(I=>I[3]).length;return[["Confirmar 3 tarefas hoje",Math.min(f,3),3,50],["Zerar as atrasadas",w,_.length||1,80],["Ronda: conversar com 5 setores",Math.min(Do.size,5),5,50],["Sentar na arquibancada",Y.seat&&Y.seat.room==="arquibancada"?1:0,1,0]]};document.querySelectorAll("#tabs button").forEach(l=>l.onclick=()=>{document.querySelectorAll("#tabs button").forEach(_=>_.classList.toggle("on",_===l));let f=l.dataset.t;if(f==="campus"&&(Bt(),ni(-1)),f==="tarefas"&&Vt&&Cc()){Bt(),zn.abrir();return}f==="tarefas"&&fn(`<h2>Tarefas</h2><div class="sub">${Qe(i[t].nome)} \xB7 toque em Confirmar quando estiver feito</div>`+i[t].bots.map(_=>gc(_).replace(/<div class="n">/g,`<div class="n"><small>${Qe(_.emo+" "+_.nome)}</small>`)).join("")+(Vt?"":'<div class="note">Dados de exemplo.</div>')),f==="missoes"&&fn('<h2>Miss\xF5es do dia</h2><div class="sub">Recompensa s\xF3 com trabalho confirmado</div>'+Zp().map(_=>`<div class="task"><div class="n">${Qe(_[0])}<small>${_[1]}/${_[2]} \xB7 +${_[3]} XP</small><div class="prog"><i style="width:${Math.round(_[1]/_[2]*100)}%"></i></div></div></div>`).join("")),f==="bots"&&(fn(`<h2>Equipe</h2><div class="sub">${Qe(i[t].nome)}</div>`+zt.map(_=>`<div class="bot" data-id="${_.id}"><div class="av" style="background:${_.cor}33">${Qe(_.emo)}</div><div class="n" style="flex:1"><b>${Qe(_.nome)}</b><small style="display:block;color:var(--mut)">${Qe(_.papel)}</small></div><span class="d" style="width:10px;height:10px;border-radius:50%;background:${mc[_.st]}"></span></div>`).join("")),tn.querySelectorAll(".bot").forEach(_=>_.onclick=()=>Ui(zt.find(w=>w.id===_.dataset.id))),Vt?(tn.insertAdjacentHTML("beforeend",'<div class="row"><button class="btn" id="addA">Adicionar \xE0 equipe</button></div>'),document.getElementById("addA").onclick=Sm):gm())}),document.querySelectorAll("#floors button").forEach(l=>l.onclick=()=>ni(+l.dataset.f)),document.querySelectorAll("#offices button[data-o]").forEach(l=>l.onclick=()=>{l.dataset.o!==t&&(t=l.dataset.o,document.querySelectorAll("#offices button").forEach(f=>f.classList.toggle("on",f===l)),Bt(),Ke())});let Jp=new Oa,Lo=0,em=()=>zt.find(l=>l.tennis);addEventListener("resize",Lu),Lu();let yc=(()=>{let l=new Date().getHours();return l>=18||l<6})();yc&&(c.background.set("#0b1630"),c.fog.color.set("#0b1630"),d.intensity=.5,d.color.set("#9db4ff"),c.children.find(l=>l.isHemisphereLight).intensity=.45,ye.forEach((l,f)=>{let _=new Ua("#ffe7b0",40,40);_.position.set(0,3.4,0),l.add(_)}),Te.color.set("#ffd58a"),Te.opacity=.3,Te.emissive=new lt("#ffb347"),Te.emissiveIntensity=.35);let Du=[[],[],[]];for(let l=0;l<3;l++){let f=Du[l];for(let _ of je[l]){let w=_.s<0?-1.5:1.5;_.open||f.push([_.x0,w,_.cx-.9,w],[_.cx+.9,w,_.x1,w]),_.x0>ie+.1&&!(l===0&&_.k==="lobby")&&f.push([_.x0,_.zA,_.x0,_.zB])}f.push([ie,j,ke,j],[ie,j,ie,oe],[ke,j,ke,oe]),l===0?f.push([ie,oe,-4,oe],[4,oe,ke,oe],[-4,1.55,-1.2,1.55],[1.2,1.55,4,1.55]):f.push([ie,oe,ke,oe]),f.push([-3,j,-3,-1.5],[3,j,3,-1.5],[-3,-1.5,3,-1.5])}let sm=(l,f)=>l>ie&&l<ke&&f>j&&f<oe,Bn={x:0,y:0,on:!1},Ki=document.getElementById("joy"),Nu=Ki.querySelector("i"),xc=document.getElementById("joyT");xc.onclick=()=>{let l=document.getElementById("joy").style.display==="none";ku(l),l||(Bn.on=!1,Bn.x=Bn.y=0)};let Fu="1";try{Fu=localStorage.getItem("campus.joy")||"1"}catch{}ku(Fu!=="0"),Ki.addEventListener("pointerdown",l=>{Bn.on=!0,Ki.setPointerCapture(l.pointerId),Ou(l),Tr(),en||Ar()}),Ki.addEventListener("pointermove",l=>{Bn.on&&Ou(l)});let Bu=()=>{Bn.on=!1,Bn.x=Bn.y=0,Nu.style.transform=""};Ki.addEventListener("pointerup",Bu),Ki.addEventListener("pointercancel",Bu);let ii={};addEventListener("keydown",l=>{ii[l.key.toLowerCase()]=!0}),addEventListener("keyup",l=>{ii[l.key.toLowerCase()]=!1});let bc=new D;document.getElementById("fol").onclick=()=>{en?(en=!1,document.getElementById("fol").classList.remove("on")):Ar()};let Mc=document.getElementById("act"),wc=null,om=0,Do=new Set,zu=!1,Sc=(l,f,_,w)=>Math.hypot(l.x-f,l.z-_)<w;Mc.onclick=()=>{wc&&wc.fn(),Hu()};let fm={la:["T\xF4 atrasado nisso, me d\xE1 uma for\xE7a?","Isso aqui venceu, preciso da sua decis\xE3o."],wa:["T\xE1 chegando o prazo, j\xE1 t\xF4 em cima.","Faltam poucos dias, vou fechar."],ok:["Tudo em dia por aqui!","Sem pend\xEAncia, chefe."]},pm=Ui;Ui=function(l,f){if(pm(l),Vt&&!l.pessoa&&Tm(l),f&&!Vt){let _=fm[l.st];tn.querySelector(".sub").insertAdjacentHTML("afterend",`<div class="say">\u201C${Qe(_[Math.floor(Math.random()*_.length)])}\u201D</div>`)}};let si=[],Gu=()=>"jarvis.campus.pessoas."+t,Uo=()=>{try{return JSON.parse(localStorage.getItem(Gu())||"[]")}catch{return[]}},Tc=l=>{try{localStorage.setItem(Gu(),JSON.stringify(l))}catch{}},mm=()=>[...new Set(We.filter(l=>l.scr&&!l.kaio).map(l=>l.room))],Wu="https://qydpjcudcnirhybwlnhs.supabase.co",$u="sb_publishable_41C_vG_CaaYvwiNhyGb88A_yQgSwqC1",Pt=null,Vt=!1,Xu=null,Rc=[];try{Pt=Dp(Wu,$u,{auth:{persistSession:!0,storageKey:"jarvis.sb",autoRefreshToken:!0}})}catch{Pt=null}let zn=null,Cr=document.getElementById("mode"),vm={atrasado:"la",chegando:"wa",no_prazo:"ok"},ym={gestao:"coord",comercial:"marketing",dinheiro:"financeiro",manutencao:"operacoes",central:"ia",pessoal:"coord","smash-point":"tenis"},Oo=l=>{let f=0;for(let _ of String(l))f=f*31+_.charCodeAt(0)|0;return Math.abs(f)};async function qu(){let[l,f,_,w,I,N,q]=await Promise.all([Pt.from("escritorios").select("id,nome,emoji,cor,tipo,ordem").order("ordem"),Pt.from("bots").select("id,nome,emoji,sala,tipo,cor,missao,modelo_slug,escritorio_id,area_id,visual").eq("ativo",!0),Pt.from("itens_situacao").select("id,bot_id,titulo,prazo,xp,situacao,status,escritorio_id").eq("ativo",!0).in("situacao",["atrasado","chegando","no_prazo"]),Pt.from("respostas").select("item_id,resposta,extra,criado_em").order("criado_em",{ascending:!1}).limit(600),Pt.from("xp_eventos").select("pontos"),Pt.from("agente_modelos").select("slug,nome,emoji,divisao").order("nome"),Pt.from("pendencia_marcas").select("item_id")]);for(let U of[l,f,_,I])if(U.error)throw U.error;let V=new Set((q&&q.data||[]).map(U=>U.item_id));_.data=_.data.filter(U=>!V.has(U.id)),Rc=N.data||[];let fe={};(w&&w.data||[]).forEach(U=>{fe[U.item_id]||(fe[U.item_id]=U.resposta==="texto"||!U.resposta?U.extra||"":U.resposta)});for(let U of Object.keys(i))delete i[U];for(let U of l.data){let le=/pessoal/i.test(U.nome)||U.tipo==="pessoal"?"pessoal":"escola";e[U.id]=e[le];let be={},Ee=[];for(let ve of f.data.filter(Xe=>Xe.escritorio_id===U.id)){let Xe=ve.sala||ym[ve.area_id]||"foco",qe=ve.nome+"|"+Xe,Nt=_.data.filter(Lt=>Lt.bot_id===ve.id&&Lt.status!=="fechado").map(Lt=>[Lt.titulo||"Sem t\xEDtulo",vm[Lt.situacao]||"ok",Lt.xp||10,!1,Lt.id,Lt.prazo,Lt.status==="respondido"?String(fe[Lt.id]||"respondida").slice(0,60):""]);if(be[qe]){be[qe].tarefas.push(...Nt),be[qe].ids.push(ve.id);continue}let nn=Rc.find(Lt=>Lt.slug===ve.modelo_slug),It={id:ve.id,ids:[ve.id],nome:ve.nome,emo:ve.emoji||(ve.tipo==="pessoa"?"\u{1F464}":"\u{1F916}"),cor:ve.cor||M[Oo(ve.id)%6],sala:Xe,tipo:ve.tipo||"bot",papel:ve.missao||(nn?nn.nome:ve.tipo==="pessoa"?"Equipe":"Agente"),tarefas:Nt,criado:ve.id.startsWith("app-"),visual:ve.visual||{}};be[qe]=It,Ee.push(It)}Ee.forEach(ve=>{ve.tarefas.sort((Xe,qe)=>({la:0,wa:1,ok:2})[Xe[1]]-{la:0,wa:1,ok:2}[qe[1]]),ve.st=ve.tarefas.some(Xe=>Xe[1]==="la")?"la":ve.tarefas.some(Xe=>Xe[1]==="wa")?"wa":"ok"}),i[U.id]={nome:U.nome,placa:le==="pessoal"?"KRBC":(le==="escola"&&!/^escola/i.test(U.nome)?"ESCOLA ":"")+U.nome.toUpperCase(),kind:le,bots:Ee}}try{ge=(await Pt.from("campus_estruturas").select("*").order("criado_em")).data||[]}catch{ge=[]}n=(I.data||[]).reduce((U,le)=>U+(le.pontos||0),0),i[t]||(t=Object.keys(i).find(U=>i[U].kind==="escola")||Object.keys(i)[0])}async function Pr(){try{await Pc(qu(),9e3),Vt=!0,ju(),Ke(),Ns(),Cr.style.display="none",Cc()?.atualizar();let l=document.getElementById("mdTop");l&&(l.hidden=!1,l.onclick=w=>{w.stopPropagation(),Bt(),zn.abrir()});let f=document.getElementById("rel");f&&(f.style.cursor="pointer",f.onclick=()=>{Bt(),zn.abrir()});let _=document.querySelector("#tabs [data-t=tarefas]");_&&!_.dataset.md&&(_.dataset.md=1,_.lastChild.textContent="Meu dia",_.insertAdjacentHTML("beforeend",' <b id="mdN" style="font-size:10px"></b>'))}catch{Vt=!1,No("N\xE3o consegui ler o banco agora. Mostrando exemplo.",{t:"Tentar de novo",fn:Pr})}}async function bm(){if(!Pt){No("Modo demonstra\xE7\xE3o");return}let l=null;try{l=(await Pc(Pt.auth.getSession(),4e3)).data.session}catch{l=null}if(l)return Xu=l,Pr();try{let f=await Pc(fetch(Wu+"/auth/v1/health",{headers:{apikey:$u}}),4e3);if(!f.ok&&f.status!==401)throw 0;No("Modo demonstra\xE7\xE3o",{t:"Entrar",fn:Mm})}catch{No("Modo demonstra\xE7\xE3o \xB7 os dados reais abrem no app do Jarvis")}}async function wm(l,f,_){if(!Vt||!f[4])return f[3]=!0,Cu(f[2]),!0;_.disabled=!0,_.textContent="Salvando\u2026";let w=await Pt.rpc("campus_confirmar_item",{p_item:f[4],p_obs:"confirmado no campus"});if(w.error)return _.disabled=!1,_.textContent="Confirmar",Ct("N\xE3o salvou"),!1;f[3]=!0;let I=Math.floor(n/100)+1,N=Math.max(0,(w.data.xp_total||n)-n);n=w.data.xp_total??n,Ns();let q=Math.floor(n/100)+1;return Ct(q>I?"N\xEDvel "+q+"!":N?"+"+N+" XP":"Confirmado"),!0}let Ic=null,Lc=null;async function Tm(l){clearInterval(Lc);let f=tn.querySelector(".say")||tn.querySelector(".sub"),_=l.tipo==="pessoa";f.insertAdjacentHTML("afterend",`<div class="sub" style="margin:6px 0 6px">${_?"Recados para "+Qe(l.nome)+" \xB7 ela l\xEA quando entrar no Jarvis":"Conversa com "+Qe(l.nome)}</div><div id="lc" class="lc"></div>
   <form id="lcf" class="lcf" style="margin-bottom:14px"><label style="flex:1;display:flex"><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Mensagem</span><input id="lci" maxlength="4000" autocomplete="off" placeholder="${_?"Deixe um recado para ":"Escreva para "}${Qe(l.nome)}"></label><button class="btn" type="submit">Enviar</button></form>`);let w=document.getElementById("lc"),I=async()=>{if(!document.getElementById("lc")){clearInterval(Lc);return}let N=document.getElementById("lc"),q=await Pt.from("conversa_mensagens").select("autor,texto,status,criado_em").is("sala",null).in("bot_id",l.ids||[l.id]).order("criado_em",{ascending:!1}).limit(6);if(q.error)return;let V=q.data.reverse().filter(le=>!(_&&le.autor==="bot")),fe=V[V.length-1],U=!_&&fe&&fe.autor==="kaio"&&["pendente","lendo"].includes(fe.status);w.innerHTML=V.map(le=>`<div class="lb ${le.autor==="kaio"?"me":""}">${Qe(le.texto)}</div>`).join("")+(U?`<div class="lb w">${fe.status==="lendo"?Qe(l.nome)+" est\xE1 lendo\u2026":Date.now()-new Date(fe.criado_em)>18e4?"Entregue. Ainda sem resposta: o OpenBot responde quando o computador est\xE1 ligado.":"Entregue. Aguardando "+Qe(l.nome)+"\u2026"}</div>`:"")||(_?'<div class="note">Nenhum recado ainda.</div>':'<div class="note">Mande a primeira mensagem.</div>')};await I(),w.scrollTop=w.scrollHeight,Lc=setInterval(()=>I().then(()=>{w.scrollTop=w.scrollHeight}),4e3),document.getElementById("lcf").onsubmit=async N=>{N.preventDefault();let q=document.getElementById("lci"),V=q.value.trim();if(!V)return;q.value="";let fe=(await Pt.auth.getUser()).data.user;if((await Pt.from("conversa_mensagens").insert({user_id:fe.id,bot_id:l.id,autor:"kaio",texto:V})).error){Ct("N\xE3o enviou"),q.value=V;return}I()}}async function Am(l){if(!Vt)return;if((await Pt.from("bots").update({ativo:!1}).in("id",l.ids||[l.id])).error){Ct("N\xE3o removeu");return}Bt(),Ct(l.nome+" saiu da equipe"),Pr()}Ke(),Ns(),setTimeout(Tr,7e3),bm(),/\/campus\//.test(location.pathname)&&(document.getElementById("sair").hidden=!1);let Rm=p("#38bdf8",{emissive:"#0ea5e9",emissiveIntensity:.9}),Cm=p("#1f2937");Yu();let Zu=document.getElementById("load");Zu.style.opacity=0,setTimeout(()=>Zu.remove(),700)}var bn;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
