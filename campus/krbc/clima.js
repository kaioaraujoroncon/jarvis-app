// KRBC · clima: chuva em partículas, piso molhado com reflexo de verdade e névoa volumétrica.
// Três níveis: 2 (computador), 1 (celular) e 0 (modo leve, sem passadas extras). O nível cai sozinho se a tela engasgar.
import * as THREE from 'three';
import { SALAS, QUADRA, HELIPONTO } from './planta.js';

const V3 = THREE.Vector3, PLANO = .1;
const RUIDO = `float hx(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);} float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hx(i),hx(i+vec2(1,0)),f.x),mix(hx(i+vec2(0,1)),hx(i+vec2(1,1)),f.x),f.y);}`;

export function criarClima({ renderer, scene, camera, controls, sun, hemi, ceu, mar, mats, noite, mobile, grupo, toast }) {
  const vazio = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); vazio.needsUpdate = true;
  const U = { uMolh: { value: 0 }, uPing: { value: 0 }, uT: { value: 0 }, uRefl: { value: vazio }, uTemR: { value: 0 }, uTM: { value: new THREE.Matrix4() } };

  /* ---- piso molhado: escurece, fica liso, faz poças e reflete o prédio ---- */
  function molha(m, espelha, agua) {
    m.onBeforeCompile = s => {
      Object.assign(s.uniforms, U);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMW; varying float vMN; varying vec4 vMR; uniform mat4 uTM;').replace('#include <fog_vertex>', '#include <fog_vertex>\nvec4 mw_ = modelMatrix * vec4(transformed,1.); vMW = mw_.xyz; vMN = normalize(mat3(modelMatrix) * objectNormal).y; vMR = uTM * mw_;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vMW; varying float vMN; varying vec4 vMR; uniform float uMolh,uPing,uT,uTemR; uniform sampler2D uRefl; float molh_=0.,poca_=0.; vec2 onda_=vec2(0.);\n${RUIDO}
vec2 pingo(vec2 p){ vec2 r=vec2(0.); for(int k=0;k<2;k++){ vec2 q=p*(k==0?1.3:2.1)+float(k)*7.3, i=floor(q), f=fract(q)-.5; float h=hx(i), t=fract(uT*1.15+h*7.), n=floor(uT*1.15+h*7.); vec2 c=vec2(hx(i+n),hx(i+n+3.1))*.5-.25; vec2 d=f-c; float l=length(d), e=(l-t*.42); r+=normalize(d+1e-4)*sin(e*48.)*exp(-abs(e)*26.)*(1.-t); } return r; }`)
        .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
if(uMolh>.001){ molh_=uMolh*smoothstep(.75,.97,vMN)*(1.-step(.19,vMW.y))*step(-1.,vMW.y); float z_=rn(vMW.xz*.16)*.65+rn(vMW.xz*.47+9.)*.35; poca_=${agua ? 'molh_' : 'smoothstep(.47,.6,z_)*molh_*' + espelha.toFixed(2)}; diffuseColor.rgb*=mix(1.,.5,molh_)*mix(1.,.72,poca_); roughnessFactor=mix(roughnessFactor,mix(.32,.05,poca_),molh_); }`)
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if(molh_>.001){ float df_=length(vViewPosition); onda_=pingo(vMW.xz)*uPing*(1.-smoothstep(25.,60.,df_))*(.35+.65*poca_); normal=normalize(mix(normal,normalize((viewMatrix*vec4(onda_.x*.28,1.,onda_.y*.28,0.)).xyz),max(poca_,.35*molh_))); }`)
        .replace('#include <opaque_fragment>', `if(molh_>.001&&uTemR>.5){ vec2 ru_=vMR.xy/vMR.w+onda_*.018; float bl_=mix(.011,.0012,poca_); vec3 rf_=texture2D(uRefl,ru_).rgb*.28+texture2D(uRefl,ru_+vec2(0.,bl_)).rgb*.18+texture2D(uRefl,ru_-vec2(0.,bl_)).rgb*.18+texture2D(uRefl,ru_+vec2(0.,bl_*2.2)).rgb*.18+texture2D(uRefl,ru_-vec2(0.,bl_*2.2)).rgb*.18; float fr_=pow(1.-clamp(dot(normalize(vViewPosition),normal),0.,1.),3.); outgoingLight=mix(outgoingLight,rf_,clamp(molh_*(mix(.16,.42,poca_)+fr_*.55)*${espelha.toFixed(2)},0.,.92)); }
#include <opaque_fragment>`);
    }; m.customProgramCacheKey = () => 'krbc-molhado' + espelha + agua; m.needsUpdate = true;
  }
  for (const [k, e, a] of [['pedra', 1], ['asfalto', 1], ['grama', .22], ['tinta', .8], ['branco', .8], ['aguaEscura', 1, true]]) molha(mats[k], e, !!a);
  const secoGrama = mats.grama.color.clone();

  /* ---- reflexo: a cena vista de baixo do piso, em baixa resolução, só com o que importa (camada 2) ---- */
  let rtR = null, rtP = null; const vR = new THREE.PerspectiveCamera(), pl = new THREE.Plane(), cp = new THREE.Vector4(), q4 = new THREE.Vector4(), n = new V3(0, 1, 0), pp = new V3(0, PLANO, 0), rm = new THREE.Matrix4(), cw = new V3(), look = new V3(), tg = new V3(), vw = new V3(), tam = new THREE.Vector2(); vR.layers.set(2);
  function semSombra(f) { const a = renderer.shadowMap.needsUpdate, t = renderer.getRenderTarget(); renderer.shadowMap.needsUpdate = false; f(); renderer.setRenderTarget(t); renderer.shadowMap.needsUpdate = a; }
  function reflexo() {
    renderer.getDrawingBufferSize(tam); const e = nivel > 1 ? .5 : .34, w = Math.max(64, Math.round(tam.x * e)), h = Math.max(64, Math.round(tam.y * e)); if (!rtR) rtR = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType }); else if (rtR.width !== w || rtR.height !== h) rtR.setSize(w, h);
    cw.setFromMatrixPosition(camera.matrixWorld); rm.extractRotation(camera.matrixWorld); vw.subVectors(pp, cw); if (vw.dot(n) > 0) return false; vw.reflect(n).negate().add(pp); look.set(0, 0, -1).applyMatrix4(rm).add(cw); tg.subVectors(pp, look).reflect(n).negate().add(pp); vR.position.copy(vw); vR.up.set(0, 1, 0).applyMatrix4(rm).reflect(n); vR.lookAt(tg); vR.far = camera.far; vR.updateMatrixWorld(); vR.projectionMatrix.copy(camera.projectionMatrix);
    U.uTM.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(vR.projectionMatrix).multiply(vR.matrixWorldInverse);
    pl.setFromNormalAndCoplanarPoint(n, pp).applyMatrix4(vR.matrixWorldInverse); cp.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const p = vR.projectionMatrix.elements; q4.set((Math.sign(cp.x) + p[8]) / p[0], (Math.sign(cp.y) + p[9]) / p[5], -1, (1 + p[10]) / p[14]); cp.multiplyScalar(2 / cp.dot(q4)); p[2] = cp.x; p[6] = cp.y; p[10] = cp.z + 1 - .003; p[14] = cp.w; vR.projectionMatrixInverse.copy(vR.projectionMatrix).invert();
    U.uRefl.value = vazio; semSombra(() => { renderer.setRenderTarget(rtR); renderer.clear(); renderer.render(scene, vR); }); U.uRefl.value = rtR.texture; return true;
  }

  /* ---- névoa volumétrica: anda pelo raio da câmera somando densidade, luz do sol com sombra e brilho das luzes ---- */
  const cP = new THREE.PerspectiveCamera(), matP = new THREE.MeshBasicMaterial({ colorWrite: false }); cP.layers.set(0);
  function profundidade() { renderer.getDrawingBufferSize(tam); const e = nivel > 1 ? .5 : .4, w = Math.round(tam.x * e), h = Math.round(tam.y * e); if (!rtP) { rtP = new THREE.WebGLRenderTarget(w, h); rtP.depthTexture = new THREE.DepthTexture(w, h, THREE.UnsignedIntType); } else if (rtP.width !== w || rtP.height !== h) rtP.setSize(w, h); cP.copy(camera, false); cP.layers.set(0); cP.updateMatrixWorld(); scene.overrideMaterial = matP; const b = scene.background; scene.background = null; semSombra(() => { renderer.setRenderTarget(rtP); renderer.clear(); renderer.render(scene, cP); }); scene.background = b; scene.overrideMaterial = null; }
  const luzes = [...Object.values(SALAS).map(s => { const p = s.g.eixo(.25); return [p[0], 5, p[1], s.cor, 1]; }), [QUADRA.c[0], 5, QUADRA.c[1], '#fff3d6', 1.5], [HELIPONTO[0], 3, HELIPONTO[1], '#5aa0ff', .8], [0, 6, 23, '#ffdca0', 1.6]].slice(0, 9);
  const F = { uP: { value: null }, uInv: { value: new THREE.Matrix4() }, uVP: { value: new THREE.Matrix4() }, uCam: { value: new V3() }, uT: U.uT, uD: { value: 0 }, uCor: { value: new THREE.Color(noite ? '#2f4676' : '#c9d6e4') }, uSol: { value: new THREE.Color(noite ? '#8fa6e8' : '#fff0d4') }, uDir: { value: sun.position.clone().normalize() }, uSm: { value: vazio }, uSM: { value: new THREE.Matrix4() }, uL: { value: luzes.map(l => new THREE.Vector4(l[0], l[1], l[2], l[4])) }, uC: { value: luzes.map(l => new THREE.Color(l[3])) }, uNoite: { value: noite ? 1 : .25 } };
  const nevoa = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)), new THREE.ShaderMaterial({ uniforms: F, defines: { N: 28, SOMBRA: 1 }, transparent: true, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 u; void main(){u=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: `#include <common>
#include <packing>
varying vec2 u; uniform sampler2D uP,uSm; uniform mat4 uInv,uSM; uniform vec3 uCam,uCor,uSol,uDir; uniform float uT,uD,uNoite; uniform vec4 uL[9]; uniform vec3 uC[9]; ${RUIDO}
float dens(vec3 p){ float r=length(p.xz), b=mix(0.,-13.,smoothstep(88.,120.,r)), y=max(p.y-b,0.); float n=rn(p.xz*.045+vec2(uT*.09,uT*.05)+p.y*.06)*.65+rn(p.xz*.13-vec2(uT*.13,0.)+p.y*.17)*.35; return smoothstep(.22,.8,n)*exp(-y*.2)*(1.+smoothstep(88.,120.,r)*.8)+.14*exp(-y*.06); }
void main(){ float z=texture2D(uP,u).r; vec4 w=uInv*vec4(u*2.-1.,z*2.-1.,1.); vec3 f=w.xyz/w.w-uCam; float L=min(length(f),520.); vec3 d=normalize(f); float a=0.,b=L; float y1=30.,y0=-14.; if(abs(d.y)>1e-4){ float t1=(y1-uCam.y)/d.y,t0=(y0-uCam.y)/d.y; a=max(a,min(t0,t1)); b=min(b,max(t0,t1)); } else if(uCam.y>y1) discard; if(b<=a) discard;
 float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))), s=(b-a)/float(N), T=1.; vec3 c=vec3(0.); float cs=dot(d,uDir), fase=.55+1.5*pow(max(cs,0.),6.);
 for(int i=0;i<N;i++){ vec3 p=uCam+d*(a+s*(float(i)+j)); float q=dens(p)*uD; if(q<1e-5) continue; float sb=1.;
#if SOMBRA
  vec4 h=uSM*vec4(p,1.); vec3 g=h.xyz/h.w; if(g.x>0.&&g.x<1.&&g.y>0.&&g.y<1.) sb=step(g.z-.002,unpackRGBAToDepth(texture2D(uSm,g.xy)));
#endif
  float e=exp(-q*s); c+=T*(1.-e)*(uCor+uSol*fase*mix(.12,.62,sb)); T*=e; if(T<.02) break; }
 vec3 br=vec3(0.); for(int i=0;i<9;i++){ vec3 o=uL[i].xyz-uCam; float m=dot(o,d), hh=sqrt(max(dot(o,o)-m*m,0.)+4.); br+=uC[i]*uL[i].w*(atan((L-m)/hh)-atan(-m/hh))/hh; } float al=1.-T; vec3 g=br*uNoite*uD*4.5; float gm=max(g.r,max(g.g,g.b)); float A=clamp(al+gm*(1.-al),0.,1.); gl_FragColor=vec4((c+g)/max(A,.001),A*smoothstep(0.,.004,uD));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
}` })); nevoa.frustumCulled = false; nevoa.renderOrder = 50; nevoa.layers.set(1); nevoa.visible = false; nevoa.raycast = () => {}; grupo.add(nevoa);

  /* ---- chuva: riscos e respingos, tudo calculado na placa de vídeo ---- */
  const sala = { uA: { value: new V3(1e4, 0, 0) }, uB: { value: new V3(1e4, 0, 1) }, uR: { value: 0 } }, FORA = `uniform vec3 uA,uB; uniform float uR; float fora(vec3 p){ vec2 a=p.xz-uA.xz,b=uB.xz-uA.xz; float h=clamp(dot(a,b)/dot(b,b),0.,1.); return step(uR*(1.-.7*pow(h,1.55))+.3,length(a-b*h)); }`;
  function inst(n, quad) { const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(quad, 3)); g.setIndex([0, 1, 2, 2, 1, 3]); const o = new Float32Array(n * 3); for (let i = 0; i < o.length; i++) o[i] = Math.random(); g.setAttribute('o', new THREE.InstancedBufferAttribute(o, 3)); g.instanceCount = n; return g; }
  const R = { uT: U.uT, uF: { value: 0 }, uCen: { value: new V3() }, uS: { value: 1 }, uCorR: { value: new THREE.Color(noite ? '#9fb9ea' : '#e6f0f8') }, ...sala };
  const riscos = new THREE.Mesh(inst(mobile ? 3500 : 9000, [-1, 0, 0, 1, 0, 0, -1, 1, 0, 1, 1, 0]), new THREE.ShaderMaterial({ uniforms: R, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: `attribute vec3 o; uniform float uT,uF,uS; uniform vec3 uCen; varying float v; varying vec2 q; ${FORA}
void main(){ vec3 B=vec3(64.,38.,64.)*uS, vel=vec3(-2.6,-25.-o.y*7.,1.2)*uS, p=mod(o*B+vel*uT-uCen,B)-B*.5+uCen; vec3 dr=normalize(vel), vi=normalize(cameraPosition-p), l=normalize(cross(dr,vi)); float vis=step(o.x*.999,uF)*fora(p)*step(0.,p.y); vec3 w=p+l*position.x*max(.017*uS,distance(cameraPosition,p)*.00105)-dr*position.y*(.75+o.z*.7)*uS; q=vec2(position.x,position.y); v=(.3+.4*o.z)*vis*smoothstep(2.,7.,distance(cameraPosition,p)); gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); if(vis<.5) gl_Position=vec4(2.,2.,2.,1.); }`, fragmentShader: 'uniform vec3 uCorR; varying float v; varying vec2 q; void main(){ gl_FragColor=vec4(uCorR,v*(1.-q.x*q.x)*sin(q.y*3.1416)); }' }));
  const resp = new THREE.Mesh(inst(mobile ? 350 : 900, [-1, 0, -1, 1, 0, -1, -1, 0, 1, 1, 0, 1]), new THREE.ShaderMaterial({ uniforms: R, transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: `attribute vec3 o; uniform float uT,uF; uniform vec3 uCen; varying vec2 q; varying float t; ${FORA} float h1(float x){return fract(sin(x)*43758.5453);}
void main(){ float k=uT*2.3+o.y*9.; t=fract(k); float n=floor(k); vec2 c=uCen.xz+(vec2(h1(n+o.x*91.),h1(n*1.7+o.z*57.))-.5)*52.; vec3 p=vec3(c.x,.135,c.y); q=position.xz; float vis=fora(p)*step(.3,uF); gl_Position=projectionMatrix*viewMatrix*vec4(p+position*(.04+t*.2),1.); if(vis<.5) gl_Position=vec4(2.,2.,2.,1.); }`, fragmentShader: 'uniform vec3 uCorR; varying vec2 q; varying float t; void main(){ float l=length(q); float a=smoothstep(.62,.8,l)*(1.-smoothstep(.85,1.,l))+(1.-smoothstep(0.,.3,l))*(1.-t); gl_FragColor=vec4(uCorR,a*(1.-t)*.5); }' }));
  for (const m of [riscos, resp]) { m.frustumCulled = false; m.renderOrder = 40; m.layers.set(1); m.visible = false; m.raycast = () => {}; grupo.add(m); }

  /* ---- estado ---- */
  let nivel = mobile ? 1 : 2, trava = false, alvo = 'sol', ch = 0, nv = 0, quadro = 0, sol = [1, 1], nev = [380, 1500], ligado = false; const corCeu = new THREE.Color(), CH = new THREE.Color(noite ? '#6f7f9c' : '#8fa0b0'), NV = new THREE.Color(noite ? '#9aa8c8' : '#d3dde6'), um = new THREE.Color('#fff'), fog0 = new THREE.Color(), mar0 = new THREE.Color(), base = {}; for (const k of ['torre', 'torreEsc', 'gota']) base[k] = [mats[k].emissiveIntensity, mats[k].envMapIntensity];
  camera.layers.enable(1);
  const camadas = o => o.traverse(m => { if (!m.isMesh && !m.isSprite) return; const l = Array.isArray(m.material) ? m.material : [m.material]; if (l.some(x => x.transparent)) m.layers.set(1); else if (/^(torre|torreEsc|gota|branco|luz|luzSala|claraboia|metal)$/.test(m.name) || m.userData.reflete) m.layers.enable(2); });
  sun.layers.enable(2); hemi.layers.enable(2); if (ceu) ceu.layers.enable(2);
  // mede o tempo real entre quadros e desce um nível quando fica pesado
  let ant = 0, soma = 0, cont = 0; function mede() { const a = performance.now(), d = a - ant; ant = a; if (trava || d > 250 || ch + nv < .5) return; soma += d; if (++cont < 80) return; const m = soma / cont; soma = cont = 0; if (m > 36 && nivel > 0) { nivel--; aplicaNivel(); if (!nivel) toast('Efeitos no modo leve para não travar'); } }
  function aplicaNivel() { nevoa.material.defines.N = nivel > 1 ? 28 : 14; nevoa.material.defines.SOMBRA = nivel > 1 ? 1 : 0; nevoa.material.needsUpdate = true; riscos.geometry.instanceCount = Math.round((mobile ? 3500 : 9000) * (nivel ? 1 : .5)); if (nivel < 1) { U.uTemR.value = 0; U.uRefl.value = vazio; rtR?.dispose(); rtP?.dispose(); rtR = rtP = null; } }
  aplicaNivel();
  return {
    camadas, U, get nivel() { return nivel; }, get alvo() { return alvo; }, get chuva() { return ch; },
    escolhe(k, ja) { alvo = k; if (ja) { ch = k === 'chuva' ? 1 : 0; nv = k === 'nevoa' ? 1 : 0; } }, leve(on) { trava = on; nivel = on ? 0 : mobile ? 1 : 2; aplicaNivel(); }, fixa(n) { trava = true; nivel = n; aplicaNivel(); },
    abre() { ligado = true; sol = [sun.intensity, hemi.intensity]; nev = [scene.fog.near, scene.fog.far]; fog0.copy(scene.fog.color); if (mar) mar0.copy(mar.material.color); },
    fecha() { ligado = false; nevoa.visible = riscos.visible = resp.visible = false; U.uTemR.value = 0; },
    passo(T, dt, salaK, chao) {
      if (!ligado) return; const k = Math.min(1, dt * 1.6); ch += ((alvo === 'chuva' ? 1 : 0) - ch) * k; nv += ((alvo === 'nevoa' ? 1 : 0) - nv) * k; if (ch < .004 && alvo !== 'chuva') ch = 0; if (nv < .004 && alvo !== 'nevoa') nv = 0; mede(); quadro++;
      U.uT.value = T % 600; U.uMolh.value = ch; U.uPing.value = ch; mats.grama.color.copy(secoGrama);
      sun.intensity = sol[0] * (1 - .84 * ch - .42 * nv); hemi.intensity = sol[1] * (1 - .3 * ch - .08 * nv); corCeu.copy(um).lerp(CH, ch).lerp(NV, nv * .8); ceu?.material.color.copy(corCeu); if (mar) mar.material.color.copy(mar0).multiplyScalar(1 - .45 * ch - .15 * nv);
      scene.fog.color.copy(fog0).lerp(CH, ch * .9).lerp(NV, nv * .7); const fr = ch, fn = nivel ? nv * .35 : nv; scene.fog.near = nev[0] * (1 - .8 * Math.max(fr, fn)); scene.fog.far = nev[1] * (1 - (nivel ? .5 : .5) * fr - .72 * fn); if (!nivel && nv) scene.fog.near = nev[0] * (1 - .97 * nv);
      for (const q in base) { mats[q].emissiveIntensity = Math.max(base[q][0], base[q][0] + (noite ? .1 : .5) * (ch + nv * .55)); mats[q].envMapIntensity = base[q][1] * (1 - .42 * ch - .3 * nv); }
      riscos.visible = resp.visible = ch > .02; const D = camera.position.distanceTo(controls.target); if (riscos.visible) { R.uF.value = ch; R.uS.value = Math.max(1, Math.min(4.5, D / 34)); R.uCen.value.copy(camera.position).lerp(controls.target, D < 40 ? .55 : .5); resp.visible = D < 60; if (resp.visible) R.uCen.value.y = Math.max(8, R.uCen.value.y); }
      const s = SALAS[salaK]; if (s) { sala.uA.value.set(s.H[0], 0, s.H[1]); sala.uB.value.set(s.T[0], 0, s.T[1]); sala.uR.value = s.R; } else sala.uR.value = -9;
      const querR = nivel > 0 && ch > .02; if (querR && (nivel > 1 || quadro % 2)) { camera.updateMatrixWorld(); U.uTemR.value = reflexo() ? 1 : 0; } if (!querR) U.uTemR.value = 0;
      const dn = nivel > 0 ? nv * .085 + (nivel > 1 ? ch * .012 : 0) : 0; nevoa.visible = dn > .0004; if (nevoa.visible) { camera.updateMatrixWorld(); profundidade(); F.uP.value = rtP.depthTexture; F.uD.value = dn; F.uCam.value.copy(camera.position); F.uInv.value.copy(camera.matrixWorld).multiply(camera.projectionMatrixInverse); F.uSm.value = sun.shadow.map?.texture || vazio; F.uSM.value.copy(sun.shadow.matrix); }
    },
  };
}
